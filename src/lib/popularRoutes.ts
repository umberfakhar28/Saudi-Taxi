/**
 * Homepage "Most Popular Private Transfer Routes" (redesign, 30 Nov 2026).
 *
 * Every card points at a route page that exists, and every figure on it
 * (route name, drive time, distance, starting fare) is read from that page's
 * own data, so the homepage can never quote something the route page does
 * not. A route with no confirmed fare says "Get a quote".
 *
 * "Popular" is the owner's list: top route pages by Search Console clicks,
 * November 2026.
 *
 * Images: none yet. Each card has an image slot; `alt` is the suggested alt
 * text for the photo the owner will supply. Add `image` (a /public path) to
 * a card below and it replaces the placeholder.
 */
import { allRoutes } from "./routeData";
import { routeFare } from "./distanceFare";
import { AR_ROUTES, AR_PAGE_SLUGS, arEndpointName } from "./ar/routeDataAr";

export interface PopularRouteCard {
  slug: string;
  href: string;
  name: string;
  /** "6.5–7.5 hrs · ~580 km" */
  meta: string;
  /** "From 1,700 SAR", or null for "Get a quote". */
  price: string | null;
  image?: string;
  alt: string;
}

export interface PopularRouteTab {
  id: string;
  label: string;
  cards: PopularRouteCard[];
}

/** Card photos (Dec 2026): 800×600 WebP in /public/images/home/routes, with a
 *  400×300 copy at the same name + "-400" for srcset. A route keeps the same
 *  photo in every tab. Cards without one show the styled placeholder. */
const R = "/images/home/routes/";
const IMAGES: Partial<Record<string, string>> = {
  "riyadh-to-qatar-taxi-service": R + "riyadh-to-qatar-route.webp",
  "bahrain-to-dammam-taxi-service": R + "bahrain-to-dammam-route.webp",
  "qatar-to-riyadh-taxi-service": R + "qatar-to-riyadh-route.webp",
  "riyadh-to-bahrain-taxi-service": R + "riyadh-to-bahrain-route.webp",
  "qatar-to-dammam-taxi-service": R + "qatar-to-dammam-route.webp",
  "dammam-airport-to-qatar-taxi-service": R + "dammam-airport-to-qatar-route.webp",
  "riyadh-to-dubai-taxi-service": R + "riyadh-to-dubai-route.webp",
};

/** Arabic alt text for the cards that have a photo (owner-supplied). */
const ALT_AR: Partial<Record<string, string>> = {
  "riyadh-to-qatar-taxi-service": "Private car on the desert highway from Riyadh to Qatar",
  "bahrain-to-dammam-taxi-service": "King Fahd Causeway between Bahrain and Dammam",
  "qatar-to-riyadh-taxi-service": "Car arriving in Riyadh at dusk from Qatar",
  "riyadh-to-bahrain-taxi-service": "Bab Al Bahrain in Manama, end of the Riyadh to Bahrain trip",
  "qatar-to-dammam-taxi-service": "Dammam corniche with palm trees and the Gulf sea",
  "dammam-airport-to-qatar-taxi-service": "Chauffeur loading luggage at Dammam Airport for a trip to Qatar",
  "dammam-to-abu-dhabi-taxi-service": "Desert road from Dammam to Abu Dhabi",
  "riyadh-to-dubai-taxi-service": "Dubai skyline at dusk, end of the Riyadh to Dubai drive",
};

/** Suggested alt text for each card's photo. */
const ALT: Record<string, string> = {
  "riyadh-to-qatar-taxi-service": "Doha skyline at dusk, end of a private Riyadh to Qatar taxi",
  "bahrain-to-dammam-taxi-service": "King Fahd Causeway from Bahrain to Dammam",
  "qatar-to-riyadh-taxi-service": "Riyadh skyline with Kingdom Centre, end of a Qatar to Riyadh taxi",
  "riyadh-to-bahrain-taxi-service": "Manama skyline, end of a private Riyadh to Bahrain taxi",
  "qatar-to-dammam-taxi-service": "Dammam Corniche, end of a Qatar to Dammam taxi",
  "dammam-airport-to-qatar-taxi-service": "King Fahd International Airport Dammam, start of a taxi to Qatar",
  "dammam-to-abu-dhabi-taxi-service": "Sheikh Zayed Grand Mosque, Abu Dhabi, end of a taxi from Dammam",
  "riyadh-to-dubai-taxi-service": "Dubai skyline with Burj Khalifa, end of a Riyadh to Dubai taxi",
  "bahrain-to-riyadh-taxi-service": "Riyadh skyline, end of a Bahrain to Riyadh taxi",
  "dammam-airport-to-bahrain-taxi-service": "Dammam airport arrivals, start of a taxi to Bahrain",
  "dammam-to-bahrain-taxi-service": "King Fahd Causeway between Dammam and Bahrain",
  "bahrain-to-jubail-taxi-service": "Jubail waterfront, end of a Bahrain to Jubail taxi",
  "jubail-to-bahrain-taxi-service": "Bahrain World Trade Center, end of a Jubail to Bahrain taxi",
  "dammam-to-dubai-taxi-service": "Dubai Marina, end of a Dammam to Dubai taxi",
  "riyadh-to-kuwait-taxi-service": "Kuwait Towers, end of a Riyadh to Kuwait taxi",
  "kuwait-to-riyadh-taxi-service": "Riyadh skyline, end of a Kuwait to Riyadh taxi",
  "khafji-to-kuwait-taxi-service": "Kuwait City skyline, end of a Khafji to Kuwait taxi",
  "jeddah-to-makkah-taxi-service": "Masjid al-Haram in Makkah, end of a Jeddah to Makkah taxi",
  "makkah-to-madinah-taxi-service": "Prophet's Mosque in Madinah, end of a Makkah to Madinah taxi",
  "madinah-to-makkah-taxi-service": "Clock Tower in Makkah, end of a Madinah to Makkah taxi",
  "jeddah-airport-to-madinah-taxi-service": "Jeddah airport arrivals, start of a taxi to Madinah",
  "jeddah-airport-taxi-service": "Jeddah King Abdulaziz Airport terminal, airport taxi pickup",
  "riyadh-airport-taxi-service": "Riyadh King Khalid Airport terminal, airport taxi pickup",
  "dammam-airport-taxi-service": "Dammam King Fahd Airport terminal, airport taxi pickup",
  "madina-airport-taxi-service": "Madinah airport terminal, airport taxi pickup",
};

