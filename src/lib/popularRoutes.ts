/**
 * Homepage "Most Popular Private Transfer Routes" (redesign, 30 Nov 2026).
 *
 * Every card points at a route page that exists, and every figure on it
 * (route name, drive time, distance, starting fare) is read from that page's
 * own data, so the homepage can never quote something the route page does
 * not. A route with no confirmed fare offers a WhatsApp quote instead.
 *
 * "Popular" is the owner's list: top route pages by Search Console clicks,
 * November 2026.
 *
 * Images: owner-supplied photos in IMAGES below (batch 1 on 1 Dec, batch 2
 * on 5 Dec 2026). A card without one shows the styled placeholder.
 */
import { allRoutes } from "./routeData";
import { routeFare } from "./distanceFare";
import { AR_ROUTES, AR_PAGE_SLUGS, arEndpointName } from "./ar/routeDataAr";
import { routeFromPath } from "./analytics";

export interface PopularRouteCard {
  slug: string;
  href: string;
  name: string;
  /** "6.5–7.5 hrs · ~580 km" */
  meta: string;
  /** "From 1,500 SAR", or null when the route has no confirmed fare. */
  price: string | null;
  /** Pre-filled message for the card's WhatsApp button (Dec 2026): a
   *  booking line when the card has a fare, a quote request with the
   *  distance and time when it has none. Not yet URL-encoded. */
  waMessage: string;
  /** Route name for GA4 (whatsapp_click "route"): "Riyadh-Qatar", the same
   *  form the route pages report, or the card name for airport pages. */
  gaRoute: string;
  image?: string;
  alt: string;
}

export interface PopularRouteTab {
  id: string;
  label: string;
  cards: PopularRouteCard[];
}

