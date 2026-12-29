import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";
import { DESTINATION_DETAILS } from "./destinationData";
import { allHotels } from "./hotelData";
import { allDistanceRoutes } from "./distanceRouteData";
import committedDates from "./sitemapDates.json";

export const BASE_URL = "https://gulftripservice.com";

export interface SitemapEntry {
  url: string;
  lastModified: Date;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority: number;
  /** hreflang -> absolute URL, including "x-default" where applicable. */
  alternates?: Record<string, string>;
}

/**
 * Real last-modified date for a route.
 *
 * Originally this read the page.tsx file's filesystem mtime, which sounds
 * reasonable but is actually a poor signal for SEO: mtime gets reset by
 * `git clone`, `git checkout`, CI checkouts, and every fresh deploy —
 * none of which mean the page's actual content changed. Two pages last
 * genuinely edited months apart would report near-identical timestamps
 * just because they were checked out in the same deploy.
 *
 * Using the file's last Git commit date instead is a real, stable signal
 * of when the content actually changed. This runs at build time (this
 * sitemap has no runtime dynamic dependencies, so Next.js renders it
 * statically), where `.git` is guaranteed to be present — not at request
 * time in a deployed serverless function, where it usually isn't.
 */
/*
 * Vercel builds from a SHALLOW clone. There, `git log -1 -- file` for a page
 * that last changed before the clone's cut-off returns the oldest commit the
 * clone has, not the real one: in Dec 2026, 176 of 185 URLs went out with the
 * same <lastmod> (20 Nov). When the commit git reports is one of those
 * cut-off ("shallow") commits, the date is replaced by the real one from
 * sitemapDates.json, written from full history by `npm run seo:dates`.
 */
const GIT = (args: string[]) => execFileSync("git", args, { cwd: process.cwd(), encoding: "utf8" }).trim();
const SHALLOW_COMMITS: Set<string> = (() => {
  try {
    if (GIT(["rev-parse", "--is-shallow-repository"]) !== "true") return new Set<string>();
    const shallowFile = path.join(GIT(["rev-parse", "--git-dir"]), "shallow");
    return new Set(fs.readFileSync(path.resolve(process.cwd(), shallowFile), "utf8").split("\n").filter(Boolean));
  } catch {
    return new Set<string>();
  }
})();
const COMMITTED_DATES = committedDates as Record<string, string>;

/** Pages live in route groups since Dec 2026: src/app/(site)/… for English
 *  and src/app/(ar)/ar/… for Arabic. The groups are not part of the URL. */
const ROUTE_GROUPS = ["(site)", "(ar)"];
function pageFile(routePath: string): string {
  const candidates = ROUTE_GROUPS.map((g) => path.join("src", "app", g, routePath, "page.tsx").replace(/\\/g, "/"));
  return candidates.find((f) => fs.existsSync(path.join(process.cwd(), f))) ?? candidates[0];
}

function lastMod(routePath: string): Date {
  const relFile = pageFile(routePath);
  try {
    // --follow --diff-filter=r: skip commits that only moved the file (the
    // route-group move, Dec 2026) and keep following it to its old path.
    const [hash, iso] = GIT(["log", "-1", "--follow", "--diff-filter=r", "--format=%H %cI", "--", relFile]).split(" ");
    if (iso) {
      // History cut off at this commit: the page may be older than it says.
      if (SHALLOW_COMMITS.has(hash) && COMMITTED_DATES[routePath]) return new Date(COMMITTED_DATES[routePath]);
      return new Date(iso);
    }
  } catch {
    // git not available (or file has no commit history yet) — fall through
  }
  if (COMMITTED_DATES[routePath]) return new Date(COMMITTED_DATES[routePath]);
  try {
    return fs.statSync(path.join(process.cwd(), relFile)).mtime;
  } catch {
    return new Date("2026-01-01");
  }
}

