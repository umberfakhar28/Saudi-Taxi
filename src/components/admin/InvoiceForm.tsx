'use client';

/**
 * The one form for an invoice's details.
 *
 * Raising an invoice used to be a single click that defaulted everything:
 * the admin could not set a payment method, record a part payment, add a
 * surcharge or a discount, say whether the trip was a return, or write a
 * note — even though most of those columns already existed on the table with
 * nothing able to write to them.
 *
 * The same component serves both places an invoice is written, so the two
 * can never drift apart:
 *   · Bookings → Generate Invoice, prefilled from the booking
 *   · Invoice detail → Edit, prefilled from the saved invoice
 *
 * It owns no persistence. The caller passes the current values and receives
 * changes; saving, auditing and toasts stay where they already were.
 *
 * Dec 2026: the card / payment link fee (was "VAT"; the business is not
 * VAT-registered) is a plain percentage on every invoice, worked out live:
 * 15% is filled in when the payment method is Card or Payment link, 0 for
 * cash and bank transfer, and the admin can still change it; and a "Company invoice" option adds the billing company's name,
 * licence (CR), address and VAT number, each with its own "Show on invoice"
 * switch. The checkbox itself is admin-only and never printed.
 */

import type { SupabaseClient } from '@supabase/supabase-js';
import { CURRENCY_CODES, formatMoney, toCurrencyCode } from '@/lib/currency';
import { toStorableTime, toTimeInputValue } from '@/lib/datetime';
import {
    CARD_FEE_LABEL,
    CARD_FEE_RATE,
    COMPANY_FIELD_LABELS,
    isCardFeeMethod,
    COMPANY_LIMITS,
    INVOICE_STATUSES,
    PAYMENT_METHODS,
    TRIP_TYPES,
    computeInvoiceTotal,
    taxFromRate,
    taxableBase,
    type CompanyDetails,
} from '@/lib/invoiceDocument';

export type CompanyKey = keyof typeof COMPANY_LIMITS;
export const COMPANY_KEYS: CompanyKey[] = ['name', 'license', 'address', 'vat'];

/** Everything the form edits. Strings for the typed values — these are form
 *  values; the caller converts to numbers and nulls once, on save. */
export interface InvoiceFormValues {
    invoice_date: string;
    due_date: string;
    status: string;
    payment_method: string;

    customer_name: string;
    customer_phone: string;
    customer_email: string;
    billing_address: string;

    /** Admin-only: never rendered on the invoice. */
    is_company: boolean;
    company: Record<CompanyKey, string>;
    company_show: Record<CompanyKey, boolean>;

    pickup_location: string;
    dropoff_location: string;
    travel_date: string;
    travel_time: string;
    trip_type: string;
    return_date: string;
    return_time: string;
    service_type: string;
    vehicle_type: string;
    passengers_count: string;
    luggage_count: string;

    currency: string;
    subtotal: string;
    extra_charges: string;
    extra_charges_label: string;
    tax_rate: string;
    discount_amount: string;
    paid_amount: string;

    notes: string;
    payment_notes: string;
}

const NO_COMPANY = (): Pick<InvoiceFormValues, 'is_company' | 'company' | 'company_show'> => ({
    is_company: false,
    company: { name: '', license: '', address: '', vat: '' },
    company_show: { name: true, license: true, address: true, vat: true },
});

/** Reads stored company details (an invoice's or a customer's) into the form. */
export function companyFormFrom(c?: CompanyDetails | null): Pick<InvoiceFormValues, 'is_company' | 'company' | 'company_show'> {
    const base = NO_COMPANY();
    if (!c || typeof c !== 'object') return base;
    const s = (v: unknown) => (typeof v === 'string' ? v : '');
    const company = { name: s(c.name), license: s(c.license), address: s(c.address), vat: s(c.vat) };
    if (!COMPANY_KEYS.some((k) => company[k].trim())) return base;
    return {
        is_company: true,
        company,
        company_show: {
            name: c.show?.name !== false, license: c.show?.license !== false,
            address: c.show?.address !== false, vat: c.show?.vat !== false,
        },
    };
}

