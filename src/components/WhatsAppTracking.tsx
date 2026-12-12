'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import {
  pageTemplateFromPath,
  trackBookOnlineClick,
  trackCtaClick,
  trackRouteCardClick,
  trackEmailClick,
  trackFormStart,
  trackWhatsAppClick,
  whatsAppDestination,
  type LeadFormType,
} from '@/lib/analytics';

/**
 * Records which WhatsApp button a visitor actually pressed.
 *
 * WhatsApp is the main way enquiries arrive, and until now every WhatsApp
 * button on this site was invisible: a customer could message us from a
 * route page, a pricing table, the floating bubble or the footer and all
 * four looked identical afterwards. There was no way to answer "which pages
 * produce enquiries?", which is the question most decisions about this site
 * depend on.
 *
 * ── Why one delegated listener, not one handler per button ──
 * Most of these buttons live in server components: RoutePage, DistancePage,
 * CityServicePage and the rest render over a hundred pages between them. An
 * onClick would force each of those files to become a client component,
 * shipping a large amount of currently server-only JSX to the browser and
 * slowing down the exact pages that earn the organic traffic.
 *
 * One capture-phase listener on `document` avoids all of that, and it cannot
 * be forgotten: a WhatsApp link added to a new page next month is tracked
 * the day it ships. It is also the reason there is exactly one handler per
 * click — there is no second tracking layer anywhere that could double-count.
 *
 * ── Where the two labels come from ──
 * `data-wa-cta` on the anchor names the button's position ("hero",
 * "pricing-table", "footer-contact", "floating-button"). `data-page-template`
 * on the page's root element names the page family ("route", "distance",
 * "city"). Both are plain HTML attributes, so server components carry them
 * freely, and the template is declared by the component that renders the
 * page rather than guessed from the URL.
 *
 * Anything unlabelled reports its nearest landmark and, failing that,
 * "unlabelled" — deliberately not a guess. A visible "unlabelled" count in
 * GA is a reminder that a button needs an attribute; a plausible-looking
 * wrong label would quietly corrupt the numbers it is supposed to produce.
 *
 * ── What is never sent ──
 * No name, phone number, booking detail or message text. The pre-filled
 * WhatsApp message is stripped from the URL before anything is reported —
 * see whatsAppDestination in lib/analytics.
 */

/** wa.me and the long-form API host are the only two shapes WhatsApp uses. */
const WHATSAPP_LINK_SELECTOR = 'a[href*="wa.me"], a[href*="api.whatsapp.com"]';

/**
 * Email links ride on the same listener, for the same reasons: they sit in
 * the same server-rendered pages, and one listener means one count per tap.
 * They report as email_click, with their position from the same data-wa-cta
 * attribute (or the nearest landmark), so "footer-contact" means the same
 * place for either channel. (Call buttons were tracked here as phone_click
 * until 15 Nov 2026, when every call option was removed from the site.)
 */
const EMAIL_LINK_SELECTOR = 'a[href^="mailto:"]';

/** Links to the booking page ride on the same listener (book_online_click). */
const BOOK_LINK_SELECTOR = 'a[href^="/book-online"]';

/** Other CTA links mark themselves with data-cta="<name>" (cta_click). */
const CTA_LINK_SELECTOR = 'a[data-cta]';

/** The route a page declares with data-route, e.g. "Dammam-Bahrain". */
function routeFor(anchor: Element): string | undefined {
  return anchor.closest('[data-route]')?.getAttribute('data-route')?.trim() || undefined;
}

/**
 * Lead forms mark themselves with data-track-form="booking" | "contact" |
 * "destination_enquiry"; the first focus inside one is its form_start.
 */
const FORM_SELECTOR = '[data-track-form]';
const FORM_TYPES: readonly LeadFormType[] = ['booking', 'contact', 'destination_enquiry'];

/**
 * Vehicle cards and price rows name their vehicle with data-vehicle on the
 * button (a value from the site's own fleet data, never customer input).
 */
function vehicleFor(anchor: Element): string | undefined {
  return anchor.closest('[data-vehicle]')?.getAttribute('data-vehicle')?.trim() || undefined;
}

/**
 * The admin portal is excluded, and not as a matter of taste.
 *
 * Admin WhatsApp links point the other way — our team messaging a customer
 * about an existing booking — so the number in the URL is the customer's own
 * phone number, sitting in the path where stripping the query cannot remove
 * it. Reporting those links would put customer phone numbers into Google
 * Analytics. They are also outbound staff replies, so counting them would
 * inflate the enquiry numbers with our own activity.
 */
const EXCLUDED_PATH = /^\/admin(\/|$)/;

function ctaSourceFor(anchor: Element): string {
  const explicit = anchor.closest('[data-wa-cta]')?.getAttribute('data-wa-cta')?.trim();
  if (explicit) return explicit;

  // No attribute: name the landmark it sits in, which is at least true,
  // rather than inventing a position.
  if (anchor.closest('footer')) return 'unlabelled-footer';
  if (anchor.closest('header, nav')) return 'unlabelled-nav';
  if (anchor.closest('form')) return 'unlabelled-form';
  return 'unlabelled';
}

