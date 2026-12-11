'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { analyticsAllowed, analyticsPageAllowed, ensureRegion, loadGoogleAnalytics, pauseAnalytics } from '@/lib/consent';

/**
 * GA4 for the whole site (property G-TQZY85DG7H, see lib/consent).
 *
 * Loads once per visit, once the page is idle after loading (or at the
 * first tap, key press or scroll, if that comes sooner), but only when:
 *
 *  - the page is on the live domain and outside /admin (analyticsPageAllowed:
 *    no data from local runs, preview deployments or the admin portal);
 *  - the visitor's consent position allows it:
 *      · not in the EU/EEA, UK or Switzerland, and no Reject stored: loads at
 *        once;
 *      · in those regions: nothing loads until Accept in the cookie banner,
 *        which then calls the same loader itself.
 *
 * Page views: the config call records the first one; later in-site
 * navigations are recorded by GA's own enhanced measurement ("page changes
 * based on browser history events"). Nothing here sends a page_view by hand,
 * so each navigation counts once.
 *
 * A client-side navigation into /admin (e.g. an owner opening the portal from
 * the site) pauses collection, and leaving it resumes, so staff page views
 * never reach the property even in a tab where GA is already running.
 *
 * gaEvent() in lib/analytics does nothing while gtag is absent, so for a
 * visitor who has not accepted, events are simply never sent.
 */
export default function GoogleAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!analyticsPageAllowed()) return undefined;

    // When to start (12 Dec 2026, homepage performance): gtag.js is ~670 ms
    // of script on a mid-range phone, and running it straight after
    // hydration landed it in the page's busiest moment. It now starts when
    // the browser is idle after the load event, or at the visitor's first
    // tap / key / scroll, whichever comes first. A tap starts it before its
    // click fires: loadGoogleAnalytics defines the gtag queue synchronously
    // (for returning visitors, whose region cookie is already set), so a
    // WhatsApp click is queued and sent once gtag.js arrives, never lost.
    let started = false;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const INPUTS = ['pointerdown', 'keydown', 'touchstart', 'scroll'] as const;

    const start = () => {
      if (started) return;
      started = true;
      cleanup();
      // ensureRegion is instant once the gts_region cookie exists; on a
      // first visit it waits for one small /api/region call before deciding.
      ensureRegion().then(() => {
        if (analyticsAllowed()) loadGoogleAnalytics();
      });
    };
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === 'function') idleId = window.requestIdleCallback(start, { timeout: 3000 });
      else timer = setTimeout(start, 1500);
    };
    function cleanup() {
      INPUTS.forEach((type) => window.removeEventListener(type, start, true));
      window.removeEventListener('load', whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (timer !== undefined) clearTimeout(timer);
    }

    INPUTS.forEach((type) => window.addEventListener(type, start, { capture: true, passive: true, once: true }));
    if (document.readyState === 'complete') whenIdle();
    else window.addEventListener('load', whenIdle, { once: true });
    return cleanup;
  }, []);

  useEffect(() => {
    pauseAnalytics(!analyticsPageAllowed(pathname));
  }, [pathname]);

  return null;
}
