'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
// Prefetch on hover/tap, not on sight (these links are on every page).
import Link from './IntentLink';
import IntentLink from './IntentLink';
import { usePathname } from 'next/navigation';
import { MenuIcon, XIcon, ChevronDownIcon, GlobeIcon, WhatsAppIcon } from './Icons';
import Logo from './Logo';
import { arabicPathFor } from '@/lib/bilingualPages';
import { WHATSAPP_URL, waLink, pageWhatsAppMessage } from '@/lib/contact';
import { scrollToTopIfOn } from '@/lib/scrollToTop';
import { ArrowRight, LayoutGrid, Map as MapIcon, Plane, Route, Ruler } from 'lucide-react';
import type { HeaderNav, NavGroup, NavHub, NavMenu } from '@/config/navigation';
import styles from './Navbar.module.css';

/*
  NAVBAR — 5 Design Principles:
  Balance:    Logo (left) | Services / Locations / Cross Border / Company (center) | WhatsApp icon + Book Now + language (right)
  Alignment:  Services / Locations / Cross Border: categories stacked on the left, the selected
              category's links as wrapping chips on the right (an accordion in the mobile drawer)
  Proximity:  Each dropdown groups its links into categories (Services: transport/airports/tours;
              Locations: major cities/Eastern & industrial/tourism/Gulf; Cross Border: by country/popular routes)
  Repetition: Same category + chip layout in every multi-group dropdown, and one highlighted
              "view all" hub style at the foot of each (Dec 2026)
  Contrast:   Light links on dark blue header bg; white dropdown panel; gold "Book Now" + green WhatsApp CTA

  Column data (serviceGroups/locationGroups/crossBorderGroups/companyGroups)
  lives in config/navigation.ts — Execution Brief v3 W9 — so a new W7 city/
  airport/route page shows up here without editing this file.
*/

type DropdownKey = 'services' | 'locations' | 'border' | 'company';

const HUB_ICONS: Record<NavHub['icon'], typeof LayoutGrid> = {
    grid: LayoutGrid,
    map: MapIcon,
    route: Route,
    ruler: Ruler,
    plane: Plane,
};

/** "View all" links: one highlighted style at the foot of every dropdown. */
const HubLinks = ({ hubs, pathname, onLinkClick }: { hubs: NavHub[]; pathname: string; onLinkClick: () => void }) => (
    <div className={styles.hubs}>
        {hubs.map((hub) => {
            const Icon = HUB_ICONS[hub.icon];
            return (
                <IntentLink
                    key={hub.href}
                    href={hub.href}
                    className={styles.hub}
                    onClick={onLinkClick}
                    aria-current={hub.href === pathname ? 'page' : undefined}
                >
                    <Icon size={16} strokeWidth={2} aria-hidden="true" />
                    {hub.label}
                    <ArrowRight size={15} strokeWidth={2.25} aria-hidden="true" className={styles.hubArrow} />
                </IntentLink>
            );
        })}
    </div>
);

/**
 * Stacked categories with horizontal chips (Dec 2026), for the dropdowns
 * with several groups. One DOM serves both layouts:
 *  - desktop: categories in a column on the left, the selected one's chips
 *    on the right (CSS grid; each group wrapper is display: contents);
 *  - drawer: an accordion, the chips expanding under their category.
 * Every group's links stay in the HTML; inactive ones are only hidden with
 * CSS, so crawlers and no-JS visitors still get all of them.
 */