/** The form's company part as stored on invoices and customers, or null. */
export function companyDetailsFromForm(v: Pick<InvoiceFormValues, 'is_company' | 'company' | 'company_show'>): CompanyDetails | null {
    if (!v.is_company) return null;
    const t = (k: CompanyKey) => v.company[k].trim().slice(0, COMPANY_LIMITS[k]) || null;
    const out: CompanyDetails = {
        name: t('name'), license: t('license'), address: t('address'), vat: t('vat'),
        show: { ...v.company_show },
    };
    return COMPANY_KEYS.some((k) => out[k]) ? out : null;
}

/**
 * A save error caused by migration 015 not having run yet (the
 * company_details / nationality columns are missing), as a message that
 * says what to do; null for any other error.
 */
export function migration015Hint(error?: { message?: string } | null): string | null {
    const m = error?.message || '';
    if (!/company_details|nationality/.test(m)) return null;
    return 'The database needs migration 015 (supabase/sql/015_company_invoice_nationality.sql) before company details or nationality can be saved.';
}

/**
 * Keeps a company invoice's billing details on the customer, so the next
 * invoice for them starts pre-filled. Found by id, else by phone. Only a
 * company invoice writes: a personal one leaves what is stored alone, since
 * the same person may travel privately and on business. Best effort — the
 * invoice is already saved, and before migration 015 the column is missing.
 */
export async function rememberCompanyOnCustomer(
    supabase: SupabaseClient,
    who: { customerId?: string | null; phone?: string | null },
    v: InvoiceFormValues,
): Promise<void> {
    const company = companyDetailsFromForm(v);
    if (!company) return;
    try {
        let id = who.customerId || null;
        if (!id && who.phone?.trim()) {
            const { data } = await supabase.from('customers').select('id').eq('phone', who.phone.trim()).limit(1).maybeSingle();
            id = data?.id ?? null;
        }
        if (!id) return;
        await supabase.from('customers').update({ company_details: company }).eq('id', id);
    } catch { /* not worth failing the invoice over */ }
}

/** A blank form. Exported so both callers start from the same shape. */
export function emptyInvoiceForm(): InvoiceFormValues {
    return {
        invoice_date: '', due_date: '', status: 'unpaid', payment_method: '',
        customer_name: '', customer_phone: '', customer_email: '', billing_address: '',
        ...NO_COMPANY(),
        pickup_location: '', dropoff_location: '', travel_date: '', travel_time: '',
        trip_type: 'one-way', return_date: '', return_time: '', service_type: '',
        vehicle_type: '', passengers_count: '', luggage_count: '',
        currency: 'SAR', subtotal: '', extra_charges: '', extra_charges_label: '',
        tax_rate: '0', discount_amount: '', paid_amount: '',
        notes: '', payment_notes: '',
    };
}

const str = (v: unknown): string => (v === null || v === undefined ? '' : String(v));
/** A stored 0 is not a figure worth showing in an optional money box. */
const money = (v: unknown): string => (v === null || v === undefined || Number(v) === 0 ? '' : String(v));

/**
 * Pulls "Luggage: 3 bag(s)" out of a booking's notes.
 *
 * Luggage has no column on `bookings` — the public booking form writes it
 * into special_notes alongside the return leg. Reading it back is better
 * than making the admin retype what the customer already told us; if the
 * note says nothing, the field simply starts empty.
 */
export function luggageFromNotes(notes?: string | null): string {
    const m = /Luggage:\s*(\d+)/i.exec(String(notes ?? ''));
    return m ? m[1] : '';
}

/**
 * Prefills the form from the booking an invoice is being raised against.
 * `customer` is the booking's customer record, when there is one: a company
 * saved on it from an earlier invoice is filled in again (Dec 2026 brief).
 */
export function invoiceFormFromBooking(b: Record<string, any>, customer?: Record<string, any> | null): InvoiceFormValues {
    const today = new Date().toISOString().slice(0, 10);
    const due = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    return {
        ...emptyInvoiceForm(),
        invoice_date: today,
        due_date: due,
        status: 'unpaid',
        customer_name: str(b.customer_name),
        customer_phone: str(b.customer_phone),
        customer_email: str(b.customer_email),
        ...companyFormFrom(customer?.company_details),
        pickup_location: str(b.pickup_location),
        dropoff_location: str(b.dropoff_location),
        travel_date: str(b.travel_date),
        travel_time: toTimeInputValue(b.travel_time),
        trip_type: b.trip_type === 'return' ? 'return' : 'one-way',
        return_date: str(b.return_date),
        return_time: toTimeInputValue(b.return_time),
        service_type: str(b.service_type),
        vehicle_type: str(b.car_type),
        passengers_count: b.passengers_count ? String(b.passengers_count) : '',
        luggage_count: luggageFromNotes(b.special_notes),
        currency: toCurrencyCode(b.currency),
        subtotal: money(b.quote_amount),
    };
}