/** Card photos (Dec 2026): 800×600 WebP in /public/images/home/routes, with a
 *  400×300 and a 600×450 copy at the same name + "-400" / "-600" for
 *  srcset (the 600s are the 800s resized with sharp, WebP q80). A route keeps the same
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
  "dammam-to-abu-dhabi-taxi-service": R + "dammam-to-abu-dhabi-route.webp",
  "dammam-to-dubai-taxi-service": R + "dammam-to-dubai-route.webp",
  // UAE route cards (23 Dec 2026): the other four new UAE routes still wait for photos.
  "riyadh-to-abu-dhabi-taxi-service": R + "riyadh-to-abu-dhabi-route.webp",
  "dammam-airport-to-bahrain-taxi-service": R + "dammam-airport-to-bahrain-route.webp",
  "khafji-to-kuwait-taxi-service": R + "khafji-to-kuwait-route.webp",
  "riyadh-to-kuwait-taxi-service": R + "riyadh-to-kuwait-route.webp",
  // Batch 2 (5 Dec 2026)
  "bahrain-to-riyadh-taxi-service": R + "bahrain-to-riyadh-route.webp",
  "dammam-to-bahrain-taxi-service": R + "dammam-to-bahrain-route.webp",
  "bahrain-to-jubail-taxi-service": R + "bahrain-to-jubail-route.webp",
  "jubail-to-bahrain-taxi-service": R + "jubail-to-bahrain-route.webp",
  "kuwait-to-riyadh-taxi-service": R + "kuwait-to-riyadh-route.webp",
  "jeddah-to-makkah-taxi-service": R + "jeddah-to-makkah-route.webp",
  "makkah-to-madinah-taxi-service": R + "makkah-to-madinah-route.webp",
  "madinah-to-makkah-taxi-service": R + "madinah-to-makkah-route.webp",
  "jeddah-airport-to-madinah-taxi-service": R + "jeddah-airport-to-madinah-route.webp",
  "jeddah-airport-taxi-service": R + "jeddah-airport-taxi.webp",
  "riyadh-airport-taxi-service": R + "riyadh-airport-taxi.webp",
  "dammam-airport-taxi-service": R + "dammam-airport-taxi.webp",
  "madina-airport-taxi-service": R + "madinah-airport-taxi.webp",
};

/** Arabic alt text for the cards that have a photo (owner-supplied). */
const ALT_AR: Partial<Record<string, string>> = {
  "riyadh-to-qatar-taxi-service": "سيارة خاصة على الطريق الصحراوي من الرياض إلى قطر",
  "bahrain-to-dammam-taxi-service": "جسر الملك فهد بين البحرين والدمام",
  "qatar-to-riyadh-taxi-service": "تاكسي من الدوحة إلى الرياض يصل عند الغروب قرب برج المملكة",
  "riyadh-to-bahrain-taxi-service": "باب البحرين في المنامة، نهاية الرحلة من الرياض إلى البحرين",
  "qatar-to-dammam-taxi-service": "كورنيش الدمام مع أشجار النخيل والخليج",
  "dammam-airport-to-qatar-taxi-service": "سائق يحمّل الأمتعة في مطار الدمام لرحلة إلى قطر",
  "dammam-to-abu-dhabi-taxi-service": "طريق صحراوي من الدمام إلى أبوظبي",
  "riyadh-to-dubai-taxi-service": "أفق دبي عند الغروب، نهاية الرحلة من الرياض إلى دبي",
  "dammam-to-dubai-taxi-service": "مرسى دبي عند الغروب، نهاية الرحلة من الدمام إلى دبي",
  "riyadh-to-abu-dhabi-taxi-service": "سيارة دفع رباعي خاصة في استراحة صحراوية على الطريق من الرياض إلى أبوظبي",
  "dammam-airport-to-bahrain-taxi-service": "سائق يحمّل الأمتعة عند صالة الوصول في مطار الدمام لرحلة إلى البحرين",
  "khafji-to-kuwait-taxi-service": "سيارة خاصة تقترب من المنفذ الحدودي البري بين السعودية والكويت",
  "riyadh-to-kuwait-taxi-service": "الطريق الصحراوي من الرياض إلى الكويت عند الغروب",
  "bahrain-to-riyadh-taxi-service": "سيارة خاصة تغادر المنامة متجهة إلى الرياض",
  "dammam-to-bahrain-taxi-service": "جسر الملك فهد من الدمام إلى البحرين عند الغروب",
  "bahrain-to-jubail-taxi-service": "سيارة خاصة على واجهة المنامة البحرية قرب مركز التجارة العالمي، انطلاقاً من البحرين إلى الجبيل",
  "jubail-to-bahrain-taxi-service": "تحميل الأمتعة على كورنيش الجبيل لرحلة خاصة إلى البحرين",
  "kuwait-to-riyadh-taxi-service": "أبراج الكويت من سيارة خاصة متجهة إلى الرياض",
  "jeddah-to-makkah-taxi-service": "الطريق من جدة إلى مكة مع برج الساعة في الأفق",
  "makkah-to-madinah-taxi-service": "قهوة عربية وتمر داخل سيارة خاصة تقترب من المسجد النبوي في الرحلة من مكة إلى المدينة",
  "madinah-to-makkah-taxi-service": "طريق بين بساتين النخيل من المدينة إلى مكة",
  "jeddah-airport-to-madinah-taxi-service": "سائق يستقبل المسافرين في مطار جدة للرحلة إلى المدينة",
  "jeddah-airport-taxi-service": "سيارة أجرة خاصة في انتظار المسافرين بمطار الملك عبدالعزيز في جدة",
  "riyadh-airport-taxi-service": "سائق يحمّل الأمتعة في مطار الملك خالد الدولي بالرياض",
  "dammam-airport-taxi-service": "سيارة خاصة جاهزة للاستقبال في مطار الملك فهد الدولي بالدمام",
  "madina-airport-taxi-service": "مسافر يتجه إلى سيارة خاصة بانتظاره في مطار المدينة المنورة",
};

