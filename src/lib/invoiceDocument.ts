/**
 * One description of what an invoice says, shared by every place that shows
 * one.
 *
 * The invoice is rendered four times over: the detail page, the preview
 * modal on the Bookings page, the PNG/PDF export, and the invoice email.
 * Each had grown its own copy of the arithmetic and its own idea of which
 * rows to show, which is how the due date came to be stored on every invoice
 * and displayed on none, and how a part-paid invoice could show a balance in
 * one place and not another.
 *
 * So the money is worked out once here, the rows are chosen once here, and
 * the four renderers only decide how to draw what this returns. Adding a
 * field means adding it once.
 *
 * Deliberately dependency-free beyond the existing formatting helpers, so the
 * same module runs in a client component, in the canvas exporter, and in the
 * server-side email route.
 */

import { formatMoney, toCurrencyCode, type CurrencyCode } from './currency';
import { displayDate, displayTime } from './datetime';
import { serviceLabel } from './serviceLabels';
import { COMPANY_NAME, EMAIL, PHONE_DISPLAY } from './contact';

/* ── Vocabulary ───────────────────────────────────────────────────── */

export const PAYMENT_METHODS = [
    { value: 'cash', label: 'Cash' },
    { value: 'bank_transfer', label: 'Bank Transfer' },
    { value: 'card', label: 'Card' },
    // Stored as 'online' (the column's check constraint); shown as 'Payment link',
    // which is how the business actually takes these payments.
    { value: 'online', label: 'Payment link' },
] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number]['value'];

/*
 * Owner, 23 Dec 2026: the business is not VAT-registered, so nothing is
 * called VAT. Card and payment-link payments carry a 15% "Card / payment
 * link fee" on top of the quoted amount; cash and bank transfer pay the
 * quoted price (fee 0). The fee is stored in the old tax_rate / tax_amount
 * columns, so no migration is needed.
 */
export const CARD_FEE_LABEL = 'Card / payment link fee';
export const CARD_FEE_RATE = 15;
/** True for the two methods the card / payment link fee applies to. */
export function isCardFeeMethod(value?: string | null): boolean {
    return value === 'card' || value === 'online';
}

/** Matches the invoices_payment_method_check constraint (migration 007). */
export function paymentMethodLabel(value?: string | null): string {
    if (!value) return '';
    return PAYMENT_METHODS.find((m) => m.value === value)?.label ?? '';
}

export const TRIP_TYPES = [
    { value: 'one-way', label: 'One Way' },
    { value: 'return', label: 'Return' },
] as const;

export function tripTypeLabel(value?: string | null): string {
    if (!value) return '';
    return TRIP_TYPES.find((t) => t.value === value)?.label ?? '';
}

/** How the trip type reads on the document itself (Dec 2026 brief). */
function tripTypeOnDocument(value?: string | null): string {
    if (value === 'return') return 'Round trip';
    if (value === 'one-way') return 'One way';
    return '';
}

export const INVOICE_STATUSES = [
    { value: 'unpaid', label: 'Unpaid' },
    { value: 'partially_paid', label: 'Partially Paid' },
    { value: 'paid', label: 'Paid' },
] as const;

export function invoiceStatusLabel(value?: string | null): string {
    return INVOICE_STATUSES.find((s) => s.value === (value || 'unpaid'))?.label
        ?? String(value ?? 'Unpaid').replace(/_/g, ' ');
}

/* ── Company invoice ──────────────────────────────────────────────── */

/**
 * The billing company on a company invoice (migration 015, column
 * `company_details` on invoices and customers). Each field has its own
 * "Show on invoice" switch: only switched-on fields reach the files. The
 * "Company invoice" checkbox itself is admin-only and never printed.
 */
export interface CompanyDetails {
    name?: string | null;
    license?: string | null;
    address?: string | null;
    vat?: string | null;
    show?: { name?: boolean; license?: boolean; address?: boolean; vat?: boolean } | null;
}