/** Prefills the form from an invoice already saved. */
export function invoiceFormFromInvoice(inv: Record<string, any>): InvoiceFormValues {
    return {
        ...emptyInvoiceForm(),
        invoice_date: str(inv.invoice_date) || str(inv.created_at).slice(0, 10),
        due_date: str(inv.due_date),
        status: str(inv.status) || 'unpaid',
        payment_method: str(inv.payment_method),
        customer_name: str(inv.customer_name),
        customer_phone: str(inv.customer_phone),
        customer_email: str(inv.customer_email),
        billing_address: str(inv.billing_address),
        ...companyFormFrom(inv.company_details),
        pickup_location: str(inv.pickup_location),
        dropoff_location: str(inv.dropoff_location),
        travel_date: str(inv.travel_date),
        travel_time: toTimeInputValue(inv.travel_time),
        trip_type: str(inv.trip_type) || 'one-way',
        return_date: str(inv.return_date),
        return_time: toTimeInputValue(inv.return_time),
        service_type: str(inv.service_type),
        vehicle_type: str(inv.vehicle_type),
        passengers_count: inv.passengers_count == null ? '' : String(inv.passengers_count),
        luggage_count: inv.luggage_count == null ? '' : String(inv.luggage_count),
        currency: toCurrencyCode(inv.currency),
        subtotal: money(inv.subtotal),
        extra_charges: money(inv.extra_charges),
        extra_charges_label: str(inv.extra_charges_label),
        tax_rate: inv.tax_rate == null || inv.tax_rate === '' ? '0' : String(Number(inv.tax_rate)),
        discount_amount: money(inv.discount_amount),
        paid_amount: money(inv.paid_amount),
        notes: str(inv.notes),
        payment_notes: str(inv.payment_notes),
    };
}

/** The derived figures, computed the same way the document computes them. */
export function invoiceFormTotals(v: InvoiceFormValues) {
    const subtotal = Number(v.subtotal) || 0;
    const extra = Number(v.extra_charges) || 0;
    const discount = Number(v.discount_amount) || 0;
    const rate = Math.max(Number(v.tax_rate) || 0, 0);
    // The card / payment link fee is charged on the fare plus any additional charge, after discount.
    const taxAmount = taxFromRate(taxableBase({ subtotal, extra_charges: extra, discount_amount: discount }), rate);
    const total = computeInvoiceTotal({
        subtotal, extra_charges: extra, tax_amount: taxAmount, discount_amount: discount,
    });
    // "Paid" only counts when the status says something was paid, so a stale
    // figure left in the box cannot silently change what is owed.
    const paid = v.status === 'paid' ? total : v.status === 'partially_paid' ? (Number(v.paid_amount) || 0) : 0;
    return { subtotal, extra, rate, taxAmount, discount, total, paid, balance: Math.max(Math.round((total - paid) * 100) / 100, 0) };
}

/**
 * Turns form values into a row ready for `invoices`. Empty optional fields
 * become null, never '' or 0, so "not recorded" has one representation.
 *
 * `companyColumn`: whether the invoices table is known to have the
 * company_details column (migration 015) — true when editing a row that
 * came back with the key. Until the migration has run, a personal invoice
 * writes nothing to it, so it still saves; only a company invoice needs it.
 */
