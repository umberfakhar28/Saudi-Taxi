'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { waLink, pageWhatsAppMessage } from '@/lib/contact';
import styles from './FloatingWhatsApp.module.css';

/**
 * Site-wide floating WhatsApp button (redesign 30 Nov 2026, owner's brief):
 * green round button, soft pulsing ring, a small red dot, and after about
 * 8 seconds a small "Need a ride? Chat with us" bubble the visitor can
 * close. Closing the bubble (or tapping the button) also clears the dot,
 * and is remembered for the rest of the visit (sessionStorage).
 *
 * Fixed position, so it never shifts the layout. It appears only after the
 * visitor scrolls 300px, so it never sits over the homepage booking form,
 * and on phones with the bottom bar (body.has-bottom-nav) it stays hidden:
 * that bar has its own WhatsApp button. Clicks are tracked as
 * whatsapp_click with button_location "floating" (data-wa-cta, see
 * WhatsAppTracking / lib/analytics).
 *
 * Prefill: the page's own message (lib/contact) or its title.
 */
const TEXT = {
    en: { lead: "Need a ride?", rest: "Chat with us", close: "Close message", button: "Chat with us on WhatsApp" },
    ar: { lead: "تحتاج سيارة؟", rest: "تواصل معنا", close: "إغلاق الرسالة", button: "تواصل معنا عبر واتساب" },
};

const DISMISS_KEY = 'gts-wa-bubble-dismissed';
const BUBBLE_DELAY_MS = 8000;

function readDismissed(): boolean {
    try {
        return typeof window !== 'undefined' && window.sessionStorage.getItem(DISMISS_KEY) === '1';
    } catch {
        return false;
    }
}

function rememberDismissed() {
    try {
        window.sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
        // Storage blocked (private mode etc.): the bubble just stays closed
        // for this page view.
    }
}

export default function FloatingWhatsApp() {
    const [visible, setVisible] = useState(false);
    const [bubbleDue, setBubbleDue] = useState(false);
    // Read once, on the client. The button renders nothing until the
    // visitor scrolls, so the server and first client render still match.
    const [dismissed, setDismissed] = useState(readDismissed);
    const [message, setMessage] = useState("Hi, I'd like some help with my booking.");
    const pathname = usePathname();
    const pageMessage = pageWhatsAppMessage(pathname);
    const t = TEXT[pathname.startsWith("/ar") ? "ar" : "en"];

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 300);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const title = document.title.split('|')[0].trim();
        if (title) setMessage(`Hi, I'm interested in: ${title}. Could you help me with a quote?`);
    }, []);

    useEffect(() => {
        const timer = window.setTimeout(() => setBubbleDue(true), BUBBLE_DELAY_MS);
        return () => window.clearTimeout(timer);
    }, []);

    const dismiss = () => {
        setDismissed(true);
        rememberDismissed();
    };

    if (!visible) return null;

    const href = waLink(pageMessage ?? message);
    const showBubble = bubbleDue && !dismissed;

    return (
        <div className={styles.root}>
            {showBubble && (
                <div className={styles.bubble} role="status">
                    <a
                        href={href}
                        data-wa-cta="floating-button"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.bubbleLink}
                        onClick={dismiss}
                    >
                        <strong>{t.lead}</strong> {t.rest}
                    </a>
                    <button type="button" className={styles.bubbleClose} onClick={dismiss} aria-label={t.close}>
                        <X size={14} strokeWidth={2.5} aria-hidden="true" />
                    </button>
                </div>
            )}
            <a
                href={href}
                data-wa-cta="floating-button"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.button}
                aria-label={t.button}
                onClick={dismiss}
            >
                <span className={styles.ring} aria-hidden="true" />
                <WhatsAppIcon size={28} className={styles.icon} />
                {!dismissed && <span className={styles.dot} aria-hidden="true" />}
            </a>
        </div>
    );
}