/**
 * The page family, read from whichever element on the page declares it.
 *
 * Deliberately a document-level lookup rather than `closest()` on the
 * anchor. The template is a property of the page, not of the button's
 * ancestry, and the navbar, footer and mobile bottom bar all sit outside the
 * <main> that carries the attribute — three quarters of every click. Walking
 * up from the anchor would have reported "other" for all of them and thrown
 * away the one thing worth knowing about a footer click: which page the
 * visitor was reading when they pressed it.
 *
 * Falls back to the path for the one-off pages that no shared template
 * renders.
 */
function pageTemplateFor(path: string): string {
  const declared = document
    .querySelector('[data-page-template]')
    ?.getAttribute('data-page-template')
    ?.trim();
  return declared || pageTemplateFromPath(path);
}

export default function WhatsAppTracking() {
  const pathname = usePathname();

  // The listener is attached once; the path it reports has to stay current
  // across client-side navigations, so it reads a ref rather than closing
  // over the first value it ever saw.
  // Updated in an effect, not during render (react-hooks/refs). A click can
  // only happen after the commit, by which time the effect has run.
  const pathRef = useRef(pathname);
  useEffect(() => {
    pathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      // Share buttons on posts (ShareButtons) are not enquiries.
      if (target.closest("[data-share]")) return;

      // Homepage route cards (PopularRoutes): their own event.
      const routeCard = target.closest("a[data-route-card]");
      if (routeCard) {
        const path = pathRef.current || window.location.pathname;
        trackRouteCardClick({
          routeName: routeCard.getAttribute("data-route-card") || "",
          linkUrl: routeCard.getAttribute("href") || "",
          list: routeCard.closest("[data-route-list]")?.getAttribute("data-route-list") || undefined,
          pagePath: path,
          pageLocation: `${window.location.origin}${window.location.pathname}`,
        });
        return;
      }

      const anchor = target.closest(WHATSAPP_LINK_SELECTOR);
      const mailAnchor = anchor ? null : target.closest(EMAIL_LINK_SELECTOR);
      const bookAnchor = anchor || mailAnchor ? null : target.closest(BOOK_LINK_SELECTOR);
      const ctaAnchor = anchor || mailAnchor || bookAnchor ? null : target.closest(CTA_LINK_SELECTOR);
      if (!anchor && !mailAnchor && !bookAnchor && !ctaAnchor) return;

      const path = pathRef.current || window.location.pathname;
      if (EXCLUDED_PATH.test(path)) return;

      const pageLocation = `${window.location.origin}${window.location.pathname}`;
      if (bookAnchor) {
        trackBookOnlineClick(ctaSourceFor(bookAnchor), pageTemplateFor(path), { pagePath: path, pageLocation, route: routeFor(bookAnchor) });
        return;
      }
      if (ctaAnchor) {
        trackCtaClick(ctaSourceFor(ctaAnchor), pageTemplateFor(path), {
          pagePath: path,
          pageLocation,
          cta: ctaAnchor.getAttribute('data-cta') || '',
          linkUrl: ctaAnchor.getAttribute('href') || '',
          route: routeFor(ctaAnchor),
        });
        return;
      }
      if (mailAnchor) {
        trackEmailClick(ctaSourceFor(mailAnchor), { pagePath: path, pageLocation });
        return;
      }
      if (!anchor) return;

      trackWhatsAppClick(ctaSourceFor(anchor), pageTemplateFor(path), {
        pagePath: path,
        pageLocation,
        linkUrl: whatsAppDestination(anchor.getAttribute('href') || ''),
        vehicle: vehicleFor(anchor),
        route: routeFor(anchor),
      });
    };

    // First interaction inside a lead form = form_start (trackFormStart keeps
    // it to once per form per page view). focusin bubbles, so one listener
    // covers every form, including ones rendered after navigation. change and
    // input are listened to as well: Safari does not focus a radio button or
    // checkbox when it is clicked, and /book-online opens with radio cards.
    const onFocusIn = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const form = target.closest(FORM_SELECTOR);
      if (!form) return;
      const type = form.getAttribute('data-track-form') as LeadFormType;
      if (!FORM_TYPES.includes(type)) return;
      const path = pathRef.current || window.location.pathname;
      if (EXCLUDED_PATH.test(path)) return;
      trackFormStart(type, path, form.getAttribute('data-form-location') || undefined);
    };

    // Capture phase: the event is seen on the way down, so a handler further
    // in that stops propagation cannot silently drop the measurement. The
    // link is never intercepted — no preventDefault, nothing awaited — so
    // WhatsApp opens exactly as it did before, blocked analytics or not.
    document.addEventListener('click', onClick, true);
    const formEvents = ['focusin', 'change', 'input'] as const;
    formEvents.forEach((name) => document.addEventListener(name, onFocusIn, true));
    return () => {
      document.removeEventListener('click', onClick, true);
      formEvents.forEach((name) => document.removeEventListener(name, onFocusIn, true));
    };
  }, []);

  return null;
}
