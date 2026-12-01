'use client';

import { useState, useEffect } from 'react';
import Link from '@/components/IntentLink';
import { Clock, Mail, ShieldCheck } from 'lucide-react';
import { EMAIL } from '@/lib/contact';
import styles from './AnnouncementSlider.module.css';

/**
 * The one slim bar above the navbar (30 Nov 2026: the old separate info bar
 * was merged into it). Left: email. Centre: the rotating announcement.
 * Right: two short trust badges. Phones show only the announcement.
 *
 * Its height is --announce-height (globals.css), which the Navbar reads to
 * sit below it, so it stays a single fixed-height line at every width: long
 * copy truncates rather than wraps.
 */

// `short` is shown on phones, where the bar must stay a single line.
const MESSAGES: { text: string; short: string; href: string }[] = [
    {
        text: "Travel Plans Changed? We're Here to Help with Alternative Airport Transfers.",
        short: 'Plans changed? Alternative airport transfers',
        href: '/riyadh-alternative-airports',
    },
    {
        text: 'Need a Private Transfer? Contact Us to Check Current Vehicle Availability.',
        short: 'Check current vehicle availability',
        href: '/contact-us',
    },
    {
        text: 'Flexible Airport Transfers Across Saudi Arabia and the Gulf Region.',
        short: 'Airport transfers across Saudi & the Gulf',
        href: '/airport-transfers',
    },
    {
        text: 'Planning a Journey? Contact Our Team for Your Transfer Quote.',
        short: 'Planning a journey? Get your quote',
        href: '/contact-us',
    },
];

export default function AnnouncementSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        // Hold the first message (it's in the HTML) for 5 s before rotating:
        // a bar that changes while the page is still loading pushes up Speed
        // Index (Dec 2026 performance pass).
        let interval: ReturnType<typeof setInterval> | undefined;
        const start = setTimeout(() => {
            interval = setInterval(() => {
                setCurrentIndex((prev) => (prev + 1) % MESSAGES.length);
            }, 4500);
        }, 5000);
        return () => {
            clearTimeout(start);
            if (interval) clearInterval(interval);
        };
    }, [isPaused]);

    return (
        <div className={styles.bar} data-announcement-bar>
            <div className={styles.inner}>
                <a href={`mailto:${EMAIL}`} className={`${styles.item} ${styles.email}`}>
                    <Mail size={13} strokeWidth={2} aria-hidden="true" />
                    {EMAIL}
                </a>

                <div
                    className={styles.messageWrapper}
                    role="region"
                    aria-label="Announcements"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                    onFocus={() => setIsPaused(true)}
                    onBlur={() => setIsPaused(false)}
                >
                    {MESSAGES.map((msg, idx) => {
                        const active = idx === currentIndex;
                        return (
                            <Link
                                key={idx}
                                href={msg.href}
                                className={`${styles.message} ${active ? styles.active : ''}`}
                                aria-hidden={!active}
                                tabIndex={active ? 0 : -1}
                            >
                                <span className={styles.full}>{msg.text}</span>
                                <span className={styles.short}>{msg.short}</span>
                                <span className={styles.arrow} aria-hidden="true">&rarr;</span>
                            </Link>
                        );
                    })}
                </div>

                <div className={styles.badges}>
                    <span className={styles.item}>
                        <Clock size={13} strokeWidth={2} aria-hidden="true" />
                        24/7 Private Transfers
                    </span>
                    <span className={styles.item}>
                        <ShieldCheck size={13} strokeWidth={2} aria-hidden="true" />
                        Licensed Travel Partner
                    </span>
                </div>
            </div>
        </div>
    );
}