const StackedPanel = ({ id, menu, open, pathname, isDrawer, onLinkClick }: {
    id: string; menu: NavMenu; open: boolean; pathname: string; isDrawer: boolean; onLinkClick: () => void;
}) => {
    // Default: the category holding the current page, else the first. It is
    // selected again every time the panel opens.
    const defaultIndex = Math.max(0, menu.groups.findIndex((g) => g.items.some((i) => i.href === pathname)));
    const [active, setActive] = useState<number | null>(defaultIndex);
    const [prevOpen, setPrevOpen] = useState(open);
    if (open !== prevOpen) {
        setPrevOpen(open);
        if (open) setActive(defaultIndex);
    }
    // Desktop always shows one category; the drawer can have all closed.
    const shown = isDrawer ? active : (active ?? 0);
    const count = menu.groups.length;

    // Arrow keys only move focus; Enter / Space (a click) selects.
    const focusCat = (i: number) => {
        const next = (i + count) % count;
        document.getElementById(`${id}-cat-${next}`)?.focus();
    };

    return (
        <div id={id} className={`${styles.dropdownMenu} ${styles.stackMenu} ${open ? styles.dropdownMenuOpen : ''}`}>
            <div className={styles.stack} style={{ '--cats': count } as React.CSSProperties}>
                {menu.groups.map((group, i) => {
                    const on = shown === i;
                    return (
                        <div key={group.label} className={styles.stackGroup}>
                            <button
                                id={`${id}-cat-${i}`}
                                type="button"
                                className={styles.stackCat}
                                aria-expanded={on}
                                aria-controls={`${id}-chips-${i}`}
                                // Click (or Enter / Space) only, never hover: on the way
                                // from a category to its chips the pointer crosses the
                                // other categories, and hover used to switch the chips.
                                onClick={() => setActive((cur) => (isDrawer && cur === i ? null : i))}
                                onKeyDown={(e) => {
                                    if (e.key === 'ArrowDown') { e.preventDefault(); focusCat(i + 1); }
                                    else if (e.key === 'ArrowUp') { e.preventDefault(); focusCat(i - 1); }
                                    else if (e.key === 'Home') { e.preventDefault(); focusCat(0); }
                                    else if (e.key === 'End') { e.preventDefault(); focusCat(count - 1); }
                                }}
                            >
                                {group.label}
                                <ChevronDownIcon size={14} className={styles.stackCatIcon} />
                            </button>
                            <div
                                id={`${id}-chips-${i}`}
                                role="group"
                                aria-labelledby={`${id}-cat-${i}`}
                                className={`${styles.stackChips} ${on ? styles.stackChipsOn : ''}`}
                            >
                                <div className={styles.stackChipsClip}>
                                    <div className={styles.chipList}>
                                        {group.items.map((item) => (
                                            <IntentLink
                                                key={item.href}
                                                href={item.href}
                                                className={styles.chip}
                                                onClick={onLinkClick}
                                                aria-current={item.href === pathname ? 'page' : undefined}
                                            >
                                                {item.label}
                                            </IntentLink>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            {menu.hubs && <HubLinks hubs={menu.hubs} pathname={pathname} onLinkClick={onLinkClick} />}
        </div>
    );
};

/** Columns in a mega-menu: at most 3; four groups sit two by two. */
const columnsFor = (groups: NavGroup[]) => (groups.length === 4 ? 2 : Math.min(groups.length, 3));

/** Plain list panel: the Company dropdown (a single group). */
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

    const navLinksRef = useRef<HTMLDivElement>(null);

    /*
      Desktop hover behaviour (Dec 2026 fix: crossing the next menu item on the
      way to a panel's right side used to switch menus).
      - Hover opens after OPEN_DELAY; leaving closes after CLOSE_DELAY, and
        coming back into the item or its panel in time cancels the close.
      - While a panel is open, another item takes over only after the pointer
        rests on it for SWITCH_DELAY. Moving down across it (towards the
        open panel) restarts that wait, so a diagonal path never switches.
      - A click pins the panel: it then stays open, whatever the hover does,
        until a click outside, Escape, or a click on another item.
      Touch and the mobile drawer never use any of this (pointerType check).
    */
    const OPEN_DELAY = 120;
    const SWITCH_DELAY = 200;
    const CLOSE_DELAY = 300;
    const openRef = useRef<DropdownKey | null>(null);
    const pinnedRef = useRef(false);
    const pendingRef = useRef<{ key: DropdownKey; timer: number } | null>(null);
    const closeTimerRef = useRef<number | undefined>(undefined);
    const lastYRef = useRef(0);

    const show = useCallback((key: DropdownKey | null, pinned = false) => {
        openRef.current = key;
        pinnedRef.current = !!key && pinned;
        setOpenDropdown(key);
    }, []);
    const cancelPending = () => {
        if (pendingRef.current) window.clearTimeout(pendingRef.current.timer);
        pendingRef.current = null;
    };
    const cancelClose = () => window.clearTimeout(closeTimerRef.current);
    const schedule = (key: DropdownKey, delay: number) => {
        cancelPending();
        pendingRef.current = { key, timer: window.setTimeout(() => { pendingRef.current = null; show(key); }, delay) };
    };
    // Keep the refs in step when the state changes elsewhere (drawer closing).
    useEffect(() => {
        openRef.current = openDropdown;
        if (!openDropdown) pinnedRef.current = false;
    }, [openDropdown]);
    useEffect(() => () => {
        if (pendingRef.current) window.clearTimeout(pendingRef.current.timer);
        window.clearTimeout(closeTimerRef.current);
    }, []);

    const isMouse = (e: React.PointerEvent) => e.pointerType === 'mouse' && !isDrawer;
    const onItemEnter = (key: DropdownKey, e: React.PointerEvent) => {
        if (!isMouse(e)) return;
        cancelClose();
        lastYRef.current = e.clientY;
        if (openRef.current === key) { cancelPending(); return; }
        if (pinnedRef.current) return; // a clicked-open panel stays
        schedule(key, openRef.current ? SWITCH_DELAY : OPEN_DELAY);
    };
    const onItemMove = (key: DropdownKey, e: React.PointerEvent) => {
        if (!isMouse(e)) return;
        const dy = e.clientY - lastYRef.current;
        lastYRef.current = e.clientY;
        // Heading down towards the open panel: not a rest, so wait again.
        if (pendingRef.current?.key === key && openRef.current && openRef.current !== key && dy > 0) {
            schedule(key, SWITCH_DELAY);
        }
    };
    const onItemLeave = (key: DropdownKey, e: React.PointerEvent) => {
        if (!isMouse(e)) return;
        if (pendingRef.current?.key === key) cancelPending();
        if (!openRef.current || pinnedRef.current) return;
        cancelClose();
        closeTimerRef.current = window.setTimeout(() => {
            if (!pinnedRef.current) show(null);
        }, CLOSE_DELAY);
    };

    // A click or tap outside the menus closes an open desktop panel.
    useEffect(() => {
        if (!openDropdown || isDrawer) return;
        const onDown = (e: PointerEvent) => {
            if (navLinksRef.current?.contains(e.target as Node)) return;
            cancelPending();
            show(null);
        };
        document.addEventListener('pointerdown', onDown);
        return () => document.removeEventListener('pointerdown', onDown);
    }, [openDropdown, isDrawer, show]);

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
        cancelPending();
        show(null);
    };

    const toggle = (key: DropdownKey, button?: HTMLElement) => {
        cancelPending();
        cancelClose();
        if (isDrawer) {
            show(openRef.current === key ? null : key);
        } else {
            // Desktop: a click pins the panel; clicking its pinned item again
            // closes it. A panel the hover opened is pinned, not closed.
            show(openRef.current === key && pinnedRef.current ? null : key, true);
        }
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
                openRef.current = null;
                pinnedRef.current = false;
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
            show(null);
            button?.focus();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [openDropdown, isDrawer, show]);

    const navItems: { key: DropdownKey; label: string; menu: NavMenu }[] = [
        { key: 'services', label: 'Services', menu: nav.services },
        { key: 'locations', label: 'Locations', menu: nav.locations },
        { key: 'border', label: 'Cross Border', menu: nav.border },
        { key: 'company', label: 'Company', menu: nav.company },
    ];
    const holdsCurrent = (menu: NavMenu) =>
        menu.groups.some((g) => g.items.some((i) => i.href === pathname)) || !!menu.hubs?.some((h) => h.href === pathname);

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
                <div ref={navLinksRef} className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
                    {navItems.map(({ key, label, menu }) => (
                        <div
                            key={key}
                            // The plain Company list stays under its own item (it is
                            // the last one, so the way down crosses nothing); the
                            // wide panels share one centred spot under the nav.
                            className={`${styles.dropdown} ${menu.groups.length > 1 ? '' : styles.dropdownAnchored}`}
                            // Hover logic only for a real mouse on the desktop row
                            // (see OPEN_DELAY above). On a phone a tap fires
                            // pointerenter then click, and hover + toggle used to
                            // open and shut the section in one tap.
                            onPointerEnter={(e) => onItemEnter(key, e)}
                            onPointerMove={(e) => onItemMove(key, e)}
                            onPointerLeave={(e) => onItemLeave(key, e)}
                            // Keyboard: tabbing out of a desktop dropdown closes it.
                            onBlur={(e) => {
                                if (isDrawer) return;
                                if (!e.currentTarget.contains(e.relatedTarget as Node | null) && openRef.current === key) {
                                    show(null);
                                }
                            }}
                        >
                            <button
                                id={`nav-btn-${key}`}
                                type="button"
                                className={`${styles.link} ${holdsCurrent(menu) ? styles.linkCurrent : ''}`}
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
                            {menu.groups.length > 1 ? (
                                <StackedPanel id={`nav-menu-${key}`} menu={menu} open={openDropdown === key} pathname={pathname} isDrawer={isDrawer} onLinkClick={close} />
                            ) : (
                                <DropdownPanel id={`nav-menu-${key}`} groups={menu.groups} open={openDropdown === key} pathname={pathname} onLinkClick={close} />
                            )}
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