/** Airport pages are not route records: their cards are written here. */
const AIRPORTS: Record<string, { name: string; meta: string }> = {
  "jeddah-airport-taxi-service": { name: "Jeddah Airport Taxi (KAIA)", meta: "Meet & greet · 24/7" },
  "riyadh-airport-taxi-service": { name: "Riyadh Airport Taxi (KKIA)", meta: "Meet & greet · 24/7" },
  "dammam-airport-taxi-service": { name: "Dammam Airport Taxi (DMM)", meta: "Meet & greet · 24/7" },
  "madina-airport-taxi-service": { name: "Madinah Airport Taxi", meta: "Meet & greet · 24/7" },
};

/** Cards whose drive time / distance read better hand-shortened. */
const META_OVERRIDE: Record<string, string> = {
  "khafji-to-kuwait-taxi-service": "2–3 hrs · ~125 km",
};

const TABS_EN: { id: string; label: string; slugs: string[] }[] = [
  {
    id: "popular",
    label: "Popular",
    slugs: [
      "riyadh-to-qatar-taxi-service",
      "bahrain-to-dammam-taxi-service",
      "qatar-to-riyadh-taxi-service",
      "riyadh-to-bahrain-taxi-service",
      "qatar-to-dammam-taxi-service",
      "dammam-airport-to-qatar-taxi-service",
      "dammam-to-abu-dhabi-taxi-service",
      "riyadh-to-dubai-taxi-service",
    ],
  },
  {
    id: "bahrain",
    label: "Bahrain",
    slugs: [
      "riyadh-to-bahrain-taxi-service",
      "bahrain-to-riyadh-taxi-service",
      "bahrain-to-dammam-taxi-service",
      "dammam-to-bahrain-taxi-service",
      "dammam-airport-to-bahrain-taxi-service",
      "bahrain-to-jubail-taxi-service",
      "jubail-to-bahrain-taxi-service",
    ],
  },
  {
    id: "qatar",
    label: "Qatar",
    slugs: [
      "riyadh-to-qatar-taxi-service",
      "qatar-to-riyadh-taxi-service",
      "qatar-to-dammam-taxi-service",
      "dammam-airport-to-qatar-taxi-service",
    ],
  },
  {
    id: "uae-kuwait",
    label: "UAE & Kuwait",
    slugs: [
      "riyadh-to-dubai-taxi-service",
      "dammam-to-abu-dhabi-taxi-service",
      "dammam-to-dubai-taxi-service",
      "riyadh-to-kuwait-taxi-service",
      "kuwait-to-riyadh-taxi-service",
      "khafji-to-kuwait-taxi-service",
    ],
  },
  {
    id: "umrah-airports",
    label: "Umrah & Airports",
    slugs: [
      "jeddah-to-makkah-taxi-service",
      "makkah-to-madinah-taxi-service",
      "madinah-to-makkah-taxi-service",
      "jeddah-airport-to-madinah-taxi-service",
      "jeddah-airport-taxi-service",
      "riyadh-airport-taxi-service",
      "dammam-airport-taxi-service",
      "madina-airport-taxi-service",
    ],
  },
];

/** "6.5 – 7.5 hours (incl. border)" -> "6.5–7.5 hrs"; "~7 h 40 min driving, plus the border" -> "~7 h 40 min". */
function shortTime(t: string): string {
  return t
    .replace(/\s*\(.*?\)/, "")
    .replace(/\s+driving.*$/, "")
    .replace(/\s*–\s*/, "–")
    .replace(/\s+hours?$/, " hrs")
    .trim();
}

