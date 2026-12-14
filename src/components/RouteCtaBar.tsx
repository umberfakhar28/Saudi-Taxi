'use client';

import { useEffect, useState } from 'react';
import { MessageSquareQuote } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { waLink } from '@/lib/contact';
import styles from './RouteCtaBar.module.css';

/**
 * Phone-only action bar for the Dec 2026 bespoke pages: "Book on WhatsApp"
 * (the page's own prefilled message) and "Get a quote" (jumps to the
 * booking form). It sits directly above the site-wide bottom navigation
 * (MobileBottomNav) rather than replacing it, and only shows once the
 * booking form (#book) has scrolled out of view, so it never covers the
 * form or duplicates it on screen. Hidden at 901px and up, like the
 * bottom nav. Arabic pages have no bottom nav, so there the bar sits on
 * the screen edge (body.has-bottom-nav decides). WhatsApp clicks report as data-wa-cta="route-cta-bar".
 */
const LABELS = {
    en: { wa: 'Book on WhatsApp', quote: 'Get a quote' },
    ar: { wa: 'احجز عبر واتساب', quote: 'اطلب عرض سعر' },
};

export default function RouteCtaBar({ waText, formId = 'book', locale = 'en' }: { waText: string; formId?: string; locale?: 'en' | 'ar' }) {
    const t = LABELS[locale];
    const [show, setShow] = useState(false);

    useEffect(() => {
        const form = document.getElementById(formId);
        let formInView = true;
        const update = () => setShow(!formInView && window.scrollY > 320);
        const io = form
            ? new IntersectionObserver(([e]) => { formInView = e.isIntersecting; update(); }, { threshold: 0 })
            : null;
        if (form && io) io.observe(form); else formInView = false;
        window.addEventListener('scroll', update, { passive: true });
        update();
        return () => { io?.disconnect(); window.removeEventListener('scroll', update); };
    }, [formId]);

    return (
        <>
            <div className={styles.spacer} aria-hidden="true" />
            <div className={`${styles.bar} ${show ? styles.show : ''}`} aria-hidden={!show}>
                <a
                    href={waLink(waText)}
                    data-wa-cta="route-cta-bar"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.wa}
                    tabIndex={show ? undefined : -1}
                >
                    <WhatsAppIcon size={18} /> {t.wa}
                </a>
                <a href={`#${formId}`} className={styles.quote} tabIndex={show ? undefined : -1}>
                    <MessageSquareQuote size={18} strokeWidth={2} aria-hidden="true" /> {t.quote}
                </a>
            </div>
        </>
    );
}
