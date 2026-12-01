'use client';

import { useEffect, useState } from 'react';
// Prefetch on hover/tap, not on sight (these links are on every page).
import Link from './IntentLink';
import IntentLink from './IntentLink';
import { usePathname } from 'next/navigation';
import { MenuIcon, XIcon, ChevronDownIcon, GlobeIcon, WhatsAppIcon } from './Icons';
import Logo from './Logo';
import { arabicPathFor } from '@/lib/bilingualPages';
import { WHATSAPP_URL, waLink, pageWhatsAppMessage } from '@/lib/contact';
import { scrollToTopIfOn } from '@/lib/scrollToTop';
import type { HeaderNav, NavGroup } from '@/config/navigation';
import styles from './Navbar.module.css';

/*
  NAVBAR — 5 Design Principles:
  Balance:    Logo (left) | Services / Locations / Cross Border / Company (center) | WhatsApp icon + Book Now + language (right)
  Alignment:  Column labels + links left-aligned within each column; columns sit side by side
  Proximity:  Each dropdown groups its links into labeled columns (Services: transport/airports/tours;
              Locations: major cities/Eastern & industrial/tourism; Cross Border: by country/popular routes)
  Repetition: Identical column layout and link style across every dropdown
  Contrast:   Light links on dark blue header bg; white dropdown panel; gold "Book Now" + green WhatsApp CTA

  Column data (serviceGroups/locationGroups/crossBorderGroups/companyGroups)
  lives in config/navigation.ts — Execution Brief v3 W9 — so a new W7 city/
  airport/route page shows up here without editing this file.
*/

type DropdownKey = 'services' | 'locations' | 'border' | 'company';

/** Columns in a mega-menu: at most 3; four groups sit two by two. */
const columnsFor = (groups: NavGroup[]) => (groups.length === 4 ? 2 : Math.min(groups.length, 3));

const DropdownPanel = ({ id, groups, open, pathname, onLinkClick }: { id: string; groups: NavGroup[]; open: boolean; pathname: string; onLinkClick: () => void }) => (
    <div
        id={id}
        className={`${styles.dropdownMenu} ${open ? styles.dropdownMenuOpen : ''}`}
        style={{ '--menu-cols': columnsFor(groups) } as React.CSSProperties}
    >
        {groups.map((group) => (
            <div key={group.label} className={styles.dropdownColumn}>
                <div className={styles.dropdownLabel}>{group.label}</div>
                {group.items.map((item) => (
                    // Prefetched on hover/focus/touch only: these panels are
                    // always in the DOM, so a plain Link prefetched all of
                    // them on every page view (components/IntentLink).
                    <IntentLink
                        key={item.href}
                        href={item.href}
                        className={styles.dropdownItem}
                        onClick={onLinkClick}
                        aria-current={item.href === pathname ? 'page' : undefined}
                    >
                        {item.label}
                    </IntentLink>
                ))}
            </div>
        ))}
    </div>
);

interface NavbarProps {
    /** Dropdown data, built on the server (config/navigation.ts headerNav). */
    nav: HeaderNav;
    transparent?: boolean;
    // Drawer open state now lives in PublicLayout so the mobile bottom
    // nav's "Menu" button can drive the exact same drawer as the
    // hamburger below, instead of each maintaining its own copy.
    menuOpen: boolean;
    onToggleMenu: () => void;
    onCloseMenu: () => void;
}

