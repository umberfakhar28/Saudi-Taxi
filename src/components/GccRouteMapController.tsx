'use client';

import { useEffect } from 'react';
import { gaEvent } from '@/lib/analytics';

/**
 * The GCC route map's only JavaScript (Dec 2026). Renders nothing; it wires
 * up the server-rendered markup in GccRouteMap:
 *
 *  · Route tabs and the "All routes" rows select a route: the map highlights
 *    it and dims the rest, and the panel swaps to that route's card.
 *    A plain click on a row selects; a modified/middle click still opens
 *    the route page, and without JavaScript every row is a normal link.
 *  · Animations run only while the section is on screen, and never under
 *    prefers-reduced-motion (CSS also parks the cars and stops the flow).
 *  · map_route_select goes to GA4. WhatsApp clicks are already reported by
 *    WhatsAppTracking from the card's data-wa-cta / data-route.
 */
export default function GccRouteMapController({ id }: { id: string }) {
    useEffect(() => {
        const root = document.getElementById(id);
        const svg = root?.querySelector<SVGSVGElement>('svg[data-mode]');
        if (!root || !svg) return;

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
        let inView = false;
        const sync = () => {
            const run = inView && !reduce.matches;
            root.toggleAttribute('data-paused', !run);
            try {
                if (run) svg.unpauseAnimations();
                else svg.pauseAnimations();
            } catch {
                // SMIL unsupported: the cars simply stay put.
            }
        };
        const io = new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            sync();
        });
        io.observe(root);
        reduce.addEventListener('change', sync);
        sync();

        const select = (route: string, ga: string | null, focusCard: boolean) => {
            const all = route === 'all';
            svg.setAttribute('data-mode', all ? 'all' : 'one');
            svg.querySelectorAll<SVGElement>('[data-r]').forEach((el) => {
                el.toggleAttribute('data-on', !all && el.getAttribute('data-r') === route);
            });
            root.querySelectorAll<HTMLButtonElement>('button[data-pick]').forEach((b) => {
                b.setAttribute('aria-pressed', String(b.dataset.pick === route));
            });
            root.querySelectorAll<HTMLElement>('[data-panel]').forEach((p) => {
                p.hidden = p.dataset.panel !== route;
            });
            if (!all) {
                gaEvent('map_route_select', { route: ga || route, map_route: route });
                if (focusCard) root.querySelector<HTMLElement>(`[data-panel="${route}"] h3`)?.focus();
            }
        };

        const onClick = (e: MouseEvent) => {
            const el = (e.target as Element | null)?.closest<HTMLElement>('[data-pick]');
            if (!el || !root.contains(el)) return;
            const isLink = el.tagName === 'A';
            if (isLink && (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) return;
            if (isLink) e.preventDefault();
            select(el.dataset.pick || 'all', el.dataset.ga ?? null, isLink);
        };
        root.addEventListener('click', onClick);

        return () => {
            io.disconnect();
            reduce.removeEventListener('change', sync);
            root.removeEventListener('click', onClick);
        };
    }, [id]);

    return null;
}
