'use client';
import { useState, useEffect, useCallback, useRef, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';
import { Search, RefreshCw, ChevronDown, X, Download, Trash, CheckSquare, Square, FileText, MessageCircle, AlertTriangle, Eye, Edit, FilePlus, ChevronLeft, ChevronRight, Calendar, Mail, Share2, Clock, CreditCard, PhoneOff, Send } from 'lucide-react';
import { format, isWithinInterval, startOfDay, endOfDay, addDays, parseISO } from 'date-fns';
import { displayDate, displayTime, toTimeInputValue, toStorableTime } from '@/lib/datetime';
import { formatMoney, CURRENCY_CODES, toCurrencyCode } from '@/lib/currency';
import { serviceLabel } from '@/lib/serviceLabels';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';
import { useFeedback } from '@/components/admin/AdminFeedback';
import Tooltip from '@/components/admin/Tooltip';
import { bookingMessage, canWhatsApp, toWhatsAppNumber, waLinkTo } from '@/lib/whatsapp';
import { quoteRef, quoteTotal, quoteSummary, latestQuote, bookingQuoteState, QUOTE_STATE_LABEL, QUOTE_STATE_STYLE, type QuoteRecord } from '@/lib/quotes';
import InvoiceForm, { invoiceFormFromBooking, invoiceFormToRow, migration015Hint, rememberCompanyOnCustomer, type InvoiceFormValues } from '@/components/admin/InvoiceForm';
import { buildInvoiceDocument } from '@/lib/invoiceDocument';
import InvoiceDocumentView from '@/components/admin/InvoiceDocumentView';
import PasteBookingBox from '@/components/admin/PasteBookingBox';
import NationalityInput from '@/components/admin/NationalityInput';
import { useFormGuard } from '@/components/admin/useFormGuard';
import FormDraftBanner from '@/components/admin/FormDraftBanner';
import ReturnTripFields from '@/components/admin/ReturnTripFields';
import { returnTripColumns, returnWhen, isReturnTrip } from '@/lib/returnTrip';
import WhatsAppSharedTag, { stampWhatsAppShared, whatsAppSharedAt } from '@/components/admin/WhatsAppSharedTag';
import { downloadInvoicePdf } from '@/lib/invoicePng';
import { invoicePdfAttachment, type PdfAttachment } from '@/lib/invoiceAttachment';
import Link from 'next/link';

/** The fields the quote composer reads off a booking row. The rest of this
 * page still works with the raw Supabase record, which assigns in freely. */
/** '' from an empty form field means "no email on file", not an address.
 *  Stored as null so every reader — the invoice, the send guards, the
 *  exports — tests one thing rather than two (see migration 006). */
const emailOrNull = (value: unknown): string | null => {
    const addr = typeof value === 'string' ? value.trim() : '';
    return addr || null;
};

interface BookingRow {
    id: string;
    customer_name?: string | null;
    customer_email?: string | null;
    customer_phone?: string | null;
    pickup_location?: string | null;
    dropoff_location?: string | null;
    travel_date?: string | null;
    travel_time?: string | null;
    trip_type?: string | null;
    return_date?: string | null;
    return_time?: string | null;
    passengers_count?: number | string | null;
    car_type?: string | null;
    special_notes?: string | null;
    quote_amount?: number | string | null;
    currency?: string | null;
    quotes?: QuoteRecord[] | null;
}

// 'past': a pending booking whose trip date went by without being confirmed
// or completed (migration 012, 20 Nov 2026). Setting it sends nothing.
const STATUS_OPTIONS = ['all', 'pending', 'confirmed', 'completed', 'cancelled', 'past'];
const PAYMENT_OPTIONS = ['all', 'paid', 'unpaid', 'partially_paid'];

/** The New Booking form when it opens. */
const emptyNewBooking = () => ({
    customer_name: '', customer_phone: '', customer_email: '', nationality: '', service_type: '',
    pickup_location: '', dropoff_location: '', travel_date: '', travel_time: '',
    trip_type: 'one-way', return_date: '', return_time: '', passengers_count: 1,
    quote_amount: '', special_notes: '', car_type: '', status: 'pending', currency: 'SAR',
});

/**
 * The nationality column for an insert or update. Admin-only (never on
 * public pages, in GA4 or on invoices). Until migration 015 adds the
 * column, writing it would fail the whole save, so it is only sent when
 * there is a value or the column is known to exist (`known`: the row
 * came back with it) — which also lets an existing value be cleared.
 */
function nationalityColumn(b: { nationality?: unknown }, known: boolean): { nationality?: string | null } {
    const v = typeof b.nationality === 'string' ? b.nationality.trim().slice(0, 60) : '';
    if (v) return { nationality: v };
    return known ? { nationality: null } : {};
}

function BookingsPageInner() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    
    // Filters & Search
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [paymentFilter, setPaymentFilter] = useState('all');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');
    const [showCalendar, setShowCalendar] = useState(false);
    
    // Sorting & Pagination
    const [sortConfig, setSortConfig] = useState({ key: 'created_at', direction: 'desc' });
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(25);
    
    // Bulk actions
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    
    // Modals & Dropdowns
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [dropdownPos, setDropdownPos] = useState({ top: 0, right: 0 });
    const [editModal, setEditModal] = useState<any | null>(null);
    const [notesModal, setNotesModal] = useState<any | null>(null);
    const [viewModal, setViewModal] = useState<any | null>(null);
    const [invoiceModal, setInvoiceModal] = useState<any | null>(null);
    // The booking an invoice is being raised for, and the form's values.
    // Raising an invoice used to be a single click with everything
    // defaulted; the admin now fills this in first.
    const [invoiceFormBooking, setInvoiceFormBooking] = useState<any | null>(null);
    const [invoiceForm, setInvoiceForm] = useState<InvoiceFormValues | null>(null);
    const [savingInvoice, setSavingInvoice] = useState(false);
    const [newBookingModal, setNewBookingModal] = useState(false);
    // Fields auto-fill wrote and the admin has not edited since (highlighted,
    // and updated by a later paste without asking), and the ones the last
    // paste just changed (flashed briefly).
    const [nbFilled, setNbFilled] = useState<Set<string>>(new Set());
    const [nbFlash, setNbFlash] = useState<Set<string>>(new Set());
    const flashTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const [newBooking, setNewBooking] = useState<any>(emptyNewBooking);
    const [notes, setNotes] = useState('');
    const [savingEdit, setSavingEdit] = useState(false);
    const [busyId, setBusyId] = useState<string | null>(null);
    const [whatsAppModal, setWhatsAppModal] = useState<any | null>(null);
    const [whatsAppText, setWhatsAppText] = useState('');

    const { allowed } = useAdminAuth();
    const { showToast, confirm } = useFeedback();
    
    const supabase = createClient();

    const fetchBookings = useCallback(async () => {
        setLoading(true);
        // We join with invoices to get payment status
        const { data, error } = await supabase
            .from('bookings')
            .select('*, booking_number, invoices(id, status, invoice_number, total_amount, paid_amount), quotes(*)')
            .order('created_at', { ascending: false });
        if (!error && data) {
            setBookings(data);
        }
        setLoading(false);
    }, [supabase]);

    useEffect(() => { fetchBookings(); }, [fetchBookings]);

    // Close menus on an outside click.
    //
    // This listener sits on `document`. So does React's own delegated
    // listener, because the App Router hydrates <html>/<body> and therefore
    // uses `document` as the React root container. stopPropagation() inside a
    // React handler stops propagation to the *next* node — it cannot stop a
    // sibling listener on the same node (only stopImmediatePropagation can).
    // The trigger buttons relied on stopPropagation, so every click opened a
    // menu and closed it again within the same event: the date-range picker
    // and the row Actions menu could never be opened at all. Hit-test the DOM
    // instead of trusting propagation.
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            if (target && typeof target.closest === 'function' && target.closest('[data-menu-root]')) return;
            setOpenDropdown(null);
            setShowCalendar(false);
        };
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') { setOpenDropdown(null); setShowCalendar(false); }
        };
        document.addEventListener('click', handler);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('click', handler);
            document.removeEventListener('keydown', onKey);
        };
    }, []);

    // The Actions menu is position:fixed, so it would drift away from its row
    // as soon as the page scrolls. Close it instead of letting it float.
    useEffect(() => {
        if (!openDropdown) return;
        const close = () => setOpenDropdown(null);
        window.addEventListener('scroll', close, true);
        window.addEventListener('resize', close);
        return () => {
            window.removeEventListener('scroll', close, true);
            window.removeEventListener('resize', close);
        };
    }, [openDropdown]);

    // Derived properties for bookings (to simplify filtering/sorting)
    const processedBookings = useMemo(() => {
        return bookings.map(b => {
            const invoice = b.invoices && b.invoices.length > 0 ? b.invoices[0] : null;
            return {
                ...b,
                payment_status: invoice ? invoice.status : 'no_invoice',
                invoice_number: invoice ? invoice.invoice_number : null,
                invoice_id: invoice ? invoice.id : null,
                is_upcoming: b.travel_date && new Date(b.travel_date) >= new Date() && new Date(b.travel_date) <= addDays(new Date(), 1)
            };
        });
    }, [bookings]);

    // Filtering
    const filteredBookings = useMemo(() => {
        let result = processedBookings;
        if (statusFilter !== 'all') result = result.filter(b => b.status === statusFilter);
        if (paymentFilter !== 'all') result = result.filter(b => b.payment_status === paymentFilter);
        if (dateFrom || dateTo) {
            result = result.filter(b => {
                if (!b.travel_date) return false;
                const d = startOfDay(parseISO(b.travel_date));
                if (dateFrom && d < startOfDay(parseISO(dateFrom))) return false;
                if (dateTo && d > endOfDay(parseISO(dateTo))) return false;
                return true;
            });
        }
        if (search) {
            const s = search.toLowerCase();
            result = result.filter(b =>
                b.customer_name?.toLowerCase().includes(s) ||
                b.customer_phone?.includes(s) ||
                b.customer_email?.toLowerCase().includes(s) ||
                b.pickup_location?.toLowerCase().includes(s) ||
                b.dropoff_location?.toLowerCase().includes(s) ||
                b.id?.toLowerCase().includes(s) ||
                b.booking_number?.toLowerCase().includes(s) ||
                (b.service_type || '').toLowerCase().includes(s)
            );
        }
        result.sort((a, b) => {
            let valA = a[sortConfig.key], valB = b[sortConfig.key];
            if (sortConfig.key === 'customer') { valA = a.customer_name; valB = b.customer_name; }
            if (sortConfig.key === 'date') { valA = a.travel_date; valB = b.travel_date; }
            if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
            if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
        return result;
    }, [processedBookings, search, statusFilter, paymentFilter, dateFrom, dateTo, sortConfig]);

    // Pagination
    const paginatedBookings = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filteredBookings.slice(start, start + pageSize);
    }, [filteredBookings, page, pageSize]);

    const handleSort = (key: string) => {
        setSortConfig(prev => ({
            key,
            direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
        }));
    };

    const handleSelectAll = () => {
        if (selectedIds.size === paginatedBookings.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(paginatedBookings.map(b => b.id)));
        }
    };

    const handleSelectOne = (id: string) => {
        const next = new Set(selectedIds);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setSelectedIds(next);
    };

    // Writes a real row to audit_logs via the service-role API route (so it
    // works regardless of RLS on that table) — feeds the Dashboard's Recent
    // Activity widget, which previously read a table nothing ever wrote to.
    // Fire-and-forget: a logging hiccup should never block the real action.
    const logActivity = useCallback((entityType: string, entityId: string | null, action: string, description: string) => {
        fetch('/api/admin/audit-log', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ entityType, entityId, action, description }),
        }).catch(() => { /* non-critical */ });
    }, []);

    // Raising a quote used to jump to /admin/quotes/new, which lost the
    // place in the booking list. It now happens in this modal and the
    // result lands in the booking's own Quote column.
    const [quoteModal, setQuoteModal] = useState<BookingRow | null>(null);
    const [quoteForm, setQuoteForm] = useState({ price: '', currency: 'SAR', admin_note: '' });
    const [quoteBusy, setQuoteBusy] = useState<'' | 'shared' | 'sent'>('');
    // Which booking the quote form / WhatsApp text were last seeded for: the
    // close guard starts once they are, so the seeding is not "a change".
    const [quoteSeeded, setQuoteSeeded] = useState<BookingRow | null>(null);
    const [whatsAppSeeded, setWhatsAppSeeded] = useState<typeof whatsAppModal>(null);

    useEffect(() => {
        if (!quoteModal) return;
        const existing = latestQuote(quoteModal.quotes);
        setQuoteForm({
            price: existing ? String(quoteTotal(existing)) : (quoteModal.quote_amount ? String(quoteModal.quote_amount) : ''),
            currency: toCurrencyCode(existing?.currency ?? quoteModal.currency ?? 'SAR'),
            admin_note: existing?.admin_note ?? '',
        });
        setQuoteSeeded(quoteModal);
    }, [quoteModal]);

    // Opening the WhatsApp composer seeds it with a factual summary of the
    // booking, which the admin can rewrite before anything is sent.
    useEffect(() => {
        if (!whatsAppModal) return;
        setWhatsAppText(bookingMessage(whatsAppModal));
        setWhatsAppSeeded(whatsAppModal);
    }, [whatsAppModal]);

    const sendWhatsApp = () => {
        if (!whatsAppModal) return;
        const link = waLinkTo(whatsAppModal.customer_phone, whatsAppText);
        if (!link) {
            showToast('error', 'This customer has no usable phone number on file.');
            return;
        }
        window.open(link, '_blank', 'noopener,noreferrer');
        logActivity('booking', whatsAppModal.id, 'whatsapp_opened', `WhatsApp message drafted to ${whatsAppModal.customer_name}`);
        // Item 8: the row shows a "Shared" tag from now on.
        stampWhatsAppShared(supabase, 'bookings', whatsAppModal.id).then((at) => { if (at) fetchBookings(); });
        setWhatsAppModal(null);
    };

    /**
     * Writes the quote for this booking and records how the customer got it.
     *
     *   'shared' — the price is handed over directly (WhatsApp opens with
     *              the quote text). Status stays 'draft'; shared_at is
     *              stamped, which is what the Quote column reads as "Shared".
     *   'sent'   — the real quote_sent email goes out first, exactly as the
     *              Quotes page does it, and the status only becomes 'sent'
     *              once Resend has accepted it.
     *
     * An existing quote for the booking is updated rather than duplicated,
     * so one booking keeps one quote unless it is raised from elsewhere.
     */
    const saveQuote = async (how: 'shared' | 'sent') => {
        if (!quoteModal) return;
        const price = parseFloat(quoteForm.price);
        if (!Number.isFinite(price) || price <= 0) {
            showToast('error', 'Enter the quote price first.');
            return;
        }

        const b = quoteModal;
        const existing = latestQuote(b.quotes);
        setQuoteBusy(how);
        const quoteId = existing?.id ?? crypto.randomUUID();

        const payload: QuoteRecord = {
            customer_name: b.customer_name,
            customer_email: b.customer_email,
            customer_phone: b.customer_phone,
            pickup_location: b.pickup_location,
            dropoff_location: b.dropoff_location,
            travel_date: b.travel_date || null,
            travel_time: toStorableTime(b.travel_time),
            ...returnTripColumns(b, false),
            passengers_count: Number(b.passengers_count) || 1,
            vehicle_type: b.car_type || null,
            total_amount: price,
            admin_override_amount: null,
            currency: toCurrencyCode(quoteForm.currency),
            notes: b.special_notes || null,
            admin_note: quoteForm.admin_note.trim() || null,
            booking_id: b.id,
            status: existing?.status === 'sent' && how === 'shared' ? 'sent' : 'draft',
        };

        try {
            if (how === 'sent') {
                if (!b.customer_email) throw new Error('This booking has no email address on file.');
                // Email first: "Sent" must mean the customer received it.
                const res = await fetch('/api/emails/send', {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ type: 'quote_sent', quoteData: { ...payload, id: quoteId } }),
                });
                if (!res.ok) {
                    const e = await res.json().catch(() => ({}));
                    // Say what actually failed. The catch below reports
                    // "Could not save the quote", which is wrong and
                    // misleading here: nothing has been written yet, the
                    // send is what failed. 401 in particular means the admin
                    // session has lapsed, which is fixed by signing in again
                    // — not something to retry blindly.
                    const detail = e.error
                        || (res.status === 401
                            ? 'your admin session has expired — sign out and back in, then try again'
                            : `the email service returned HTTP ${res.status}`);
                    throw new Error(`Email not sent — ${detail}. The quote has not been saved.`);
                }
                payload.status = 'sent';
            } else {
                payload.shared_at = new Date().toISOString();
            }

            const { data: saved, error } = existing
                ? await supabase.from('quotes').update(payload).eq('id', existing.id).select().single()
                : await supabase.from('quotes').insert({ ...payload, id: quoteId }).select().single();
            if (error) throw new Error(error.message);

            // The booking's own fare follows the quote, so the Billing
            // column and the quote can't disagree.
            await supabase.from('bookings').update({ quote_amount: price, currency: payload.currency }).eq('id', b.id);

            logActivity('booking', b.id, how === 'sent' ? 'quote_sent' : 'quote_shared',
                `Quote ${quoteRef(saved)} ${how === 'sent' ? 'emailed to' : 'shared with'} ${b.customer_name}`);

            if (how === 'shared') {
                const link = waLinkTo(b.customer_phone, quoteSummary(saved));
                if (link) {
                    window.open(link, '_blank', 'noopener,noreferrer');
                    await stampWhatsAppShared(supabase, 'quotes', saved.id);
                }
                showToast('success', link
                    ? 'Quote saved and WhatsApp opened with the details.'
                    : 'Quote saved. This customer has no usable phone number, so WhatsApp could not be opened.');
            } else {
                showToast('success', `Quote emailed to ${b.customer_email}.`);
            }

            quoteGuard.markSaved();
            setQuoteModal(null);
            fetchBookings();
        } catch (err) {
            // The send step already describes itself ("Email not sent — …"),
            // so don't prefix it with a save failure that didn't happen.
            const message = err instanceof Error ? err.message : String(err);
            showToast('error', message.startsWith('Email not sent')
                ? message
                : 'Could not save the quote: ' + message);
        } finally {
            setQuoteBusy('');
        }
    };

    const deleteBooking = async (b: any) => {
        setOpenDropdown(null);
        const ok = await confirm({
            title: 'Delete this booking?',
            body: `${b.customer_name || 'This booking'} (${b.booking_number || b.id.slice(0, 8).toUpperCase()}) will be permanently removed. Any invoice already issued against it is kept. This cannot be undone.`,
            confirmLabel: 'Delete permanently',
        });
        if (!ok) return;
        setBusyId(b.id);
        const { error } = await supabase.from('bookings').delete().eq('id', b.id);
        setBusyId(null);
        if (error) {
            // A Supervisor or Manager reaching this point means they bypassed
            // the UI; the database policy is what actually refuses them.
            showToast('error', 'Failed to delete booking: ' + error.message);
            return;
        }
        logActivity('booking', b.id, 'deleted', `Booking ${b.booking_number || b.id} deleted`);
        showToast('success', 'Booking deleted.');
        fetchBookings();
    };

    // Actions
    const updateStatus = async (id: string, newStatus: string) => {
        if (newStatus === 'cancelled') {
            const ok = await confirm({
                title: 'Cancel this booking?',
                body: 'The booking will be marked cancelled. It stays in the list and can be set back to another status later.',
                confirmLabel: 'Cancel booking',
            });
            if (!ok) return;
        }

        const target = bookings.find(b => b.id === id);
        setBusyId(id);
        const { error } = await supabase.from('bookings').update({ status: newStatus }).eq('id', id);
        setBusyId(null);
        if (error) { showToast('error', 'Failed to update status: ' + error.message); return; }
        logActivity('booking', id, 'status_changed', `${target?.customer_name ?? 'Booking'} marked ${newStatus}`);
        showToast('success', `Booking marked ${newStatus}.`);

        if (newStatus === 'confirmed') {
            // Same shape as the 'completed' branch below: a customer with no
            // address is a normal case, not a failure to report as one.
            if (!target?.customer_email) {
                showToast('info', 'Booking confirmed. No email on file, so no confirmation was emailed — you can still send it on WhatsApp.');
            } else {
                const res = await fetch('/api/emails/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'booking_confirmed', bookingId: id }) });
                if (!res.ok) {
                    const j = await res.json().catch(() => ({}));
                    showToast('error', 'Booking confirmed, but the confirmation email failed to send: ' + (j.error || 'unknown error'));
                }
            }
        }
        if (newStatus === 'completed') {
            // Marking a trip complete used to send nothing. The completion
            // email is also what triggers the Trustpilot invitation (it
            // carries the review link and is blind-copied to Trustpilot),
            // so it goes out here rather than being a manual step.
            if (target?.customer_email) {
                // Item 10: attach the invoice if this booking has one. Built
                // here, by the same generator as Download PDF; if it cannot
                // be built the email still goes, without the invoice line.
                let attachment: PdfAttachment | null = null;
                const { data: inv } = await supabase.from('invoices').select('*').eq('booking_id', id).order('created_at', { ascending: true }).limit(1).maybeSingle();
                if (inv) attachment = await invoicePdfAttachment(inv).catch(() => null);
                const res = await fetch('/api/emails/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type: 'booking_completed', bookingId: id, attachment }) });
                if (res.ok) {
                    logActivity('booking', id, 'review_request_sent', `Thank-you and review request emailed to ${target.customer_name ?? 'the customer'}`);
                    showToast('success', attachment ? 'Thank-you email sent with the review link and the invoice PDF attached.' : 'Thank-you email with the review link sent.');
                } else {
                    const j = await res.json().catch(() => ({}));
                    showToast('error', 'Booking completed, but the thank-you email failed to send: ' + (j.error || 'unknown error'));
                }
            } else {
                showToast('info', 'Booking completed. No email on file, so no review request was sent — you can still send it on WhatsApp.');
            }

            const b = bookings.find(b => b.id === id);
            if (b && (!b.invoices || b.invoices.length === 0)) {
                const wantsInvoice = await confirm({
                    title: 'Generate an invoice?',
                    body: 'This booking is now complete and has no invoice yet. Create one now?',
                    confirmLabel: 'Generate invoice',
                });
                if (wantsInvoice) generateInvoice(b);
            }
        }
        setOpenDropdown(null); fetchBookings();
    };

    const duplicateTrip = async (b: any) => {
        const { error } = await supabase.from('bookings').insert({ customer_name: b.customer_name, customer_email: emailOrNull(b.customer_email), customer_phone: b.customer_phone, customer_id: b.customer_id, service_type: b.service_type, pickup_location: b.pickup_location, dropoff_location: b.dropoff_location, pickup_location_type: b.pickup_location_type, dropoff_location_type: b.dropoff_location_type, travel_date: b.travel_date, travel_time: b.travel_time, ...returnTripColumns(b, false), passengers_count: b.passengers_count, special_notes: b.special_notes, status: 'pending', quote_amount: b.quote_amount, currency: toCurrencyCode(b.currency), car_type: b.car_type, vehicle_slug: b.vehicle_slug });
        if (error) { showToast('error', 'Failed to duplicate trip: ' + error.message); return; }
        logActivity('booking', null, 'duplicated', `Trip duplicated for ${b.customer_name}`);
        showToast('success', 'Trip duplicated.'); setOpenDropdown(null); fetchBookings();
    };

    const addTag = async (id: string, tag: string) => {
        const b = bookings.find(b => b.id === id);
        const cur = b?.tags || [];
        const next = cur.includes(tag) ? cur.filter((t: string) => t !== tag) : [...cur, tag];
        await supabase.from('bookings').update({ tags: next }).eq('id', id);
        setOpenDropdown(null); fetchBookings();
    };

    /**
     * Opens the invoice an existing booking already has, or the form for
     * raising a new one.
     *
     * This used to insert an invoice outright with every value defaulted:
     * no payment method, no part payment, no surcharge or discount, no
     * return leg and no note — columns that existed on the table with
     * nothing able to set them. The admin now fills the details in first
     * (see components/admin/InvoiceForm.tsx), prefilled from the booking so
     * the common case is still a couple of clicks.
     */
    const generateInvoice = async (b: any) => {
        setOpenDropdown(null);
        // Already invoiced — show what was issued rather than offering to
        // issue it twice.
        // The list can be stale (another admin, another tab), so the
        // database is asked by booking id as well as by the row's pointer.
        const { data: existing } = b.invoice_id
            ? await supabase.from('invoices').select('*').eq('id', b.invoice_id).maybeSingle()
            : await supabase.from('invoices').select('*').eq('booking_id', b.id).order('created_at', { ascending: true }).limit(1).maybeSingle();
        if (existing) { setInvoiceModal({ ...existing, invoice_db_id: existing.id }); return; }
        // A company customer's billing details pre-fill the next invoice.
        let customer: Record<string, unknown> | null = null;
        if (b.customer_id) {
            const { data } = await supabase.from('customers').select('*').eq('id', b.customer_id).maybeSingle();
            customer = data ?? null;
        }
        setInvoiceFormBooking(b);
        setInvoiceForm(invoiceFormFromBooking(b, customer));
    };

    /** Writes the invoice the form describes. */
    const saveGeneratedInvoice = async () => {
        if (!invoiceForm || !invoiceFormBooking) return;
        const b = invoiceFormBooking;
        if (!invoiceForm.customer_name.trim()) {
            showToast('error', 'The invoice needs a customer name.');
            return;
        }
        setSavingInvoice(true);
        // Item 1: one invoice per booking. Checked again at the moment of
        // saving, and enforced by the database once migration 010 has run.
        const { data: already } = await supabase.from('invoices').select('*').eq('booking_id', b.id).limit(1).maybeSingle();
        if (already) {
            setSavingInvoice(false);
            setInvoiceFormBooking(null);
            setInvoiceForm(null);
            showToast('info', `This booking already has invoice ${already.invoice_number} — showing it instead of creating a second one.`);
            setInvoiceModal({ ...already, invoice_db_id: already.id });
            fetchBookings();
            return;
        }
        const invNum = `INV-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
        const { data: invData, error } = await supabase
            .from('invoices')
            .insert({
                ...invoiceFormToRow(invoiceForm),
                invoice_number: invNum,
                booking_id: b.id,
                // Denormalised so the invoice can print its reference without
                // a join, and keeps it if the booking is ever removed.
                booking_number: b.booking_number ?? null,
            })
            .select()
            .single();
        setSavingInvoice(false);

        if (error || !invData) {
            // 23505: the one-invoice-per-booking index refused a duplicate
            // that slipped past the check above (two admins at once).
            if (error?.code === '23505') {
                showToast('info', 'Another invoice was just created for this booking — showing it.');
                setInvoiceFormBooking(null);
                setInvoiceForm(null);
                fetchBookings();
                generateInvoice({ ...b, invoice_id: null });
                return;
            }
            showToast('error', migration015Hint(error) || 'Failed to create invoice: ' + (error?.message || 'unknown error'));
            return;
        }
        await rememberCompanyOnCustomer(supabase, { customerId: b.customer_id, phone: invoiceForm.customer_phone }, invoiceForm);
        // Keep the booking's own invoice_id pointer in sync so future
        // lookups (and the "already invoiced" branch above) find it without
        // relying on the invoices.booking_id back-reference alone.
        await supabase.from('bookings').update({ invoice_id: invData.id }).eq('id', b.id);
        logActivity('invoice', invData.id, 'created', `Invoice ${invNum} generated for ${invoiceForm.customer_name}`);
        invoiceFormGuard.markSaved();
        setInvoiceFormBooking(null);
        setInvoiceForm(null);
        await fetchBookings();
        showToast('success', `Invoice ${invNum} created.`);
        setInvoiceModal({ ...invData, invoice_db_id: invData.id });
    };

    const sendEmail = async (type: 'booking_confirmed' | 'invoice', payload: any) => {
        if (!emailOrNull(payload?.customer_email)) {
            showToast('error', 'This customer has no email address on file. Share it on WhatsApp instead.');
            setOpenDropdown(null);
            return;
        }
        try {
            // Item 18: the invoice PDF goes with the email — the same file as Download PDF.
            const attachment = type === 'invoice' ? await invoicePdfAttachment(payload).catch(() => null) : null;
            if (type === 'invoice' && !attachment) showToast('info', 'The PDF could not be built in this browser — sending the email without the attachment.');
            const body = type === 'invoice' ? { type, invoiceData: payload, attachment } : { type, bookingData: payload };
            const res = await fetch('/api/emails/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
            const json = await res.json();
            if (!res.ok) {
                showToast('error', 'Failed to send: ' + (json.error || 'unknown error'));
                return;
            }
            logActivity('booking', payload.id || payload.booking_id || null, 'email_sent', `${type === 'invoice' ? 'Invoice' : 'Confirmation'} email sent to ${payload.customer_email || 'customer'}`);
            showToast('success', 'Message sent to the customer.');
        } catch (err: any) {
            showToast('error', 'Failed to send: ' + (err?.message || 'unknown error'));
        } finally {
            setOpenDropdown(null);
        }
    };

    /**
     * Re-sends the customer's automatic "we received your booking" email —
     * for a mistyped address the admin has since corrected, or one that
     * failed (the admin email and a push say when it does). In the booking's
     * own language; the server reads every detail from the saved row.
     */
    const resendReceived = async (b: { id: string; customer_email?: string | null; service_type?: string | null }) => {
        setOpenDropdown(null);
        if (!emailOrNull(b?.customer_email)) {
            showToast('error', 'This customer has no email address on file. Share it on WhatsApp instead.');
            return;
        }
        try {
            const type = b.service_type === 'destination-enquiry' ? 'destination_enquiry' : 'new_booking';
            const res = await fetch('/api/emails/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, bookingId: b.id }) });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) {
                showToast('error', 'Not sent: ' + (json.error || `HTTP ${res.status}`));
                return;
            }
            logActivity('booking', b.id, 'email_sent', `Booking-received email re-sent to ${b.customer_email}`);
            showToast('success', 'Booking-received email sent to the customer.');
        } catch (err: unknown) {
            showToast('error', 'Not sent: ' + (err instanceof Error ? err.message : 'unknown error'));
        }
    };

    const saveNotes = async () => {
        if (!notesModal) return;
        const { error } = await supabase.from('bookings').update({ internal_notes: notes }).eq('id', notesModal.id);
        if (error) { showToast('error', 'Failed to save notes: ' + error.message); return; }
        showToast('success', 'Notes saved.');
        notesGuard.markSaved();
        setNotesModal(null); fetchBookings();
    };

    const saveEdit = async () => {
        if (!editModal) return;
        // The same NOT NULL columns apply on update: clearing the date or
        // time in the form would otherwise fail at the database with an
        // opaque message.
        const storableTime = toStorableTime(editModal.travel_time);
        const requiredNow: [unknown, string][] = [
            [String(editModal.customer_name ?? '').trim(), 'customer name'],
            [String(editModal.customer_phone ?? '').trim(), 'phone number'],
            [String(editModal.service_type ?? '').trim(), 'service type'],
            [String(editModal.pickup_location ?? '').trim(), 'pickup location'],
            [String(editModal.dropoff_location ?? '').trim(), 'drop-off location'],
            [String(editModal.travel_date ?? '').trim(), 'travel date'],
            [storableTime, 'travel time'],
        ];
        const blank = requiredNow.filter(([value]) => !value).map(([, label]) => label);
        if (blank.length) {
            showToast('error', `These cannot be left empty: ${blank.join(', ')}.`);
            return;
        }

        const previousStatus = bookings.find(b => b.id === editModal.id)?.status;
        const nextStatus = STATUS_OPTIONS.includes(editModal.status) && editModal.status !== 'all'
            ? editModal.status
            : previousStatus;

        setSavingEdit(true);
        const { error } = await supabase.from('bookings').update({
            customer_name: editModal.customer_name,
            customer_phone: editModal.customer_phone,
            customer_email: emailOrNull(editModal.customer_email),
            service_type: editModal.service_type,
            pickup_location: editModal.pickup_location,
            dropoff_location: editModal.dropoff_location,
            travel_date: editModal.travel_date,
            travel_time: storableTime,
            ...returnTripColumns(editModal, 'trip_type' in editModal),
            passengers_count: parseInt(editModal.passengers_count) || 1,
            quote_amount: parseFloat(editModal.quote_amount) || null,
            currency: toCurrencyCode(editModal.currency),
            status: nextStatus,
            internal_notes: editModal.internal_notes,
            // Only written once the column exists (the row came back with
            // it, migration 015) or when one was entered.
            ...nationalityColumn(editModal, 'nationality' in editModal),
        }).eq('id', editModal.id);
        setSavingEdit(false);
        if (error) { showToast('error', migration015Hint(error) || 'Failed to save changes: ' + error.message); return; }
        editGuard.markSaved();
        logActivity('booking', editModal.id, 'updated', `Booking details updated for ${editModal.customer_name}`);
        if (nextStatus && nextStatus !== previousStatus) {
            logActivity('booking', editModal.id, 'status_changed', `${editModal.customer_name} marked ${nextStatus}`);
        }
        showToast('success', 'Booking updated.');
        setEditModal(null); fetchBookings();
        if (searchParams.get('edit')) router.replace('/admin/bookings');
    };

    /** One edit to the New Booking form, by hand: the field stops counting
     *  as auto-filled, so a later paste asks before replacing it. */
    const editNewBooking = (key: string, value: unknown) => {
        setNewBooking((prev: any) => ({ ...prev, [key]: value }));
        setNbFilled((prev) => { if (!prev.has(key)) return prev; const n = new Set(prev); n.delete(key); return n; });
    };
    /** Auto-fill wrote these: kept as auto-filled, and flashed for a moment. */
    const onAutofill = (next: Record<string, unknown>, updated: string[]) => {
        setNewBooking(next);
        setNbFilled((prev) => new Set([...prev, ...updated]));
        setNbFlash(new Set(updated));
        if (flashTimer.current) clearTimeout(flashTimer.current);
        flashTimer.current = setTimeout(() => setNbFlash(new Set()), 2400);
    };
    /** Light gold behind a value auto-fill wrote, until the admin edits it;
     *  a gold ring on the ones the last paste just changed. */
    const filledStyle = (key: string): React.CSSProperties => ({
        ...(nbFilled.has(key) ? { background: 'var(--adm-gold-tint)', borderColor: 'var(--adm-gold)' } : {}),
        ...(nbFlash.has(key) ? { boxShadow: '0 0 0 3px var(--adm-gold)', transition: 'box-shadow .3s' } : {}),
    });
    const resetNewBooking = () => {
        setNewBooking(emptyNewBooking());
        setNbFilled(new Set());
        setNbFlash(new Set());
    };

    const createBooking = async () => {
        // Every one of these is NOT NULL in the bookings table with no
        // default, so a missing value used to surface as a raw Postgres
        // error ("null value in column ... violates not-null constraint").
        // Name the field that is actually missing instead.
        const REQUIRED: [string, string][] = [
            ['customer_name', 'customer name'],
            ['customer_phone', 'phone number'],
            ['service_type', 'service type'],
            ['pickup_location', 'pickup location'],
            ['dropoff_location', 'drop-off location'],
            ['travel_date', 'travel date'],
            ['travel_time', 'travel time'],
        ];
        const missing = REQUIRED.filter(([key]) => !String(newBooking[key] ?? '').trim()).map(([, label]) => label);
        if (missing.length) {
            showToast('error', `Still needed: ${missing.join(', ')}.`);
            return;
        }
        // Create/update the customer record too — same pipeline the public
        // booking form uses, so a booking created from the admin panel
        // shows up on the Customers page exactly like a public one does.
        const custRes = await fetch('/api/customers/upsert', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: newBooking.customer_name, email: newBooking.customer_email, phone: newBooking.customer_phone }),
        });
        const custJson = await custRes.json();
        if (!custRes.ok) { showToast('error', 'Error saving customer: ' + custJson.error); return; }

        // The return columns go through returnTripColumns, so a one-way
        // booking saves even before migration 013 has run.
        const { trip_type, return_date, return_time, nationality, ...newBookingRest } = newBooking;
        const { error } = await supabase.from('bookings').insert({
            ...newBookingRest,
            ...nationalityColumn({ nationality }, false),
            ...returnTripColumns({ trip_type, return_date, return_time }, false),
            customer_email: emailOrNull(newBooking.customer_email),
            customer_id: custJson.customerId,
            passengers_count: parseInt(newBooking.passengers_count) || 1,
            quote_amount: parseFloat(newBooking.quote_amount) || null,
            travel_time: toStorableTime(newBooking.travel_time),
            currency: toCurrencyCode(newBooking.currency),
        });
        if (!error) {
            newGuard.markSaved();
            setNewBookingModal(false);
            resetNewBooking();
            logActivity('booking', null, 'created', `Booking created for ${newBooking.customer_name} (admin panel)`);
            fetchBookings();
            showToast('success', 'Booking created.');
        } else { showToast('error', migration015Hint(error) || 'Error creating booking: ' + error.message); }
    };

    // Deep-linked actions from outside this page — the Dashboard's Recent
    // Bookings table used to link straight to /admin/bookings/[id] and
    // /admin/invoices/new, neither of which exists, so both links 404'd
    // (Admin Portal audit). They now link back here with ?edit=<id> /
    // ?invoice=<id>, and this effect opens the same real modals a user
    // would reach by clicking the row actions directly — no parallel page,
    // no dead route.
    useEffect(() => {
        if (loading || bookings.length === 0) return;
        const editId = searchParams.get('edit');
        const invoiceId = searchParams.get('invoice');
        const viewId = searchParams.get('view');
        if (editId) {
            const b = bookings.find((x) => x.id === editId);
            if (b) setEditModal(b);
        }
        if (invoiceId) {
            const b = bookings.find((x) => x.id === invoiceId);
            if (b) generateInvoice(b);
        }
        // ?view=<id> — the notification system's "View Booking" action
        // (NotificationBell.tsx / NotificationToast.tsx) links here so a
        // click always opens the real booking it refers to, not a generic
        // dashboard link (Admin Portal audit §5).
        if (viewId) {
            // The derived row (payment status, invoice number), as the
            // list's own View button passes — the raw row has no
            // payment_status, and the details modal crashed reading it.
            const b = processedBookings.find((x) => x.id === viewId);
            if (b) setViewModal(b);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [loading, bookings]);

    // ?new=1 (Dashboard's "New Booking" quick action) opens the modal
    // immediately — it doesn't need existing bookings loaded first.
    useEffect(() => {
        if (searchParams.get('new')) setNewBookingModal(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Bulk Actions
    const handleBulkDelete = async () => {
        const ok = await confirm({
            title: `Delete ${selectedIds.size} booking${selectedIds.size === 1 ? '' : 's'}?`,
            body: 'This permanently removes the booking records. Any invoices already issued against them are kept. This cannot be undone.',
            confirmLabel: 'Delete permanently',
        });
        if (!ok) return;
        const ids = Array.from(selectedIds);
        const { error } = await supabase.from('bookings').delete().in('id', ids);
        if (error) { showToast('error', 'Failed to delete: ' + error.message); return; }
        logActivity('booking', null, 'deleted', `${ids.length} booking(s) deleted`);
        showToast('success', `${ids.length} booking${ids.length === 1 ? '' : 's'} deleted.`);
        setSelectedIds(new Set());
        fetchBookings();
    };

    const handleBulkStatus = async (status: string) => {
        const ok = await confirm({
            title: `Mark ${selectedIds.size} booking${selectedIds.size === 1 ? '' : 's'} as ${status}?`,
            body: 'The status change applies to every selected booking.',
            confirmLabel: `Mark ${status}`,
        });
        if (!ok) return;
        const ids = Array.from(selectedIds);
        const { error } = await supabase.from('bookings').update({ status }).in('id', ids);
        if (error) { showToast('error', 'Failed to update: ' + error.message); return; }
        logActivity('booking', null, 'status_changed', `${ids.length} booking(s) marked ${status}`);
        showToast('success', `${ids.length} booking${ids.length === 1 ? '' : 's'} marked ${status}.`);
        setSelectedIds(new Set());
        fetchBookings();
    };

    // Marking an invoice paid also credits the linked customer's lifetime
    // spend (Admin Portal audit §10 — total_spent previously never updated
    // anywhere, so it sat at 0 for every customer regardless of history).
    const markInvoicePaid = async (b: any) => {
        const { data: inv } = await supabase.from('invoices').select('id, total_amount').eq('booking_id', b.id).single();
        const { error } = await supabase.from('invoices').update({ status: 'paid', paid_amount: inv?.total_amount ?? b.quote_amount ?? 0 }).eq('booking_id', b.id);
        if (error) { showToast('error', 'Failed to mark invoice paid: ' + error.message); setOpenDropdown(null); return; }
        if (b.customer_id) {
            const { data: cust } = await supabase.from('customers').select('total_spent').eq('id', b.customer_id).single();
            if (cust) {
                await supabase.from('customers').update({ total_spent: Number(cust.total_spent || 0) + Number(inv?.total_amount ?? b.quote_amount ?? 0) }).eq('id', b.customer_id);
            }
        }
        logActivity('invoice', inv?.id ?? null, 'paid', `Invoice for ${b.customer_name} marked paid`);
        showToast('success', 'Invoice marked paid.');
        setOpenDropdown(null);
        fetchBookings();
    };

    const exportCSV = (dataToExport: any[]) => {
        const headers = ['ID', 'Customer', 'Phone', 'Pickup', 'Dropoff', 'Date', 'Time', 'Service', 'Status', 'Payment Status', 'Quote Amount'];
        const csvRows = [headers.join(',')];
        
        dataToExport.forEach(b => {
            const values = [
                b.id, `"${b.customer_name}"`, `"${b.customer_phone}"`, `"${b.pickup_location}"`, `"${b.dropoff_location}"`,
                b.travel_date, `"${displayTime(b.travel_time, '')}"`, `"${serviceLabel(b.service_type)}"`, b.status, b.payment_status, b.quote_amount || 0
            ];
            csvRows.push(values.join(','));
        });
        
        const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `bookings_export_${format(new Date(), 'yyyyMMdd_HHmm')}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    // UI Helpers
    const statusClass = (s: string) => ({ pending: 'badge-pending', confirmed: 'badge-confirmed', completed: 'badge-completed', cancelled: 'badge-cancelled', past: 'badge-past' } as Record<string, string>)[s] ?? 'badge-pending';
    
    const paymentStatusColor = (s: string) => ({ paid: 'var(--adm-success)', unpaid: 'var(--adm-danger)', partially_paid: 'var(--adm-warning)', no_invoice: 'var(--adm-faint)' } as Record<string, string>)[s] ?? 'var(--adm-faint)';

    const counts = STATUS_OPTIONS.reduce((acc, s) => { acc[s] = s === 'all' ? processedBookings.length : processedBookings.filter(b => b.status === s).length; return acc; }, {} as Record<string, number>);

    // Item 9: no form closes by accident. Back, Esc, the X, Cancel and the
    // backdrop all go through requestClose ("Discard changes?" when edited);
    // Enter moves to the next field; Ctrl+Enter saves; drafts are kept.
    const closeEdit = () => {
        setEditModal(null);
        if (searchParams.get('edit')) router.replace('/admin/bookings');
    };
    const closeInvoiceForm = () => { setInvoiceFormBooking(null); setInvoiceForm(null); };
    const newGuard = useFormGuard({
        open: newBookingModal, value: newBooking,
        onClose: () => { setNewBookingModal(false); resetNewBooking(); },
        onSubmit: () => { void createBooking(); },
        draftKey: 'booking-new', onRestore: (d) => { setNewBooking(d); setNbFilled(new Set()); },
    });
    const editGuard = useFormGuard({
        open: !!editModal, value: editModal, onClose: closeEdit,
        onSubmit: () => { void saveEdit(); },
        draftKey: editModal ? `booking-edit:${editModal.id}` : null, onRestore: (d) => setEditModal(d),
        busy: savingEdit,
    });
    const notesGuard = useFormGuard({
        open: !!notesModal, value: notes, onClose: () => setNotesModal(null),
        onSubmit: () => { void saveNotes(); },
        draftKey: notesModal ? `booking-notes:${notesModal.id}` : null, onRestore: (d) => setNotes(d),
    });
    const quoteGuard = useFormGuard({
        open: !!quoteModal && quoteSeeded === quoteModal, value: quoteForm, onClose: () => setQuoteModal(null),
        draftKey: quoteModal ? `booking-quote:${quoteModal.id}` : null, onRestore: (d) => setQuoteForm(d),
        busy: !!quoteBusy,
    });
    const whatsAppGuard = useFormGuard({
        open: !!whatsAppModal && whatsAppSeeded === whatsAppModal, value: whatsAppText, onClose: () => setWhatsAppModal(null),
        onSubmit: sendWhatsApp,
    });
    const invoiceFormGuard = useFormGuard({
        open: !!(invoiceFormBooking && invoiceForm), value: invoiceForm, onClose: closeInvoiceForm,
        onSubmit: () => { void saveGeneratedInvoice(); },
        draftKey: invoiceFormBooking ? `invoice-new:${invoiceFormBooking.id}` : null,
        onRestore: (d) => { if (d) setInvoiceForm(d); },
        busy: savingInvoice,
    });
    // Read-only: nothing to lose, but Back should still close them.
    const viewGuard = useFormGuard({ open: !!viewModal, value: null, onClose: () => setViewModal(null) });
    const invoicePreviewGuard = useFormGuard({ open: !!invoiceModal, value: null, onClose: () => setInvoiceModal(null) });

    return (
        <div style={{ paddingBottom: '4rem' }}>
            {/* ── View Details Modal (Deep View) ── */}
            {viewModal && (
                <div className="adm-modal-backdrop" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={(e) => { if (e.target === e.currentTarget) viewGuard.requestClose(); }}>
                    <div className="adm-modal-sheet" style={{ background: 'var(--adm-surface)', borderRadius: 16, width: '100%', maxWidth: 700, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
                        <div style={{ background: '#fff', padding: '1.5rem 2rem', borderBottom: '1px solid var(--adm-line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--adm-navy)' }}>Booking Details</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--adm-muted)', marginTop: 4, fontFamily: 'monospace' }}>ID: {viewModal.id}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <span className={statusClass(viewModal.status)}>{viewModal.status.toUpperCase()}</span>
                                <button onClick={viewGuard.requestClose} aria-label="Close" className="adm-touch" style={{ background: 'var(--adm-tint)', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', color: 'var(--adm-muted)' }}><X size={18} /></button>
                            </div>
                        </div>
                        <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div className="adm-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={{ background: '#fff', padding: '1.25rem', borderRadius: 12, border: '1px solid var(--adm-line)' }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', marginBottom: '1rem' }}>Customer Info</div>
                                    <div style={{ fontWeight: 700, color: 'var(--adm-ink)', fontSize: '1.1rem' }}>{viewModal.customer_name}</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--adm-text)', marginTop: 8 }}>📞 {viewModal.customer_phone}</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--adm-text)', marginTop: 4 }}>✉️ {viewModal.customer_email || 'No email provided'}</div>
                                    {/* Admin-only (migration 015). */}
                                    <div style={{ fontSize: '0.85rem', color: 'var(--adm-text)', marginTop: 8 }} data-testid="view-nationality">
                                        <span style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Nationality </span>
                                        <span style={{ fontWeight: 600 }}>{viewModal.nationality || '—'}</span>
                                    </div>
                                </div>
                                <div style={{ background: '#fff', padding: '1.25rem', borderRadius: 12, border: '1px solid var(--adm-line)' }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', marginBottom: '1rem' }}>Trip Summary</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--adm-text)' }}><span style={{ color: 'var(--adm-success)', fontWeight: 700 }}>↑</span> {viewModal.pickup_location}</div>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--adm-text)', marginTop: 8 }}><span style={{ color: 'var(--adm-danger)', fontWeight: 700 }}>↓</span> {viewModal.dropoff_location}</div>
                                    <div style={{ display: 'flex', gap: '1rem', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--adm-tint)' }}>
                                        <div><div style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Date</div><div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{viewModal.travel_date ? format(new Date(viewModal.travel_date), 'dd MMM yyyy') : 'TBD'}</div></div>
                                        <div><div style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Time</div><div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{displayTime(viewModal.travel_time, 'TBD')}</div></div>
                                        <div><div style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Pax</div><div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{viewModal.passengers_count}</div></div>
                                    </div>
                                    <div style={{ marginTop: 10, fontSize: '0.85rem' }}>
                                        <span style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Trip type </span>
                                        <span style={{ fontWeight: 600 }}>{isReturnTrip(viewModal) ? `Return · ${returnWhen(viewModal)}` : 'One-way'}</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div style={{ background: '#fff', padding: '1.25rem', borderRadius: 12, border: '1px solid var(--adm-line)' }}>
                                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', marginBottom: '1rem' }}>Billing & Service</div>
                                <div className="adm-grid-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                                    <div><div style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Service Type</div><div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{serviceLabel(viewModal.service_type) || 'N/A'}</div></div>
                                    <div><div style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Quote Amount</div><div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--adm-navy)' }}>{formatMoney(viewModal.quote_amount, viewModal.currency)}</div></div>
                                    <div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Payment Status</div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: paymentStatusColor(viewModal.payment_status), textTransform: 'capitalize' }}>{String(viewModal.payment_status ?? 'no_invoice').replace('_', ' ')}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.7rem', color: 'var(--adm-faint)' }}>Invoice ID</div>
                                        <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{viewModal.invoice_number || 'None'}</div>
                                    </div>
                                </div>
                            </div>

                            <div style={{ background: '#fff', padding: '1.25rem', borderRadius: 12, border: '1px solid var(--adm-line)' }}>
                                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', marginBottom: '1rem' }}>Notes & Special Requests</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--adm-text)', background: 'var(--adm-warning-tint)', padding: '1rem', borderRadius: 8, borderLeft: '4px solid var(--adm-warning)', marginBottom: '1rem' }}>
                                    <strong>Customer Notes:</strong><br/>{viewModal.special_notes || 'No special notes provided by customer.'}
                                </div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--adm-text)', background: 'var(--adm-surface)', padding: '1rem', borderRadius: 8, borderLeft: '4px solid var(--adm-info)' }}>
                                    <strong>Internal Admin Notes:</strong><br/>{viewModal.internal_notes || 'No internal notes added.'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Edit Modal ── */}
            {editModal && (
                <div className="adm-modal-backdrop" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={(e) => { if (e.target === e.currentTarget) editGuard.requestClose(); }}>
                    <div className="adm-modal-sheet" style={{ background: '#fff', borderRadius: 16, padding: 'clamp(1rem, 4vw, 2rem)', width: '100%', maxWidth: 600, maxHeight: '90vh', overflowY: 'auto' }} {...editGuard.rootProps}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--adm-navy)' }}>Edit Booking</div>
                            <button onClick={editGuard.requestClose} aria-label="Close" className="adm-touch" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--adm-faint)' }}><X size={20} /></button>
                        </div>
                        <FormDraftBanner guard={editGuard} />
                        <div className="adm-grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {[
                                { key: 'customer_name', label: 'Customer Name', span: true },
                                { key: 'customer_phone', label: 'Phone' },
                                { key: 'customer_email', label: 'Email' },
                                { key: 'service_type', label: 'Service Type' },
                                { key: 'pickup_location', label: 'Pickup Location', span: true },
                                { key: 'dropoff_location', label: 'Dropoff Location', span: true },
                                { key: 'travel_date', label: 'Date', type: 'date' },
                                { key: 'travel_time', label: 'Time', type: 'time' },
                                { key: 'passengers_count', label: 'Passengers', type: 'number' },
                                { key: 'quote_amount', label: 'Quote Amount', type: 'number' },
                            ].map(f => (
                                <div key={f.key} style={{ gridColumn: f.span ? '1/-1' : 'auto' }}>
                                    <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 4 }}>{f.label}</label>
                                    <input
                                        type={f.type || 'text'}
                                        /* A Postgres `time` column hands back "04:00:00", which an
                                           <input type="time"> rejects outright: the field rendered
                                           blank, and saving then wiped the booking's real time. */
                                        value={f.type === 'time' ? toTimeInputValue(editModal[f.key]) : (editModal[f.key] ?? '')}
                                        onChange={e => setEditModal({ ...editModal, [f.key]: e.target.value })}
                                        className="admin-search-input"
                                        style={{ width: '100%', boxSizing: 'border-box', minHeight: 44 }}
                                        disabled={!allowed('bookings.edit')}
                                        inputMode={f.type === 'number' ? 'decimal' : f.key === 'customer_phone' ? 'tel' : f.key === 'customer_email' ? 'email' : undefined}
                                    />
                                </div>
                            ))}

                            <div>
                                <label htmlFor="edit-nationality" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 4 }}>Nationality <span style={{ fontWeight: 400 }}>(optional, admin only)</span></label>
                                <NationalityInput id="edit-nationality" value={editModal.nationality} onChange={(v) => setEditModal({ ...editModal, nationality: v })} />
                            </div>

                            {/* Currency travels with the amount, so a Dubai or Kuwait job is
                                never silently reported as riyals. */}
                            <div>
                                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 4 }}>Currency</label>
                                <select
                                    value={toCurrencyCode(editModal.currency)}
                                    onChange={e => setEditModal({ ...editModal, currency: e.target.value })}
                                    className="admin-search-input"
                                    style={{ width: '100%', boxSizing: 'border-box' }}
                                    disabled={!allowed('bookings.edit')}
                                >
                                    {CURRENCY_CODES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>

                            <ReturnTripFields
                                value={editModal}
                                onChange={(k, v) => setEditModal({ ...editModal, [k]: v })}
                                minDate={editModal.travel_date}
                                disabled={!allowed('bookings.edit')}
                                labelStyle={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 4 }}
                                inputStyle={{ width: '100%', boxSizing: 'border-box' }}
                            />

                            {/* Status was previously only reachable through the row Actions
                                menu, which was itself unusable. */}
                            <div>
                                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 4 }}>Status</label>
                                <select
                                    value={editModal.status || 'pending'}
                                    onChange={e => setEditModal({ ...editModal, status: e.target.value })}
                                    className="admin-search-input"
                                    style={{ width: '100%', boxSizing: 'border-box' }}
                                    disabled={!allowed('bookings.status')}
                                >
                                    {STATUS_OPTIONS.filter(o => o !== 'all').map(o => (
                                        <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1)}</option>
                                    ))}
                                </select>
                            </div>
                            <div style={{ gridColumn: '1/-1' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 4 }}>Internal Notes (admin only)</label>
                                <textarea value={editModal.internal_notes || ''} onChange={e => setEditModal({ ...editModal, internal_notes: e.target.value })} rows={3} className="admin-search-input" style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit' }} />
                            </div>
                        </div>
                        <div className="adm-sticky-actions" style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem', justifyContent: 'flex-end' }}>
                            <button onClick={editGuard.requestClose} className="admin-btn-secondary">Cancel</button>
                            <button onClick={saveEdit} className="admin-btn-primary" disabled={savingEdit || !allowed('bookings.edit')}>
                                {savingEdit ? 'Saving…' : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Notes Modal ── */}
            {notesModal && (
                <div className="adm-modal-backdrop" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={(e) => { if (e.target === e.currentTarget) notesGuard.requestClose(); }}>
                    <div className="adm-modal-sheet" style={{ background: '#fff', borderRadius: 16, padding: 'clamp(1rem, 4vw, 2rem)', width: '100%', maxWidth: 460 }} {...notesGuard.rootProps}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <div style={{ fontWeight: 700, color: 'var(--adm-navy)' }}>Notes — {notesModal.customer_name}</div>
                            <button onClick={notesGuard.requestClose} aria-label="Close" className="adm-touch" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--adm-faint)' }}><X size={20} /></button>
                        </div>
                        <FormDraftBanner guard={notesGuard} />
                        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={6} className="admin-search-input" style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit' }} placeholder="Add internal notes (not visible to customer)..." />
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', justifyContent: 'flex-end' }}>
                            <button onClick={notesGuard.requestClose} className="admin-btn-secondary">Cancel</button>
                            <button onClick={saveNotes} className="admin-btn-primary">Save Notes</button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Header ── */}
            <div className="adm-page-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.75rem' }}>
                <div>
                    <h1 className="admin-page-title">Booking Management</h1>
                    <p className="admin-page-sub" style={{ margin: 0 }}>Full control over leads, bookings, and active trips.</p>
                </div>
                <div className="adm-page-actions" style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => exportCSV(filteredBookings)} className="admin-btn-secondary"><Download size={15} /> Export CSV</button>
                    <button onClick={fetchBookings} className="admin-btn-secondary"><RefreshCw size={15} /> Refresh</button>
                    {allowed('bookings.create') && (
                        <button onClick={() => setNewBookingModal(true)} className="admin-btn-primary"><FilePlus size={15} /> New Booking</button>
                    )}
                </div>
            </div>

            {/* Status tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                {STATUS_OPTIONS.map(s => (
                    <button key={s} onClick={() => { setStatusFilter(s); setPage(1); }} style={{ padding: '0.45rem 1rem', borderRadius: 9999, border: '1.5px solid', borderColor: statusFilter === s ? 'var(--adm-gold)' : 'var(--adm-line)', background: statusFilter === s ? 'var(--adm-gold-tint)' : '#fff', color: statusFilter === s ? 'var(--adm-gold-ink)' : 'var(--adm-muted)', fontWeight: statusFilter === s ? 700 : 500, fontSize: '0.8rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem', transition: 'all 0.2s' }}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                        <span style={{ background: statusFilter === s ? 'var(--adm-gold)' : 'var(--adm-tint)', color: statusFilter === s ? 'var(--adm-navy)' : 'var(--adm-muted)', borderRadius: 9999, padding: '0 0.4rem', fontSize: '0.72rem', fontWeight: 700 }}>{counts[s]}</span>
                    </button>
                ))}
            </div>

            {/* Advanced Filters & Search */}
            <div style={{ background: '#fff', padding: '1.25rem', borderRadius: 14, border: '1px solid var(--adm-line)', marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
                <div style={{ flex: '1 1 300px', position: 'relative' }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--adm-faint)' }} />
                    <input type="text" style={{ width: '100%', padding: '0.6rem 1rem 0.6rem 2.2rem', borderRadius: 8, border: '1px solid var(--adm-line-strong)', fontSize: '0.85rem', outline: 'none', boxSizing: 'border-box' }} placeholder="Search ID, name, phone, email, location..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
                </div>
                
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    {/* Calendar Date Range Filter */}
                    <div data-menu-root style={{ position: 'relative' }}>
                        <button
                            onClick={() => setShowCalendar(v => !v)}
                            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0.55rem 0.9rem', borderRadius: 8, border: `1.5px solid ${(dateFrom || dateTo) ? 'var(--adm-gold)' : 'var(--adm-line-strong)'}`, background: (dateFrom || dateTo) ? 'var(--adm-gold-tint)' : 'var(--adm-surface)', fontSize: '0.8rem', fontWeight: 600, color: (dateFrom || dateTo) ? 'var(--adm-gold-ink)' : 'var(--adm-text)', cursor: 'pointer', whiteSpace: 'nowrap' }}
                        >
                            <Calendar size={14} />
                            {dateFrom || dateTo ? `${dateFrom || '…'} → ${dateTo || '…'}` : 'Date Range'}
                            {(dateFrom || dateTo) && <span onClick={e => { e.stopPropagation(); setDateFrom(''); setDateTo(''); setPage(1); }} style={{ marginLeft: 4, color: 'var(--adm-danger)', fontWeight: 800, cursor: 'pointer' }}>×</span>}
                        </button>
                        {showCalendar && (
                            <div style={{ position: 'absolute', top: '110%', left: 0, background: '#fff', border: '1px solid var(--adm-line)', borderRadius: 12, boxShadow: '0 12px 40px rgba(0,0,0,0.12)', zIndex: 999, padding: '1rem', minWidth: 280 }}>
                                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.8px' }}>Filter by Travel Date</div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                                    <div>
                                        <label style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 4 }}>From</label>
                                        <input type="date" value={dateFrom} onChange={e => { setDateFrom(e.target.value); setPage(1); }} style={{ width: '100%', padding: '0.5rem', borderRadius: 8, border: '1px solid var(--adm-line-strong)', fontSize: '0.8rem', outline: 'none', boxSizing: 'border-box' }} />
                                    </div>
                                    <div>
                                        <label style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 4 }}>To</label>
                                        <input type="date" value={dateTo} onChange={e => { setDateTo(e.target.value); setPage(1); }} style={{ width: '100%', padding: '0.5rem', borderRadius: 8, border: '1px solid var(--adm-line-strong)', fontSize: '0.8rem', outline: 'none', boxSizing: 'border-box' }} />
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                                    {[{l:'Today',f:format(new Date(),'yyyy-MM-dd'),t:format(new Date(),'yyyy-MM-dd')},{l:'This Week',f:format(addDays(new Date(),-6),'yyyy-MM-dd'),t:format(new Date(),'yyyy-MM-dd')},{l:'This Month',f:format(new Date(new Date().getFullYear(),new Date().getMonth(),1),'yyyy-MM-dd'),t:format(new Date(new Date().getFullYear(),new Date().getMonth()+1,0),'yyyy-MM-dd')}].map(q => (
                                        <button key={q.l} onClick={() => { setDateFrom(q.f); setDateTo(q.t); setPage(1); }} style={{ flex:1, padding:'0.3rem 0.4rem', borderRadius:6, border:'1px solid var(--adm-line)', background:'var(--adm-surface)', fontSize:'0.7rem', fontWeight:600, color:'var(--adm-text)', cursor:'pointer' }}>{q.l}</button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <select value={paymentFilter} onChange={e => { setPaymentFilter(e.target.value); setPage(1); }} style={{ padding: '0.55rem 0.8rem', borderRadius: 8, border: '1px solid var(--adm-line-strong)', fontSize: '0.8rem', outline: 'none', background: 'var(--adm-surface)', color: 'var(--adm-text)', fontWeight: 500 }}>
                        <option value="all">Any Payment Status</option>
                        <option value="paid">Paid</option>
                        <option value="unpaid">Unpaid</option>
                        <option value="partially_paid">Partially Paid</option>
                        <option value="no_invoice">No Invoice</option>
                    </select>
                </div>
            </div>

            {/* Bulk Actions Bar */}
            {selectedIds.size > 0 && (
                <div style={{ background: 'var(--adm-info-tint)', padding: '0.75rem 1.25rem', borderRadius: 8, border: '1px solid var(--adm-info-line)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', animation: 'fadeIn 0.2s' }}>
                    <div style={{ fontWeight: 600, color: 'var(--adm-info-ink)', fontSize: '0.85rem' }}>
                        {selectedIds.size} bookings selected
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        {allowed('bookings.status') && (
                        <select onChange={(e) => { if (e.target.value) handleBulkStatus(e.target.value); e.target.value = ''; }} style={{ padding: '0.4rem 0.8rem', borderRadius: 6, border: '1px solid var(--adm-info-line)', fontSize: '0.75rem', outline: 'none' }}>
                            <option value="">Change Status...</option>
                            <option value="pending">Mark Pending</option>
                            <option value="confirmed">Mark Confirmed</option>
                            <option value="completed">Mark Completed</option>
                            <option value="cancelled">Mark Cancelled</option>
                            <option value="past">Mark Past</option>
                        </select>
                        )}
                        <button onClick={() => exportCSV(processedBookings.filter(b => selectedIds.has(b.id)))} className="admin-btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', background: '#fff', borderColor: 'var(--adm-info-line)', color: 'var(--adm-info-ink)' }}>Export Selected</button>
                        {allowed('bookings.delete') && (
                            <button onClick={handleBulkDelete} className="admin-btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem', background: 'var(--adm-danger-tint)', borderColor: 'var(--adm-danger-line)', color: 'var(--adm-danger-ink)' }}><Trash size={14} style={{ marginRight: 4 }}/> Delete</button>
                        )}
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="admin-table-wrap" style={{ position: 'relative' }}>
                <table className="admin-table adm-cards">
                    <thead style={{ position: 'sticky', top: 0, zIndex: 10, background: 'var(--adm-surface)' }}>
                        <tr>
                            <th style={{ width: 40, textAlign: 'center' }}>
                                <button onClick={handleSelectAll} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--adm-muted)' }}>
                                    {selectedIds.size === paginatedBookings.length && paginatedBookings.length > 0 ? <CheckSquare size={16} color="#2563EB" /> : <Square size={16} />}
                                </button>
                            </th>
                            <th onClick={() => handleSort('id')} style={{ cursor: 'pointer' }}>ID/Alerts {sortConfig.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
                            <th onClick={() => handleSort('customer')} style={{ cursor: 'pointer' }}>Customer {sortConfig.key === 'customer' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
                            <th>Trip</th>
                            <th onClick={() => handleSort('date')} style={{ cursor: 'pointer' }}>Date & Time {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
                            <th>Billing & Tags</th>
                            <th>Quote</th>
                            <th onClick={() => handleSort('status')} style={{ cursor: 'pointer' }}>Status {sortConfig.key === 'status' && (sortConfig.direction === 'asc' ? '↑' : '↓')}</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={9} style={{ padding: '4rem', textAlign: 'center', color: 'var(--adm-faint)' }}><RefreshCw className="animate-spin" style={{ margin: '0 auto', display: 'block', marginBottom: '1rem' }} /> Loading records...</td></tr>
                        ) : paginatedBookings.length > 0 ? paginatedBookings.map(b => (
                            <tr key={b.id} style={{ background: selectedIds.has(b.id) ? 'var(--adm-info-tint)' : 'transparent', transition: 'background 0.2s' }}>
                                <td data-cell="select" style={{ textAlign: 'center' }}>
                                    <button onClick={() => handleSelectOne(b.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--adm-muted)' }}>
                                        {selectedIds.has(b.id) ? <CheckSquare size={16} color="#2563EB" /> : <Square size={16} />}
                                    </button>
                                </td>
                                <td data-label="Booking" data-cell="head">
                                    <div style={{ fontSize: '0.72rem', color: 'var(--adm-ink)', fontFamily: 'monospace', fontWeight: 700, letterSpacing: '0.5px' }}>{b.booking_number || b.id.substring(0,8).toUpperCase()}</div>
                                    <div style={{ display: 'flex', gap: '0.3rem', marginTop: 4, alignItems: 'center' }}>
                                        {b.status === 'pending' && (
                                            <Tooltip label="Pending" text="Booking requires confirmation — the customer has not been told it is confirmed yet.">
                                                <Clock size={13} color="#D97706" />
                                            </Tooltip>
                                        )}
                                        {b.is_upcoming && b.status !== 'completed' && b.status !== 'cancelled' && (
                                            <Tooltip label="Travelling soon" text="Pickup is within the next 24–48 hours.">
                                                <AlertTriangle size={13} color="#D97706" />
                                            </Tooltip>
                                        )}
                                        {b.payment_status === 'unpaid' && (
                                            <Tooltip label="Unpaid" text="Payment has not been received for this booking's invoice.">
                                                <CreditCard size={13} color="#DC2626" />
                                            </Tooltip>
                                        )}
                                        {b.payment_status === 'partially_paid' && (
                                            <Tooltip label="Partially paid" text="Some of the invoice total has been received, but a balance remains.">
                                                <CreditCard size={13} color="#D97706" />
                                            </Tooltip>
                                        )}
                                        {b.payment_status === 'no_invoice' && b.status === 'completed' && (
                                            <Tooltip label="Missing invoice" text="This trip is complete but no invoice has been generated yet.">
                                                <FileText size={13} color="#7A5C2E" />
                                            </Tooltip>
                                        )}
                                        {b.internal_notes && (
                                            <Tooltip label="Internal notes" text="An admin has added private notes to this booking. They are never shown to the customer.">
                                                <MessageCircle size={13} color="#2563EB" />
                                            </Tooltip>
                                        )}
                                        {!canWhatsApp(b.customer_phone) && (
                                            <Tooltip label="No usable phone number" text="The stored phone number cannot be dialled, so WhatsApp contact is unavailable for this booking.">
                                                <PhoneOff size={13} color="#6B7280" />
                                            </Tooltip>
                                        )}
                                    </div>
                                </td>
                                <td data-label="Customer">
                                    <div style={{ fontWeight: 700, color: 'var(--adm-ink)', fontSize: '0.85rem' }}>{b.customer_name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--adm-muted)' }}>{b.customer_phone}</div>
                                </td>
                                <td data-label="Trip" style={{ minWidth: 200 }}>
                                    <div style={{ fontSize: '0.8rem', lineHeight: 1.3, display: 'flex', alignItems: 'flex-start', gap: 4 }}><span style={{ color: 'var(--adm-success)', fontWeight: 700 }}>↑</span> <span>{b.pickup_location}</span></div>
                                    <div style={{ fontSize: '0.8rem', lineHeight: 1.3, display: 'flex', alignItems: 'flex-start', gap: 4, marginTop: 4 }}><span style={{ color: 'var(--adm-danger)', fontWeight: 700 }}>↓</span> <span>{b.dropoff_location}</span></div>
                                </td>
                                <td data-label="Date and time">
                                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--adm-text)' }}>{displayDate(b.travel_date)}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--adm-faint)', marginTop: 2 }}>{displayTime(b.travel_time)}</div>
                                    {isReturnTrip(b) && <div style={{ fontSize: '0.7rem', color: 'var(--adm-navy)', fontWeight: 700, marginTop: 4 }}>↩ Return {returnWhen(b)}</div>}
                                    <div style={{ fontSize: '0.7rem', color: 'var(--adm-info)', fontWeight: 600, marginTop: 4 }}>{serviceLabel(b.service_type)}</div>
                                </td>
                                <td data-label="Billing">
                                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--adm-navy)' }}>{formatMoney(b.quote_amount, b.currency)}</div>
                                    <div style={{ fontSize: '0.7rem', fontWeight: 700, color: paymentStatusColor(b.payment_status), textTransform: 'capitalize', marginTop: 2 }}>{b.payment_status.replace('_', ' ')}</div>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginTop: 6 }}>
                                        {(b.tags || []).map((tag: string) => (
                                            <span key={tag} style={{ fontSize: '0.6rem', background: 'var(--adm-tint)', color: 'var(--adm-text)', padding: '0.1rem 0.3rem', borderRadius: 4, fontWeight: 700 }}>{tag}</span>
                                        ))}
                                    </div>
                                </td>
                                <td data-label="Quote">
                                    {(() => {
                                        const q = latestQuote(b.quotes);
                                        const state = bookingQuoteState(q);
                                        const tone = QUOTE_STATE_STYLE[state];
                                        const sharedAt = whatsAppSharedAt(b, q as { shared_via_whatsapp_at?: string | null; shared_at?: string | null } | null);
                                        return (
                                            <>
                                                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: q ? 'var(--adm-navy)' : 'var(--adm-line-strong)' }}>
                                                    {q ? formatMoney(quoteTotal(q), q.currency) : '—'}
                                                </div>
                                                {/* "Shared" is said once, by the WhatsApp tag below. */}
                                                {!(state === 'shared' && sharedAt) && (
                                                    <span style={{ display: 'inline-block', marginTop: 4, fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase', padding: '0.15rem 0.45rem', borderRadius: 999, background: tone.bg, color: tone.fg }}>
                                                        {QUOTE_STATE_LABEL[state]}
                                                    </span>
                                                )}
                                                {sharedAt && <div><WhatsAppSharedTag at={sharedAt} /></div>}
                                                {/* Item 17: the invoice, one click away on the Invoices tab. */}
                                                {b.invoice_id && (
                                                    <div>
                                                        <Tooltip label={`Invoice ${b.invoice_number}`} text="Open it on the Invoices tab.">
                                                            <Link prefetch={false} href={`/admin/invoices?id=${encodeURIComponent(b.invoice_id)}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 4, fontSize: '0.66rem', fontWeight: 700, color: 'var(--adm-gold-ink)', background: 'var(--adm-gold-tint)', border: '1px solid var(--adm-line)', padding: '0.12rem 0.45rem', borderRadius: 999, textDecoration: 'none', fontFamily: 'monospace' }}>
                                                                <FileText size={11} /> {b.invoice_number}
                                                            </Link>
                                                        </Tooltip>
                                                    </div>
                                                )}
                                            </>
                                        );
                                    })()}
                                </td>
                                <td data-label="Status">
                                    <span className={statusClass(b.status)}>{b.status.charAt(0).toUpperCase() + b.status.slice(1)}</span>
                                </td>
                                <td data-cell="actions" style={{ textAlign: 'right' }}>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem', marginBottom: '0.4rem' }}>
                                        <Tooltip label="View booking" text="Open the full booking record, including internal notes.">
                                            <button onClick={() => setViewModal(b)} aria-label="View booking" style={{ background: 'var(--adm-tint)', border: 'none', padding: '0.3rem', borderRadius: 6, cursor: 'pointer', color: 'var(--adm-info)' }}><Eye size={14} /></button>
                                        </Tooltip>
                                        {allowed('bookings.edit') && (
                                            <Tooltip label="Edit booking" text="Change trip details, fare, currency or status.">
                                                <button onClick={() => setEditModal(b)} aria-label="Edit booking" style={{ background: 'var(--adm-tint)', border: 'none', padding: '0.3rem', borderRadius: 6, cursor: 'pointer', color: 'var(--adm-success)' }}><Edit size={14} /></button>
                                            </Tooltip>
                                        )}
                                        {allowed('comms.send') && canWhatsApp(b.customer_phone) && (
                                            <Tooltip label="WhatsApp customer" text="Open WhatsApp with a booking summary you can edit before sending.">
                                                <button onClick={() => setWhatsAppModal(b)} aria-label="WhatsApp customer" style={{ background: 'var(--adm-success-tint)', border: 'none', padding: '0.3rem', borderRadius: 6, cursor: 'pointer', color: 'var(--adm-success-ink)' }}><MessageCircle size={14} /></button>
                                            </Tooltip>
                                        )}
                                        {allowed('quotes.create') && (
                                            <Tooltip label="Quote this booking" text="Set the price and share it, without leaving this page. The Quote column shows the result.">
                                                <button
                                                    onClick={() => setQuoteModal(b)}
                                                    aria-label="Quote for this booking"
                                                    style={{ background: 'var(--adm-warning-tint)', border: 'none', padding: '0.3rem', borderRadius: 6, cursor: 'pointer', color: 'var(--adm-warning-ink)' }}
                                                >
                                                    <FileText size={14} />
                                                </button>
                                            </Tooltip>
                                        )}
                                        {allowed('invoices.create') && (b.status === 'confirmed' || b.status === 'completed') && (
                                            <Tooltip
                                                label={b.invoice_id ? 'View invoice' : 'Create invoice'}
                                                text={b.invoice_id ? `Open invoice ${b.invoice_number}.` : 'Raise the invoice now — no need to wait for the trip to be completed.'}
                                            >
                                                <button onClick={() => generateInvoice(b)} aria-label={b.invoice_id ? 'View invoice' : 'Create invoice'} style={{ background: 'var(--adm-gold-tint)', border: 'none', padding: '0.3rem', borderRadius: 6, cursor: 'pointer', color: 'var(--adm-gold-ink)' }}>
                                                    {b.invoice_id ? <FileText size={14} /> : <FilePlus size={14} />}
                                                </button>
                                            </Tooltip>
                                        )}
                                        {allowed('bookings.status') && b.status === 'confirmed' && (
                                            <Tooltip label="Mark completed" text="Marks the trip as finished and offers to raise an invoice.">
                                                <button onClick={() => updateStatus(b.id, 'completed')} aria-label="Mark completed" style={{ background: 'var(--adm-info-tint)', border: 'none', padding: '0.3rem', borderRadius: 6, cursor: 'pointer', color: 'var(--adm-info)' }}><CheckSquare size={14} /></button>
                                            </Tooltip>
                                        )}
                                    </div>
                                    
                                    <div data-menu-root style={{ position: 'relative', display: 'inline-block' }}>
                                        <button
                                            className="admin-btn-secondary"
                                            aria-haspopup="menu"
                                            aria-expanded={openDropdown === b.id}
                                            style={{ padding: '0.35rem 0.6rem', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap', marginLeft: 'auto' }}
                                            onClick={(e) => {
                                                const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                                // The menu is position:fixed, so these are viewport
                                                // coordinates — adding window.scrollY (as this did
                                                // before) pushed it below the fold on any scrolled
                                                // page, which is why Actions looked like it did
                                                // nothing. Flip it above the row when there isn't
                                                // room underneath.
                                                const MENU_H = 430;
                                                const openUp = rect.bottom + MENU_H > window.innerHeight && rect.top > MENU_H;
                                                setDropdownPos({
                                                    top: openUp ? Math.max(8, rect.top - MENU_H - 4) : rect.bottom + 4,
                                                    right: Math.max(8, window.innerWidth - rect.right),
                                                });
                                                setOpenDropdown(openDropdown === b.id ? null : b.id);
                                            }}
                                        >
                                            Actions <ChevronDown size={12} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                            <tr><td colSpan={9} style={{ padding: '4rem', textAlign: 'center', color: 'var(--adm-faint)' }}>
                                <Search size={32} style={{ opacity: 0.3, margin: '0 auto', marginBottom: '1rem', display: 'block' }} />
                                No bookings match your current filters and search.
                            </td></tr>
                        )}
                    </tbody>
                </table>

                {/* Pagination Controls */}
                {!loading && filteredBookings.length > 0 && (
                    <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--adm-line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fff', borderBottomLeftRadius: 14, borderBottomRightRadius: 14 }}>
                        <div style={{ fontSize: '0.8rem', color: 'var(--adm-muted)' }}>
                            Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, filteredBookings.length)} of {filteredBookings.length} bookings
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <select value={pageSize} onChange={e => { setPageSize(Number(e.target.value)); setPage(1); }} style={{ padding: '0.4rem', borderRadius: 6, border: '1px solid var(--adm-line)', fontSize: '0.75rem', outline: 'none' }}>
                                <option value={10}>10 per page</option>
                                <option value={25}>25 per page</option>
                                <option value={50}>50 per page</option>
                                <option value={100}>100 per page</option>
                            </select>
                            <div style={{ display: 'flex', gap: '0.3rem' }}>
                                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ padding: '0.4rem', borderRadius: 6, border: '1px solid var(--adm-line)', background: page === 1 ? 'var(--adm-surface)' : '#fff', color: page === 1 ? 'var(--adm-line-strong)' : 'var(--adm-text)', cursor: page === 1 ? 'not-allowed' : 'pointer' }}><ChevronLeft size={16} /></button>
                                <button onClick={() => setPage(p => Math.min(Math.ceil(filteredBookings.length / pageSize), p + 1))} disabled={page >= Math.ceil(filteredBookings.length / pageSize)} style={{ padding: '0.4rem', borderRadius: 6, border: '1px solid var(--adm-line)', background: page >= Math.ceil(filteredBookings.length / pageSize) ? 'var(--adm-surface)' : '#fff', color: page >= Math.ceil(filteredBookings.length / pageSize) ? 'var(--adm-line-strong)' : 'var(--adm-text)', cursor: page >= Math.ceil(filteredBookings.length / pageSize) ? 'not-allowed' : 'pointer' }}><ChevronRight size={16} /></button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ── Portal Dropdown (fixed, never clipped) ── */}
            {openDropdown && paginatedBookings.map(b => b.id === openDropdown ? (
                <div key={`dd-${b.id}`} data-menu-root role="menu" style={{ position: 'fixed', top: dropdownPos.top, right: dropdownPos.right, maxHeight: 'calc(100vh - 16px)', overflowY: 'auto', background: '#fff', border: '1px solid var(--adm-line)', borderRadius: 12, boxShadow: '0 10px 40px rgba(0,0,0,0.15)', zIndex: 9999, minWidth: 230, overflow: 'hidden', textAlign: 'left', animation: 'fadeIn 0.15s' }}>
                    <div style={{ padding: '0.4rem 0.75rem', fontSize: '0.62rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', letterSpacing: '1px', background: 'var(--adm-surface)', borderBottom: '1px solid var(--adm-tint)' }}>Booking</div>
                    <button onClick={() => { setViewModal(b); setOpenDropdown(null); }} className="dropdown-item">👁️ View Booking</button>
                    {allowed('bookings.edit') && (
                        <button onClick={() => { setEditModal(b); setOpenDropdown(null); }} className="dropdown-item">✏️ Edit Booking</button>
                    )}
                    {allowed('bookings.create') && (
                        <button onClick={() => duplicateTrip(b)} className="dropdown-item">📋 Duplicate Trip</button>
                    )}
                    {allowed('quotes.create') && (
                        <button
                            onClick={() => { setOpenDropdown(null); setQuoteModal(b); }}
                            className="dropdown-item"
                        >
                            💱 Quote This Booking
                        </button>
                    )}

                    {allowed('invoices.create') && (
                        <>
                            <div style={{ padding: '0.4rem 0.75rem', fontSize: '0.62rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', letterSpacing: '1px', background: 'var(--adm-surface)', borderTop: '1px solid var(--adm-tint)', borderBottom: '1px solid var(--adm-tint)' }}>Billing &amp; Invoice</div>
                            <button onClick={() => generateInvoice(b)} className="dropdown-item">🧾 {b.invoice_id ? 'View Invoice' : 'Create Invoice'}</button>
                            {b.invoice_id && b.payment_status !== 'paid' && <button onClick={() => markInvoicePaid(b)} className="dropdown-item">✅ Mark Invoice Paid</button>}
                        </>
                    )}

                    {allowed('bookings.status') && (
                        <>
                            <div style={{ padding: '0.4rem 0.75rem', fontSize: '0.62rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', letterSpacing: '1px', background: 'var(--adm-surface)', borderTop: '1px solid var(--adm-tint)', borderBottom: '1px solid var(--adm-tint)' }}>Booking Status</div>
                            <button onClick={() => updateStatus(b.id, 'pending')} className="dropdown-item text-amber-600" disabled={b.status === 'pending'}>Mark Pending</button>
                            <button onClick={() => updateStatus(b.id, 'confirmed')} className="dropdown-item text-blue-600" disabled={b.status === 'confirmed'}>Confirm Booking</button>
                            <button onClick={() => updateStatus(b.id, 'completed')} className="dropdown-item text-indigo-600" disabled={b.status === 'completed'}>Mark Completed</button>
                            <button onClick={() => updateStatus(b.id, 'cancelled')} className="dropdown-item text-red-600" disabled={b.status === 'cancelled'}>Cancel Booking</button>
                            <button onClick={() => updateStatus(b.id, 'past')} className="dropdown-item" disabled={b.status === 'past'}>Mark Past</button>
                        </>
                    )}

                    {allowed('comms.send') && (
                        <>
                            <div style={{ padding: '0.4rem 0.75rem', fontSize: '0.62rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', letterSpacing: '1px', background: 'var(--adm-surface)', borderTop: '1px solid var(--adm-tint)', borderBottom: '1px solid var(--adm-tint)' }}>Communication</div>
                            {b.customer_email && (
                                <button onClick={() => sendEmail('booking_confirmed', b)} className="dropdown-item">📩 Email Confirmation</button>
                            )}
                            {b.customer_email && (
                                <button onClick={() => resendReceived(b)} className="dropdown-item">📨 Resend Booking-Received Email</button>
                            )}
                            {/* Only offered when the stored number can actually be dialled —
                                this used to call .replace() on a possibly-null phone, which
                                threw, and sent local "05…" numbers to a dead wa.me link. */}
                            {canWhatsApp(b.customer_phone) && (
                                <button onClick={() => { setWhatsAppModal(b); setOpenDropdown(null); }} className="dropdown-item">💬 WhatsApp Customer</button>
                            )}
                        </>
                    )}

                    {allowed('bookings.edit') && (
                        <>
                            <div style={{ padding: '0.4rem 0.75rem', fontSize: '0.62rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', letterSpacing: '1px', background: 'var(--adm-surface)', borderTop: '1px solid var(--adm-tint)', borderBottom: '1px solid var(--adm-tint)' }}>More</div>
                            <button onClick={() => { setNotesModal(b); setNotes(b.internal_notes || ''); setOpenDropdown(null); }} className="dropdown-item">📝 Internal Notes</button>
                            <button onClick={() => addTag(b.id, 'VIP')} className="dropdown-item">🏷️ Toggle VIP Tag</button>
                            <button onClick={() => addTag(b.id, 'Urgent')} className="dropdown-item">🏷️ Toggle Urgent Tag</button>
                        </>
                    )}

                    {allowed('bookings.delete') && (
                        <>
                            <div style={{ padding: '0.4rem 0.75rem', fontSize: '0.62rem', fontWeight: 700, color: 'var(--adm-faint)', textTransform: 'uppercase', letterSpacing: '1px', background: 'var(--adm-danger-tint)', borderTop: '1px solid var(--adm-tint)', borderBottom: '1px solid var(--adm-danger-tint)' }}>Danger Zone</div>
                            <button onClick={() => deleteBooking(b)} className="dropdown-item text-red-600">🗑️ Delete Booking</button>
                        </>
                    )}
                </div>
            ) : null)}

            {/* ── WhatsApp Composer ──
                 §7: the admin reviews and edits the message before it is sent,
                 rather than firing a canned string straight at wa.me. */}
            {quoteModal && (() => {
                const existing = latestQuote(quoteModal.quotes);
                const state = bookingQuoteState(existing);
                return (
                    <div
                        style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
                        onClick={quoteGuard.requestClose}
                        className="adm-modal-backdrop"
                    >
                        <div className="adm-modal-sheet" onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 16, padding: 'clamp(1rem, 4vw, 1.75rem)', width: '100%', maxWidth: 520, maxHeight: '90vh', overflowY: 'auto' }} {...quoteGuard.rootProps}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', gap: '1rem' }}>
                                <div>
                                    <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--adm-navy)' }}>
                                        Quote for {quoteModal.customer_name}
                                    </div>
                                    <div style={{ fontSize: '0.78rem', color: 'var(--adm-muted)', marginTop: 2 }}>
                                        {quoteModal.pickup_location} → {quoteModal.dropoff_location}
                                        {quoteModal.travel_date ? ` · ${displayDate(quoteModal.travel_date)}` : ''}
                                        {isReturnTrip(quoteModal) ? ` · Return ${returnWhen(quoteModal)}` : ''}
                                    </div>
                                    {existing && (
                                        <div style={{ fontSize: '0.72rem', color: 'var(--adm-faint)', marginTop: 4 }}>
                                            Updating {quoteRef(existing)} · currently {QUOTE_STATE_LABEL[state].toLowerCase()}
                                        </div>
                                    )}
                                </div>
                                <button onClick={quoteGuard.requestClose} aria-label="Close" className="adm-touch" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--adm-faint)' }}><X size={20} /></button>
                            </div>
                            <FormDraftBanner guard={quoteGuard} />

                            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                                <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                                    <label htmlFor="quote-price" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 6 }}>Quote price</label>
                                    <input
                                        id="quote-price"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={quoteForm.price}
                                        onChange={e => setQuoteForm(f => ({ ...f, price: e.target.value }))}
                                        className="admin-search-input"
                                        style={{ width: '100%', boxSizing: 'border-box' }}
                                        autoFocus
                                    />
                                </div>
                                <div style={{ flex: '0 1 120px' }}>
                                    <label htmlFor="quote-currency" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 6 }}>Currency</label>
                                    <select
                                        id="quote-currency"
                                        value={quoteForm.currency}
                                        onChange={e => setQuoteForm(f => ({ ...f, currency: e.target.value }))}
                                        className="admin-filter-select"
                                        style={{ width: '100%', boxSizing: 'border-box' }}
                                    >
                                        {['SAR', 'BHD', 'AED', 'QAR', 'KWD', 'USD'].map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                            </div>

                            <label htmlFor="quote-note" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', margin: '1rem 0 6px' }}>
                                Message to customer <span style={{ fontWeight: 400 }}>(optional)</span>
                            </label>
                            <textarea
                                id="quote-note"
                                value={quoteForm.admin_note}
                                onChange={e => setQuoteForm(f => ({ ...f, admin_note: e.target.value }))}
                                rows={4}
                                className="admin-search-input"
                                placeholder="Anything the customer should know about this price — what it covers, waiting time, meeting point."
                                style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.5 }}
                            />

                            <p style={{ fontSize: '0.72rem', color: 'var(--adm-faint)', marginTop: 10, lineHeight: 1.6 }}>
                                <strong style={{ color: 'var(--adm-text)' }}>Share on WhatsApp</strong> saves the price and opens WhatsApp with the quote — the column shows <em>Shared</em>.<br />
                                <strong style={{ color: 'var(--adm-text)' }}>Email the quote</strong> sends it from the system — the column shows <em>Sent</em> only once the email actually goes out.
                            </p>

                            {/* Why a send button is unavailable, stated in the modal.
                                Both buttons disable themselves when the booking has no
                                address to send to, but the only explanation was a `title`
                                tooltip: invisible on touch, and easy to miss on desktop.
                                Email became optional for a booking in migration 006, so
                                this is now a routine state — roughly a third of recent
                                bookings arrive with a phone number and no email — and
                                "the button does nothing" reads as the feature being
                                broken rather than as a missing address. */}
                            {(!quoteModal.customer_email || !canWhatsApp(quoteModal.customer_phone)) && (
                                <div style={{ marginTop: 12, padding: '0.7rem 0.85rem', background: 'var(--adm-gold-tint)', border: '1px solid var(--adm-warning-line)', borderRadius: 8, fontSize: '0.75rem', color: 'var(--adm-gold-ink)', lineHeight: 1.6 }}>
                                    {!quoteModal.customer_email && !canWhatsApp(quoteModal.customer_phone) ? (
                                        <>This booking has <strong>no email address and no usable phone number</strong>, so the quote cannot be sent from here. Add a contact detail to the booking first — use <strong>Edit</strong> on the booking row.</>
                                    ) : !quoteModal.customer_email ? (
                                        <><strong>No email address on this booking</strong>, so <em>Email the quote</em> is unavailable. Save and send it with <em>Share on WhatsApp</em> instead, or add an email via <strong>Edit</strong> on the booking row.</>
                                    ) : (
                                        <><strong>No usable phone number on this booking</strong>, so <em>Share on WhatsApp</em> is unavailable. Use <em>Email the quote</em> instead.</>
                                    )}
                                </div>
                            )}

                            <div className="adm-sticky-actions" style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                                <button onClick={quoteGuard.requestClose} className="admin-btn-secondary" disabled={!!quoteBusy}>Cancel</button>
                                <button
                                    onClick={() => saveQuote('shared')}
                                    className="admin-btn-secondary"
                                    disabled={!!quoteBusy || !canWhatsApp(quoteModal.customer_phone)}
                                    title={canWhatsApp(quoteModal.customer_phone) ? undefined : 'No usable phone number on this booking'}
                                >
                                    <MessageCircle size={14} style={{ marginRight: 6 }} />
                                    {quoteBusy === 'shared' ? 'Saving…' : 'Share on WhatsApp'}
                                </button>
                                <button
                                    onClick={() => saveQuote('sent')}
                                    className="admin-btn-primary"
                                    disabled={!!quoteBusy || !quoteModal.customer_email}
                                    title={quoteModal.customer_email ? undefined : 'No email address on this booking'}
                                >
                                    <Send size={14} style={{ marginRight: 6 }} />
                                    {quoteBusy === 'sent' ? 'Sending…' : 'Email the quote'}
                                </button>
                            </div>
                        </div>
                    </div>
                );
            })()}

            {whatsAppModal && (
                <div
                    style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
                    onClick={whatsAppGuard.requestClose}
                    className="adm-modal-backdrop"
                >
                    <div className="adm-modal-sheet" onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 16, padding: 'clamp(1rem, 4vw, 1.75rem)', width: '100%', maxWidth: 520, maxHeight: '90vh', overflowY: 'auto' }} {...whatsAppGuard.rootProps}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', gap: '1rem' }}>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--adm-navy)' }}>WhatsApp {whatsAppModal.customer_name}</div>
                                <div style={{ fontSize: '0.78rem', color: 'var(--adm-muted)', marginTop: 2 }}>
                                    Sending to +{toWhatsAppNumber(whatsAppModal.customer_phone)}
                                </div>
                            </div>
                            <button onClick={whatsAppGuard.requestClose} aria-label="Close" className="adm-touch" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--adm-faint)' }}><X size={20} /></button>
                        </div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--adm-muted)', display: 'block', marginBottom: 6 }}>Message</label>
                        <textarea
                            value={whatsAppText}
                            onChange={e => setWhatsAppText(e.target.value)}
                            rows={10}
                            className="admin-search-input"
                            style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit', lineHeight: 1.5 }}
                        />
                        <p style={{ fontSize: '0.72rem', color: 'var(--adm-faint)', marginTop: 8 }}>
                            WhatsApp opens in a new tab with this text prefilled. Nothing is sent until you press send there.
                        </p>
                        <div className="adm-sticky-actions" style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                            <button onClick={whatsAppGuard.requestClose} className="admin-btn-secondary">Cancel</button>
                            <button onClick={sendWhatsApp} className="admin-btn-primary" disabled={!whatsAppText.trim()}>
                                <Send size={14} style={{ marginRight: 6 }} /> Open WhatsApp
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Invoice PDF Modal ── */}
            {invoiceModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} className="adm-modal-backdrop" onClick={invoicePreviewGuard.requestClose}>
                    <div style={{ background: '#fff', borderRadius: 18, width: '100%', maxWidth: 820, maxHeight: '92vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.3)' }} onClick={e => e.stopPropagation()}>
                        {/* Header */}
                        <div style={{ padding: '1.25rem 1.75rem', borderBottom: '1px solid var(--adm-line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--adm-navy)' }}>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: '1rem', color: '#fff' }}>Invoice — {invoiceModal.invoice_number}</div>
                                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>{invoiceModal.customer_name} · {invoiceModal.booking_number}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                                <button onClick={async () => {
                                    // Item 12: the file itself, straight to Downloads — not a new tab.
                                    try { await downloadInvoicePdf(invoiceModal); }
                                    catch (err) { showToast('error', 'Could not create the PDF: ' + (err instanceof Error ? err.message : 'unknown error')); }
                                }} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0.5rem 1rem', background: 'var(--adm-ink)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}><Download size={14} /> Download</button>
                                <button onClick={() => sendEmail('invoice', invoiceModal)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0.5rem 1rem', background: 'var(--adm-info)', color: '#fff', border: 'none', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}><Mail size={14} /> Email</button>
                                {canWhatsApp(invoiceModal.customer_phone) && (
                                    <button onClick={() => {
                                        // The invoice's own total and reference — the
                                        // booking's quote is not what was invoiced once a
                                        // surcharge, discount or card / payment link fee has been applied.
                                        const d = buildInvoiceDocument(invoiceModal);
                                        const due = d.totalRows.find((r) => r.kind === 'balance') ?? d.totalRows.find((r) => r.kind === 'total');
                                        const msg = [
                                            `Invoice ${d.number} for ${d.billToName}.`,
                                            due ? `${due.label}: ${due.value}.` : '',
                                            d.lineReference ? `${d.lineReference}.` : '',
                                            d.dueOn && !d.settled ? `Payment due ${d.dueOn}.` : '',
                                        ].filter(Boolean).join(' ');
                                        const link = waLinkTo(invoiceModal.customer_phone, msg);
                                        if (link) window.open(link, '_blank', 'noopener,noreferrer');
                                    }} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0.5rem 1rem', background: '#25D366', color: '#fff', border: 'none', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}><Share2 size={14} /> WhatsApp</button>
                                )}
                                <button onClick={invoicePreviewGuard.requestClose} aria-label="Close" className="adm-touch" style={{ background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', color: '#fff', display: 'flex' }}><X size={18} /></button>
                            </div>
                        </div>
                        {/* Invoice Preview — the same component the invoice page
                            and the print view render, so the preview cannot drift
                            from the document that is actually sent. */}
                        <div style={{ flex: 1, overflow: 'auto', background: 'var(--adm-surface)', padding: 'clamp(1rem, 3vw, 2rem)' }}>
                            <InvoiceDocumentView invoice={invoiceModal} />
                        </div>
                    </div>
                </div>
            )}

            {/* ── Generate Invoice ──
                Raising an invoice was a single click that defaulted every
                value. The admin now sets the payment method, status, trip
                type, charges and notes first — prefilled from the booking,
                so the ordinary case is still just Review → Create. */}
            {invoiceFormBooking && invoiceForm && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} className="adm-modal-backdrop" onClick={invoiceFormGuard.requestClose}>
                    <div className="adm-modal-sheet" style={{ background: 'var(--adm-tint)', borderRadius: 18, width: '100%', maxWidth: 760, maxHeight: '92vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 30px 60px rgba(0,0,0,0.25)' }} onClick={e => e.stopPropagation()} {...invoiceFormGuard.rootProps}>
                        <div style={{ background: 'var(--adm-navy)', padding: '1.25rem 1.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: '1.05rem', color: '#fff' }}>Generate Invoice</div>
                                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>
                                    {invoiceFormBooking.booking_number ? `${invoiceFormBooking.booking_number} · ` : ''}{invoiceFormBooking.customer_name}
                                </div>
                            </div>
                            <button onClick={invoiceFormGuard.requestClose} disabled={savingInvoice} aria-label="Close" className="adm-touch" style={{ background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', color: '#fff', display: 'flex' }}><X size={18} /></button>
                        </div>
                        <div style={{ flex: 1, overflowY: 'auto', padding: 'clamp(1rem, 3vw, 1.5rem)' }}>
                            <FormDraftBanner guard={invoiceFormGuard} />
                            <InvoiceForm value={invoiceForm} onChange={setInvoiceForm} />
                        </div>
                        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--adm-line)', background: '#fff', display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                            <button onClick={invoiceFormGuard.requestClose} disabled={savingInvoice} className="admin-btn-secondary">Cancel</button>
                            <button onClick={saveGeneratedInvoice} disabled={savingInvoice} className="admin-btn-primary">
                                <FilePlus size={15} style={{ marginRight: 6 }} />
                                {savingInvoice ? 'Creating…' : 'Create Invoice'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── New Booking Modal ── */}
            {newBookingModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} className="adm-modal-backdrop" onClick={newGuard.requestClose}>
                    <div className="adm-modal-sheet" style={{ background: 'var(--adm-surface)', borderRadius: 18, width: '100%', maxWidth: 680, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 30px 60px rgba(0,0,0,0.25)' }} onClick={e => e.stopPropagation()} {...newGuard.rootProps} data-testid="new-booking-modal">
                        <div style={{ background: 'var(--adm-navy)', padding: '1.5rem 2rem', borderRadius: '18px 18px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>New Booking</div>
                                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Create a booking directly from admin</div>
                            </div>
                            <button onClick={newGuard.requestClose} aria-label="Close" className="adm-touch" style={{ background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer', padding: '0.5rem', borderRadius: '50%', color: '#fff', display: 'flex' }}><X size={18} /></button>
                        </div>
                        <div style={{ padding: 'clamp(1rem, 4vw, 2rem)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <FormDraftBanner guard={newGuard} />
                            <PasteBookingBox form={newBooking} autofilled={nbFilled} onFill={onAutofill} />
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                                {[
                                    { key: 'customer_name', label: 'Customer Name *', span: true },
                                    { key: 'customer_phone', label: 'Phone *' },
                                    { key: 'customer_email', label: 'Email' },
                                    { key: 'service_type', label: 'Service Type *' },
                                    { key: 'pickup_location', label: 'Pickup Location *', span: true },
                                    { key: 'dropoff_location', label: 'Dropoff Location *', span: true },
                                    { key: 'travel_date', label: 'Travel Date *', type: 'date' },
                                    { key: 'travel_time', label: 'Travel Time *', type: 'time' },
                                    { key: 'passengers_count', label: 'Passengers', type: 'number' },
                                    { key: 'quote_amount', label: 'Quote Amount', type: 'number' },
                                    { key: 'car_type', label: 'Car Type' },
                                ].map(f => (
                                    <div key={f.key} style={{ gridColumn: (f as any).span ? '1/-1' : 'auto' }}>
                                        <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--adm-text)', display: 'block', marginBottom: 5 }}>{f.label}</label>
                                        <input
                                            type={f.type || 'text'}
                                            value={newBooking[f.key] || ''}
                                            onChange={e => editNewBooking(f.key, e.target.value)}
                                            className="admin-search-input"
                                            data-field={f.key}
                                            data-autofilled={nbFilled.has(f.key) ? '' : undefined}
                                            inputMode={f.type === 'number' ? 'decimal' : f.key === 'customer_phone' ? 'tel' : f.key === 'customer_email' ? 'email' : undefined}
                                            style={{ width: '100%', boxSizing: 'border-box', padding: '0.65rem 1rem', paddingLeft: '1rem', minHeight: 44, ...filledStyle(f.key) }}
                                        />
                                    </div>
                                ))}
                                <div>
                                    <label htmlFor="new-nationality" style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--adm-text)', display: 'block', marginBottom: 5 }}>Nationality <span style={{ fontWeight: 400, color: 'var(--adm-muted)' }}>(optional, admin only)</span></label>
                                    <NationalityInput id="new-nationality" value={newBooking.nationality} onChange={(v) => editNewBooking('nationality', v)} style={{ padding: '0.65rem 1rem', ...filledStyle('nationality') }} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--adm-text)', display: 'block', marginBottom: 5 }}>Currency</label>
                                    <select value={toCurrencyCode(newBooking.currency)} onChange={e => editNewBooking('currency', e.target.value)} className="admin-search-input" style={{ width: '100%', boxSizing: 'border-box', padding: '0.65rem 1rem', ...filledStyle('currency') }}>
                                        {CURRENCY_CODES.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                </div>
                                <ReturnTripFields
                                    value={newBooking}
                                    onChange={(k, v) => editNewBooking(k, v)}
                                    minDate={newBooking.travel_date}
                                    labelStyle={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--adm-text)', display: 'block', marginBottom: 5 }}
                                    inputStyle={{ width: '100%', boxSizing: 'border-box', padding: '0.65rem 1rem' }}
                                />
                                <div>
                                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--adm-text)', display: 'block', marginBottom: 5 }}>Status</label>
                                    <select value={newBooking.status} onChange={e => setNewBooking({ ...newBooking, status: e.target.value })} className="admin-search-input" style={{ width: '100%', boxSizing: 'border-box', padding: '0.65rem 1rem' }}>
                                        <option value="pending">Pending</option>
                                        <option value="confirmed">Confirmed</option>
                                    </select>
                                </div>
                                <div style={{ gridColumn: '1/-1' }}>
                                    <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--adm-text)', display: 'block', marginBottom: 5 }}>Special Notes</label>
                                    <textarea value={newBooking.special_notes || ''} onChange={e => editNewBooking('special_notes', e.target.value)} rows={3} className="admin-search-input" style={{ width: '100%', boxSizing: 'border-box', resize: 'vertical', fontFamily: 'inherit', padding: '0.65rem 1rem', ...filledStyle('special_notes') }} placeholder="Any special requests or notes..." />
                                </div>
                            </div>
                            <div className="adm-sticky-actions" style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', paddingTop: '0.5rem', borderTop: '1px solid var(--adm-line)' }}>
                                <button onClick={newGuard.requestClose} className="admin-btn-secondary">Cancel</button>
                                <button onClick={createBooking} className="admin-btn-primary"><FilePlus size={15} /> Create Booking</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style dangerouslySetInnerHTML={{__html: `
                .dropdown-item { display: block; width: 100%; padding: 0.6rem 1rem; text-align: left; background: none; border: none; cursor: pointer; font-size: 0.8rem; color: var(--adm-text); font-weight: 500; }
                .dropdown-item:hover { background: var(--adm-surface); color: var(--adm-navy); }
                .text-amber-600 { color: var(--adm-warning) !important; }
                .text-blue-600 { color: var(--adm-info) !important; }
                .text-indigo-600 { color: var(--adm-info) !important; }
                .text-red-600 { color: var(--adm-danger) !important; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
            `}} />
        </div>
    );
}

export default function BookingsPage() {
    return (
        <Suspense fallback={<div style={{ padding: '4rem', textAlign: 'center', color: 'var(--adm-faint)' }}>Loading…</div>}>
            <BookingsPageInner />
        </Suspense>
    );
}