const Navbar = ({ nav, transparent = false, menuOpen, onToggleMenu, onCloseMenu }: NavbarProps) => {
    const pathname = usePathname();
    const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);

    // Logo.tsx sizes its wordmark from an inline `fontSize: size * 0.5`
    // computed from this numeric prop — plain CSS `font-size` on `.logo`
    // has no effect on it, so shrinking it for mobile has to happen here.
    // A smaller logo is part of what makes room for the hamburger to
    // actually fit in the top bar below 900px (see the overflow root-cause
    // note in Navbar.module.css).
    const [logoSize, setLogoSize] = useState(44);
    // Below 960px the links live in the slide-in drawer (Navbar.module.css),
    // where sections open on tap only, never on hover.
    const [isDrawer, setIsDrawer] = useState(false);
    useEffect(() => {
        const logoMq = window.matchMedia('(max-width: 900px)');
        const drawerMq = window.matchMedia('(max-width: 960px)');
        const apply = () => {
            setLogoSize(logoMq.matches ? 32 : 44);
            setIsDrawer(drawerMq.matches);
        };
        apply();
        logoMq.addEventListener('change', apply);
        drawerMq.addEventListener('change', apply);
        return () => {
            logoMq.removeEventListener('change', apply);
            drawerMq.removeEventListener('change', apply);
        };
    }, []);

    // However the drawer was closed (hamburger, bottom-nav Menu, a link,
    // the backdrop, Escape), it reopens showing only the main headings.
    // Adjusted during render rather than in an effect (React's "storing
    // information from previous renders" pattern).
    const [prevMenuOpen, setPrevMenuOpen] = useState(menuOpen);
    if (menuOpen !== prevMenuOpen) {
        setPrevMenuOpen(menuOpen);
        if (!menuOpen) setOpenDropdown(null);
    }

    const close = () => {
        onCloseMenu();
        setOpenDropdown(null);
    };

    const toggle = (key: DropdownKey, button?: HTMLElement) => {
        setOpenDropdown((cur) => (cur === key ? null : key));
        // In the drawer, opening one section collapses the one above it,
        // which can leave the tapped heading scrolled out of view above the
        // drawer's top. Bring it back once the new layout has rendered.
        // The drawer is scrolled directly (not scrollIntoView) so the
        // scroll-locked page behind it never moves.
        if (!isDrawer || !button) return;
        requestAnimationFrame(() => {
            const drawer = button.closest('nav')?.querySelector<HTMLElement>(`.${styles.navLinks}`);
            if (!drawer) return;
            const offset = button.getBoundingClientRect().top - drawer.getBoundingClientRect().top
                - parseFloat(getComputedStyle(drawer).paddingTop);
            if (offset < 0) drawer.scrollTop += offset;
        });
    };

    // Mobile drawer: lock body scroll while open, close on Escape, and
    // restore scroll on unmount so navigating away never leaves the page
    // stuck unscrollable.
    useEffect(() => {
        if (!menuOpen) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKeyDown = (e: KeyboardEvent) => {
            // Inlined rather than calling close() — that function is
            // redefined every render, so putting it in the deps array
            // below would re-run this effect (and re-lock/re-listen) on
            // every render instead of only when menuOpen actually changes.
            if (e.key === 'Escape') {
                onCloseMenu();
                setOpenDropdown(null);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [menuOpen, onCloseMenu]);

    // Desktop dropdowns: Escape closes the open one and puts focus back on
    // its button (the drawer has its own Escape handling above).
    useEffect(() => {
        if (!openDropdown || isDrawer) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            const button = document.getElementById(`nav-btn-${openDropdown}`);
            setOpenDropdown(null);
            button?.focus();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [openDropdown, isDrawer]);

    const navItems: { key: DropdownKey; label: string; groups: NavGroup[] }[] = [
        { key: 'services', label: 'Services', groups: nav.services },
        { key: 'locations', label: 'Locations', groups: nav.locations },
        { key: 'border', label: 'Cross Border', groups: nav.border },
        { key: 'company', label: 'Company', groups: nav.company },
    ];

    return (
        <nav className={`${styles.navbar} ${styles.navbarShifted} ${transparent ? styles.navbarTransparent : ''}`}>
            {/* Backdrop — tapping outside the drawer closes it, matching the
                Escape-key/scroll-lock behaviour above. Mobile-only via CSS
                (only rendered/visible once the drawer itself can open). */}
            {menuOpen && <div className={styles.backdrop} onClick={close} aria-hidden="true" />}
            <div className={styles.container}>

                {/* ---- LOGO (Balance: anchors the left side; also serves as the Home link) ---- */}
                {/* Clicking it from a scrolled homepage has to return to the
                    top explicitly: the App Router only restores scroll when a
                    navigation actually happens, and clicking Home while
                    already on "/" is a no-op, so the page just sat where it
                    was. From any other page the normal navigation handles it. */}
                <Link href="/" className={styles.logo} onClick={(e) => { close(); scrollToTopIfOn('/', pathname, e); }} aria-label="Gulf Trip Service — Home">
                    <Logo size={logoSize} variant="white" />
                </Link>

                {/* ---- NAV LINKS (Balance: centered between logo and language/CTA actions) ---- */}
                <div className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
                    {navItems.map(({ key, label, groups }) => (
                        <div
                            key={key}
                            className={styles.dropdown}
                            // Hover opens a dropdown only for a real mouse on the
                            // desktop row. On a phone a tap fires mouseenter and
                            // then click, so the hover opened the section and the
                            // click's toggle shut it again: the "blink", and the
                            // second tap that was needed.
                            onPointerEnter={(e) => {
                                if (e.pointerType === 'mouse' && !isDrawer) setOpenDropdown(key);
                            }}
                            onPointerLeave={(e) => {
                                if (e.pointerType === 'mouse' && !isDrawer) setOpenDropdown((cur) => (cur === key ? null : cur));
                            }}
                            // Keyboard: tabbing out of a desktop dropdown closes it.
                            onBlur={(e) => {
                                if (isDrawer) return;
                                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                                    setOpenDropdown((cur) => (cur === key ? null : cur));
                                }
                            }}
                        >
                            <button
                                id={`nav-btn-${key}`}
                                type="button"
                                className={`${styles.link} ${groups.some((g) => g.items.some((i) => i.href === pathname)) ? styles.linkCurrent : ''}`}
                                onClick={(e) => toggle(key, e.currentTarget)}
                                aria-expanded={openDropdown === key}
                                aria-controls={`nav-menu-${key}`}
                            >
                                {label}
                                <ChevronDownIcon
                                    className={`${styles.arrow} ${openDropdown === key ? styles.arrowRotate : ''}`}
                                    size={14}
                                />
                            </button>
                            <DropdownPanel id={`nav-menu-${key}`} groups={groups} open={openDropdown === key} pathname={pathname} onLinkClick={close} />
                        </div>
                    ))}

                    {/* Language switcher — mobile only; desktop shows it in .navActions instead */}
                    <IntentLink
                        href={arabicPathFor(pathname)}
                        className={`${styles.link} ${styles.mobileLangItem}`}
                        onClick={close}
                        lang="ar"
                    >
                        <GlobeIcon size={14} />
                        العربية
                    </IntentLink>
                </div>

                {/* ---- RIGHT GROUP — hamburger (mobile) + actions (language switcher + CTAs), anchored top-right ---- */}
                <div className={styles.rightGroup}>
                    {/* Order (30 Nov 2026): WhatsApp icon, Book Now, language. */}
                    <div className={styles.navActions}>
                        <a
                            data-wa-cta="navbar"
                            href={pageWhatsAppMessage(pathname) ? waLink(pageWhatsAppMessage(pathname)!) : WHATSAPP_URL}
                            className={styles.waButton}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={close}
                            aria-label="Chat on WhatsApp"
                        >
                            <span className={styles.waRing} aria-hidden="true" />
                            <WhatsAppIcon size={20} />
                        </a>
                        <Link href="/book-online" className={styles.cta} onClick={close}>
                            Book Now
                        </Link>
                        <IntentLink href={arabicPathFor(pathname)} className={styles.langSwitcher} lang="ar">
                            <GlobeIcon size={14} />
                            العربية
                        </IntentLink>
                    </div>

                    {/* ---- HAMBURGER — mobile toggle ---- */}
                    <button
                        className={styles.hamburger}
                        onClick={onToggleMenu}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <XIcon size={26} /> : <MenuIcon size={26} />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
