'use client';

import { useId, useState } from 'react';
import { UserIcon, PackageIcon, ChevronDownIcon } from './Icons';
import {
    MAX_PASSENGERS, MAX_LUGGAGE,
    VAN_HINT_THRESHOLD_PASSENGERS, VAN_HINT_THRESHOLD_LUGGAGE,
} from '@/lib/searchBarConfig';
import styles from './PassengerLuggageStepper.module.css';

interface PassengerLuggageStepperProps {
    passengers: number;
    luggage: number;
    onChange: (next: { passengers: number; luggage: number }) => void;
    /** Optional icons (the homepage passes Lucide Users / Luggage). Callers
     * that pass nothing keep the original icons and no label icon. */
    icons?: { label?: React.ReactNode; passengers?: React.ReactNode; luggage?: React.ReactNode };
    /** Arabic text for the /ar homepage form; English when omitted. */
    locale?: 'en' | 'ar';
}

const TEXT = {
    en: {
        title: 'Passengers & Luggage',
        group: 'Passengers and luggage',
        passengers: 'Passengers',
        luggage: 'Luggage',
        decrease: (l: string) => `Decrease ${l.toLowerCase()}`,
        increase: (l: string) => `Increase ${l.toLowerCase()}`,
        vanHint: 'A van may suit this group better than a sedan or SUV — we’ll confirm the right vehicle with you.',
        done: 'Done',
    },
    ar: {
        title: 'الركاب والأمتعة',
        group: 'الركاب والأمتعة',
        passengers: 'الركاب',
        luggage: 'الأمتعة',
        decrease: (l: string) => `إنقاص ${l}`,
        increase: (l: string) => `زيادة ${l}`,
        vanHint: 'قد تناسب سيارة فان هذه المجموعة أكثر من السيدان أو الدفع الرباعي، وسنؤكد معك السيارة المناسبة.',
        done: 'تم',
    },
};

/**
 * Single "Passengers + Luggage" control (Homepage Hero + Multi-Mode Search
 * addendum §2.2) — a button showing both counts that opens a popover with
 * steppers. The van hint is informational only (aria-live, not a blocking
 * error) since a van is a suggestion, not a requirement.
 */
export default function PassengerLuggageStepper({ passengers, luggage, onChange, icons, locale = 'en' }: PassengerLuggageStepperProps) {
    const t = TEXT[locale];
    const [open, setOpen] = useState(false);
    const baseId = useId();
    const paxIcon = icons?.passengers ?? <UserIcon size={14} />;
    const bagIcon = icons?.luggage ?? <PackageIcon size={14} />;

    const showVanHint = passengers > VAN_HINT_THRESHOLD_PASSENGERS || luggage > VAN_HINT_THRESHOLD_LUGGAGE;

    const Stepper = ({
        label, icon, value, max, onDec, onInc, describedBy,
    }: {
        label: string; icon: React.ReactNode; value: number; max: number;
        onDec: () => void; onInc: () => void; describedBy?: string;
    }) => (
        <div className={styles.stepperRow}>
            <span className={styles.stepperLabel}>{icon}{label}</span>
            <div className={styles.stepperControls}>
                <button
                    type="button"
                    className={styles.stepperBtn}
                    onClick={onDec}
                    disabled={value <= 1}
                    aria-label={t.decrease(label)}
                >
                    −
                </button>
                <span className={styles.stepperValue} aria-live="polite" aria-describedby={describedBy}>{value}</span>
                <button
                    type="button"
                    className={styles.stepperBtn}
                    onClick={onInc}
                    disabled={value >= max}
                    aria-label={t.increase(label)}
                >
                    +
                </button>
            </div>
        </div>
    );

    return (
        <div className={styles.wrap}>
            <span className={styles.label}>{icons?.label}{t.title}</span>
            <button
                type="button"
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={`${baseId}-panel`}
                onClick={() => setOpen((o) => !o)}
            >
                <span className={styles.triggerCounts}>
                    {paxIcon} {passengers}
                    {bagIcon} {luggage}
                </span>
                <ChevronDownIcon size={14} className={open ? styles.arrowOpen : undefined} />
            </button>
            {open && (
                <div id={`${baseId}-panel`} className={styles.panel} role="group" aria-label={t.group}>
                    <Stepper
                        label={t.passengers}
                        icon={paxIcon}
                        value={passengers}
                        max={MAX_PASSENGERS}
                        onDec={() => onChange({ passengers: Math.max(1, passengers - 1), luggage })}
                        onInc={() => onChange({ passengers: Math.min(MAX_PASSENGERS, passengers + 1), luggage })}
                        describedBy={showVanHint ? `${baseId}-hint` : undefined}
                    />
                    <Stepper
                        label={t.luggage}
                        icon={bagIcon}
                        value={luggage}
                        max={MAX_LUGGAGE}
                        onDec={() => onChange({ passengers, luggage: Math.max(0, luggage - 1) })}
                        onInc={() => onChange({ passengers, luggage: Math.min(MAX_LUGGAGE, luggage + 1) })}
                        describedBy={showVanHint ? `${baseId}-hint` : undefined}
                    />
                    <p id={`${baseId}-hint`} className={styles.hint} aria-live="polite">
                        {showVanHint ? t.vanHint : ''}
                    </p>
                    <button type="button" className={styles.doneBtn} onClick={() => setOpen(false)}>
                        {t.done}
                    </button>
                </div>
            )}
        </div>
    );
}
