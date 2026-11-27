'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import IntentLink from '@/components/IntentLink';
import { arabicPathFor, englishPathFor } from '@/lib/bilingualPages';
import styles from './Footer.module.css';

/**
 * Phones: the footer's link columns become accordions. The columns are
 * <details> elements that arrive OPEN in the HTML, so every link is in the
 * page for search engines and for visitors without JavaScript; this only
 * closes them on narrow screens, and reopens them if the window widens.
 * The footer sits far below the fold, so closing them shifts nothing the
 * visitor is looking at.
 */
export function FooterAccordions() {
    useEffect(() => {
        const mq = window.matchMedia('(max-width: 640px)');
        const apply = () => {
            document.querySelectorAll<HTMLDetailsElement>('details[data-footer-acc]').forEach((d) => {
                d.open = !mq.matches;
            });
        };
        apply();
        mq.addEventListener('change', apply);
        return () => mq.removeEventListener('change', apply);
    }, []);
    return null;
}

/**
 * English | العربية in the bottom bar. The current language is plain text;
 * the other links to this page's translation when one exists (the same
 * mapping as the header switcher), otherwise to that language's home page.
 */
export function FooterLangSwitch({ current }: { current: 'en' | 'ar' }) {
    const pathname = usePathname() || '/';
    return (
        <span className={styles.lang}>
            {current === 'en' ? (
                <>
                    <span className={styles.langCurrent} aria-current="true">English</span>
                    <span className={styles.langSep} aria-hidden="true">|</span>
                    <IntentLink href={arabicPathFor(pathname)} className={styles.bottomLink} lang="ar" hrefLang="ar">العربية</IntentLink>
                </>
            ) : (
                <>
                    <IntentLink href={englishPathFor(pathname)} className={styles.bottomLink} lang="en" hrefLang="en">English</IntentLink>
                    <span className={styles.langSep} aria-hidden="true">|</span>
                    <span className={styles.langCurrent} aria-current="true">العربية</span>
                </>
            )}
        </span>
    );
}
