import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // src/app/global-not-found.tsx: the 404 for unknown URLs now that the site
  // has two root layouts ((site) and (ar)).
  experimental: { globalNotFound: true },
  images: {
    // Optimised images are kept for 31 days instead of the 4-hour default, so
    // the same photo is not re-encoded (an image transformation, and CPU)
    // every few hours. Source files in /public rarely change; when one does,
    // give it a new filename. docs/perf/perf-report.md, fix F4.
    minimumCacheTTL: 2678400,
  },
  async headers() {
    // Conservative, non-breaking security headers only (Admin Portal audit
    // §23). A strict Content-Security-Policy is deliberately NOT included
    // here: this site renders JSON-LD structured data via
    // dangerouslySetInnerHTML inline <script> tags on most pages, and a
    // script-src CSP would need a per-request nonce threaded through every
    // one of those to avoid breaking them — a much larger, higher-risk
    // change than this pass warrants. Everything below is safe because it
    // doesn't restrict what the page itself is allowed to load or render.
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      // Browser caching for files served straight from /public (fix F4).
      // Vercel's default for these is max-age=0, so every visit re-checked
      // every image. Not `immutable`: these filenames carry no content hash,
      // so a replaced image must still be picked up — 7 days for images and
      // video, a year for the fonts (they never change in place).
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000" }],
      },
      {
        source: "/:path*\\.(png|jpg|jpeg|webp|avif|gif|svg|ico|mp4|webm)",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Indexing plan, merges done 23 Dec 2026 (GSC 28 days to 23 Dec: the
        // guide had 36 impressions, the taxi page none, both with 0 clicks).
        // The guide's safe content (hotel districts, best times, the Makkah
        // checkpoint, Ihram-friendly cars) now lives on the taxi page.
        source: "/jeddah-to-makkah-guide",
        destination: "/jeddah-to-makkah-taxi-service",
        permanent: true,
      },
      {
        // Same plan: no GSC impressions; Masjid Quba stop, best time to leave
        // and Ihram-friendly cars moved to the taxi page.
        source: "/makkah-to-madinah-guide",
        destination: "/makkah-to-madinah-taxi-service",
        permanent: true,
      },
      {
        // Blog wave 2 (docs/seo/content/wave1-report.md §6): flight tracking,
        // a fixed price and the right car now live in the tips post.
        source: "/blog/benefits-private-airport-transfer",
        destination: "/blog/airport-transfer-tips",
        permanent: true,
      },
      {
        // Blog wave 2: executive cars and VIP arrivals are now a section of
        // the business travel guide (2 impressions, 0 clicks in 28 days).
        source: "/blog/vip-transport-saudi",
        destination: "/guides/business-travel",
        permanent: true,
      },
      {
        // Legacy dead-end booking form (non-functional, never wired to a
        // backend) superseded by /book-online — redirect instead of
        // leaving two pages competing for the same "book a taxi" intent.
        source: "/booking",
        destination: "/book-online",
        permanent: true,
      },
      {
        // Blog/guide consolidation (Search Console cannibalization audit):
        // /blog/private-vs-rental-car and /guides/rent-a-car-vs-private-driver
        // targeted the same primary intent (rental car vs private driver).
        // The guide is the stronger, more complete page and sits in the
        // guides cluster with real inbound links; the blog post had no
        // Search Console impressions, so nothing is lost. Its two genuinely
        // unique points (city driving conditions, the combination approach)
        // were merged into the guide before this redirect was added.
        source: "/blog/private-vs-rental-car",
        destination: "/guides/rent-a-car-vs-private-driver",
        permanent: true,
      },
      {
        // Same audit: /blog/hajj-transport-guide was a strict subset of
        // /guides/hajj-transportation (4 sections vs 5 — the guide also
        // covers group delegations) and was titled "Hajj 2025", which is
        // now stale. Consolidated into the evergreen guide.
        source: "/blog/hajj-transport-guide",
        destination: "/guides/hajj-transportation",
        permanent: true,
      },
      {
        // Blog and guides audit, 20 Nov 2026 (docs/seo/content/content-audit.md §3):
        // one owner page per query. The chauffeur-vs-taxi comparison now
        // lives in the rent-a-car guide; the family transport guide (vehicle
        // sizes, child seats, grandparents) in the family destinations post.
        source: "/guides/chauffeur-vs-taxi-saudi-arabia",
        destination: "/guides/rent-a-car-vs-private-driver",
        permanent: true,
      },
      {
        source: "/guides/family-travel",
        destination: "/blog/family-saudi-destinations",
        permanent: true,
      },
      {
        // /quote was a CTA-only marketing page with no actual form —
        // every /quote link sitewide now points straight at /book-online
        // (booking-flow revision brief §1); this redirect catches any
        // remaining bookmarks/indexed links/external references instead
        // of leaving them at a 404.
        source: "/quote",
        destination: "/book-online",
        permanent: true,
      },
      {
        // /services was a noindex stub duplicating /our-services (zero
        // inbound links, orphaned by design) — 301 instead of leaving a
        // dead route live. See docs/page-inventory.md (Duplicates).
        source: "/services",
        destination: "/our-services",
        permanent: true,
      },
      {
        // /about was a noindex stub duplicating /about-us (zero inbound
        // links, orphaned by design) — same reasoning as /services above.
        source: "/about",
        destination: "/about-us",
        permanent: true,
      },
      {
        // /contact was a noindex stub duplicating /contact-us (zero
        // inbound links, orphaned by design) — same reasoning as /services.
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
      {
        // Guide-consolidation (docs/page-inventory.md D2): the legacy
        // content/*.html guide had the deeper content but the service page
        // has the clean URL and existing internal links. Content migrated
        // into /jeddah-airport-taxi-service's page.tsx; this 301 keeps the
        // guide's URL (and any external links/rankings pointing at it)
        // resolving to the merged page instead of a stale duplicate.
        source: "/jeddah-airport-taxi-guide",
        destination: "/jeddah-airport-taxi-service",
        permanent: true,
      },
      {
        // Guide-consolidation W4: single coherent topic (Madinah for Umrah
        // pilgrims), migrated onto /services/madinah's CityData (Rawdah/
        // Nusuk-app guidance, length-of-stay FAQ). Human-reviewed choice —
        // see chat log — over the alternative of leaving it standalone.
        source: "/madinah-umrah-taxi-guide",
        destination: "/services/madinah",
        permanent: true,
      },
      {
        // Guide-consolidation W4: this guide was really three pages' worth
        // of content (general Umrah-transport pitch + a Ziyarat site
        // directory that /ziyarat-services-in-saudi-arabia already covers
        // almost 1:1 + Makkah city facts). Human-reviewed choice: 301 to
        // /umrah-taxi-services (closest single match for the genuinely
        // unique material — Ihram-friendly vehicles, accessibility,
        // hotel-district shuttle logistics, FAQs) rather than force it
        // all onto /services/makkah and lose most of it.
        source: "/makkah-umrah-taxi-guide",
        destination: "/umrah-taxi-services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