/** Suggested alt text for each card's photo. */
const ALT: Record<string, string> = {
  "riyadh-to-qatar-taxi-service": "Private car on the desert highway from Riyadh to Qatar",
  "bahrain-to-dammam-taxi-service": "King Fahd Causeway between Bahrain and Dammam",
  "qatar-to-riyadh-taxi-service": "Taxi from Doha to Riyadh arriving at dusk by the Kingdom Centre",
  "riyadh-to-bahrain-taxi-service": "Bab Al Bahrain in Manama, end of the Riyadh to Bahrain trip",
  "qatar-to-dammam-taxi-service": "Dammam corniche with palm trees and the Gulf sea",
  "dammam-airport-to-qatar-taxi-service": "Chauffeur loading luggage at Dammam Airport for a trip to Qatar",
  "dammam-to-abu-dhabi-taxi-service": "Desert road from Dammam to Abu Dhabi",
  "riyadh-to-dubai-taxi-service": "Dubai skyline at dusk, end of the Riyadh to Dubai drive",
  "bahrain-to-riyadh-taxi-service": "Private car leaving Manama for the drive to Riyadh",
  "dammam-airport-to-bahrain-taxi-service": "Driver loading luggage at Dammam Airport arrivals for a trip to Bahrain",
  "dammam-to-bahrain-taxi-service": "King Fahd Causeway from Dammam to Bahrain at sunset",
  "bahrain-to-jubail-taxi-service": "Private car on the Manama waterfront by the World Trade Center, setting off from Bahrain to Jubail",
  "jubail-to-bahrain-taxi-service": "Luggage loaded at the Jubail corniche for a private trip to Bahrain",
  "dammam-to-dubai-taxi-service": "Dubai Marina at dusk, end of the Dammam to Dubai drive",
  "riyadh-to-abu-dhabi-taxi-service": "Private SUV at a desert rest stop on the road from Riyadh to Abu Dhabi",
  "riyadh-to-kuwait-taxi-service": "Desert highway from Riyadh to Kuwait at sunset",
  "kuwait-to-riyadh-taxi-service": "Kuwait Towers seen from a private car leaving for Riyadh",
  "khafji-to-kuwait-taxi-service": "Private car approaching the land border checkpoint between Saudi Arabia and Kuwait",
  "jeddah-to-makkah-taxi-service": "Highway from Jeddah to Makkah with the clock tower in the distance",
  "makkah-to-madinah-taxi-service": "Arabic coffee and dates in a private car nearing the Prophet's Mosque on the Makkah to Madinah trip",
  "madinah-to-makkah-taxi-service": "Road past date palm groves from Madinah to Makkah",
  "jeddah-airport-to-madinah-taxi-service": "Chauffeur meeting travellers at Jeddah Airport for the trip to Madinah",
  "jeddah-airport-taxi-service": "Private taxi waiting at King Abdulaziz International Airport, Jeddah",
  "riyadh-airport-taxi-service": "Chauffeur loading luggage at King Khalid International Airport, Riyadh",
  "dammam-airport-taxi-service": "Private car ready for pickup at King Fahd International Airport, Dammam",
  "madina-airport-taxi-service": "Traveller walking to a waiting private car at Madinah airport",
};

/** Airport pages are not route records: their cards are written here. */
const AIRPORTS: Record<string, { name: string; meta: string }> = {
  "jeddah-airport-taxi-service": { name: "Jeddah Airport Taxi (KAIA)", meta: "Meet & greet · 24/7" },
  "riyadh-airport-taxi-service": { name: "Riyadh Airport Taxi (KKIA)", meta: "Meet & greet · 24/7" },
  "dammam-airport-taxi-service": { name: "Dammam Airport Taxi (DMM)", meta: "Meet & greet · 24/7" },
  "madina-airport-taxi-service": { name: "Madinah Airport Taxi", meta: "Meet & greet · 24/7" },
};

/** Cards whose drive time / distance read better hand-shortened. */
const META_OVERRIDE: Record<string, { time: string; distance: string }> = {
  "khafji-to-kuwait-taxi-service": { time: "2–3 hrs", distance: "~125 km" },
};

const gaRouteFor = (slug: string, fallback: string) => routeFromPath("/" + slug) ?? fallback;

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
      // UAE brief, Dec 2026: the new UAE routes (Riyadh → Abu Dhabi has its
      // photo since 23 Dec; the other four show the placeholder for now)
      "riyadh-to-abu-dhabi-taxi-service",
      "abu-dhabi-to-riyadh-taxi-service",
      "al-ahsa-to-abu-dhabi-taxi-service",
      "doha-to-dubai-taxi-service",
      "doha-to-abu-dhabi-taxi-service",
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

/** The card photo and English alt for a route slug, for other route lists
 *  (/routes) to reuse; null when the route has no photo yet. */
export function routeCardImage(slug: string): { src: string; alt: string } | null {
  const src = IMAGES[slug];
  return src ? { src, alt: ALT[slug] ?? "" } : null;
}

