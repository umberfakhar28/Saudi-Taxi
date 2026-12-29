import type { Metadata, Viewport } from "next";
import Script from "next/script";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import WhatsAppTracking from "@/components/WhatsAppTracking";
import CookieBanner from "@/components/CookieBanner";
import { SITE_CONFIG } from "@/lib/seo";
import { localBusinessSchema, websiteSchema, jsonLd } from "@/lib/jsonld";
import localFont from 'next/font/local';

/*
 * What the two root layouts share. Since Dec 2026 (Search Console, Part 2)
 * the site has two root layouts, one per route group, so that Arabic pages
 * are served as <html lang="ar" dir="rtl"> from the server instead of an
 * English document with an RTL <div> inside:
 *
 *   src/app/(site)/layout.tsx  English pages and /admin  <html lang="en">
 *   src/app/(ar)/layout.tsx    everything under /ar      <html lang="ar" dir="rtl">
 *
 * Route group folders are not part of the URL. Moving between the two
 * groups is a full page load (Next.js cannot swap the <html> element
 * client-side), which only happens on the language switch.
 *
 * Fonts, metadata, the site-wide JSON-LD and the body scripts live here so
 * the two layouts cannot drift apart. Fonts must be loaded in a module
 * under src/app for the './fonts/...' paths below to resolve.
 */

/**
 * Fonts are self-hosted from src/app/fonts/, not fetched from Google at
 * build time.
 *
 * Why: `next/font/google` made every production build depend on a live
 * fetch from fonts.gstatic.com, and Google intermittently answers the CSS
 * API with its dynamic slice URLs (`/l/font?kit=...`) instead of static
 * paths. Those carry their own query string, which Turbopack cannot parse —
 * it embeds the font URL inside its own query and then asserts there is
 * exactly one. Deploys failed with 16 `Module not found` errors on
 * `@vercel/turbopack-next/internal/font/google/font` and the message
 * `next/font/google queries have exactly one entry`. It took down the
 * deploys for 87e2b75 and ccffc1a on 2026-11-05. A retry is a coin flip on
 * which URL shape Google returns, not a fix; self-hosting removes the
 * dependency outright.
 *
 * Both files are the official upstream variable fonts, and both match the
 * version Google was serving (Inter 4.001, Plus Jakarta Sans 2.071) on
 * unitsPerEm, hhea/OS/2 typo ascent, descent, line gap, cap height and
 * x-height — see docs/self-hosted-fonts.md for the measurements and
 * provenance.
 *
 * The CSS variable names are unchanged, but note what next/font/local does
 * with family names: it derives them from the JS variable, so these emit
 * `font-family: inter` and `font-family: plusJakartaSans`, not the real
 * names next/font/google used. globals.css used to re-declare both
 * variables at :root with literal "Plus Jakarta Sans" / "Inter" names, and
 * it loads after this, so it won the cascade. "Inter" would still have
 * matched (CSS family matching is case-insensitive) but "Plus Jakarta
 * Sans" would have matched nothing and every heading would have quietly
 * dropped to Inter.
 *
 * So the fallback tails that used to live in those :root declarations are
 * passed here instead, and the duplicate declarations are gone: these two
 * calls are now the single source of both variables.
 */
export const inter = localFont({
  // Latin subset of InterVariable (Dec 2026 performance pass: 345 KB → 77 KB):
  // Basic Latin, Latin-1, Latin Extended-A, punctuation, currency, arrows and
  // a few symbols; weights 300–800 (all the site uses); optical size fixed at
  // 14, Inter's text default. Arabic was never in Inter (system font). The
  // full file is in Desktop/gulftripservice-archive/fonts-original-2026-12-01.
  src: './fonts/inter-latin.woff2',
  weight: '300 800',
  style: 'normal',
  variable: '--font-body',
  display: 'swap',
  // The tail of the old globals.css --font-body declaration.
  fallback: ['system-ui', '-apple-system', 'sans-serif'],
})

export const plusJakartaSans = localFont({
  // Latin subset, weights 400–800 (60 KB → 32 KB, Dec 2026).
  src: './fonts/plus-jakarta-sans-latin.woff2',
  // The subset keeps the axis from 400 to 800, the range headings use.
  weight: '400 800',
  style: 'normal',
  variable: '--font-heading',
  display: 'swap',
  // The tail of the old globals.css --font-heading declaration. 'Inter'
  // resolves to the face above: CSS family names are case-insensitive.
  fallback: ['Inter', 'system-ui', 'sans-serif'],
})

