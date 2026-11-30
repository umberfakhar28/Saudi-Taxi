'use client';

import { useId, useState, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import {
    ArrowRight, BadgeCheck, CalendarDays, Car, Clock, Compass, Flag, Luggage,
    Mail, MapPin, MapPinned, MessageSquareText, ShieldCheck, Timer, User, Users,
} from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import SearchAutocomplete from './SearchAutocomplete';
import PassengerLuggageStepper from './PassengerLuggageStepper';
import { HOURLY_DURATIONS, DEFAULT_PASSENGERS, DEFAULT_LUGGAGE, VEHICLE_OPTIONS } from '@/lib/searchBarConfig';
import { TOURS } from '@/lib/tourData';
import { waLink } from '@/lib/contact';
import { bookingWhatsAppText, formatWhen } from '@/lib/bookingMessage';
import { stashPersonalPrefill } from '@/lib/bookingPrefill';
import styles from './HeroSearchBar.module.css';

/**
 * Homepage booking form (redesign, 30 Nov 2026).
 *
 * Desktop: one capsule — From | To | Departure | Passengers & Luggage | gold
 * Next button. Tablet: the capsule wraps to two rows. Phones: the same form
 * stacked in a rounded card (it used to collapse behind a tap-to-open
 * full-screen sheet). Fields, validation and the three-step flow (trip →
 * details here → Book Online confirmation) are unchanged.
 *
 * Every icon is Lucide at one size and stroke width (ICON below).
 *
 * locale="ar" (the /ar homepage): Arabic text, right-to-left tab indicator,
 * and the details step continues to /ar/book-online. The values sent on
 * (durations, day-trip slugs, vehicle names) are the same in both languages.
 */

type Mode = 'transfers' | 'hourly' | 'daytrips';

const ICON = { size: 16, strokeWidth: 2, 'aria-hidden': true } as const;

const MODE_TABS: { key: Mode; icon: React.ReactNode }[] = [
    { key: 'transfers', icon: <Car {...ICON} /> },
    { key: 'hourly', icon: <Clock {...ICON} /> },
    { key: 'daytrips', icon: <Compass {...ICON} /> },
];
const MODE_INDEX: Record<Mode, number> = { transfers: 0, hourly: 1, daytrips: 2 };

type Locale = 'en' | 'ar';

const TEXT = {
    en: {
        tabs: { transfers: 'Transfers', hourly: 'Hourly Drive', daytrips: 'Day Trips' } as Record<Mode, string>,
        tabsLabel: 'Booking type',
        /** The quote-link message before anything has been typed. */
        quickQuote: 'Hi, I want an instant quote',
        from: 'From', to: 'To', placeholder: 'City, hotel, airport',
        duration: 'Duration', dayTrip: 'Day Trip', other: 'Other (type your own)…',
        typeDestination: 'Type your destination', backToList: '← Choose from list instead',
        departure: 'Departure', departureDate: 'Departure date', departureTime: 'Departure time',
        next: 'Next', continue: 'Continue',
        name: 'Name', namePh: 'Your full name', email: 'Email', vehicle: 'Vehicle', noPref: 'No preference',
        note: 'Note', notePh: 'Flight number, child seats…',
        step2: 'Step 2 of 3 · Your details', editTrip: '← Edit trip',
        addReturn: 'Add return trip', returnDate: 'Return date', returnTime: 'Return time',
        trust: ['Licensed drivers', 'Fixed prices', '24/7'],
        wa: 'Instant quote on WhatsApp',
        passengers: (n: number) => `${n} passenger${n === 1 ? '' : 's'}`,
        err: {
            from: 'Enter a pickup location', to: 'Enter a destination', dayTrip: 'Choose a day trip',
            dayTripCustom: 'Enter your destination', date: 'Choose a date', datePast: "Date can't be in the past",
            time: 'Choose a time', returnDate: 'Choose a return date', name: 'Enter your name',
            email: 'Enter your email address', emailInvalid: 'Enter a valid email address',
        },
        bookPath: '/book-online',
        durations: {} as Record<string, string>,
        tours: {} as Record<string, string>,
        vehicles: {} as Record<string, string>,
    },
    ar: {
        tabs: { transfers: 'توصيل', hourly: 'بالساعة', daytrips: 'رحلات يومية' } as Record<Mode, string>,
        tabsLabel: 'نوع الحجز',
        quickQuote: 'مرحباً، أريد عرض سعر فوري',
        from: 'من', to: 'إلى', placeholder: 'مدينة، فندق، مطار',
        duration: 'المدة', dayTrip: 'الرحلة اليومية', other: 'أخرى (اكتب وجهتك)…',
        typeDestination: 'اكتب وجهتك', backToList: '→ الاختيار من القائمة',
        departure: 'الانطلاق', departureDate: 'تاريخ الانطلاق', departureTime: 'وقت الانطلاق',
        next: 'التالي', continue: 'متابعة',
        name: 'الاسم', namePh: 'الاسم الكامل', email: 'البريد الإلكتروني', vehicle: 'السيارة', noPref: 'لا يوجد تفضيل',
        note: 'ملاحظة', notePh: 'رقم الرحلة، مقعد أطفال…',
        step2: 'الخطوة 2 من 3 · بياناتك', editTrip: '→ تعديل الرحلة',
        addReturn: 'إضافة رحلة العودة', returnDate: 'تاريخ العودة', returnTime: 'وقت العودة',
        trust: ['سائقون مرخّصون', 'أسعار ثابتة', 'على مدار الساعة'],
        wa: 'عرض سعر فوري عبر واتساب',
        passengers: (n: number) => `${n} ${n === 1 ? 'راكب' : 'ركاب'}`,
        err: {
            from: 'أدخل مكان الانطلاق', to: 'أدخل الوجهة', dayTrip: 'اختر رحلة يومية',
            dayTripCustom: 'أدخل وجهتك', date: 'اختر التاريخ', datePast: 'لا يمكن اختيار تاريخ سابق',
            time: 'اختر الوقت', returnDate: 'اختر تاريخ العودة', name: 'أدخل اسمك',
            email: 'أدخل بريدك الإلكتروني', emailInvalid: 'أدخل بريداً إلكترونياً صحيحاً',
        },
        bookPath: '/ar/book-online',
        durations: { '2': 'ساعتان', '4': '4 ساعات', '6': '6 ساعات', '8': '8 ساعات', '12': '12 ساعة', 'full-day': 'يوم كامل (12 ساعة أو أكثر)' } as Record<string, string>,
        tours: { 'jeddah-city-tour': 'جولة في مدينة جدة', 'alula-tour': 'جولة العُلا', 'taif-ziyarat-tour': 'جولة زيارة الطائف' } as Record<string, string>,
        vehicles: { Sedan: 'سيدان', SUV: 'دفع رباعي', Luxury: 'فاخرة', Van: 'فان', Minibus: 'حافلة صغيرة' } as Record<string, string>,
    },
};

function todayISO() {
    return new Date().toISOString().slice(0, 10);
}

/** Read once per render; nothing to subscribe to after hydration. */
const noSubscribe = () => () => { };

/** ?mode= from the address. Read through a store with a server snapshot
 * (not useSearchParams, which needs a Suspense boundary and would leave the
 * form out of the pre-built HTML): the server and the first client render
 * show Transfers, then a ?mode=hourly / daytrips link switches the tab. */
function useUrlMode(): Mode | null {
    const m = useSyncExternalStore(
        noSubscribe,
        () => new URLSearchParams(window.location.search).get('mode'),
        () => null,
    );
    return m === 'hourly' || m === 'daytrips' || m === 'transfers' ? m : null;
}

export default function HeroSearchBar({ aside, locale = 'en' }: { aside?: React.ReactNode; locale?: Locale }) {
    const t = TEXT[locale];
    const router = useRouter();
    const urlMode = useUrlMode();
    const [picked, setPicked] = useState<Mode | null>(null);
    const mode: Mode = picked ?? urlMode ?? 'transfers';
    const setMode = setPicked;
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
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
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Step 2: the customer's details, collected here. Step 3 is the
    // existing Book Online confirmation, which opens with all of this filled.
    const [step, setStep] = useState<1 | 2>(1);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [note, setNote] = useState('');

    const tabsId = useId();
    // The indicator's translateX is the one physical-direction value here, so
    // it flips for Arabic; everything else is logical CSS.
    const isRtl = locale === 'ar';
    const indicatorTransform = `translateX(${MODE_INDEX[mode] * 100 * (isRtl ? -1 : 1)}%)`;

    function selectMode(next: Mode) {
        setMode(next);
        setStep(1);
        setErrors({});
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

    function validate(): boolean {
        const e: Record<string, string> = {};
        if (!from.trim()) e.from = t.err.from;
        if (mode === 'transfers' && !to.trim()) e.to = t.err.to;
        if (mode === 'daytrips' && !dayTrip) e.dayTrip = t.err.dayTrip;
        if (mode === 'daytrips' && dayTrip === 'other' && !dayTripCustom.trim()) e.dayTripCustom = t.err.dayTripCustom;
        if (!date) e.date = t.err.date;
        else if (date < todayISO()) e.date = t.err.datePast;
        if (!time) e.time = t.err.time;
        if (mode === 'transfers' && addReturn && !returnDate) e.returnDate = t.err.returnDate;
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    /**
     * The trip, as /book-online query params. Name, email and note are NOT
     * included when they could be handed over through sessionStorage
     * instead (lib/bookingPrefill): a page address is recorded by Google
     * Analytics, and personal details must not be.
     */
    function buildParams(includePersonal = true): URLSearchParams {
        const params = new URLSearchParams();
        params.set('mode', mode);
        params.set('from', from);
        if (mode === 'transfers') params.set('to', to);
        if (mode === 'hourly') params.set('duration', duration);
        if (mode === 'daytrips') {
            params.set('dayTrip', dayTrip);
            // A custom destination rides along in the generic `to` param;
            // BookOnlineClient falls back to it when `dayTrip` matches no tour.
            if (dayTrip === 'other' && dayTripCustom.trim()) params.set('to', dayTripCustom.trim());
        }
        params.set('date', date);
        params.set('time', time);
        if (mode === 'transfers' && addReturn) {
            params.set('returnDate', returnDate);
            if (returnTime) params.set('returnTime', returnTime);
        }
        params.set('passengers', String(passengers));
        params.set('luggage', String(luggage));
        if (includePersonal && name.trim()) params.set('name', name.trim());
        if (includePersonal && email.trim()) params.set('email', email.trim());
        if (vehicle) params.set('vehicleName', vehicle);
        if (includePersonal && note.trim()) params.set('notes', note.trim());
        return params;
    }

    function validateDetails(): boolean {
        const e: Record<string, string> = {};
        if (!name.trim()) e.name = t.err.name;
        // Required: the quote is sent from the admin by email.
        if (!email.trim()) {
            e.email = t.err.email;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
            e.email = t.err.emailInvalid;
        }
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (step === 1) {
            if (validate()) setStep(2);
            return;
        }
        if (!validateDetails()) return;
        // Name, email and note go through sessionStorage, not the URL
        // (lib/bookingPrefill); only if that is unavailable do they ride in
        // the URL, where /book-online removes them again on arrival.
        const stashed = stashPersonalPrefill({ name: name.trim(), email: email.trim(), notes: note.trim() });
        router.push(`${t.bookPath}?${buildParams(!stashed).toString()}`);
    }

    function backToTrip() {
        setErrors({});
        setStep(1);
    }

    const durationLabel = (value: string, fallback: string) => t.durations[value] ?? fallback;
    const tourLabel = (slug: string, fallback: string) => t.tours[slug] ?? fallback;
    const tripTypeLabel = t.tabs[mode];
    const destinationText =
        mode === 'transfers' ? to
            : mode === 'hourly' ? durationLabel(duration, HOURLY_DURATIONS.find((d) => d.value === duration)?.label ?? '')
                : dayTrip === 'other' ? dayTripCustom
                    : tourLabel(dayTrip, TOURS.find((x) => x.slug === dayTrip)?.label ?? '');
    const returnText = mode === 'transfers' && addReturn && returnDate ? formatWhen(returnDate, returnTime) : '';

    const tripSummary = [
        [from, destinationText].filter(Boolean).join(mode === 'hourly' ? ' · ' : ' → '),
        formatWhen(date, time),
        t.passengers(passengers),
    ].filter(Boolean).join(' · ');

    // The WhatsApp link carries whatever has been entered so far.
    const whatsappText = from
        ? bookingWhatsAppText({
            tripType: tripTypeLabel,
            from,
            to: destinationText,
            date,
            time,
            returnTrip: returnText,
            passengers,
            luggage,
            name,
            email,
            vehicle,
            notes: note,
        })
        : t.quickQuote;

    const middleField = () => {
        if (mode === 'transfers') {
            return (
                <SearchAutocomplete
                    label={t.to}
                    icon={<Flag {...ICON} />}
                    placeholder={t.placeholder}
                    value={to}
                    onChange={setTo}
                    required
                    invalid={!!errors.to}
                />
            );
        }
        if (mode === 'hourly') {
            return (
                <>
                    <label className={styles.fieldLabel} htmlFor={`${tabsId}-duration`}><Timer {...ICON} />{t.duration}</label>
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
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-daytrip${dayTrip === 'other' ? '-custom' : ''}`}><MapPinned {...ICON} />{t.dayTrip}</label>
                {dayTrip === 'other' ? (
                    <input
                        id={`${tabsId}-daytrip-custom`}
                        type="text"
                        className={styles.select}
                        style={{ cursor: 'text' }}
                        placeholder={t.typeDestination}
                        value={dayTripCustom}
                        onChange={(e) => setDayTripCustom(e.target.value)}
                        aria-invalid={!!errors.dayTripCustom || undefined}
                    />
                ) : (
                    <select
                        id={`${tabsId}-daytrip`}
                        className={styles.select}
                        value={dayTrip}
                        onChange={(e) => setDayTrip(e.target.value)}
                        aria-invalid={!!errors.dayTrip || undefined}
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

    const errorList = Object.values(errors);

    const tripFields = (
        <>
            <div className={styles.field}>
                <SearchAutocomplete
                    label={t.from}
                    icon={<MapPin {...ICON} />}
                    placeholder={t.placeholder}
                    value={from}
                    onChange={setFrom}
                    required
                    invalid={!!errors.from}
                />
            </div>

            <div className={styles.field}>{middleField()}</div>

            <div className={styles.field}>
                <span className={styles.fieldLabel}><CalendarDays {...ICON} />{t.departure}</span>
                <div className={styles.departureInputs}>
                    <label className={styles.srOnly} htmlFor={`${tabsId}-date`}>{t.departureDate}</label>
                    <input
                        id={`${tabsId}-date`}
                        type="date"
                        className={styles.dateInput}
                        value={date}
                        min={todayISO()}
                        onChange={(e) => setDate(e.target.value)}
                        aria-invalid={!!errors.date || undefined}
                        required
                    />
                    <label className={styles.srOnly} htmlFor={`${tabsId}-time`}>{t.departureTime}</label>
                    <input
                        id={`${tabsId}-time`}
                        type="time"
                        className={styles.timeInput}
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        aria-invalid={!!errors.time || undefined}
                        required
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

            <button type="submit" className={styles.submit}>
                {t.next} <ArrowRight {...ICON} className={styles.flipRtl} />
            </button>
        </>
    );

    const detailFields = (
        <>
            <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-name`}><User {...ICON} />{t.name}</label>
                <input
                    id={`${tabsId}-name`}
                    type="text"
                    className={styles.textInput}
                    placeholder={t.namePh}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name || undefined}
                    required
                />
            </div>

            <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-email`}><Mail {...ICON} />{t.email}</label>
                <input
                    id={`${tabsId}-email`}
                    type="email"
                    className={styles.textInput}
                    placeholder="you@example.com"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={!!errors.email || undefined}
                    required
                />
            </div>

            <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-vehicle`}><Car {...ICON} />{t.vehicle}</label>
                <select
                    id={`${tabsId}-vehicle`}
                    className={styles.select}
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                >
                    <option value="">{t.noPref}</option>
                    {VEHICLE_OPTIONS.map((v) => <option key={v} value={v}>{t.vehicles[v] ?? v}</option>)}
                </select>
            </div>

            <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-note`}><MessageSquareText {...ICON} />{t.note}</label>
                <input
                    id={`${tabsId}-note`}
                    type="text"
                    className={styles.textInput}
                    placeholder={t.notePh}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                />
            </div>

            <button type="submit" className={styles.submit}>
                {t.continue} <ArrowRight {...ICON} className={styles.flipRtl} />
            </button>
        </>
    );

    return (
        <div className={styles.wrap}>
            <div className={styles.tabRow}>
                {/* Tab control: real ARIA tablist */}
                <div role="tablist" aria-label={t.tabsLabel} className={styles.tablist}>
                    <span
                        className={styles.tabIndicator}
                        style={{ transform: indicatorTransform }}
                        aria-hidden="true"
                    />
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
                </div>
                {aside}
            </div>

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

            <form
                data-track-form="booking"
                id={`${tabsId}-panel`}
                role="tabpanel"
                aria-labelledby={`${tabsId}-tab-${mode}`}
                onSubmit={handleSubmit}
                className={styles.bar}
                noValidate
            >
                {step === 1 ? tripFields : detailFields}
            </form>

            {/* Return trip: a switch under the capsule (Transfers only). */}
            {step === 1 && mode === 'transfers' && (
                <div className={styles.returnRow}>
                    <label className={styles.switchLabel}>
                        <input
                            type="checkbox"
                            role="switch"
                            className={styles.switchInput}
                            checked={addReturn}
                            onChange={(e) => setAddReturn(e.target.checked)}
                        />
                        <span className={styles.switchTrack} aria-hidden="true"><span className={styles.switchThumb} /></span>
                        {t.addReturn}
                    </label>
                    {addReturn && (
                        <div className={styles.returnFields}>
                            <label className={styles.returnField}>
                                <span>{t.returnDate}</span>
                                <input type="date" value={returnDate} min={date || todayISO()} onChange={(e) => setReturnDate(e.target.value)} aria-invalid={!!errors.returnDate || undefined} />
                            </label>
                            <label className={styles.returnField}>
                                <span>{t.returnTime}</span>
                                <input type="time" value={returnTime} onChange={(e) => setReturnTime(e.target.value)} />
                            </label>
                        </div>
                    )}
                </div>
            )}

            {errorList.length > 0 && (
                <div className={styles.errorBox} role="alert">
                    {errorList.map((msg) => <p key={msg}>{msg}</p>)}
                </div>
            )}

            {/* Trust row, with the compact WhatsApp quote link on the right. */}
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
    );
}
