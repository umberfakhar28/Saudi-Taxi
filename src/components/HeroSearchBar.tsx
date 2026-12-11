'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import {
    AlertCircle, ArrowRight, BadgeCheck, CalendarDays, Car, CircleCheck, Clock, Compass, Flag,
    Luggage, Mail, MapPin, MapPinned, MessageSquareText, Phone, ShieldCheck, Timer, User, Users,
} from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import SearchAutocomplete from './SearchAutocomplete';
import PassengerLuggageStepper from './PassengerLuggageStepper';
import TurnstileWidget from './TurnstileWidget';
import { HOURLY_DURATIONS, DEFAULT_PASSENGERS, DEFAULT_LUGGAGE } from '@/lib/searchBarConfig';
import { TOURS } from '@/lib/tourData';
import { DAYTRIP_SERVICE_ID } from '@/lib/bookingServices';
import { isValidEmail, isValidPhone, MAX_LENGTHS } from '@/lib/bookingValidation';
import { SEARCH_INDEX, routeLabel, type SearchEntry } from '@/lib/searchIndex';
import { getSpamPass, submissionHeaders, honeypotFieldProps } from '@/lib/antiSpamClient';
import { trackLead } from '@/lib/analytics';
import { bookingRef } from '@/lib/bookingRef';
import { waLink } from '@/lib/contact';
import { bookingWhatsAppText, formatWhen } from '@/lib/bookingMessage';
import styles from './HeroSearchBar.module.css';

/**
 * Homepage booking form (redesign 30 Nov 2026; follow-up the same day).
 *
 * Step 1, the trip: one capsule on desktop (From | To | Departure |
 * Passengers & Luggage | Next), two rows on tablets, a stacked card on
 * phones. The capsule sits on the bottom edge of the navy hero (Hero.tsx).
 * Step 2, the customer, opens in the same card: name, phone (country code
 * + number), email, note. It saves the booking itself through the same
 * /api/bookings/create (and the same spam check) as /book-online, then
 * shows a thank-you with the booking reference in the same card.
 * /book-online is unchanged for every other entry point.
 *
 * Validation: one short alert ("Please fill in the required fields marked
 * *"), the missing fields outlined in red, focus on the first of them; a
 * field's mark clears as soon as it is filled.
 *
 * Email stays required (owner, 30 Nov 2026): quotes, invoices and the
 * Trustpilot invitation all go by email.
 *
 * GA4: form_start on first interaction (data-track-form, WhatsAppTracking);
 * generate_lead once, after the booking is saved, with form_location
 * "homepage_hero". Nothing the customer typed is sent; the route only when
 * both ends were picked from the site's own list.
 *
 * locale="ar": Arabic text, right-to-left tab indicator, Arabic emails.
 *
 * Route pages (Riyadh to Doha, Dec 2026) pass extra, optional props:
 * fixedMode (no tabs: the page books one kind of trip), initialFrom /
 * initialTo, vehicles (adds a Vehicle field after Passengers), formLocation
 * (GA4 form_location) and listenForFill: links anywhere on the page with
 * data-booking-fill and data-fill-to / data-fill-vehicle fill those fields
 * and keep their own href="#..." to scroll here. Without these props the
 * form is exactly the homepage one.
 *
 * Doha to Riyadh page (Dec 2026): extraPlaces adds page-specific places
 * (Doha, Hamad International Airport) to both suggestion lists, and links
 * may also carry data-fill-from (the NADEC ↔ Doha buttons set both ends).
 */

type Mode = 'transfers' | 'hourly' | 'daytrips';
type Locale = 'en' | 'ar';
type Step = 1 | 2 | 'done';
/** Why a field is marked: missing, or filled but not usable. */
type FieldError = 'required' | 'invalid' | 'past';
/** A vehicle the route page offers: value = slug, label as shown. */
export type BookingVehicle = { value: string; label: string };

const ICON = { size: 16, strokeWidth: 2, 'aria-hidden': true } as const;

const MODE_TABS: { key: Mode; icon: React.ReactNode }[] = [
    { key: 'transfers', icon: <Car {...ICON} /> },
    { key: 'hourly', icon: <Clock {...ICON} /> },
    { key: 'daytrips', icon: <Compass {...ICON} /> },
];
const MODE_INDEX: Record<Mode, number> = { transfers: 0, hourly: 1, daytrips: 2 };

/** Country codes for the phone field: Saudi first, then the Gulf, then the
 * countries most of our travellers come from. */