export function invoiceFormToRow(v: InvoiceFormValues, companyColumn = false) {
    const t = invoiceFormTotals(v);
    const orNull = (s: string) => (s.trim() ? s.trim() : null);
    const numOrNull = (s: string) => (s.trim() === '' ? null : Number(s));
    const company = companyDetailsFromForm(v);
    return {
        invoice_date: orNull(v.invoice_date),
        due_date: orNull(v.due_date),
        status: v.status,
        payment_method: orNull(v.payment_method),
        customer_name: v.customer_name.trim(),
        customer_phone: orNull(v.customer_phone),
        customer_email: orNull(v.customer_email),
        billing_address: orNull(v.billing_address),
        ...(company || companyColumn ? { company_details: company } : {}),
        pickup_location: orNull(v.pickup_location),
        dropoff_location: orNull(v.dropoff_location),
        travel_date: orNull(v.travel_date),
        // <input type="time"> yields "HH:MM"; everything else in the app
        // stores "HH:MM:SS" (bookings.travel_time is a Postgres `time`, and
        // migration 005 matched invoices to it). Normalising here keeps an
        // invoice's time byte-identical to the booking's.
        travel_time: toStorableTime(v.travel_time),
        trip_type: v.trip_type === 'return' ? 'return' : 'one-way',
        // A return date on a one-way trip would be a contradiction, so it is
        // dropped with the trip type rather than kept quietly in the row.
        return_date: v.trip_type === 'return' ? orNull(v.return_date) : null,
        return_time: v.trip_type === 'return' ? toStorableTime(v.return_time) : null,
        service_type: orNull(v.service_type),
        vehicle_type: orNull(v.vehicle_type),
        passengers_count: numOrNull(v.passengers_count),
        luggage_count: numOrNull(v.luggage_count),
        currency: toCurrencyCode(v.currency),
        subtotal: t.subtotal,
        extra_charges: t.extra > 0 ? t.extra : null,
        extra_charges_label: t.extra > 0 ? orNull(v.extra_charges_label) : null,
        tax_rate: t.rate,
        tax_amount: t.taxAmount,
        discount_amount: t.discount,
        total_amount: t.total,
        paid_amount: t.paid,
        notes: orNull(v.notes),
        payment_notes: orNull(v.payment_notes),
    };
}

/* ── Presentation ─────────────────────────────────────────────────── */

const LABEL: React.CSSProperties = {
    fontSize: '0.7rem', fontWeight: 700, color: 'var(--adm-muted)',
    textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 5, display: 'block',
};
const FIELD: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box', padding: '0.55rem 0.7rem', minHeight: 44,
    border: '1px solid var(--adm-line)', borderRadius: 8, fontSize: '0.9rem',
    background: '#fff', color: 'var(--adm-navy)', fontFamily: 'inherit',
};
const SECTION: React.CSSProperties = {
    background: '#fff', border: '1px solid var(--adm-line)', borderRadius: 12,
    padding: '1.1rem 1.2rem', marginBottom: '1rem',
};
const SECTION_TITLE: React.CSSProperties = {
    fontSize: '0.72rem', fontWeight: 800, color: 'var(--adm-navy)',
    textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.9rem',
};
const HINT: React.CSSProperties = { fontSize: '0.7rem', color: 'var(--adm-faint)', marginTop: 4 };

function Field({ label, children, hint, htmlFor, aside }: { label: string; children: React.ReactNode; hint?: string; htmlFor?: string; aside?: React.ReactNode }) {
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                <label style={LABEL} htmlFor={htmlFor}>{label}</label>
                {aside}
            </div>
            {children}
            {hint && <div style={HINT}>{hint}</div>}
        </div>
    );
}

/** Responsive two-up row: side by side on a desktop modal, stacked on a
 *  phone. `auto-fit` rather than a media query so it also behaves inside the
 *  narrower edit panel on the invoice page. */
const ROW: React.CSSProperties = {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.9rem',
};

/** The "Show on invoice" switch beside each company field. */
function ShowToggle({ on, onChange, id }: { on: boolean; onChange: (v: boolean) => void; id: string }) {
    return (
        <label htmlFor={id} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', fontWeight: 600, color: on ? 'var(--adm-gold-ink)' : 'var(--adm-faint)', cursor: 'pointer', minHeight: 32 }}>
            <input id={id} type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} style={{ width: 16, height: 16, accentColor: 'var(--adm-gold)' }} />
            Show on invoice
        </label>
    );
}

export interface InvoiceFormProps {
    value: InvoiceFormValues;
    onChange: (next: InvoiceFormValues) => void;
    /** Hidden when the caller already shows the customer elsewhere. */
    showCustomer?: boolean;
}

