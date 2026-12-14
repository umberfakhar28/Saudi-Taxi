/**
 * What "Auto-fill" may write into the New Booking form (Dec 2026 brief,
 * item 7: the re-autofill fix).
 *
 * The first version filled only empty fields and never touched one that had
 * a value. So pasting a corrected message a second time changed nothing:
 * every field auto-fill had written the first time counted as "already
 * filled". Now each field's origin is tracked by the page:
 *
 *   · empty                     → filled
 *   · last written by auto-fill → updated to the new value
 *   · typed or edited by hand   → a conflict: the admin is asked once,
 *                                 "Replace X fields you edited?"
 *   · already holding the value → left as it is
 *
 * A field the new message does not mention is never cleared.
 *
 * Deliberately dependency-free (the type import is erased) so the unit
 * tests in tests/autofillMerge.test.mjs run on plain Node.
 */

import type { ParsedBooking } from './bookingParser';

/** The New Booking form's keys auto-fill can write. */
export const AUTOFILL_KEYS = [
    'customer_name', 'customer_phone', 'customer_email', 'nationality', 'pickup_location', 'dropoff_location',
    'travel_date', 'travel_time', 'passengers_count', 'car_type', 'quote_amount', 'currency', 'special_notes',
] as const;

export type AutofillKey = (typeof AUTOFILL_KEYS)[number];

/** Values the empty form starts with; a field still holding one counts as empty. */
const DEFAULTS: Record<string, unknown> = { passengers_count: 1, currency: 'SAR' };

export function isBlank(key: string, value: unknown): boolean {
    if (value === null || value === undefined || String(value).trim() === '') return true;
    return key in DEFAULTS && String(value) === String(DEFAULTS[key]);
}

const same = (a: unknown, b: unknown) => String(a ?? '').trim() === String(b ?? '').trim();

export interface AutofillPlan {
    /** Each field's new value, as the form stores it (numbers as strings). */
    values: Partial<Record<AutofillKey, unknown>>;
    /** Empty, or last written by auto-fill: written without asking. */
    updates: AutofillKey[];
    /** Typed by hand and different from the message: only with consent. */
    conflicts: AutofillKey[];
    /** Already holding what the message says. */
    unchanged: AutofillKey[];
    /** Plain-words notes for the admin (e.g. a price in another currency). */
    notes: string[];
}

/**
 * Works out what a paste would change.
 *
 * `autofilled`: keys whose current value auto-fill wrote and the admin has
 * not edited since. `allowedCurrencies`: the currencies a booking can be
 * recorded in (lib/currency CURRENCY_CODES) — passed in to keep this file
 * free of imports.
 */
export function planAutofill(
    form: Record<string, unknown>,
    parsed: ParsedBooking,
    autofilled: ReadonlySet<string>,
    allowedCurrencies: readonly string[],
): AutofillPlan {
    const candidate: Record<string, unknown> = { ...parsed };
    delete candidate.luggage_count; // carried in special_notes, as the public form does
    const notes: string[] = [];

    // A price in a currency bookings cannot be recorded in is not put in the
    // amount box (it would be saved as riyals); it goes into the notes.
    if (parsed.quote_amount !== undefined && parsed.currency && !allowedCurrencies.includes(parsed.currency)) {
        notes.push(`Price in the message is ${parsed.quote_amount} ${parsed.currency} — not filled in, as bookings are recorded in ${allowedCurrencies.join(' / ')}.`);
        candidate.special_notes = [parsed.special_notes, `Price quoted: ${parsed.quote_amount} ${parsed.currency}`].filter(Boolean).join(' | ');
        delete candidate.quote_amount;
        delete candidate.currency;
    }

    const plan: AutofillPlan = { values: {}, updates: [], conflicts: [], unchanged: [], notes };
    for (const key of AUTOFILL_KEYS) {
        const raw = candidate[key];
        if (raw === undefined || raw === null || raw === '') continue;
        const value = typeof raw === 'number' ? String(raw) : raw;
        const current = form[key];
        if (same(current, value)) { plan.unchanged.push(key); continue; }
        plan.values[key] = value;
        if (isBlank(key, current) || autofilled.has(key)) plan.updates.push(key);
        else plan.conflicts.push(key);
    }
    return plan;
}

/** The form with the given keys of a plan written in. */
export function applyAutofill(
    form: Record<string, unknown>,
    plan: AutofillPlan,
    keys: readonly AutofillKey[],
): Record<string, unknown> {
    const next = { ...form };
    for (const k of keys) if (k in plan.values) next[k] = plan.values[k];
    return next;
}