/** The longest real company name so far is 62 characters; double that, with room. */
export const COMPANY_LIMITS = { name: 125, license: 40, address: 200, vat: 30 } as const;

export const COMPANY_FIELD_LABELS = {
    name: 'Company name',
    license: 'License number (CR)',
    address: 'Address',
    vat: 'VAT number',
} as const;

/** The lines a company prints in the Bill To block, in the brief's order. */
export function companyBillTo(c?: CompanyDetails | null): { name: string; lines: string[] } | null {
    if (!c) return null;
    const on = (k: keyof NonNullable<CompanyDetails['show']>) => c.show?.[k] !== false;
    const t = (v?: string | null) => (typeof v === 'string' ? v.trim() : '');
    const name = on('name') ? t(c.name) : '';
    const lines: string[] = [];
    if (on('license') && t(c.license)) lines.push(`License No. (CR): ${t(c.license)}`);
    if (on('address') && t(c.address)) lines.push(...t(c.address).split(/\r?\n/).map((l) => l.trim()).filter(Boolean));
    if (on('vat') && t(c.vat)) lines.push(`VAT No.: ${t(c.vat)}`);
    return name || lines.length ? { name, lines } : null;
}

/* ── The stored shape ─────────────────────────────────────────────── */

/** An `invoices` row, as every renderer receives it. Fields added by
 *  migration 007 are optional throughout: the invoices raised before it
 *  simply have none, and are rendered without those lines rather than with
 *  blanks or zeroes. */
export interface InvoiceRecord {
    id?: string | null;
    invoice_number?: string | null;
    booking_id?: string | null;
    booking_number?: string | null;
    created_at?: string | null;
    invoice_date?: string | null;
    due_date?: string | null;
    status?: string | null;

    customer_name?: string | null;
    customer_phone?: string | null;
    customer_email?: string | null;
    billing_address?: string | null;
    company_details?: CompanyDetails | null;

    pickup_location?: string | null;
    dropoff_location?: string | null;
    travel_date?: string | null;
    travel_time?: string | null;
    trip_type?: string | null;
    return_date?: string | null;
    return_time?: string | null;
    service_type?: string | null;
    vehicle_type?: string | null;
    passengers_count?: number | string | null;
    luggage_count?: number | string | null;

    subtotal?: number | string | null;
    extra_charges?: number | string | null;
    extra_charges_label?: string | null;
    tax_rate?: number | string | null;
    tax_amount?: number | string | null;
    discount_amount?: number | string | null;
    total_amount?: number | string | null;
    paid_amount?: number | string | null;
    currency?: string | null;

    payment_method?: string | null;
    payment_notes?: string | null;
    notes?: string | null;

    /** "INVOICE" by default; the quote export passes "Quotation". */
    documentTitle?: string;
    /** Heading for `notes`; quotes say "Your trip requirements". */
    notesLabel?: string;
    /** A message written by the team for the customer. */
    adminNote?: string | null;
}

/** What an export takes: an `invoices` row (or a quote shaped like one). */
export type InvoiceExportData = InvoiceRecord & {
    /** Legacy alias kept for the quote export, which passes the booking ref
     *  separately rather than on the record. */
    bookingNumber?: string | null;
};

/* ── The view model ───────────────────────────────────────────────── */

export interface MetaCell {
    label: string;
    value: string;
    /** The one figure that should carry visual weight. */
    strong?: boolean;
}

export interface DetailRow {
    label: string;
    value: string;
}

export interface TotalRow {
    label: string;
    value: string;
    /** 'paid' sits after the total, like 'balance'. */
    kind: 'line' | 'total' | 'credit' | 'paid' | 'balance';
}

export interface NoteBlockData {
    label: string;
    text: string;
    tone: 'accent' | 'plain';
}

export interface ItemRow {
    description: string;
    reference: string;
    quantity: string;
    price: string;
    total: string;
}

export interface InvoiceDocument {
    title: string;
    number: string;
    isQuote: boolean;
    statusValue: string;
    statusLabel: string;
    currency: CurrencyCode;