export default function InvoiceForm({ value, onChange, showCustomer = true }: InvoiceFormProps) {
    const set = <K extends keyof InvoiceFormValues>(key: K, v: InvoiceFormValues[K]) =>
        onChange({ ...value, [key]: v });
    const setCompany = (k: CompanyKey, v: string) => onChange({ ...value, company: { ...value.company, [k]: v.slice(0, COMPANY_LIMITS[k]) } });
    const setShow = (k: CompanyKey, v: boolean) => onChange({ ...value, company_show: { ...value.company_show, [k]: v } });
    const totals = invoiceFormTotals(value);
    const currency = toCurrencyCode(value.currency);
    const isReturn = value.trip_type === 'return';
    const counter = (k: CompanyKey) => (
        <span style={{ fontSize: '0.68rem', color: value.company[k].length >= COMPANY_LIMITS[k] ? 'var(--adm-danger)' : 'var(--adm-faint)' }}>
            {value.company[k].length}/{COMPANY_LIMITS[k]}
        </span>
    );

    return (
        <div>
            {/* ── Invoice & payment ─────────────────────────────────── */}
            <div style={SECTION}>
                <div style={SECTION_TITLE}>Invoice &amp; Payment</div>
                <div style={ROW}>
                    <Field label="Invoice date">
                        <input type="date" style={FIELD} value={value.invoice_date}
                            onChange={(e) => set('invoice_date', e.target.value)} />
                    </Field>
                    <Field label="Payment due">
                        <input type="date" style={FIELD} value={value.due_date}
                            onChange={(e) => set('due_date', e.target.value)} />
                    </Field>
                    <Field label="Payment status">
                        <select style={FIELD} value={value.status} onChange={(e) => set('status', e.target.value)}>
                            {INVOICE_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                        </select>
                    </Field>
                    <Field label="Payment method">
                        <select style={FIELD} value={value.payment_method}
                            onChange={(e) => {
                                // Card / payment link → 15% fee; cash / bank transfer → 0.
                                // Only an untouched default is replaced, so a rate the
                                // admin typed by hand is kept.
                                const m = e.target.value;
                                const r = Number(value.tax_rate) || 0;
                                const tax_rate = isCardFeeMethod(m) && r === 0 ? String(CARD_FEE_RATE)
                                    : !isCardFeeMethod(m) && m !== '' && r === CARD_FEE_RATE ? '0'
                                    : value.tax_rate;
                                onChange({ ...value, payment_method: m, tax_rate });
                            }}>
                            <option value="">Not recorded</option>
                            {PAYMENT_METHODS.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
                        </select>
                    </Field>
                </div>
            </div>

            {/* ── Customer ──────────────────────────────────────────── */}
            {showCustomer && (
                <div style={SECTION}>
                    <div style={SECTION_TITLE}>Customer</div>
                    <div style={ROW}>
                        <Field label="Name *">
                            <input style={FIELD} value={value.customer_name}
                                onChange={(e) => set('customer_name', e.target.value)} />
                        </Field>
                        <Field label="Phone / WhatsApp">
                            <input style={FIELD} value={value.customer_phone} inputMode="tel"
                                onChange={(e) => set('customer_phone', e.target.value)} />
                        </Field>
                        <Field label="Email" hint="Optional — leave blank if the customer has none.">
                            <input type="email" style={FIELD} value={value.customer_email}
                                onChange={(e) => set('customer_email', e.target.value)} />
                        </Field>
                    </div>
                    <div style={{ marginTop: '0.9rem' }}>
                        <Field label="Billing address" hint="Optional. Shown under the customer's details on the invoice.">
                            <textarea rows={2} style={{ ...FIELD, resize: 'vertical' }} value={value.billing_address}
                                onChange={(e) => set('billing_address', e.target.value)} />
                        </Field>
                    </div>

                    {/* Company invoice: admin-only switch, never printed. */}
                    <label style={{
                        display: 'flex', alignItems: 'center', gap: 10, marginTop: '1rem', padding: '0.7rem 0.85rem', minHeight: 44,
                        border: `1px solid ${value.is_company ? 'var(--adm-gold)' : 'var(--adm-line)'}`, borderRadius: 10,
                        background: value.is_company ? 'var(--adm-gold-tint)' : 'var(--adm-surface)', cursor: 'pointer', boxSizing: 'border-box',
                    }}>
                        <input type="checkbox" checked={value.is_company} onChange={(e) => set('is_company', e.target.checked)}
                            style={{ width: 18, height: 18, accentColor: 'var(--adm-gold)' }} data-testid="company-invoice" />
                        <span>
                            <span style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--adm-navy)' }}>Company invoice</span>
                            <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--adm-muted)' }}>
                                Bill a company. Only the fields switched to “Show on invoice” appear in the PDF and image. Saved with the customer for next time.
                            </span>
                        </span>
                    </label>
                    {value.is_company && (
                        <div style={{ display: 'grid', gap: '0.9rem', marginTop: '0.9rem' }}>
                            {COMPANY_KEYS.map((k) => {
                                const id = `company-${k}`;
                                const common = {
                                    id, value: value.company[k], maxLength: COMPANY_LIMITS[k],
                                    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setCompany(k, e.target.value),
                                };
                                return (
                                    <Field key={k} label={COMPANY_FIELD_LABELS[k]} htmlFor={id}
                                        aside={<span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>{counter(k)}<ShowToggle id={`${id}-show`} on={value.company_show[k]} onChange={(v) => setShow(k, v)} /></span>}>
                                        {k === 'address'
                                            ? <textarea rows={2} style={{ ...FIELD, resize: 'vertical', opacity: value.company_show[k] ? 1 : 0.6 }} {...common} />
                                            : <input style={{ ...FIELD, opacity: value.company_show[k] ? 1 : 0.6 }} {...common} />}
                                    </Field>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}

            {/* ── Trip ──────────────────────────────────────────────── */}
            <div style={SECTION}>
                <div style={SECTION_TITLE}>Trip</div>
                <div style={ROW}>
                    <Field label="Pickup location">
                        <input style={FIELD} value={value.pickup_location}
                            onChange={(e) => set('pickup_location', e.target.value)} />
                    </Field>
                    <Field label="Destination">
                        <input style={FIELD} value={value.dropoff_location}
                            onChange={(e) => set('dropoff_location', e.target.value)} />
                    </Field>
                </div>
                <div style={{ ...ROW, marginTop: '0.9rem' }}>
                    <Field label="Pickup date">
                        <input type="date" style={FIELD} value={value.travel_date}
                            onChange={(e) => set('travel_date', e.target.value)} />
                    </Field>
                    <Field label="Pickup time">
                        <input type="time" style={FIELD} value={value.travel_time}
                            onChange={(e) => set('travel_time', e.target.value)} />
                    </Field>
                    <Field label="Trip type">
                        <select style={FIELD} value={value.trip_type} onChange={(e) => set('trip_type', e.target.value)}>
                            {TRIP_TYPES.map((t) => <option key={t.value} value={t.value}>{t.value === 'return' ? 'Round trip' : 'One way'}</option>)}
                        </select>
                    </Field>
                </div>
                {/* The return leg appears only when there is one — a one-way
                    trip should not be asked for a return date at all. */}
                {isReturn && (
                    <div style={{ ...ROW, marginTop: '0.9rem' }}>
                        <Field label="Return date">
                            <input type="date" style={FIELD} value={value.return_date}
                                min={value.travel_date || undefined}
                                onChange={(e) => set('return_date', e.target.value)} />
                        </Field>
                        <Field label="Return time">
                            <input type="time" style={FIELD} value={value.return_time}
                                onChange={(e) => set('return_time', e.target.value)} />
                        </Field>
                    </div>
                )}
                <div style={{ ...ROW, marginTop: '0.9rem' }}>
                    <Field label="Vehicle">
                        <input style={FIELD} value={value.vehicle_type} placeholder="e.g. MPV: Suzuki Ertiga"
                            onChange={(e) => set('vehicle_type', e.target.value)} />
                    </Field>
                    <Field label="Passengers">
                        <input type="number" min={0} inputMode="numeric" style={FIELD} value={value.passengers_count}
                            onChange={(e) => set('passengers_count', e.target.value)} />
                    </Field>
                    <Field label="Luggage (bags)">
                        <input type="number" min={0} inputMode="numeric" style={FIELD} value={value.luggage_count}
                            onChange={(e) => set('luggage_count', e.target.value)} />
                    </Field>
                </div>
            </div>

            {/* ── Amounts ───────────────────────────────────────────── */}
            <div style={SECTION}>
                <div style={SECTION_TITLE}>Amounts</div>
                <div style={ROW}>
                    <Field label="Currency">
                        <select style={FIELD} value={currency} onChange={(e) => set('currency', e.target.value)}>
                            {CURRENCY_CODES.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </Field>
                    <Field label="Fare">
                        <input type="number" min={0} step="0.01" inputMode="decimal" style={FIELD} value={value.subtotal}
                            onChange={(e) => set('subtotal', e.target.value)} />
                    </Field>
                    <Field label="Discount">
                        <input type="number" min={0} step="0.01" inputMode="decimal" style={FIELD} value={value.discount_amount}
                            onChange={(e) => set('discount_amount', e.target.value)} />
                    </Field>
                </div>
                <div style={{ ...ROW, marginTop: '0.9rem' }}>
                    <Field label="Additional charges">
                        <input type="number" min={0} step="0.01" inputMode="decimal" style={FIELD} value={value.extra_charges}
                            onChange={(e) => set('extra_charges', e.target.value)} />
                    </Field>
                    <Field label="Charge description" hint="Named on the invoice, e.g. waiting time.">
                        <input style={FIELD} value={value.extra_charges_label} placeholder="Waiting time"
                            onChange={(e) => set('extra_charges_label', e.target.value)} />
                    </Field>
                    <Field label={`${CARD_FEE_LABEL} %`} htmlFor="invoice-vat" hint={`Card or payment link only: ${CARD_FEE_RATE}% on the subtotal after discount. 0 for cash or bank transfer. ${totals.rate > 0 ? `Fee = ${formatMoney(totals.taxAmount, currency)}.` : ''}`}>
                        <input id="invoice-vat" type="number" min={0} max={100} step="0.01" inputMode="decimal" style={FIELD} value={value.tax_rate}
                            onChange={(e) => set('tax_rate', e.target.value)}
                            onBlur={(e) => { if (e.target.value.trim() === '') set('tax_rate', '0'); }} />
                    </Field>
                </div>

                {/* Live totals, in the invoice's own order, so the figure about
                    to be saved is the figure on screen. Same helpers as the document. */}
                <div data-testid="invoice-live-totals" style={{ marginTop: '1rem', background: 'var(--adm-navy)', borderRadius: 10, padding: '0.9rem 1.1rem', fontVariantNumeric: 'tabular-nums' }}>
                    {[
                        ['Subtotal', formatMoney(totals.subtotal + totals.extra, currency)],
                        totals.discount > 0 ? ['Discount', `−${formatMoney(totals.discount, currency)}`] : null,
                        [`${CARD_FEE_LABEL} (${Number(totals.rate.toFixed(2))}%)`, formatMoney(totals.taxAmount, currency)],
                    ].filter(Boolean).map((r) => {
                        const [label, amount] = r as string[];
                        return (
                            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'rgba(255,255,255,0.65)', marginBottom: 6 }}>
                                <span>{label}</span><span>{amount}</span>
                            </div>
                        );
                    })}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.05rem', color: 'var(--adm-gold)', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 8 }}>
                        <span>Total amount</span><span>{formatMoney(totals.total, currency)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'rgba(255,255,255,0.6)', marginTop: 6 }}>
                        <span>Paid</span><span>{totals.paid > 0 ? `−${formatMoney(totals.paid, currency)}` : formatMoney(0, currency)}</span>
                    </div>
                    {totals.balance > 0 && value.status !== 'paid' && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, color: '#fff', marginTop: 4 }}>
                            <span>Balance due</span><span>{formatMoney(totals.balance, currency)}</span>
                        </div>
                    )}
                </div>

                {/* Only a part payment needs a figure typed; "Paid" means the
                    whole total, and "Unpaid" means nothing has been paid. */}
                {value.status === 'partially_paid' && (
                    <div style={{ marginTop: '0.9rem' }}>
                        <Field label="Amount paid so far" hint={`Balance will show as ${formatMoney(totals.balance, currency)}.`}>
                            <input type="number" min={0} step="0.01" inputMode="decimal" style={FIELD} value={value.paid_amount}
                                onChange={(e) => set('paid_amount', e.target.value)} />
                        </Field>
                    </div>
                )}
            </div>

            {/* ── Notes ─────────────────────────────────────────────── */}
            <div style={SECTION}>
                <div style={SECTION_TITLE}>Notes</div>
                <Field label="Note for the customer" hint="Shown on the invoice, the PDF and the invoice email.">
                    <textarea rows={2} style={{ ...FIELD, resize: 'vertical' }} value={value.notes}
                        onChange={(e) => set('notes', e.target.value)} />
                </Field>
                <div style={{ marginTop: '0.9rem' }}>
                    <Field label="Payment details" hint="Bank account, reference, or how the cash was handed over.">
                        <textarea rows={2} style={{ ...FIELD, resize: 'vertical' }} value={value.payment_notes}
                            onChange={(e) => set('payment_notes', e.target.value)} />
                    </Field>
                </div>
            </div>
        </div>
    );
}
