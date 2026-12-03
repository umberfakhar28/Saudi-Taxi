'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import AnnouncementSlider from './AnnouncementSlider';
import Navbar from './Navbar';
import type { HeaderNav } from '@/config/navigation';
import FloatingWhatsApp from './FloatingWhatsApp';
import MobileBottomNav from './MobileBottomNav';

/**
 * The English site chrome. The menu data (nav) and the Footer come in as
 * props from app/layout.tsx, a server component: imported here, they would
 * be bundled into the browser JS of every page together with the data files
 * they are built from (Dec 2026 performance pass).
 */
export default function PublicLayout({ children, nav, footer }: { children: React.ReactNode; nav: HeaderNav; footer: React.ReactNode }) {
    const pathname = usePathname();
    const isAdmin = pathname.startsWith('/admin');
    // /ar routes render their own ArabicNavbar/ArabicFooter (see src/app/(ar)/ar/layout.tsx)
    // wrapped in a dir="rtl" container — skip the English chrome here. That
    // layout mounts its own <FloatingWhatsApp /> too (§3 of the Homepage
    // Hero + Multi-Mode Search addendum calls for it site-wide).
    const isArabic = pathname.startsWith('/ar');
    // The homepage header used to float see-through over the hero photo
    // until scrolled. The redesigned hero is plain navy, so a see-through
    // navy header looked the same as a solid one, cost a scroll listener and
    // re-renders, and failed contrast checks (axe could not resolve the
    // background). Dec 2026: the header is solid on every page.

    // Lifted up (rather than kept local to Navbar) so the mobile bottom
    // nav's "Menu" button can open/close the exact same drawer as the
    // header's hamburger, instead of the two maintaining separate state.
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

    // No separate "close drawer on route change" effect — every Link
    // inside the drawer (Navbar.tsx) already calls close() in its own
    // onClick, synchronously, before navigation ever starts, which covers
    // every actual way the drawer's own contents can trigger a route
    // change. An effect keyed on `pathname` would be redundant and would
    // also trip this project's react-hooks/set-state-in-effect rule for
    // no real benefit.

    // Marks <body> only on the pages that actually render MobileBottomNav
    // below (not /admin, not /ar), so the fixed bar's reserved bottom
    // padding (globals.css, `body.has-bottom-nav`) never applies to a page
    // that doesn't have the bar — admin's own fixed layout in particular
    // shouldn't gain unrelated bottom spacing.
    useEffect(() => {
        const hasBottomNav = !isAdmin && !isArabic;
        document.body.classList.toggle('has-bottom-nav', hasBottomNav);
        return () => document.body.classList.remove('has-bottom-nav');
    }, [isAdmin, isArabic]);

    if (isAdmin) return <>{children}</>;
    if (isArabic) return <>{children}</>;

    return (
        <>
            <AnnouncementSlider />
            <Navbar nav={nav} menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((v) => !v)} onCloseMenu={closeMenu} />
            {children}
            {footer}
            <FloatingWhatsApp />
            <MobileBottomNav menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((v) => !v)} />
        </>
    );
}