export const siteMetadata: Metadata = {
  title: {
    default: SITE_CONFIG.defaultTitle,
    template: `%s | ${SITE_CONFIG.siteName}`,
  },
  description: SITE_CONFIG.defaultDescription,
  metadataBase: new URL(SITE_CONFIG.baseUrl),
  // The number is WhatsApp only: stop iOS/Android turning it into a call link.
  formatDetection: { telephone: false },
  alternates: { canonical: SITE_CONFIG.baseUrl },
  openGraph: {
    siteName: SITE_CONFIG.siteName,
    locale: SITE_CONFIG.locale,
    type: "website",
    images: [{
      url: `${SITE_CONFIG.baseUrl}${SITE_CONFIG.defaultOgImage}`,
      width: 1200,
      height: 630,
      type: "image/png",
      alt: `${SITE_CONFIG.siteName}: private transfers across Saudi Arabia and the GCC`,
    }],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_CONFIG.baseUrl}${SITE_CONFIG.defaultOgImage}`],
  },
  // Navy tile, gold waves, ivory pin: the site palette (globals.css). The
  // PNGs are for browsers without SVG favicons; iOS ignores an SVG touch
  // icon, so it gets a 180px PNG. favicon.ico (16/32/48) is src/app's.
  icons: {
    icon: [
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
      // Google Search wants a square favicon in a multiple of 48 px.
      { url: "/icons/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icons/icon-96.png", type: "image/png", sizes: "96x96" },
      { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icons/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icons/icon-16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [
      { rel: "logo", url: "/logo.svg?v=2" },
    ],
  },
  verification: {
    // Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in .env.local once you
    // create a Google Search Console property (HTML tag method).
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    }),
    other: {
      "msvalidate.01": ["995aadf700384f5c8ef4ad71bc79ab65"],
    },
  },
};

/** Browser chrome (Android address bar, PWA title bar) in the header navy. */
export const siteViewport: Viewport = {
  themeColor: "#081827",
};

/** Class names that expose --font-body and --font-heading on <html>. */
export const fontClassName = `${inter.variable} ${plusJakartaSans.variable}`;

/** Site-wide JSON-LD for <head>: the business and the website. */
export function SiteSchemas() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: jsonLd([localBusinessSchema(), websiteSchema()]) }}
    />
  );
}

/** Analytics, WhatsApp click tracking and the cookie banner (top of <body>). */
export function SiteTracking() {
  return (
    <>
      <GoogleAnalytics />
      <WhatsAppTracking />
      <CookieBanner />
    </>
  );
}

/** WebMCP tools (end of <body>). */
export function SiteAgentTools() {
  return (
    <>
        {/* ── WebMCP: expose site tools to AI agents via the browser ──
            https://webmachinelearning.github.io/webmcp/
            navigator.modelContext.provideContext() registers structured tools
            that AI agents (e.g. Chrome built-in AI) can discover and call.    */}
        <Script
          id="webmcp-provider"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
(function () {
  if (typeof navigator === 'undefined' || !navigator.modelContext) return;

  navigator.modelContext.provideContext({
    tools: [
      {
        name: 'get_quote',
        description: 'Request a taxi fare quote for a route in Saudi Arabia (Makkah, Jeddah, Madinah and beyond).',
        inputSchema: {
          type: 'object',
          properties: {
            from: { type: 'string', description: 'Pickup city or address' },
            to:   { type: 'string', description: 'Destination city or address' },
            passengers: { type: 'number', description: 'Number of passengers (default 1)' },
            vehicle_type: {
              type: 'string',
              enum: ['sedan', 'suv', 'minivan'],
              description: 'Preferred vehicle type'
            }
          },
          required: ['from', 'to']
        },
        execute: async function (args) {
          window.location.href =
            '/book-online?from=' + encodeURIComponent(args.from || '') +
            '&to='   + encodeURIComponent(args.to   || '') +
            '&mode=transfers' +
            (args.passengers ? '&passengers=' + args.passengers : '');
          return { status: 'navigating', url: window.location.href };
        }
      },
      {
        name: 'book_taxi',
        description: 'Book a taxi service in Saudi Arabia.',
        inputSchema: {
          type: 'object',
          properties: {
            from: { type: 'string', description: 'Pickup location' },
            to:   { type: 'string', description: 'Destination' },
            date: { type: 'string', format: 'date-time', description: 'Pickup datetime (ISO 8601)' },
            passengers: { type: 'number', description: 'Number of passengers' },
            name:  { type: 'string', description: 'Passenger full name' },
            phone: { type: 'string', description: 'Contact phone number' }
          },
          required: ['from', 'to', 'date', 'name', 'phone']
        },
        execute: async function (args) {
          var qs = new URLSearchParams({
            from: args.from || '',
            to:   args.to   || '',
            date: args.date || '',
            name: args.name || '',
            phone: args.phone || ''
          });
          if (args.passengers) qs.set('passengers', String(args.passengers));
          window.location.href = '/book-online?' + qs.toString();
          return { status: 'navigating', url: window.location.href };
        }
      },
      {
        name: 'contact_support',
        description: 'Navigate to the Gulf Trip Service contact page to reach customer support.',
        inputSchema: {
          type: 'object',
          properties: {
            message: { type: 'string', description: 'Pre-filled message for the support team' }
          }
        },
        execute: async function (args) {
          var url = '/contact-us';
          if (args && args.message) url += '?message=' + encodeURIComponent(args.message);
          window.location.href = url;
          return { status: 'navigating', url: url };
        }
      }
    ]
  }).catch(function () {
    // WebMCP not supported in this browser — silently skip
  });
})();
            `
          }}
        />
    </>
  );
}