const DIAL_CODES = [
    { code: '+966', en: 'Saudi Arabia', ar: 'السعودية' },
    { code: '+973', en: 'Bahrain', ar: 'البحرين' },
    { code: '+974', en: 'Qatar', ar: 'قطر' },
    { code: '+971', en: 'UAE', ar: 'الإمارات' },
    { code: '+965', en: 'Kuwait', ar: 'الكويت' },
    { code: '+968', en: 'Oman', ar: 'عُمان' },
    { code: '+92', en: 'Pakistan', ar: 'باكستان' },
    { code: '+91', en: 'India', ar: 'الهند' },
    { code: '+880', en: 'Bangladesh', ar: 'بنغلاديش' },
    { code: '+62', en: 'Indonesia', ar: 'إندونيسيا' },
    { code: '+60', en: 'Malaysia', ar: 'ماليزيا' },
    { code: '+20', en: 'Egypt', ar: 'مصر' },
    { code: '+962', en: 'Jordan', ar: 'الأردن' },
    { code: '+90', en: 'Turkey', ar: 'تركيا' },
    { code: '+44', en: 'United Kingdom', ar: 'المملكة المتحدة' },
    { code: '+1', en: 'USA / Canada', ar: 'أمريكا / كندا' },
];

const TEXT = {
    en: {
        tabs: { transfers: 'Transfers', hourly: 'Hourly Drive', daytrips: 'Day Trips' } as Record<Mode, string>,
        tabsLabel: 'Booking type',
        quickQuote: 'Hi, I want an instant quote',
        from: 'From', to: 'To', placeholder: 'City, hotel, airport',
        duration: 'Duration', dayTrip: 'Day Trip', other: 'Other (type your own)…',
        typeDestination: 'Type your destination', backToList: '← Choose from list instead',
        departure: 'Departure', departureDate: 'Departure date', departureTime: 'Departure time',
        next: 'Next', send: 'Send request', sending: 'Sending…',
        vehicle: 'Vehicle', anyVehicle: 'Any vehicle',
        name: 'Name', namePh: 'Your full name',
        phone: 'Phone', phonePh: '5X XXX XXXX', dialLabel: 'Country code',
        email: 'Email', emailPh: 'you@example.com',
        note: 'Note', notePh: 'Flight number, child seats…', optional: '(optional)',
        step2: 'Step 2 of 2 · Your details', editTrip: '← Edit trip',
        addReturn: 'Add return trip', returnDate: 'Return date', returnTime: 'Return time',
        trust: ['Licensed drivers', 'Fixed prices', '24/7'],
        wa: 'Instant quote on WhatsApp',
        passengers: (n: number) => `${n} passenger${n === 1 ? '' : 's'}`,
        required: 'Please fill in the required fields marked *',
        datePast: 'Please choose today or a later date.',
        phoneInvalid: 'Please check your phone number.',
        emailInvalid: 'Please check your email address.',
        tooMany: 'Too many requests in a short time. Please wait a few minutes or message us on WhatsApp.',
        saveFailed: "We couldn't send your request. Please try again, or message us on WhatsApp.",
        doneTitle: 'Thank you! Your request is received.',
        doneText: "We'll confirm your fare on WhatsApp shortly.",
        refLabel: 'Booking reference',
        doneWa: 'Chat on WhatsApp',
        doneWaMessage: (ref: string) => `Hi, my booking reference is ${ref}.`,
        durations: {} as Record<string, string>,
        tours: {} as Record<string, string>,
    },
    ar: {
        tabs: { transfers: 'توصيل', hourly: 'بالساعة', daytrips: 'رحلات يومية' } as Record<Mode, string>,
        tabsLabel: 'نوع الحجز',
        quickQuote: 'مرحباً، أريد عرض سعر فوري',
        from: 'من', to: 'إلى', placeholder: 'مدينة، فندق، مطار',
        duration: 'المدة', dayTrip: 'الرحلة اليومية', other: 'أخرى (اكتب وجهتك)…',
        typeDestination: 'اكتب وجهتك', backToList: '→ الاختيار من القائمة',
        departure: 'الانطلاق', departureDate: 'تاريخ الانطلاق', departureTime: 'وقت الانطلاق',
        next: 'التالي', send: 'إرسال الطلب', sending: 'جارٍ الإرسال…',
        vehicle: 'السيارة', anyVehicle: 'أي سيارة',
        name: 'الاسم', namePh: 'الاسم الكامل',
        phone: 'الهاتف', phonePh: '5X XXX XXXX', dialLabel: 'رمز الدولة',
        email: 'البريد الإلكتروني', emailPh: 'you@example.com',
        note: 'ملاحظة', notePh: 'رقم الرحلة، مقعد أطفال…', optional: '(اختياري)',
        step2: 'الخطوة 2 من 2 · بياناتك', editTrip: '→ تعديل الرحلة',
        addReturn: 'إضافة رحلة العودة', returnDate: 'تاريخ العودة', returnTime: 'وقت العودة',
        trust: ['سائقون مرخّصون', 'أسعار ثابتة', 'على مدار الساعة'],
        wa: 'عرض سعر فوري عبر واتساب',
        passengers: (n: number) => `${n} ${n === 1 ? 'راكب' : 'ركاب'}`,
        required: 'يرجى تعبئة الحقول المطلوبة المعلَّمة بـ *',
        datePast: 'يرجى اختيار تاريخ اليوم أو تاريخ لاحق.',
        phoneInvalid: 'يرجى التحقق من رقم الهاتف.',
        emailInvalid: 'يرجى التحقق من البريد الإلكتروني.',
        tooMany: 'طلبات كثيرة في وقت قصير. يرجى الانتظار بضع دقائق أو مراسلتنا عبر واتساب.',
        saveFailed: 'تعذّر إرسال طلبك. يرجى المحاولة مرة أخرى أو مراسلتنا عبر واتساب.',
        doneTitle: 'شكراً لك! تم استلام طلبك.',
        doneText: 'سنؤكد لك السعر عبر واتساب قريباً.',
        refLabel: 'رقم الطلب',
        doneWa: 'تواصل عبر واتساب',
        doneWaMessage: (ref: string) => `مرحباً، رقم طلبي هو ${ref}.`,
        durations: { '2': 'ساعتان', '4': '4 ساعات', '6': '6 ساعات', '8': '8 ساعات', '12': '12 ساعة', 'full-day': 'يوم كامل (12 ساعة أو أكثر)' } as Record<string, string>,
        tours: { 'jeddah-city-tour': 'جولة في مدينة جدة', 'alula-tour': 'جولة العُلا', 'taif-ziyarat-tour': 'جولة زيارة الطائف' } as Record<string, string>,
    },
};

