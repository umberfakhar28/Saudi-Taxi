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
 */

type Mode = 'transfers' | 'hourly' | 'daytrips';

const ICON = { size: 16, strokeWidth: 2, 'aria-hidden': true } as const;

const MODE_TABS: { key: Mode; label: string; icon: React.ReactNode }[] = [
    { key: 'transfers', label: 'Transfers', icon: <Car {...ICON} /> },
    { key: 'hourly', label: 'Hourly Drive', icon: <Clock {...ICON} /> },
    { key: 'daytrips', label: 'Day Trips', icon: <Compass {...ICON} /> },
];
const MODE_INDEX: Record<Mode, number> = { transfers: 0, hourly: 1, daytrips: 2 };

/** The quote-link message before anything has been typed. */
const QUICK_QUOTE_MESSAGE = 'Hi, I want an instant quote';

function todayISO() {
    return new Date().toISOString().slice(0, 10);
}

/** Read once per render; nothing to subscribe to after hydration. */
const noSubscribe = () => () => { };

/** The tab indicator's translateX is the one physical-direction value here,
 * so it needs an explicit RTL flip; everything else is logical CSS. */
function useIsRtl() {
    return useSyncExternalStore(
        noSubscribe,
        () => document.documentElement.dir === 'rtl',
        () => false,
    );
}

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