    /** Issued / due / amount outstanding. Only the cells that have a fact. */
    metaCells: MetaCell[];

    /** The contact person (the customer). */
    billToName: string;
    /** Phone, email, address — whichever exist, in that order. */
    billToLines: string[];
    /** A company invoice's printed company lines, above the contact person. */
    billToCompany: { name: string; lines: string[] } | null;

    pickup: string;
    dropoff: string;
    /** "04 Dec 2026, 02:30 PM" — the date alone if no time was recorded. */
    outboundWhen: string;
    /** Populated only for a return trip with a return date. */
    returnWhen: string;
    /** Trip type, vehicle, passengers, luggage — whichever are known (the email lists these). */
    tripDetails: DetailRow[];
    /** Under PICKUP: date & time, trip type, vehicle, passengers, luggage. */
    pickupRows: DetailRow[];
    /** Under DROP-OFF: the return date & time on a round trip. */
    dropoffRows: DetailRow[];

    lineDescription: string;
    /** "Booking Ref: BK-…" or ''. */
    lineReference: string;
    lineAmount: string;
    /** The billed lines: the fare, then any additional charge. */
    items: ItemRow[];

    /** Subtotal → Discount → Card / payment link fee → Total amount → Paid → Balance due. */
    totalRows: TotalRow[];
    notes: NoteBlockData[];

    /** True once nothing is outstanding. */
    settled: boolean;
    /** Formatted due date, or ''. */
    dueOn: string;
    /** The payment status sentence. Kept under its old name for the email. */
    footerNote: string;
    /** "Questions about this invoice? …" */
    contactLine: string;
    /** "Cash" / "Bank Transfer" / ''. */
    paymentMethod: string;

    /** Footer lines in order: the payment sentence, then how to reach us. */
    footerLines: string[];
    /** The closing panel: "Thank you for travelling with …" and one line. */
    thanks: { title: string; line: string };
    /** One short terms line. */
    terms: string;
    /** Printed at the very bottom. */
    website: string;
    /** The company name. */
    signature: string;

    /** The status shown on the badge. 'overdue' is derived: unpaid (or part
     *  paid) with the due date passed. The stored status is unchanged. */
    badge: { value: 'paid' | 'partially_paid' | 'unpaid' | 'overdue'; label: string };

    /** The one figure the customer acts on: what is still owed, or what was
     *  paid once settled. The email shows it large. */
    headline: { label: string; value: string };
}

/** Status badge colours — paid green, pending amber, overdue red, part-paid blue. */
export const INVOICE_BADGE_COLORS: Record<InvoiceDocument['badge']['value'], { bg: string; fg: string; solid: string }> = {
    paid: { bg: '#DCFCE7', fg: '#166534', solid: '#16A34A' },
    unpaid: { bg: '#FEF3C7', fg: '#92400E', solid: '#D97706' },
    partially_paid: { bg: '#DBEAFE', fg: '#1E40AF', solid: '#2563EB' },
    overdue: { bg: '#FEE2E2', fg: '#991B1B', solid: '#DC2626' },
};

export const WEBSITE = 'gulftripservice.com';

/* ── File name ────────────────────────────────────────────────────── */

const ARABIC_LATIN: Record<string, string> = {
    'ا': 'a', 'أ': 'a', 'إ': 'i', 'آ': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'h', 'خ': 'kh',
    'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z',
    'ع': 'a', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'ة': 'a',
    'و': 'w', 'ؤ': 'u', 'ي': 'y', 'ى': 'a', 'ئ': 'i', 'ء': '', 'پ': 'p', 'چ': 'ch', 'گ': 'g', 'ک': 'k', 'ی': 'y',
};

/** "Ahmed Ali" → "Ahmed-Ali"; "محمد علي" → "mhmd-aly". ASCII only, so the
 *  name survives every mail client and file system. */
export function fileSlug(value: string): string {
    const latin = String(value ?? '')
        .replace(/[\u0600-\u06FF]/g, (ch) => ARABIC_LATIN[ch] ?? '')
        .normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
    return latin.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
}