const SUGGESTED_VALUES = new Set(SEARCH_INDEX.map((e) => e.value));

function todayISO() {
    return new Date().toISOString().slice(0, 10);
}

const noSubscribe = () => () => { };

/** ?mode= from the address, read without useSearchParams (which would take
 * the form out of the pre-built HTML): Transfers first, then the tab the
 * link asked for. */
function useUrlMode(): Mode | null {
    const m = useSyncExternalStore(
        noSubscribe,
        () => new URLSearchParams(window.location.search).get('mode'),
        () => null,
    );
    return m === 'hourly' || m === 'daytrips' || m === 'transfers' ? m : null;
}

/** "*" after a required label, hidden from screen readers (the inputs say
 * aria-required themselves). */
const Req = () => <span className={styles.req} aria-hidden="true"> *</span>;

/** `defaultMode`: the tab shown before the visitor picks one (the car with
 *  driver page opens on Hourly Drive). A ?mode= in the address still wins.
 *  Submission is the same whichever tab started selected. */
export default function HeroSearchBar({
    locale = 'en',
    defaultMode = 'transfers',
    fixedMode,
    initialFrom = '',
    initialTo = '',
    vehicles,
    formLocation = 'homepage_hero',
    listenForFill = false,
    extraPlaces,
    vehicleOnDemand = false,
}: {
    locale?: Locale;
    defaultMode?: Mode;
    fixedMode?: Mode;
    initialFrom?: string;
    initialTo?: string;
    vehicles?: BookingVehicle[];
    formLocation?: string;
    listenForFill?: boolean;
    extraPlaces?: SearchEntry[];
    /** Homepage (Dec 2026): the Vehicle field only appears once a fleet
     *  card's "Select in form" has picked a vehicle, so the form looks the
     *  same as before until then. */
    vehicleOnDemand?: boolean;
}) {
    const t = TEXT[locale];
    const isRtl = locale === 'ar';
    const router = useRouter();
    const urlMode = useUrlMode();
    const [picked, setPicked] = useState<Mode | null>(null);
    const mode: Mode = fixedMode ?? picked ?? urlMode ?? defaultMode;

    const [from, setFrom] = useState(initialFrom);
    const [to, setTo] = useState(initialTo);
    const [vehicle, setVehicle] = useState('');
    const vehicleLabel = vehicles?.find((v) => v.value === vehicle)?.label ?? '';
    const [duration, setDuration] = useState(HOURLY_DURATIONS[1].value);
    const [dayTrip, setDayTrip] = useState(TOURS[0]?.slug ?? '');
    const [dayTripCustom, setDayTripCustom] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [addReturn, setAddReturn] = useState(false);
    const [returnDate, setReturnDate] = useState('');
    const [returnTime, setReturnTime] = useState('');
    const [passengers, setPassengers] = useState(DEFAULT_PASSENGERS);
    const [luggage, setLuggage] = useState(DEFAULT_LUGGAGE);
    const [errors, setErrors] = useState<Record<string, FieldError>>({});

    const [step, setStep] = useState<Step>(1);
    const [name, setName] = useState('');
    const [dial, setDial] = useState(DIAL_CODES[0].code);
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [note, setNote] = useState('');
    const [honeypot, setHoneypot] = useState('');
    const [spamToken, setSpamToken] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [reference, setReference] = useState('');
    const submitLock = useRef(false);

    const isSuggested = (v: string) => SUGGESTED_VALUES.has(v) || !!extraPlaces?.some((e) => e.value === v);
    const formRef = useRef<HTMLFormElement>(null);
    const focusFirstError = useRef(false);
    const tabsId = useId();
    const indicatorTransform = `translateX(${MODE_INDEX[mode] * 100 * (isRtl ? -1 : 1)}%)`;

    // Route pages: "Select this vehicle" / "Ride to ..." links fill the form.
    // The link keeps its own href="#..." so the browser does the scrolling.
    useEffect(() => {
        if (!listenForFill) return;
        const onClick = (e: MouseEvent) => {
            const el = (e.target as Element | null)?.closest?.<HTMLElement>('[data-booking-fill]');
            if (!el) return;
            const { fillFrom, fillTo, fillVehicle } = el.dataset;
            if (fillFrom !== undefined) setFrom(fillFrom);
            if (fillTo !== undefined) setTo(fillTo);
            if (fillVehicle !== undefined) {
                setVehicle(fillVehicle);
                // The Vehicle field is on the Transfers tab only.
                if (!fixedMode) setPicked('transfers');
            }
            setErrors({});
            setSubmitError(null);
            setStep((s) => (s === 'done' ? s : 1));
            requestAnimationFrame(() => document.getElementById(`${tabsId}-date`)?.focus({ preventScroll: true }));
        };
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, [listenForFill, tabsId, fixedMode]);

    // After a failed Next/Send, put the cursor in the first marked field.
    useEffect(() => {
        if (!focusFirstError.current) return;
        focusFirstError.current = false;
        const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        if (!first) return;
        first.dataset.quietFocus = '1'; // no suggestion list over the alert
        first.focus();
    }, [errors]);

    /** A setter that also clears that field's mark. */
    const edit = <T,>(key: string, set: (v: T) => void) => (v: T) => {
        set(v);
        setErrors((e) => {
            if (!(key in e)) return e;
            const next = { ...e };
            delete next[key];
            return next;
        });
    };

    function selectMode(next: Mode) {
        setPicked(next);
        setStep(1);
        setErrors({});
        setSubmitError(null);
        const params = new URLSearchParams(window.location.search);
        params.set('mode', next);
        router.replace(`?${params.toString()}`, { scroll: false });
    }

    function onTabKeyDown(e: React.KeyboardEvent, idx: number) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const dir = (e.key === 'ArrowRight' ? 1 : -1) * (isRtl ? -1 : 1);
            const nextIdx = (idx + dir + MODE_TABS.length) % MODE_TABS.length;
            selectMode(MODE_TABS[nextIdx].key);
            document.getElementById(`${tabsId}-tab-${MODE_TABS[nextIdx].key}`)?.focus();
        }
    }

    function check(e: Record<string, FieldError>): boolean {
        if (Object.keys(e).length) {
            focusFirstError.current = true;
            setErrors(e);
            return false;
        }
        setErrors({});
        return true;
    }

    function validateTrip(): boolean {
        const e: Record<string, FieldError> = {};
        if (!from.trim()) e.from = 'required';
        if (mode === 'transfers' && !to.trim()) e.to = 'required';
        if (mode === 'daytrips' && dayTrip === 'other' && !dayTripCustom.trim()) e.dayTripCustom = 'required';
        if (!date) e.date = 'required';
        else if (date < todayISO()) e.date = 'past';
        if (!time) e.time = 'required';
        if (mode === 'transfers' && addReturn && !returnDate) e.returnDate = 'required';
        return check(e);
    }

    const fullPhone = `${dial} ${phone.trim()}`;

    function validateDetails(): boolean {
        const e: Record<string, FieldError> = {};
        if (!name.trim()) e.name = 'required';
        if (!phone.trim()) e.phone = 'required';
        else if (!isValidPhone(fullPhone)) e.phone = 'invalid';
        if (!email.trim()) e.email = 'required';
        else if (!isValidEmail(email)) e.email = 'invalid';
        return check(e);
    }

    // What the booking calls the destination, in the words /book-online uses.
    const tour = TOURS.find((x) => x.slug === dayTrip);
    const durationOption = HOURLY_DURATIONS.find((d) => d.value === duration);
    const dropoffForBooking =
        mode === 'transfers' ? to.trim()
            : mode === 'hourly' ? (durationOption ? `Hourly booking — ${durationOption.label}` : 'Hourly booking')
                : dayTrip === 'other' ? dayTripCustom.trim()
                    : (tour?.label ?? '');
    const serviceForBooking =
        mode === 'transfers' ? 'private-taxi'
            : mode === 'hourly' ? 'hourly-driver'
                : (DAYTRIP_SERVICE_ID[dayTrip] ?? 'private-taxi');

    function messageFor(code: unknown): string {
        switch (code) {
            case 'phone_invalid': return t.phoneInvalid;
            case 'email_invalid': case 'email_required': return t.emailInvalid;
            case 'date_past': return t.datePast;
            case 'too_many': return t.tooMany;
            default: return t.saveFailed;
        }
    }

    async function submitBooking() {
        if (submitLock.current) return;
        submitLock.current = true;
        setSubmitting(true);
        setSubmitError(null);
        try {
            const gate = await getSpamPass(spamToken, honeypot);
            if (!gate.ok) throw new Error(gate.message ?? t.saveFailed);
            const headers = submissionHeaders(gate.pass);

            // Same order as /book-online: the customer record, then the booking.
            const custRes = await fetch('/api/customers/upsert', {
                method: 'POST',
                headers,
                body: JSON.stringify({ name: name.trim(), email: email.trim(), phone: fullPhone }),
            });
            if (!custRes.ok) {
                const j = await custRes.json().catch(() => ({}));
                throw new Error(messageFor(j.code));
            }

            // Luggage and the return leg have no columns of their own; the
            // notes carry them ahead of the customer's note (as /book-online).
            const returnText = mode === 'transfers' && addReturn && returnDate ? formatWhen(returnDate, returnTime) : '';
            const storedNotes = [
                `Luggage: ${luggage} bag(s)`,
                returnText ? `Return: ${returnText}` : '',
                note.trim(),
            ].filter(Boolean).join(' | ');

            const res = await fetch('/api/bookings/create', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    customer_name: name.trim(),
                    customer_email: email.trim(),
                    customer_phone: fullPhone,
                    service_type: serviceForBooking,
                    pickup_location: from.trim(),
                    dropoff_location: dropoffForBooking,
                    pickup_location_type: isSuggested(from) ? 'suggested' : 'custom',
                    dropoff_location_type: isSuggested(to) ? 'suggested' : 'custom',
                    travel_date: date,
                    travel_time: time,
                    passengers_count: passengers,
                    special_notes: storedNotes,
                    car_type: vehicleLabel || null,
                    vehicle_slug: vehicle || null,
                    status: 'pending',
                    locale,
                }),
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok) throw new Error(messageFor(json.code));
            const id = json.booking?.id ?? json.id;

            trackLead({
                formType: 'booking',
                pagePath: window.location.pathname,
                submitKey: String(id ?? Date.now()),
                detail: serviceForBooking,
                route: mode === 'transfers' ? routeLabel(from, to) : undefined,
                location: formLocation,
            });

            setReference(bookingRef(id));
            setStep('done');
        } catch (err) {
            setSubmitError(err instanceof Error && err.message ? err.message : t.saveFailed);
        } finally {
            setSubmitting(false);
            submitLock.current = false;
        }
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (step === 1) {
            if (validateTrip()) {
                setStep(2);
                // Into the first detail field once it has rendered.
                requestAnimationFrame(() => document.getElementById(`${tabsId}-name`)?.focus());
            }
            return;
        }
        if (step === 2 && validateDetails()) void submitBooking();
    }

    function backToTrip() {
        setErrors({});
        setSubmitError(null);
        setStep(1);
    }

    const durationLabel = (value: string, fallback: string) => t.durations[value] ?? fallback;
    const tourLabel = (slug: string, fallback: string) => t.tours[slug] ?? fallback;
    const tripTypeLabel = t.tabs[mode];
    const destinationText =
        mode === 'transfers' ? to
            : mode === 'hourly' ? durationLabel(duration, durationOption?.label ?? '')
                : dayTrip === 'other' ? dayTripCustom
                    : tourLabel(dayTrip, tour?.label ?? '');
    const tripSummary = [
        [from, destinationText].filter(Boolean).join(mode === 'hourly' ? ' · ' : ' → '),
        formatWhen(date, time),
        t.passengers(passengers),
        vehicleLabel,
    ].filter(Boolean).join(' · ');

    // The WhatsApp link carries whatever has been entered so far.
    const whatsappText = from
        ? bookingWhatsAppText({
            tripType: tripTypeLabel,
            from,
            to: destinationText,
            date,
            time,
            returnTrip: mode === 'transfers' && addReturn && returnDate ? formatWhen(returnDate, returnTime) : '',
            passengers,
            luggage,
            name,
            email,
            vehicle: vehicleLabel,
            notes: note,
        })
        : t.quickQuote;

    // One alert: "fill in the fields marked *" when anything is missing,
    // otherwise the one specific problem.
    const errorValues = Object.values(errors);
    const alertText = errorValues.length === 0 ? null
        : errorValues.includes('required') ? t.required
            : errors.date === 'past' ? t.datePast
                : errors.phone === 'invalid' ? t.phoneInvalid
                    : errors.email === 'invalid' ? t.emailInvalid
                        : t.required;

    const fieldClass = (...keys: string[]) =>
        `${styles.field} ${keys.some((k) => k in errors) ? styles.fieldInvalid : ''}`;

    const middleField = () => {
        if (mode === 'transfers') {
            return (
                <SearchAutocomplete
                    label={t.to}
                    extra={extraPlaces}
                    icon={<Flag {...ICON} />}
                    placeholder={t.placeholder}
                    value={to}
                    onChange={edit('to', setTo)}
                    required
                    invalid={'to' in errors}
                />
            );
        }
        if (mode === 'hourly') {
            return (
                <>
                    <label className={styles.fieldLabel} htmlFor={`${tabsId}-duration`}><Timer {...ICON} />{t.duration}<Req /></label>
                    <select
                        id={`${tabsId}-duration`}
                        className={styles.select}
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    >
                        {HOURLY_DURATIONS.map((d) => (
                            <option key={d.value} value={d.value}>{durationLabel(d.value, d.label)}</option>
                        ))}
                    </select>
                </>
            );
        }
        return (
            <>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-daytrip${dayTrip === 'other' ? '-custom' : ''}`}><MapPinned {...ICON} />{t.dayTrip}<Req /></label>
                {dayTrip === 'other' ? (
                    <input
                        id={`${tabsId}-daytrip-custom`}
                        type="text"
                        className={styles.textInput}
                        placeholder={t.typeDestination}
                        value={dayTripCustom}
                        onChange={(e) => edit('dayTripCustom', setDayTripCustom)(e.target.value)}
                        aria-invalid={'dayTripCustom' in errors || undefined}
                        aria-required="true"
                    />
                ) : (
                    <select
                        id={`${tabsId}-daytrip`}
                        className={styles.select}
                        value={dayTrip}
                        onChange={(e) => setDayTrip(e.target.value)}
                    >
                        {TOURS.map((x) => (
                            <option key={x.slug} value={x.slug}>{tourLabel(x.slug, x.label)}</option>
                        ))}
                        <option value="other">{t.other}</option>
                    </select>
                )}
                {dayTrip === 'other' && (
                    <button
                        type="button"
                        onClick={() => { setDayTrip(TOURS[0]?.slug ?? ''); setDayTripCustom(''); }}
                        className={styles.backToListBtn}
                    >
                        {t.backToList}
                    </button>
                )}
            </>
        );
    };

    const tripFields = (
        <>
            <div className={fieldClass('from')}>
                <SearchAutocomplete
                    label={t.from}
                    extra={extraPlaces}
                    icon={<MapPin {...ICON} />}
                    placeholder={t.placeholder}
                    value={from}
                    onChange={edit('from', setFrom)}
                    required
                    invalid={'from' in errors}
                />
            </div>

            <div className={fieldClass('to', 'dayTripCustom')}>{middleField()}</div>

            <div className={fieldClass('date', 'time')}>
                <span className={styles.fieldLabel}><CalendarDays {...ICON} />{t.departure}<Req /></span>
                <div className={styles.departureInputs}>
                    <label className={styles.srOnly} htmlFor={`${tabsId}-date`}>{t.departureDate}</label>
                    <input
                        id={`${tabsId}-date`}
                        type="date"
                        className={`${styles.dateInput} ${date ? '' : styles.empty}`}
                        value={date}
                        min={todayISO()}
                        onChange={(e) => edit('date', setDate)(e.target.value)}
                        aria-invalid={'date' in errors || undefined}
                        aria-required="true"
                    />
                    <label className={styles.srOnly} htmlFor={`${tabsId}-time`}>{t.departureTime}</label>
                    <input
                        id={`${tabsId}-time`}
                        type="time"
                        className={`${styles.timeInput} ${time ? '' : styles.empty}`}
                        value={time}
                        onChange={(e) => edit('time', setTime)(e.target.value)}
                        aria-invalid={'time' in errors || undefined}
                        aria-required="true"
                    />
                </div>
            </div>

            <div className={styles.field}>
                <PassengerLuggageStepper
                    passengers={passengers}
                    luggage={luggage}
                    onChange={({ passengers: p, luggage: l }) => { setPassengers(p); setLuggage(l); }}
                    icons={{ label: <Users {...ICON} />, passengers: <Users {...ICON} />, luggage: <Luggage {...ICON} /> }}
                    locale={locale}
                />
            </div>

            {vehicles && mode === 'transfers' && (!vehicleOnDemand || vehicle) && (
                <div className={`${styles.field} ${styles.fieldVehicle}`}>
                    <label className={styles.fieldLabel} htmlFor={`${tabsId}-vehicle`}><Car {...ICON} />{t.vehicle}</label>
                    <select
                        id={`${tabsId}-vehicle`}
                        className={styles.select}
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                    >
                        <option value="">{t.anyVehicle}</option>
                        {vehicles.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
            )}

            <button type="submit" className={styles.submit}>
                {t.next} <ArrowRight {...ICON} className={styles.flipRtl} />
            </button>
        </>
    );

    const detailFields = (
        <>
            <div className={fieldClass('name')}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-name`}><User {...ICON} />{t.name}<Req /></label>
                <input
                    id={`${tabsId}-name`}
                    type="text"
                    className={styles.textInput}
                    placeholder={t.namePh}
                    autoComplete="name"
                    maxLength={MAX_LENGTHS.name}
                    value={name}
                    onChange={(e) => edit('name', setName)(e.target.value)}
                    aria-invalid={'name' in errors || undefined}
                    aria-required="true"
                />
            </div>

            <div className={fieldClass('phone')}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-phone`}><Phone {...ICON} />{t.phone}<Req /></label>
                <div className={styles.phoneRow} dir="ltr">
                    {/* The list shows code + country; the closed control
                        shows just the code (a transparent select over it). */}
                    <span className={styles.dialWrap}>
                        <span className={styles.dialShown} aria-hidden="true">{dial}</span>
                        <select
                            className={styles.dial}
                            value={dial}
                            onChange={(e) => setDial(e.target.value)}
                            aria-label={t.dialLabel}
                        >
                            {DIAL_CODES.map((d) => (
                                <option key={d.code} value={d.code}>{d.code} {locale === 'ar' ? d.ar : d.en}</option>
                            ))}
                        </select>
                    </span>
                    <input
                        id={`${tabsId}-phone`}
                        type="tel"
                        inputMode="tel"
                        className={styles.textInput}
                        placeholder={t.phonePh}
                        autoComplete="tel-national"
                        maxLength={20}
                        value={phone}
                        onChange={(e) => edit('phone', setPhone)(e.target.value)}
                        aria-invalid={'phone' in errors || undefined}
                        aria-required="true"
                    />
                </div>
            </div>

            <div className={fieldClass('email')}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-email`}><Mail {...ICON} />{t.email}<Req /></label>
                <input
                    id={`${tabsId}-email`}
                    type="email"
                    className={styles.textInput}
                    placeholder={t.emailPh}
                    autoComplete="email"
                    maxLength={MAX_LENGTHS.email}
                    value={email}
                    onChange={(e) => edit('email', setEmail)(e.target.value)}
                    aria-invalid={'email' in errors || undefined}
                    aria-required="true"
                />
            </div>

            <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-note`}><MessageSquareText {...ICON} />{t.note} <span className={styles.optional}>{t.optional}</span></label>
                <input
                    id={`${tabsId}-note`}
                    type="text"
                    className={styles.textInput}
                    placeholder={t.notePh}
                    maxLength={MAX_LENGTHS.notes}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                />
            </div>

            {/* Only a bot fills this in. */}
            <input {...honeypotFieldProps} value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />

            <button type="submit" className={styles.submit} disabled={submitting}>
                {submitting ? t.sending : t.send} {!submitting && <ArrowRight {...ICON} className={styles.flipRtl} />}
            </button>
        </>
    );

    // With no tabs there is no tab panel either.
    const panelRole = fixedMode ? {} : { role: 'tabpanel' as const, 'aria-labelledby': `${tabsId}-tab-${mode}` };

    return (
        <div className={styles.wrap}>
            {/* Tabs: on the navy hero */}
            {!fixedMode && <div role="tablist" aria-label={t.tabsLabel} className={styles.tablist}>
                <span className={styles.tabIndicator} style={{ transform: indicatorTransform }} aria-hidden="true" />
                {MODE_TABS.map((tab, idx) => (
                    <button
                        key={tab.key}
                        id={`${tabsId}-tab-${tab.key}`}
                        role="tab"
                        type="button"
                        aria-selected={mode === tab.key}
                        aria-controls={`${tabsId}-panel`}
                        tabIndex={mode === tab.key ? 0 : -1}
                        className={`${styles.tab} ${mode === tab.key ? styles.tabActive : ''}`}
                        onClick={() => selectMode(tab.key)}
                        onKeyDown={(e) => onTabKeyDown(e, idx)}
                    >
                        {tab.icon}
                        {t.tabs[tab.key]}
                    </button>
                ))}
            </div>}

            {/* The card: on the hero's bottom edge */}
            {step === 'done' ? (
                <div id={`${tabsId}-panel`} {...panelRole} className={`${styles.bar} ${styles.doneCard}`}>
                    <CircleCheck size={36} strokeWidth={2} aria-hidden="true" className={styles.doneIcon} />
                    <div className={styles.doneBody} role="status">
                        <p className={styles.doneTitle}>{t.doneTitle}</p>
                        <p className={styles.doneText}>{t.doneText}</p>
                        {reference && (
                            <p className={styles.doneRef}>{t.refLabel}: <strong dir="ltr">{reference}</strong></p>
                        )}
                    </div>
                    <a
                        href={waLink(reference ? t.doneWaMessage(reference) : t.quickQuote)}
                        data-wa-cta="booking-success"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.doneWa}
                    >
                        <WhatsAppIcon size={18} /> {t.doneWa}
                    </a>
                </div>
            ) : (
                // The tab panel is a wrapper, not the <form> itself: a form may
                // not take role="tabpanel" (axe aria-allowed-role; agents and
                // assistive tech must see a real form).
                <div id={`${tabsId}-panel`} {...panelRole}>
                    <form
                        ref={formRef}
                        data-track-form="booking"
                        // Only pages that name their form (the homepage keeps reporting its path).
                        data-form-location={formLocation !== 'homepage_hero' ? formLocation : undefined}
                        onSubmit={handleSubmit}
                        className={`${styles.bar} ${step === 2 ? styles.barDetails : ''}`}
                        noValidate
                    >
                        {step === 1 ? tripFields : detailFields}
                    </form>
                </div>
            )}

            {/* Below the card, on white */}
            <div className={styles.below}>
                {alertText && step !== 'done' && (
                    <div className={styles.alert} role="alert">
                        <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                        {alertText}
                    </div>
                )}
                {submitError && step === 2 && (
                    <div className={styles.alert} role="alert">
                        <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                        {submitError}
                    </div>
                )}

                {step === 2 && (
                    <div className={styles.stepHeader}>
                        <div className={styles.stepText}>
                            <span className={styles.stepBadge}>{t.step2}</span>
                            <span className={styles.stepSummary}>{tripTypeLabel}: {tripSummary}</span>
                        </div>
                        <button type="button" className={styles.stepBack} onClick={backToTrip}>
                            {t.editTrip}
                        </button>
                    </div>
                )}
                {step === 2 && <TurnstileWidget onToken={setSpamToken} />}

                {step === 1 && mode === 'transfers' && (
                    <div className={styles.returnRow}>
                        <label className={styles.switchLabel}>
                            <input
                                type="checkbox"
                                role="switch"
                                className={styles.switchInput}
                                checked={addReturn}
                                onChange={(e) => {
                                    setAddReturn(e.target.checked);
                                    if (!e.target.checked) edit('returnDate', setReturnDate)('');
                                }}
                            />
                            <span className={styles.switchTrack} aria-hidden="true"><span className={styles.switchThumb} /></span>
                            {t.addReturn}
                        </label>
                        {addReturn && (
                            <div className={styles.returnFields}>
                                <label className={`${styles.returnField} ${'returnDate' in errors ? styles.returnFieldInvalid : ''}`}>
                                    <span>{t.returnDate}<Req /></span>
                                    <input
                                        type="date"
                                        className={returnDate ? '' : styles.empty}
                                        value={returnDate}
                                        min={date || todayISO()}
                                        onChange={(e) => edit('returnDate', setReturnDate)(e.target.value)}
                                        aria-invalid={'returnDate' in errors || undefined}
                                    />
                                </label>
                                <label className={styles.returnField}>
                                    <span>{t.returnTime}</span>
                                    <input type="time" className={returnTime ? '' : styles.empty} value={returnTime} onChange={(e) => setReturnTime(e.target.value)} />
                                </label>
                            </div>
                        )}
                    </div>
                )}

                <div className={styles.trustRow}>
                    <ul className={styles.trustItems}>
                        <li className={styles.trustItem}><ShieldCheck {...ICON} />{t.trust[0]}</li>
                        <li className={styles.trustItem}><BadgeCheck {...ICON} />{t.trust[1]}</li>
                        <li className={styles.trustItem}><Clock {...ICON} />{t.trust[2]}</li>
                    </ul>
                    <a
                        href={waLink(whatsappText)}
                        data-wa-cta="hero-search-bar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.whatsappLink}
                    >
                        <WhatsAppIcon size={16} /> {t.wa}
                    </a>
                </div>
            </div>
        </div>
    );
}