export default function HeroSearchBar({ aside }: { aside?: React.ReactNode }) {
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
    const isRtl = useIsRtl();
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
            const dir = e.key === 'ArrowRight' ? 1 : -1;
            const nextIdx = (idx + dir + MODE_TABS.length) % MODE_TABS.length;
            selectMode(MODE_TABS[nextIdx].key);
            document.getElementById(`${tabsId}-tab-${MODE_TABS[nextIdx].key}`)?.focus();
        }
    }

    function validate(): boolean {
        const e: Record<string, string> = {};
        if (!from.trim()) e.from = 'Enter a pickup location';
        if (mode === 'transfers' && !to.trim()) e.to = 'Enter a destination';
        if (mode === 'daytrips' && !dayTrip) e.dayTrip = 'Choose a day trip';
        if (mode === 'daytrips' && dayTrip === 'other' && !dayTripCustom.trim()) e.dayTripCustom = 'Enter your destination';
        if (!date) e.date = 'Choose a date';
        else if (date < todayISO()) e.date = "Date can't be in the past";
        if (!time) e.time = 'Choose a time';
        if (mode === 'transfers' && addReturn && !returnDate) e.returnDate = 'Choose a return date';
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
        if (!name.trim()) e.name = 'Enter your name';
        // Required: the quote is sent from the admin by email.
        if (!email.trim()) {
            e.email = 'Enter your email address';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
            e.email = 'Enter a valid email address';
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
        router.push(`/book-online?${buildParams(!stashed).toString()}`);
    }

    function backToTrip() {
        setErrors({});
        setStep(1);
    }

    const tripTypeLabel = MODE_TABS.find((t) => t.key === mode)?.label ?? '';
    const destinationText =
        mode === 'transfers' ? to
            : mode === 'hourly' ? (HOURLY_DURATIONS.find((d) => d.value === duration)?.label ?? '')
                : dayTrip === 'other' ? dayTripCustom
                    : (TOURS.find((t) => t.slug === dayTrip)?.label ?? '');
    const returnText = mode === 'transfers' && addReturn && returnDate ? formatWhen(returnDate, returnTime) : '';

    const tripSummary = [
        [from, destinationText].filter(Boolean).join(mode === 'hourly' ? ' · ' : ' → '),
        formatWhen(date, time),
        `${passengers} passenger${passengers === 1 ? '' : 's'}`,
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
        : QUICK_QUOTE_MESSAGE;

    const middleField = () => {
        if (mode === 'transfers') {
            return (
                <SearchAutocomplete
                    label="To"
                    icon={<Flag {...ICON} />}
                    placeholder="City, hotel, airport"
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
                    <label className={styles.fieldLabel} htmlFor={`${tabsId}-duration`}><Timer {...ICON} />Duration</label>
                    <select
                        id={`${tabsId}-duration`}
                        className={styles.select}
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    >
                        {HOURLY_DURATIONS.map((d) => (
                            <option key={d.value} value={d.value}>{d.label}</option>
                        ))}
                    </select>
                </>
            );
        }
        return (
            <>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-daytrip${dayTrip === 'other' ? '-custom' : ''}`}><MapPinned {...ICON} />Day Trip</label>
                {dayTrip === 'other' ? (
                    <input
                        id={`${tabsId}-daytrip-custom`}
                        type="text"
                        className={styles.select}
                        style={{ cursor: 'text' }}
                        placeholder="Type your destination"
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
                        {TOURS.map((t) => (
                            <option key={t.slug} value={t.slug}>{t.label}</option>
                        ))}
                        <option value="other">Other (type your own)…</option>
                    </select>
                )}
                {dayTrip === 'other' && (
                    <button
                        type="button"
                        onClick={() => { setDayTrip(TOURS[0]?.slug ?? ''); setDayTripCustom(''); }}
                        className={styles.backToListBtn}
                    >
                        ← Choose from list instead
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
                    label="From"
                    icon={<MapPin {...ICON} />}
                    placeholder="City, hotel, airport"
                    value={from}
                    onChange={setFrom}
                    required
                    invalid={!!errors.from}
                />
            </div>

            <div className={styles.field}>{middleField()}</div>

            <div className={styles.field}>
                <span className={styles.fieldLabel}><CalendarDays {...ICON} />Departure</span>
                <div className={styles.departureInputs}>
                    <label className={styles.srOnly} htmlFor={`${tabsId}-date`}>Departure date</label>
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
                    <label className={styles.srOnly} htmlFor={`${tabsId}-time`}>Departure time</label>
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
                />
            </div>

            <button type="submit" className={styles.submit}>
                Next <ArrowRight {...ICON} className={styles.flipRtl} />
            </button>
        </>
    );

    const detailFields = (
        <>
            <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-name`}><User {...ICON} />Name</label>
                <input
                    id={`${tabsId}-name`}
                    type="text"
                    className={styles.textInput}
                    placeholder="Your full name"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    aria-invalid={!!errors.name || undefined}
                    required
                />
            </div>

            <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-email`}><Mail {...ICON} />Email</label>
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
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-vehicle`}><Car {...ICON} />Vehicle</label>
                <select
                    id={`${tabsId}-vehicle`}
                    className={styles.select}
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                >
                    <option value="">No preference</option>
                    {VEHICLE_OPTIONS.map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
            </div>

            <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor={`${tabsId}-note`}><MessageSquareText {...ICON} />Note</label>
                <input
                    id={`${tabsId}-note`}
                    type="text"
                    className={styles.textInput}
                    placeholder="Flight number, child seats…"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                />
            </div>

            <button type="submit" className={styles.submit}>
                Continue <ArrowRight {...ICON} className={styles.flipRtl} />
            </button>
        </>
    );

    return (
        <div className={styles.wrap}>
            <div className={styles.tabRow}>
                {/* Tab control: real ARIA tablist */}
                <div role="tablist" aria-label="Booking type" className={styles.tablist}>
                    <span
                        className={styles.tabIndicator}
                        style={{ transform: indicatorTransform }}
                        aria-hidden="true"
                    />
                    {MODE_TABS.map((t, idx) => (
                        <button
                            key={t.key}
                            id={`${tabsId}-tab-${t.key}`}
                            role="tab"
                            type="button"
                            aria-selected={mode === t.key}
                            aria-controls={`${tabsId}-panel`}
                            tabIndex={mode === t.key ? 0 : -1}
                            className={`${styles.tab} ${mode === t.key ? styles.tabActive : ''}`}
                            onClick={() => selectMode(t.key)}
                            onKeyDown={(e) => onTabKeyDown(e, idx)}
                        >
                            {t.icon}
                            {t.label}
                        </button>
                    ))}
                </div>
                {aside}
            </div>

            {step === 2 && (
                <div className={styles.stepHeader}>
                    <div className={styles.stepText}>
                        <span className={styles.stepBadge}>Step 2 of 3 · Your details</span>
                        <span className={styles.stepSummary}>{tripTypeLabel}: {tripSummary}</span>
                    </div>
                    <button type="button" className={styles.stepBack} onClick={backToTrip}>
                        ← Edit trip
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
                        Add return trip
                    </label>
                    {addReturn && (
                        <div className={styles.returnFields}>
                            <label className={styles.returnField}>
                                <span>Return date</span>
                                <input type="date" value={returnDate} min={date || todayISO()} onChange={(e) => setReturnDate(e.target.value)} aria-invalid={!!errors.returnDate || undefined} />
                            </label>
                            <label className={styles.returnField}>
                                <span>Return time</span>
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
                    <li className={styles.trustItem}><ShieldCheck {...ICON} />Licensed drivers</li>
                    <li className={styles.trustItem}><BadgeCheck {...ICON} />Fixed prices</li>
                    <li className={styles.trustItem}><Clock {...ICON} />24/7</li>
                </ul>
                <a
                    href={waLink(whatsappText)}
                    data-wa-cta="hero-search-bar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.whatsappLink}
                >
                    <WhatsAppIcon size={16} /> Instant quote on WhatsApp
                </a>
            </div>
        </div>
    );
}