export function buildSitemapEntries(): SitemapEntry[] {
  const staticPages: SitemapEntry[] = [
    {
      url: BASE_URL,
      lastModified: lastMod(""),
      changeFrequency: "weekly",
      priority: 1.0,
      // Self-referencing entries required for both language variants, plus
      // x-default for users whose language doesn't match either — see
      // https://developers.google.com/search/docs/specialty/international/localized-versions
      alternates: { en: BASE_URL, ar: `${BASE_URL}/ar`, "x-default": BASE_URL },
    },
    {
      url: `${BASE_URL}/about-us`,
      lastModified: lastMod("/about-us"),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { en: `${BASE_URL}/about-us`, ar: `${BASE_URL}/ar/about-us`, "x-default": `${BASE_URL}/about-us` },
    },
    {
      url: `${BASE_URL}/contact-us`,
      lastModified: lastMod("/contact-us"),
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: { en: `${BASE_URL}/contact-us`, ar: `${BASE_URL}/ar/contact-us`, "x-default": `${BASE_URL}/contact-us` },
    },
    {
      url: `${BASE_URL}/our-services`,
      lastModified: lastMod("/our-services"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/fleet`,
      lastModified: lastMod("/fleet"),
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: { en: `${BASE_URL}/fleet`, ar: `${BASE_URL}/ar/fleet`, "x-default": `${BASE_URL}/fleet` },
    },
    {
      url: `${BASE_URL}/faqs`,
      lastModified: lastMod("/faqs"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/testimonials`,
      lastModified: lastMod("/testimonials"),
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: { en: `${BASE_URL}/testimonials`, ar: `${BASE_URL}/ar/testimonials`, "x-default": `${BASE_URL}/testimonials` },
    },
    // /our-gallery and /site-map are noindex (see their page.tsx), so they
    // are left out here: a sitemap should list only pages meant for the index.
    {
      url: `${BASE_URL}/prices`,
      lastModified: lastMod("/prices"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: lastMod("/privacy-policy"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms-conditions`,
      lastModified: lastMod("/terms-conditions"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    // /book-online is not listed (Search Console, Dec 2026): it stays
    // indexable and linked everywhere, but it is a form, not content, and
    // its prefilled ?from=&to= versions only canonicalise back to it.
    {
      url: `${BASE_URL}/locations`,
      lastModified: lastMod("/locations"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/routes`,
      lastModified: lastMod("/routes"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/distance`,
      lastModified: lastMod("/distance"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  // Distance/travel-time guides — one entry per distanceRouteData.ts record,
  // same auto-derived pattern as destinationPages/hotelPages below so a new
  // route added there is sitemapped automatically.
  // Pairs marked noindex (the three Abha pages) are left out.
  const distancePages: SitemapEntry[] = allDistanceRoutes.filter((r) => !r.noindex).map((r) => ({
    url: `${BASE_URL}/distance/${r.slug}`,
    lastModified: lastMod(`/distance/${r.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const airportTransferPages: SitemapEntry[] = [
    { slug: "/airport-transfers", priority: 0.85 },
    { slug: "/jeddah-airport-taxi-service", priority: 0.85 },
    { slug: "/riyadh-airport-taxi-service", priority: 0.85 },
    { slug: "/madina-airport-taxi-service", priority: 0.8 },
    { slug: "/abha-airport-taxi-service", priority: 0.8 },
    { slug: "/dammam-airport-taxi-service", priority: 0.8 },
    { slug: "/taif-airport-taxi-service", priority: 0.8 },
    { slug: "/airport-transfer-for-umrah", priority: 0.8 },
    // W7 P1 additions (docs/page-gap-analysis.md — city hub existed, airport page didn't)
    { slug: "/tabuk-airport-taxi-service", priority: 0.75 },
    { slug: "/yanbu-airport-taxi-service", priority: 0.75 },
    { slug: "/alula-airport-taxi-service", priority: 0.78 },
    // Supporting page rather than an airport hub of its own: it compares DMM /
    // BAH / DOH as alternatives to RUH and funnels into the existing route
    // pages. Hence 0.75 rather than /riyadh-airport-taxi-service's 0.85.
    // Belongs to no generated page family, so it has to be listed by hand —
    // it was missed when the page shipped (b49839b) and was consequently
    // absent from the sitemap entirely.
    { slug: "/riyadh-alternative-airports", priority: 0.75 },
  ].map(({ slug, priority }) => ({
    url: `${BASE_URL}${slug}`,
    lastModified: lastMod(slug),
    changeFrequency: "monthly" as const,
    priority,
  }));

  // EN pages with an /ar twin: their EN entries carry the same alternates
  // as the matching arPages entry, so the pair is declared from both sides.
  const AR_TWIN_PAGES: { enSlug: string; priority: number }[] = [
    { enSlug: "", priority: 0.95 },
    { enSlug: "/border-crossing", priority: 0.75 },
    { enSlug: "/dammam-airport-to-bahrain-taxi-service", priority: 0.75 },
    { enSlug: "/dammam-airport-to-qatar-taxi-service", priority: 0.75 },
    { enSlug: "/contact-us", priority: 0.7 },
    { enSlug: "/bahrain-to-dammam-taxi-service", priority: 0.8 },
    { enSlug: "/riyadh-to-qatar-taxi-service", priority: 0.8 },
    { enSlug: "/qatar-to-riyadh-taxi-service", priority: 0.8 },
    { enSlug: "/riyadh-to-kuwait-taxi-service", priority: 0.8 },
    { enSlug: "/riyadh-to-bahrain-taxi-service", priority: 0.8 },
    { enSlug: "/dammam-to-bahrain-taxi-service", priority: 0.8 },
    { enSlug: "/fleet", priority: 0.7 },
    // Dec 2026 redesign twins
    { enSlug: "/qatar-to-dammam-taxi-service", priority: 0.75 },
    { enSlug: "/services/al-ahsa", priority: 0.75 },
    { enSlug: "/services/umluj", priority: 0.75 },
    { enSlug: "/services/jubail", priority: 0.75 },
    // Company pages, Dec 2026 (/ar/our-gallery is noindex, like the EN one)
    { enSlug: "/about-us", priority: 0.7 },
    { enSlug: "/testimonials", priority: 0.55 },
    // Transport Services twins, Dec 2026
    { enSlug: "/hotel-transfers", priority: 0.7 },
    { enSlug: "/private-taxi", priority: 0.7 },
    { enSlug: "/umrah-transport-package", priority: 0.75 },
    { enSlug: "/ziyarat-services-in-saudi-arabia", priority: 0.7 },
    { enSlug: "/corporate-transportation-services", priority: 0.65 },
    // UAE route twins, Dec 2026
    { enSlug: "/dubai-to-riyadh-taxi-service", priority: 0.7 },
    { enSlug: "/dammam-to-dubai-taxi-service", priority: 0.7 },
    { enSlug: "/dubai-to-dammam-taxi-service", priority: 0.7 },
    { enSlug: "/dammam-to-abu-dhabi-taxi-service", priority: 0.7 },
    { enSlug: "/abu-dhabi-to-dammam-taxi-service", priority: 0.7 },
    { enSlug: "/riyadh-to-abu-dhabi-taxi-service", priority: 0.7 },
    { enSlug: "/abu-dhabi-to-riyadh-taxi-service", priority: 0.7 },
    { enSlug: "/al-ahsa-to-abu-dhabi-taxi-service", priority: 0.7 },
    { enSlug: "/doha-to-dubai-taxi-service", priority: 0.7 },
    { enSlug: "/doha-to-abu-dhabi-taxi-service", priority: 0.7 },
  ];
  const hasArTwin = new Set(AR_TWIN_PAGES.map((p) => p.enSlug));
  const twinAlternates = (slug: string) => ({
    alternates: { en: `${BASE_URL}${slug}`, ar: `${BASE_URL}/ar${slug}`, "x-default": `${BASE_URL}${slug}` },
  });

  const servicePages: SitemapEntry[] = [
    { slug: "/umrah-taxi-services", priority: 0.85 },
    { slug: "/umrah-transport-package", priority: 0.85 },
    { slug: "/hotel-transfers", priority: 0.8 },
    { slug: "/private-taxi", priority: 0.8 },
    // Dec 2026 GSC recovery, Phase 4A: owner of the "car with driver" searches.
    { slug: "/car-with-driver-saudi-arabia", priority: 0.85 },
    { slug: "/corporate-transportation-services", priority: 0.8 },
    { slug: "/wedding-transportation", priority: 0.75 },
    { slug: "/school-buses-services", priority: 0.75 },
    { slug: "/educational-tours-transport", priority: 0.75 },
  ].map(({ slug, priority }) => ({
    url: `${BASE_URL}${slug}`,
    lastModified: lastMod(slug),
    changeFrequency: "monthly" as const,
    priority,
    ...(hasArTwin.has(slug) && twinAlternates(slug)),
  }));

  const borderCrossingPages: SitemapEntry[] = [
    { slug: "/border-crossing", priority: 0.8 },
    { slug: "/saudi-arabia-to-bahrain-taxi-service", priority: 0.8 },
    { slug: "/saudi-arabia-to-qatar-taxi-service", priority: 0.8 },
    { slug: "/saudi-arabia-to-uae-taxi-service", priority: 0.8 },
    { slug: "/saudi-arabia-to-kuwait-taxi-service", priority: 0.8 },
    { slug: "/saudi-arabia-to-jordan-land-transfer", priority: 0.8 },
  ].map(({ slug, priority }) => ({
    url: `${BASE_URL}${slug}`,
    lastModified: lastMod(slug),
    changeFrequency: "monthly" as const,
    priority,
    ...(slug === "/border-crossing" && {
      alternates: { en: `${BASE_URL}${slug}`, ar: `${BASE_URL}/ar${slug}`, "x-default": `${BASE_URL}${slug}` },
    }),
  }));

  const crossBorderRoutePages: SitemapEntry[] = [
    { slug: "/dammam-airport-to-bahrain-taxi-service", priority: 0.8 },
    { slug: "/dammam-airport-to-khafji-taxi-service", priority: 0.75 },
    { slug: "/dammam-airport-to-qatar-taxi-service", priority: 0.8 },
    { slug: "/dammam-airport-to-riyadh-taxi-service", priority: 0.78 },
    { slug: "/bahrain-to-dammam-taxi-service", priority: 0.8 },
    { slug: "/qatar-to-riyadh-taxi-service", priority: 0.78 },
    { slug: "/khafji-to-kuwait-taxi-service", priority: 0.75 },
    { slug: "/riyadh-to-bahrain-taxi-service", priority: 0.78 },
    { slug: "/dammam-to-kuwait-taxi-service", priority: 0.75 },
    { slug: "/kuwait-to-dammam-taxi-service", priority: 0.75 },
    { slug: "/kuwait-to-riyadh-taxi-service", priority: 0.75 },
    { slug: "/qatar-to-dammam-taxi-service", priority: 0.78 },
    { slug: "/bahrain-to-riyadh-taxi-service", priority: 0.78 },
    { slug: "/dammam-to-abu-dhabi-taxi-service", priority: 0.72 },
    { slug: "/dammam-to-dubai-taxi-service", priority: 0.72 },
    { slug: "/dubai-to-dammam-taxi-service", priority: 0.72 },
    { slug: "/riyadh-to-dubai-taxi-service", priority: 0.72 },
    { slug: "/dubai-to-riyadh-taxi-service", priority: 0.72 },
    // W7 P1/P1.5 GCC reciprocals (docs/page-gap-analysis.md)
    { slug: "/riyadh-to-qatar-taxi-service", priority: 0.78 },
    { slug: "/khafji-to-dammam-airport-taxi-service", priority: 0.72 },
    { slug: "/kuwait-to-khafji-taxi-service", priority: 0.72 },
    { slug: "/riyadh-to-kuwait-taxi-service", priority: 0.75 },
    { slug: "/abu-dhabi-to-dammam-taxi-service", priority: 0.72 },
    // Search Query Content Map, §D — the one new route page the query audit justified
    { slug: "/bahrain-to-jubail-taxi-service", priority: 0.76 },
    // Phase A route pages (docs/seo/routes/new-routes-plan.md)
    { slug: "/jubail-to-bahrain-taxi-service", priority: 0.76 },
    { slug: "/dammam-to-bahrain-taxi-service", priority: 0.8 },
    // Dec 2026 GSC recovery, Phase 4B
    { slug: "/khobar-to-bahrain-taxi-service", priority: 0.78 },
    // UAE brief, Dec 2026 (5 new route pages)
    { slug: "/riyadh-to-abu-dhabi-taxi-service", priority: 0.75 },
    { slug: "/abu-dhabi-to-riyadh-taxi-service", priority: 0.72 },
    { slug: "/al-ahsa-to-abu-dhabi-taxi-service", priority: 0.72 },
    { slug: "/doha-to-dubai-taxi-service", priority: 0.72 },
    { slug: "/doha-to-abu-dhabi-taxi-service", priority: 0.72 },
  ].map(({ slug, priority }) => {
    return {
      url: `${BASE_URL}${slug}`,
      lastModified: lastMod(slug),
      changeFrequency: "monthly" as const,
      priority,
      ...(hasArTwin.has(slug) && twinAlternates(slug)),
    };
  });

  const arPages: SitemapEntry[] = AR_TWIN_PAGES.map(({ enSlug, priority }) => ({ slug: enSlug ? `/ar${enSlug}` : "/ar", enSlug, priority }))
    .map(({ slug, enSlug, priority }) => ({
    url: `${BASE_URL}${slug}`,
    lastModified: lastMod(slug),
    changeFrequency: "monthly" as const,
    priority,
    // enSlug is "" for the homepage pair, so this resolves to exactly
    // BASE_URL — no trailing slash — matching the homepage's own
    // self-referencing entry above. It previously didn't (enSlug was "/",
    // producing BASE_URL + "/"), so the sitemap asserted two different
    // canonical spellings of the same homepage URL depending on which
    // entry you read, which is exactly the kind of inconsistency crawlers
    // flag.
    alternates: { en: `${BASE_URL}${enSlug}`, ar: `${BASE_URL}${slug}`, "x-default": `${BASE_URL}${enSlug}` },
  }));

  const cityTourPages: SitemapEntry[] = [
    { slug: "/jeddah-city-tour-services-in-saudi-arabia", priority: 0.78 },
    { slug: "/jeddah-to-makkah-taxi-service", priority: 0.78 },
    { slug: "/makkah-to-madinah-taxi-service", priority: 0.78 },
    { slug: "/taif-ziyarat-taxi-service", priority: 0.78 },
    { slug: "/ziyarat-services-in-saudi-arabia", priority: 0.78 },
    { slug: "/reliable-alula-tour-taxi-service-in-saudi-arabia", priority: 0.78 },
    // W7 P1 reciprocals + new corridors (docs/page-gap-analysis.md)
    { slug: "/makkah-to-jeddah-taxi-service", priority: 0.78 },
    { slug: "/madinah-to-makkah-taxi-service", priority: 0.78 },
    { slug: "/dammam-to-riyadh-taxi-service", priority: 0.78 },
    { slug: "/riyadh-to-dammam-airport-taxi-service", priority: 0.76 },
    { slug: "/jeddah-airport-to-madinah-taxi-service", priority: 0.78 },
    { slug: "/riyadh-to-makkah-taxi-service", priority: 0.75 },
    { slug: "/madinah-to-jeddah-airport-taxi-service", priority: 0.72 },
    { slug: "/makkah-to-riyadh-taxi-service", priority: 0.72 },
  ].map(({ slug, priority }) => ({
    url: `${BASE_URL}${slug}`,
    lastModified: lastMod(slug),
    changeFrequency: "monthly" as const,
    priority,
    ...(hasArTwin.has(slug) && twinAlternates(slug)),
  }));

  const longFormGuideSlugs: string[] = [
    // /jeddah-airport-taxi-guide, /makkah-umrah-taxi-guide, and
    // /madinah-umrah-taxi-guide removed: all 301'd under the D2 guide-
    // consolidation (docs/page-inventory.md, W4) — their content now lives
    // on the pages they redirect to, so they're sitemapped there instead.
  ];
  const longFormGuides: SitemapEntry[] = longFormGuideSlugs.map((slug) => ({
    url: `${BASE_URL}${slug}`,
    lastModified: lastMod(slug),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));
  longFormGuides.push({
    url: `${BASE_URL}/riyadh-to-dammam-guide`,
    lastModified: lastMod("/riyadh-to-dammam-guide"),
    changeFrequency: "monthly",
    priority: 0.70,
  });

  const cityPages: SitemapEntry[] = [
    "riyadh", "jeddah", "makkah", "madinah", "dammam", "khobar",
    "jubail", "taif", "abha", "yanbu", "alula", "neom", "tabuk",
    // W7 P2 (docs/page-gap-analysis.md)
    "al-ahsa", "dhahran", "khamis-mushait",
    // Red Sea coast — coverage confirmed 2026-10-14
    "umluj",
  ].map((city) => ({
    url: `${BASE_URL}/services/${city}`,
    lastModified: lastMod(`/services/${city}`),
    changeFrequency: "monthly" as const,
    priority: 0.80,
    ...(hasArTwin.has(`/services/${city}`) && twinAlternates(`/services/${city}`)),
  }));

  const guidePages: SitemapEntry[] = [
    "king-khalid-airport", "king-abdulaziz-airport", "umrah-transportation",
    // family-travel and chauffeur-vs-taxi-saudi-arabia: merged with 301s,
    // 20 Nov 2026 (docs/seo/content/content-audit.md §3).
    "hajj-transportation", "business-travel",
    "regional-airport-transfer-guide",
    "rent-a-car-vs-private-driver", "bahrain-saudi-commuter-guide",
    "long-distance-private-transfers", "red-sea-coast-travel",
    // Kuwait cluster, Nov 2026 (docs/seo/kuwait/keyword-map.md)
    "saudi-arabia-to-kuwait-by-road",
  ].map((slug) => ({
    url: `${BASE_URL}/guides/${slug}`,
    lastModified: lastMod(`/guides/${slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  // private-vs-rental-car and hajj-transport-guide are omitted deliberately:
  // both are permanent 301s into their guide-cluster equivalents (see
  // next.config.ts), so listing them here would put redirecting URLs in the
  // sitemap.
  const blogSlugs = [
    "airport-transfer-tips", "umrah-travel-planning",
    "top-attractions-riyadh", "jeddah-hidden-gems", "alula-complete-guide",
    // benefits-private-airport-transfer and vip-transport-saudi: merged
    // into airport-transfer-tips and /guides/business-travel (301, 23 Dec).
    "family-saudi-destinations",
    "riyadh-to-jeddah-travel", "safe-travel-tips-saudi",
    "bahrain-to-dammam-travel-options",
    // SEO brief batch 2 (29 Dec 2026).
    "dammam-railway-station-to-bahrain",
    "abha-family-itinerary",
    // New post, 20 Nov 2026.
    "abha-vs-taif-summer-family-trip",
    // Blog batch 1, travel guides (Dec 2026).
    "places-to-visit-in-madinah",
    "historic-ziyarat-places-in-makkah",
    "hotels-near-masjid-al-haram",
    "bahrain-weekend-trip-from-saudi-arabia",
    "doha-travel-guide-from-riyadh",
    // Blog batch 2, event guides (Dec 2026): evergreen URLs, refreshed each season.
    "upcoming-events-in-uae",
    "upcoming-events-in-saudi-arabia",
    // Riyadh blogs (3 Dec 2026).
    "riyadh-metro-guide",
    "getting-around-riyadh",
    "where-to-stay-in-riyadh",
    "best-time-to-visit-riyadh",
    // Saudi/Qatar to UAE road guides (21 Dec 2026).
    "riyadh-to-abu-dhabi-by-road",
    "doha-to-dubai-abu-dhabi-by-road",
    "fly-or-drive-saudi-to-uae",
  ];
  const blogPages: SitemapEntry[] = blogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: lastMod(`/blog/${slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.70,
  }));

  // "Popular Destinations" — /destinations index + one entry per
  // /destinations/[slug] page (Object.keys(DESTINATION_DETAILS), so a new
  // destination added there shows up here automatically). lastMod points
  // at the shared dynamic-route template file, since these pages don't
  // each have their own page.tsx to read a commit date from.
  const destinationPages: SitemapEntry[] = [
    {
      url: `${BASE_URL}/destinations`,
      lastModified: lastMod("/destinations"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...Object.keys(DESTINATION_DETAILS).map((slug) => ({
      url: `${BASE_URL}/destinations/${slug}`,
      lastModified: lastMod("/destinations/[slug]"),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  // Hotel / Accommodation Transfer pages — one entry per allHotels record
  // (Phase 5's dynamic /hotels/[city]/[hotel] route), so a future hotel
  // added there is sitemapped automatically, same pattern as destinationPages.
  const hotelPages: SitemapEntry[] = allHotels.map((h) => ({
    url: `${BASE_URL}/hotels/${h.citySlug}/${h.slug}`,
    lastModified: lastMod("/hotels/[city]/[hotel]"),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...airportTransferPages,
    ...servicePages,
    ...borderCrossingPages,
    ...crossBorderRoutePages,
    ...cityTourPages,
    ...distancePages,
    ...longFormGuides,
    { url: `${BASE_URL}/blog`, lastModified: lastMod("/blog"), changeFrequency: "weekly", priority: 0.80 },
    { url: `${BASE_URL}/guides`, lastModified: lastMod("/guides"), changeFrequency: "weekly", priority: 0.80 },
    ...blogPages,
    // Arabic-only posts (Dec 2026): no English twin, so no alternates.
    ...["/ar/blog/riyadh-to-qatar-by-car"].map((slug) => ({
      url: `${BASE_URL}${slug}`,
      lastModified: lastMod(slug),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...cityPages,
    ...guidePages,
    ...destinationPages,
    ...hotelPages,
    ...arPages,
  ];
}