/** Invoice-{BillToName}-{InvoiceNumber}.pdf — e.g. Invoice-Ahmed-Ali-INV-202611-4821.pdf. */
export function invoiceFileName(inv: Pick<InvoiceRecord, 'customer_name' | 'invoice_number' | 'documentTitle'>, ext: 'pdf' | 'png' = 'pdf'): string {
    const kind = fileSlug(inv.documentTitle || 'Invoice') || 'Invoice';
    const parts = [kind.charAt(0).toUpperCase() + kind.slice(1).toLowerCase(), fileSlug(inv.customer_name || ''), fileSlug(inv.invoice_number || '')]
        .filter(Boolean);
    return `${parts.join('-')}.${ext}`;
}

const num = (v: unknown): number => {
    const n = Number(v ?? 0);
    return Number.isFinite(n) ? n : 0;
};

const text = (v: unknown): string => (typeof v === 'string' ? v.trim() : v == null ? '' : String(v).trim());

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * The amount the card / payment link fee is charged on: the fare plus any additional charge, less
 * the discount. Never negative.
 */
export function taxableBase(parts: {
    subtotal?: number | string | null;
    extra_charges?: number | string | null;
    discount_amount?: number | string | null;
}): number {
    return Math.max(num(parts.subtotal) + num(parts.extra_charges) - num(parts.discount_amount), 0);
}

/**
 * The total an invoice should charge, from its parts.
 *
 * Exported so the admin form can show the same figure it is about to save,
 * and so the form and the document can never disagree about the arithmetic.
 */
export function computeInvoiceTotal(parts: {
    subtotal?: number | string | null;
    extra_charges?: number | string | null;
    tax_amount?: number | string | null;
    discount_amount?: number | string | null;
}): number {
    // A discount larger than the fare should read as nothing to pay, never as
    // a negative amount the customer might think is owed back to them.
    return round2(taxableBase(parts) + num(parts.tax_amount));
}

/** The card / payment link fee from a percentage rate on an amount, rounded to 2 decimals, for the form's live recalculation. */
export function taxFromRate(base: number | string | null | undefined, rate: number | string | null | undefined): number {
    return round2((num(base) * num(rate)) / 100);
}

/**
 * Turns a stored invoice into everything the four renderers need.
 *
 * Every optional field follows the same rule: present it when it was
 * recorded, leave the line out entirely when it was not. Nothing here
 * invents a default, a zero or a placeholder — an invoice raised before
 * migration 007 is simply a shorter document, not a document full of
 * blanks. The one deliberate exception is the card / payment link fee,
 * which an invoice always states, as "Card / payment link fee (0%) SAR 0.00"
 * for cash and bank transfer (owner, 23 Dec 2026; it was the VAT row).
 */
