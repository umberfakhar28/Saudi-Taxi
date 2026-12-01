'use client';

// Prefetch on hover/tap, not on sight (these links are on every page).
import Link from './IntentLink';
import IntentLink from './IntentLink';
import { usePathname } from 'next/navigation';
import { CalendarCheck, House, Menu, Route, X } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { waLink, pageWhatsAppMessage } from '@/lib/contact';
import styles from './MobileBottomNav.module.css';

/**
 * Mobile-only fixed bottom bar (redesigned 30 Nov 2026): Home, Routes, a
 * raised gold "Book now" in the middle, WhatsApp, Menu. One icon set
 * (Lucide, same size and stroke) plus the WhatsApp mark in its own green.
 * The current page is gold with a small marker above its icon.
 *
 * Hidden at tablet/desktop widths by CSS (MobileBottomNav.module.css).
 * "Menu" drives the same drawer as the header's hamburger (state lives in
 * PublicLayout). Clicks on WhatsApp report as button_location "sticky"
 * (data-wa-cta="mobile-bottom-nav").
 */
const ICON = { size: 22, strokeWidth: 1.8, 'aria-hidden': true } as const;

export default function MobileBottomNav({
    menuOpen,
    onToggleMenu,
}: {
    menuOpen: boolean;
    onToggleMenu: () => void;
}) {
    const pathname = usePathname();
    // On the Arabic side of the site this bar stays in Arabic and points at
    // the Arabic pages; it reads the path rather than taking a prop.
    const isAr = pathname === '/ar' || pathname.startsWith('/ar/');
    const homeHref = isAr ? '/ar' : '/';
    const routesHref = isAr ? '/ar/border-crossing' : '/routes';
    const bookHref = isAr ? '/ar/book-online' : '/book-online';
    const label = {
        nav: isAr ? 'التنقل السريع' : 'Quick navigation',
        home: isAr ? 'الرئيسية' : 'Home',
        routes: isAr ? 'الرحلات' : 'Routes',
        book: isAr ? 'احجز الآن' : 'Book now',
        whatsapp: isAr ? 'واتساب' : 'WhatsApp',
        menu: isAr ? 'القائمة' : 'Menu',
        close: isAr ? 'إغلاق القائمة' : 'Close menu',
        open: isAr ? 'فتح القائمة' : 'Open menu',
    };

    const isHome = pathname === homeHref;
    const isRoutes = pathname === routesHref;
    const isBook = pathname === bookHref;
    const cls = (active: boolean) => `${styles.item} ${active ? styles.itemActive : ''}`;

    return (
        <nav className={styles.bar} aria-label={label.nav}>
            <Link href={homeHref} className={cls(isHome)} aria-current={isHome ? 'page' : undefined}>
                <House {...ICON} />
                <span>{label.home}</span>
            </Link>

            <IntentLink href={routesHref} className={cls(isRoutes)} aria-current={isRoutes ? 'page' : undefined}>
                <Route {...ICON} />
                <span>{label.routes}</span>
            </IntentLink>

            {/* The one primary action: a raised gold button in the middle. */}
            <Link href={bookHref} className={`${styles.item} ${styles.book}`} aria-current={isBook ? 'page' : undefined}>
                <span className={styles.bookCircle}>
                    <CalendarCheck size={24} strokeWidth={2} aria-hidden="true" />
                </span>
                <span>{label.book}</span>
            </Link>

            <a
                href={waLink(isAr ? 'مرحباً، أود معرفة المزيد عن خدماتكم.' : pageWhatsAppMessage(pathname) ?? "Hi, I'd like to know more about your services.")}
                data-wa-cta="mobile-bottom-nav"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.item} ${styles.whatsapp}`}
            >
                <WhatsAppIcon size={22} />
                <span>{label.whatsapp}</span>
            </a>

            <button
                type="button"
                className={cls(menuOpen)}
                onClick={onToggleMenu}
                aria-label={menuOpen ? label.close : label.open}
                aria-expanded={menuOpen}
            >
                {menuOpen ? <X {...ICON} /> : <Menu {...ICON} />}
                <span>{label.menu}</span>
            </button>
        </nav>
    );
}