/** "6.5 – 7.5 hours (incl. border)" -> "6.5–7.5 hrs"; "~7 h 40 min driving, plus the border" -> "~7 h 40 min". */
export function shortTime(t: string): string {
  return t
    .replace(/\s*\(.*?\)/, "")
    .replace(/\s+driving.*$/, "")
    .replace(/\s*–\s*/, "–")
    .replace(/\s+hours?$/, " hrs")
    .trim();
}

/** "~648 km by road" / "~160 km (causeway + onward leg)" -> "~648 km" / "~160 km". */
export function shortDistance(d: string): string {
  return d.split(/\s+\(|\s+by road|\s+\//)[0].trim();
}

function card(slug: string): PopularRouteCard {
  const airport = AIRPORTS[slug];
  if (airport) {
    return {
      slug, href: `/${slug}`, name: airport.name, meta: airport.meta, price: null,
      waMessage: `Hi, I'd like a quote for ${airport.name}`,
      gaRoute: airport.name,
      image: IMAGES[slug], alt: ALT[slug] ?? airport.name,
    };
  }
  const r = allRoutes.find((x) => x.slug === slug);
  if (!r) throw new Error(`popularRoutes: no route data for ${slug}`);
  const fare = routeFare(slug);
  const name = `${r.origin} to ${r.destination}`;
  const { time, distance } = META_OVERRIDE[slug] ?? { time: shortTime(r.travelTime), distance: shortDistance(r.distance) };
  return {
    slug,
    href: `/${slug}`,
    name,
    meta: `${time} · ${distance}`,
    price: fare ? `From ${fare.en}` : null,
    waMessage: fare ? `Hi, I want to book ${name}` : `Hi, I'd like a quote for ${name} (${distance}, ${time})`,
    gaRoute: gaRouteFor(slug, name),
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
export function shortTimeAr(t: string): string {
  return t.replace(/\s*\(.*?\)/, "").split("،")[0].replace(/\s+قيادة$/, "").trim();
}

export function shortDistanceAr(d: string): string {
  return d.replace(/\s+براً$/, "").trim();
}

/** Arabic figures for a route with no Arabic RouteData (the two
 * hand-written Dammam Airport pages): converted from the English data. */
export function figuresArFromEnglish(slug: string): { time: string; distance: string } | null {
  const r = allRoutes.find((x) => x.slug === slug);
  if (!r) return null;
  const time = shortTime(r.travelTime).replace(/–/, " إلى ").replace(/\s*hrs$/, " ساعات");
  const km = shortDistance(r.distance).replace(/^~/, "").replace(/\s*km$/, "");
  return { time, distance: `نحو ${km} كم` };
}

function cardAr(slug: string): PopularRouteCard {
  if (!AR_PAGE_SLUGS.has(slug)) throw new Error(`popularRoutes: no Arabic page for ${slug}`);
  const en = allRoutes.find((x) => x.slug === slug);
  const ar = AR_ROUTES.get(slug);
  const name = ar
    ? `${ar.origin} إلى ${ar.destination}`
    : en ? `${arEndpointName(en.origin)} إلى ${arEndpointName(en.destination)}` : slug;
  const fare = routeFare(slug);
  const fig = ar ? { time: shortTimeAr(ar.travelTime), distance: shortDistanceAr(ar.distance) } : figuresArFromEnglish(slug);
  return {
    slug,
    href: `/ar/${slug}`,
    name,
    meta: fig ? `${fig.time} · ${fig.distance}` : "",
    price: fare ? `يبدأ من ${fare.ar}` : null,
    // Same wording as the Arabic route pages' own WhatsApp messages (lib/contact).
    waMessage: fare
      ? `السلام عليكم، أرغب في حجز تاكسي من ${name}`
      : `السلام عليكم، أرغب في عرض سعر لتاكسي من ${name}${fig ? ` (${fig.distance}، ${fig.time})` : ""}`,
    // Reported in English, like the Arabic route pages' own clicks.
    gaRoute: gaRouteFor(slug, name),
    image: IMAGES[slug],
    alt: ALT_AR[slug] ?? `تاكسي ${name}`,
  };
}

export const POPULAR_ROUTE_TABS_AR: PopularRouteTab[] = TABS_AR.map((t) => ({
  id: t.id,
  label: t.label,
  cards: t.slugs.map(cardAr),
}));