export function buildInvoiceDocument(inv: InvoiceRecord): InvoiceDocument {
    const currency = toCurrencyCode(inv.currency);
    const money = (v: number | string | null | undefined) => formatMoney(num(v), currency);
    const isQuote = /quot/i.test(inv.documentTitle || '');

    // ── Money ────────────────────────────────────────────────────────
    const fare = num(inv.subtotal ?? inv.total_amount);
    const extra = num(inv.extra_charges);
    const tax = num(inv.tax_amount);
    const rate = num(inv.tax_rate);
    const discount = num(inv.discount_amount);
    // Trust the stored total: it is what the customer was told to pay, and
    // the four invoices raised before the parts existed have only this.
    const total = num(inv.total_amount);
    const paid = num(inv.paid_amount);
    const balance = Math.max(round2(total - paid), 0);
    const settled = (inv.status || '') === 'paid' || (total > 0 && paid >= total);

    // ── Dates ────────────────────────────────────────────────────────
    const issuedOn = displayDate(inv.invoice_date ?? inv.created_at, '');
    const dueOn = displayDate(inv.due_date, '');

    const metaCells: MetaCell[] = [];
    if (issuedOn) metaCells.push({ label: 'Issued', value: issuedOn });
    if (dueOn && !settled && !isQuote) metaCells.push({ label: 'Payment due', value: dueOn });
    if (!isQuote && (dueOn || paid > 0 || total > 0)) {
        metaCells.push(settled
            ? { label: 'Amount paid', value: money(total), strong: true }
            : { label: 'Amount due', value: money(balance), strong: true });
    }

    // ── Bill to ──────────────────────────────────────────────────────
    // Email is optional for a customer, and an address is rarer still; the
    // block closes up around whatever is missing.
    const billToLines = [text(inv.customer_phone), text(inv.customer_email), text(inv.billing_address)]
        .filter(Boolean);

    // ── Trip ─────────────────────────────────────────────────────────
    const whenOf = (d?: string | null, t?: string | null) =>
        [displayDate(d, ''), displayTime(t, '')].filter(Boolean).join(', ');

    const outboundWhen = whenOf(inv.travel_date, inv.travel_time);
    const isReturn = inv.trip_type === 'return';
    const returnWhen = isReturn ? whenOf(inv.return_date, inv.return_time) : '';

    const passengers = inv.passengers_count == null || inv.passengers_count === ''
        ? null : num(inv.passengers_count);
    const luggage = inv.luggage_count == null || inv.luggage_count === ''
        ? null : num(inv.luggage_count);

    const tripType = tripTypeOnDocument(inv.trip_type);
    const tripDetails: DetailRow[] = [];
    if (tripType) tripDetails.push({ label: 'Trip type', value: tripType });
    if (text(inv.vehicle_type)) tripDetails.push({ label: 'Vehicle', value: text(inv.vehicle_type) });
    if (passengers !== null) tripDetails.push({ label: 'Passengers', value: String(passengers) });
    if (luggage !== null) tripDetails.push({ label: 'Luggage', value: `${luggage} ${luggage === 1 ? 'bag' : 'bags'}` });

    const pickupRows: DetailRow[] = [
        ...(outboundWhen ? [{ label: 'Pickup date & time', value: outboundWhen }] : []),
        ...tripDetails,
    ];
    const dropoffRows: DetailRow[] = isReturn
        ? [{ label: 'Return date & time', value: returnWhen || 'To be confirmed' }]
        : [];

    // ── The billed lines ─────────────────────────────────────────────
    const service = serviceLabel(inv.service_type) || 'Transportation Service';
    const lineDescription = isReturn ? `${service} (round trip)` : service;
    const ref = text(inv.booking_number);
    const lineAmount = money(fare);
    const items: ItemRow[] = [{
        description: lineDescription,
        reference: ref ? `Booking Ref: ${ref}` : '',
        quantity: '1',
        price: lineAmount,
        total: lineAmount,
    }];
    if (extra > 0) {
        const label = text(inv.extra_charges_label) || 'Additional charges';
        items.push({ description: label, reference: '', quantity: '1', price: money(extra), total: money(extra) });
    }

    // ── Totals: Subtotal → Discount → Card / payment link fee → Total amount → Paid → Balance due
    const totalRows: TotalRow[] = [{ label: 'Subtotal', value: money(fare + extra), kind: 'line' }];
    if (discount > 0) totalRows.push({ label: 'Discount', value: `−${money(discount)}`, kind: 'credit' });
    // An invoice always states the fee (0 for cash); a quotation only when there is some.
    if (!isQuote || tax > 0) {
        const label = rate > 0 || tax === 0 ? `${CARD_FEE_LABEL} (${Number(rate.toFixed(2))}%)` : CARD_FEE_LABEL;
        totalRows.push({ label, value: money(tax), kind: 'line' });
    }
    totalRows.push({ label: 'Total amount', value: money(total), kind: 'total' });
    if (!isQuote) {
        totalRows.push({ label: 'Paid', value: paid > 0 ? `−${money(paid)}` : money(0), kind: 'paid' });
        if (!settled && balance > 0) totalRows.push({ label: 'Balance due', value: money(balance), kind: 'balance' });
    }

    // ── Notes ────────────────────────────────────────────────────────
    const notes: NoteBlockData[] = [];
    if (text(inv.adminNote)) notes.push({ label: 'A note from our team', text: text(inv.adminNote), tone: 'accent' });
    if (text(inv.notes)) notes.push({ label: inv.notesLabel || 'Notes', text: text(inv.notes), tone: 'plain' });
    if (text(inv.payment_notes)) notes.push({ label: 'Payment details', text: text(inv.payment_notes), tone: 'plain' });

    // ── Payment status sentence ──────────────────────────────────────
    // One sentence per payment state, so a customer always reads what to do
    // next.
    const method = paymentMethodLabel(inv.payment_method);
    const by = method ? ` by ${method.toLowerCase()}` : '';
    const todayIso = new Date().toISOString().slice(0, 10);
    const overdue = !settled && !isQuote && !!inv.due_date && String(inv.due_date).slice(0, 10) < todayIso;
    const footerNote = isQuote
        ? ''
        : settled
            ? `Paid in full${by}. No further action needed.`
            : overdue
                ? `Balance due: ${money(balance)}, overdue since ${dueOn}. Please settle${by} as soon as possible.`
                : paid > 0
                    ? `Balance due: ${money(balance)}${dueOn ? ` by ${dueOn}` : ''}. ${money(paid)} received${by}.`
                    : `Balance due: ${money(balance)}${dueOn ? ` by ${dueOn}` : ''}${method ? `, payable${by}` : ''}.`;
    // No-break spaces inside the number, so a line wrap never splits it.
    const contactLine = `Questions about this ${isQuote ? 'quotation' : 'invoice'}? Message us on WhatsApp ${PHONE_DISPLAY.replace(/ /g, '\u00A0')} or email ${EMAIL}.`;

    const statusValue = inv.status || 'unpaid';
    const badge: InvoiceDocument['badge'] = settled
        ? { value: 'paid', label: 'Paid' }
        : overdue
            ? { value: 'overdue', label: 'Overdue' }
            : statusValue === 'partially_paid' || paid > 0
                ? { value: 'partially_paid', label: 'Partially Paid' }
                : { value: 'unpaid', label: 'Unpaid' };

    return {
        title: (inv.documentTitle || 'Invoice').toUpperCase(),
        number: text(inv.invoice_number),
        isQuote,
        statusValue,
        statusLabel: invoiceStatusLabel(inv.status),
        currency,
        metaCells,
        billToName: text(inv.customer_name) || '—',
        billToLines,
        billToCompany: isQuote ? null : companyBillTo(inv.company_details),
        pickup: text(inv.pickup_location) || '—',
        dropoff: text(inv.dropoff_location) || '—',
        outboundWhen,
        returnWhen,
        tripDetails,
        pickupRows,
        dropoffRows,
        lineDescription,
        lineReference: ref ? `Booking Ref: ${ref}` : '',
        lineAmount,
        items,
        totalRows,
        notes,
        settled,
        dueOn,
        footerNote,
        contactLine,
        paymentMethod: method,
        footerLines: [footerNote, contactLine].filter(Boolean),
        thanks: {
            title: isQuote ? `Thank you for choosing ${COMPANY_NAME}` : `Thank you for travelling with ${COMPANY_NAME}`,
            line: isQuote ? 'Reply on WhatsApp or by email to confirm this price.' : 'We wish you a safe journey and hope to see you again.',
        },
        terms: 'Terms: prices are per vehicle, not per seat. Cancellations as per the terms and conditions on our website.',
        website: WEBSITE,
        signature: COMPANY_NAME,
        badge,
        headline: settled
            ? { label: 'Amount Paid', value: money(total) }
            : { label: isQuote ? 'Quoted Total' : 'Total Due', value: money(isQuote ? total : balance) },
    };
}

/** The shared document model for an export. */
export function exportDocument(inv: InvoiceExportData): InvoiceDocument {
    return buildInvoiceDocument({ ...inv, booking_number: inv.booking_number ?? inv.bookingNumber ?? null });
}