/** "~648 km by road" / "~160 km (causeway + onward leg)" -> "~648 km" / "~160 km". */
function shortDistance(d: string): string {
  return d.split(/\s+\(|\s+by road|\s+\//)[0].trim();
}

function card(slug: string): PopularRouteCard {
  const airport = AIRPORTS[slug];
  if (airport) {
    return { slug, href: `/${slug}`, name: airport.name, meta: airport.meta, price: null, image: IMAGES[slug], alt: ALT[slug] ?? airport.name };
  }
  const r = allRoutes.find((x) => x.slug === slug);
  if (!r) throw new Error(`popularRoutes: no route data for ${slug}`);
  const fare = routeFare(slug);
  return {
    slug,
    href: `/${slug}`,
    name: `${r.origin} to ${r.destination}`,
    meta: META_OVERRIDE[slug] ?? `${shortTime(r.travelTime)} · ${shortDistance(r.distance)}`,
    price: fare ? `From ${fare.en}` : null,
    image: IMAGES[slug],
    alt: ALT[slug] ?? `${r.origin} to ${r.destination} taxi`,
  };
}

export const POPULAR_ROUTE_TABS: PopularRouteTab[] = TABS_EN.map((t) => ({
  id: t.id,
  label: t.label,
  cards: t.slugs.map(card),
}));

/* ── Arabic (/ar): only routes that have an Arabic page ─────────────────── */

const TABS_AR: { id: string; label: string; slugs: string[] }[] = [
  {
    id: "popular",
    label: "الأكثر طلباً",
    slugs: [
      "riyadh-to-qatar-taxi-service",
      "bahrain-to-dammam-taxi-service",
      "qatar-to-riyadh-taxi-service",
      "riyadh-to-bahrain-taxi-service",
      "dammam-airport-to-qatar-taxi-service",
      "riyadh-to-kuwait-taxi-service",
    ],
  },
  {
    id: "bahrain",
    label: "البحرين",
    slugs: [
      "riyadh-to-bahrain-taxi-service",
      "bahrain-to-dammam-taxi-service",
      "dammam-to-bahrain-taxi-service",
      "dammam-airport-to-bahrain-taxi-service",
    ],
  },
  {
    id: "qatar",
    label: "قطر",
    slugs: [
      "riyadh-to-qatar-taxi-service",
      "qatar-to-riyadh-taxi-service",
      "dammam-airport-to-qatar-taxi-service",
    ],
  },
  {
    id: "kuwait",
    label: "الكويت",
    slugs: ["riyadh-to-kuwait-taxi-service"],
  },
];

/** "6.5 إلى 7.5 ساعات (شاملة العبور)" -> "6.5 إلى 7.5 ساعات";
 * "نحو 7 ساعات و40 دقيقة قيادة، زائد وقت الحدود" -> "نحو 7 ساعات و40 دقيقة". */
function shortTimeAr(t: string): string {
  return t.replace(/\s*\(.*?\)/, "").split("،")[0].replace(/\s+قيادة$/, "").trim();
}

function shortDistanceAr(d: string): string {
  return d.replace(/\s+براً$/, "").trim();
}

/** Arabic figures for a route with no Arabic RouteData (the two
 * hand-written Dammam Airport pages): converted from the English data. */
function metaArFromEnglish(slug: string): string {
  const r = allRoutes.find((x) => x.slug === slug);
  if (!r) return "";
  const time = shortTime(r.travelTime).replace(/–/, " إلى ").replace(/\s*hrs$/, " ساعات");
  const km = shortDistance(r.distance).replace(/^~/, "").replace(/\s*km$/, "");
  return `${time} · نحو ${km} كم`;
}

function cardAr(slug: string): PopularRouteCard {
  if (!AR_PAGE_SLUGS.has(slug)) throw new Error(`popularRoutes: no Arabic page for ${slug}`);
  const en = allRoutes.find((x) => x.slug === slug);
  const ar = AR_ROUTES.get(slug);
  const name = ar
    ? `${ar.origin} إلى ${ar.destination}`
    : en ? `${arEndpointName(en.origin)} إلى ${arEndpointName(en.destination)}` : slug;
  const fare = routeFare(slug);
  return {
    slug,
    href: `/ar/${slug}`,
    name,
    meta: ar ? `${shortTimeAr(ar.travelTime)} · ${shortDistanceAr(ar.distance)}` : metaArFromEnglish(slug),
    price: fare ? `يبدأ من ${fare.ar}` : null,
    image: IMAGES[slug],
    alt: ALT_AR[slug] ?? `تاكسي ${name}`,
  };
}

export const POPULAR_ROUTE_TABS_AR: PopularRouteTab[] = TABS_AR.map((t) => ({
  id: t.id,
  label: t.label,
  cards: t.slugs.map(cardAr),
}));
