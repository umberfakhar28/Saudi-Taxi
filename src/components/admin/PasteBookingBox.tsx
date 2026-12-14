'use client';

/**
 * "Paste booking details" — the box at the top of the New Booking form.
 *
 * The admin pastes a customer's WhatsApp message and presses Auto-fill.
 * lib/bookingParser reads it and lib/autofillMerge decides what may be
 * written into the form:
 *   · only fields the parser actually found,
 *   · empty fields and fields auto-fill wrote earlier are updated — so
 *     pasting a corrected message again works,
 *   · a field the admin typed or edited by hand is replaced only after one
 *     "Replace X fields you edited?" question,
 *   · and nothing is saved — the admin still reviews and presses Create.
 * The page highlights the fields auto-fill wrote until the admin edits them.
 */

import { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { parseBookingText } from '@/lib/bookingParser';
import { applyAutofill, planAutofill, type AutofillKey } from '@/lib/autofillMerge';
import { toCountry } from '@/lib/countries';
import { CURRENCY_CODES } from '@/lib/currency';
import { useFeedback } from './AdminFeedback';

const FIELD_NAMES: Record<AutofillKey, string> = {
    customer_name: 'name', customer_phone: 'phone', customer_email: 'email', nationality: 'nationality',
    pickup_location: 'pickup', dropoff_location: 'drop-off', travel_date: 'date', travel_time: 'time',
    passengers_count: 'passengers', car_type: 'vehicle', quote_amount: 'price', currency: 'currency', special_notes: 'notes',
};

const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;
const names = (keys: readonly AutofillKey[]) => keys.map((k) => FIELD_NAMES[k]).join(', ');

export default function PasteBookingBox({
    form, autofilled, onFill,
}: {
    form: Record<string, unknown>;
    /** Keys whose value auto-fill wrote and the admin has not edited since. */
    autofilled: ReadonlySet<string>;
    /** Receives the new form and the keys that changed. */
    onFill: (next: Record<string, unknown>, updated: AutofillKey[]) => void;
}) {
    const { confirm } = useFeedback();
    const [text, setText] = useState('');
    const [result, setResult] = useState<{ tone: 'ok' | 'none'; lines: string[] } | null>(null);

    const autofill = async () => {
        const { fields, warnings } = parseBookingText(text);
        if (fields.nationality) fields.nationality = toCountry(fields.nationality) ?? fields.nationality;
        const plan = planAutofill(form, fields, autofilled, CURRENCY_CODES);
        const found = plan.updates.length + plan.conflicts.length + plan.unchanged.length;

        let keys: AutofillKey[] = plan.updates;
        let kept: AutofillKey[] = [];
        if (plan.conflicts.length) {
            const n = plan.conflicts.length;
            const replace = await confirm({
                title: `Replace ${plural(n, 'field')} you edited?`,
                body: `The pasted message has a different ${names(plan.conflicts)} from what you typed. Replace ${n === 1 ? 'it' : 'them'} with the message's value${n === 1 ? '' : 's'}, or keep yours?`,
                confirmLabel: 'Replace',
                cancelLabel: 'Keep mine',
            });
            if (replace) keys = [...plan.updates, ...plan.conflicts];
            else kept = plan.conflicts;
        }

        if (keys.length) onFill(applyAutofill(form, plan, keys), keys);
        setResult(keys.length
            ? {
                tone: 'ok',
                lines: [
                    `${plural(keys.length, 'field')} updated (${names(keys)}) — please review before saving.`,
                    ...(kept.length ? [`Kept what you typed for ${names(kept)}.`] : []),
                    ...warnings, ...plan.notes,
                ],
            }
            : {
                tone: 'none',
                lines: [found
                    ? (kept.length ? `Kept what you typed — nothing was changed.` : 'The form already matches the message — nothing was changed.')
                    : 'No booking details recognised. Try pasting the full message, or fill the form by hand.',
                ...plan.notes],
            });
    };

    return (
        <div style={{ background: 'var(--adm-card)', border: '1px dashed var(--adm-line-strong)', borderRadius: 12, padding: '1rem' }}>
            <label htmlFor="paste-booking" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--adm-ink)', display: 'block', marginBottom: 6 }}>
                Paste booking details
            </label>
            <textarea
                id="paste-booking"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
                className="admin-search-input"
                placeholder={'Paste the customer\'s WhatsApp message, e.g.\nName: Ahmed · Pickup: Riyadh Airport · Drop-off: Bahrain · 15 Nov 3pm · 4 pax · GMC Yukon · 450 SAR'}
                style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit', padding: '0.65rem 1rem', lineHeight: 1.5 }}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: 8, flexWrap: 'wrap' }}>
                <button type="button" onClick={() => { void autofill(); }} disabled={!text.trim()} className="admin-btn-primary" style={{ padding: '0.5rem 1rem', minHeight: 44 }} data-testid="autofill-btn">
                    <Wand2 size={15} /> Auto-fill
                </button>
                <span style={{ fontSize: '0.72rem', color: 'var(--adm-muted)' }}>
                    Paste again after a correction to update. Nothing is saved until you press Create Booking.
                </span>
            </div>
            {result && (
                <div role="status" data-testid="autofill-result" style={{
                    marginTop: 10, padding: '0.6rem 0.8rem', borderRadius: 8, fontSize: '0.78rem', lineHeight: 1.55,
                    background: result.tone === 'ok' ? 'var(--adm-gold-tint)' : 'var(--adm-tint)',
                    color: result.tone === 'ok' ? 'var(--adm-gold-ink)' : 'var(--adm-text)',
                    border: `1px solid ${result.tone === 'ok' ? 'var(--adm-gold)' : 'var(--adm-line)'}`,
                }}>
                    {result.lines.map((l, i) => <div key={i} style={{ fontWeight: i === 0 ? 700 : 500 }}>{l}</div>)}
                </div>
            )}
        </div>
    );
}
