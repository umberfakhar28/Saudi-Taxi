/**
 * Homepage GCC route map (Dec 2026): cities, border crossings and the five
 * routes from Riyadh, with every figure read from the route pages' own data
 * so the map can never quote a different distance, time or fare.
 *
 * Coordinates are real (lon, lat), checked against OpenStreetMap/Nominatim
 * and Wikipedia in December 2026, and projected the same way as the land
 * shapes in gcc-map-geo.ts (scripts/build-gcc-map.mjs): equirectangular,
 * viewBox 0 0 960 720 = lon 34–60°E, lat 32–12.5°N.
 *
 * Route lines are smooth curves through waypoints on the highways each
 * route page names; they show the way, not a turn-by-turn track.
 */
import { allRoutes } from "@/lib/routeData";
import { AR_ROUTES, AR_PAGE_SLUGS } from "@/lib/ar/routeDataAr";
import { routeFare } from "@/lib/distanceFare";
import { routeFromPath } from "@/lib/analytics";
import { waLink } from "@/lib/contact";
import {
  shortTime, shortDistance, shortTimeAr, shortDistanceAr, figuresArFromEnglish,
} from "@/lib/popularRoutes";

export const MAP_W = 960;
export const MAP_H = 720;
const LON0 = 34;
const LAT0 = 32;
const SCALE = MAP_W / 26;

type LonLat = [number, number];
export type Pt = [number, number];

export function project([lon, lat]: LonLat): Pt {
  return [Math.round((lon - LON0) * SCALE * 10) / 10, Math.round((LAT0 - lat) * SCALE * 10) / 10];
}

/** Catmull-Rom through the points, as cubic Béziers (one decimal). */
export function smoothPath(points: Pt[]): string {
  const r = (n: number) => Math.round(n * 10) / 10;
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${r(c1[0])},${r(c1[1])} ${r(c2[0])},${r(c2[1])} ${p2[0]},${p2[1]}`;
  }
  return d;
}

/* ── Cities ─────────────────────────────────────────────────────────── */

export type CityTier = "hub" | "main" | "secondary";
type Anchor = "start" | "middle" | "end";

export interface MapCity {
  id: string;
  tier: CityTier;
  at: Pt;
  en: string;
  ar: string;
  /** Country suffix hidden on small screens ("Manama" + ", Bahrain"). */
  enSuffix?: string;
  arSuffix?: string;
  /** Label offset from the dot, in viewBox units, and its anchor. */
  dx: number;
  dy: number;
  anchor: Anchor;
  /** Capitals use the brighter, larger label. */
  capital?: boolean;
}

const city = (
  id: string, tier: CityTier, lonLat: LonLat, en: string, ar: string,
  label: { dx: number; dy: number; anchor: Anchor }, extra: Partial<MapCity> = {},
): MapCity => ({ id, tier, at: project(lonLat), en, ar, ...label, ...extra });

const RIGHT = (dy = 5) => ({ dx: 11, dy, anchor: "start" as const });
const LEFT = (dy = 5) => ({ dx: -11, dy, anchor: "end" as const });
const ABOVE = { dx: 0, dy: -15, anchor: "middle" as const };
const BELOW = { dx: 0, dy: 25, anchor: "middle" as const };

export const HUB = city("riyadh", "hub", [46.6753, 24.7136], "RIYADH", "الرياض", { dx: 0, dy: 0, anchor: "middle" });

/** Every city here is one the site serves (route, city or destination
 *  pages). The "cities served" stat counts this list. */
export const CITIES: MapCity[] = [
  city("kuwait", "main", [47.9774, 29.3759], "Kuwait City", "مدينة الكويت", ABOVE, { capital: true }),
  city("manama", "main", [50.586, 26.2285], "Manama", "المنامة", { dx: 10, dy: -10, anchor: "start" }, { capital: true, enSuffix: ", Bahrain", arSuffix: "، البحرين" }),
  city("doha", "main", [51.531, 25.2854], "Doha", "الدوحة", RIGHT(6), { capital: true, enSuffix: ", Qatar", arSuffix: "، قطر" }),
  city("abudhabi", "main", [54.3773, 24.4539], "Abu Dhabi", "أبوظبي", BELOW, { capital: true }),
  city("dubai", "main", [55.2708, 25.2048], "Dubai", "دبي", ABOVE, { capital: true }),
  city("muscat", "main", [58.4059, 23.588], "Muscat", "مسقط", ABOVE, { capital: true }),
  city("jeddah", "main", [39.1925, 21.4858], "Jeddah", "جدة", LEFT(5)),
  city("makkah", "main", [39.8262, 21.4225], "Makkah", "مكة المكرمة", { dx: -2, dy: 21, anchor: "end" }),
  city("madinah", "main", [39.6142, 24.4686], "Madinah", "المدينة المنورة", RIGHT(5)),
  city("dammam", "main", [50.1033, 26.4207], "Dammam", "الدمام", { dx: -10, dy: -3, anchor: "end" }),
  city("khobar", "secondary", [50.2083, 26.2172], "Al Khobar", "الخبر", { dx: -8, dy: 13, anchor: "end" }),
  city("jubail", "secondary", [49.6225, 27.0174], "Jubail", "الجبيل", LEFT(4)),
  city("alahsa", "secondary", [49.5869, 25.38], "Al-Ahsa", "الأحساء", { dx: -8, dy: 4, anchor: "end" }),
  city("taif", "secondary", [40.4158, 21.2703], "Taif", "الطائف", { dx: 8, dy: 4, anchor: "start" }),
  city("alula", "secondary", [37.9214, 26.6087], "AlUla", "العلا", { dx: 8, dy: 4, anchor: "start" }),
  city("tabuk", "secondary", [36.5662, 28.3838], "Tabuk", "تبوك", { dx: 8, dy: 4, anchor: "start" }),
];

/** Riyadh plus the cities on the map. */
export const CITIES_SERVED = CITIES.length + 1;

/* ── Country labels ─────────────────────────────────────────────────── */

/** small: hidden on a narrow map, where the scaled-up city labels need the room. */
export interface CountryLabel { at: Pt; en: string; ar: string; size: number; faded?: boolean; small?: boolean }

export const COUNTRY_LABELS: CountryLabel[] = [
  { at: project([45.4, 20.6]), en: "SAUDI ARABIA", ar: "المملكة العربية السعودية", size: 22 },
  { at: project([55.2, 22.75]), en: "UAE", ar: "الإمارات", size: 13, small: true },
  { at: project([56.6, 20.7]), en: "OMAN", ar: "عُمان", size: 14 },
  { at: project([54.2, 29.6]), en: "IRAN", ar: "إيران", size: 15, faded: true },
  { at: project([43.4, 31.25]), en: "IRAQ", ar: "العراق", size: 13, faded: true },
  { at: project([47, 15.7]), en: "YEMEN", ar: "اليمن", size: 14, faded: true },
];

/* ── Border crossings ───────────────────────────────────────────────── */

export interface BorderCrossing {
  id: string;
  /** The crossing itself. */
  at: Pt;
  /** Badge centre offset from `at` (a short leader line joins them). */
  dx: number;
  dy: number;
  en: string;
  ar: string;
}

const crossing = (id: string, lonLat: LonLat, dx: number, dy: number, en: string, ar: string): BorderCrossing =>
  ({ id, at: project(lonLat), dx, dy, en, ar });

export const CROSSINGS: BorderCrossing[] = [
  // Saudi/Bahrain border station on the causeway's central island.
  crossing("kfc", [50.333, 26.186], 6, 26, "King Fahd Causeway", "جسر الملك فهد"),
  // Salwa (Saudi) and Abu Samra (Qatar) posts, either side of the line.
  crossing("salwa", [50.82, 24.74], -4, 24, "Salwa – Abu Samra", "منفذ سلوى – أبو سمرة"),
  // Al Batha (Saudi) and Ghuwaifat (UAE) posts on the Route 10 / E11 line.
  crossing("batha", [51.62, 24.1], 0, 26, "Al Batha – Ghuwaifat", "منفذ البطحاء – الغويفات"),
  // Coastal crossing, Routes 95 / 40.
  crossing("khafji", [48.42, 28.535], 26, -2, "Al Khafji – Nuwaiseeb (coastal)", "منفذ الخفجي – النويصيب (الساحلي)"),
  // Inland crossing east of Hafar Al-Batin.
  crossing("ruqi", [46.66, 29.07], -26, 0, "Al Ruqi – Salmi (inland)", "منفذ الرقعي – السالمي (البري)"),
];

/* ── Routes ─────────────────────────────────────────────────────────── */

export type RouteId = "bahrain" | "qatar" | "uae" | "kuwait" | "umrah";

const R: LonLat = [46.6753, 24.7136];

/** Waypoints on the highways each route page names. */
const LINES: { id: RouteId; key: string; pts: LonLat[]; dur: number; begin: number }[] = [
  // Highway 40 east past Abqaiq to Dammam / Al Khobar, then the causeway.
  { id: "bahrain", key: "bahrain", dur: 7, begin: 0, pts: [R, [47.6, 25.12], [48.7, 25.62], [49.67, 25.94], [50.08, 26.27], [50.25, 26.2], [50.333, 26.186], [50.586, 26.2285]] },
  // East through Al-Ahsa, Salwa / Abu Samra, then north to Doha.
  { id: "qatar", key: "qatar", dur: 8, begin: -2.6, pts: [R, [47.6, 24.97], [48.7, 25.24], [49.587, 25.38], [50.3, 25.0], [50.82, 24.74], [51.2, 24.95], [51.531, 25.2854]] },
  // Route 10 to Al Batha / Ghuwaifat, the E11 through Abu Dhabi to Dubai.
  { id: "uae", key: "uae", dur: 11, begin: -5, pts: [R, [47.95, 24.45], [49.1, 24.18], [50.4, 24.1], [51.62, 24.1], [52.7, 24.12], [53.6, 24.2], [54.3773, 24.4539], [54.85, 24.85], [55.2708, 25.2048]] },
  // North-east to the Gulf coast, Al Khafji / Nuwaiseeb, Route 40 to Kuwait City.
  { id: "kuwait", key: "kuwait", dur: 9, begin: -1.3, pts: [R, [47.25, 25.6], [47.95, 26.6], [48.45, 27.5], [48.56, 28.1], [48.49, 28.42], [48.42, 28.535], [48.15, 28.95], [47.9774, 29.3759]] },
  // Highway 40 west via Taif and Makkah to Jeddah.
  { id: "umrah", key: "umrah", dur: 10, begin: -3.8, pts: [R, [45.3, 24.05], [43.5, 23.1], [41.75, 22.43], [40.9, 21.75], [40.4158, 21.2703], [40.1, 21.33], [39.8262, 21.4225], [39.5, 21.47], [39.1925, 21.4858]] },
  // Makkah to Madinah on Route 15, the Hijrah Road.
  { id: "umrah", key: "madinah", dur: 6, begin: -1.8, pts: [[39.8262, 21.4225], [39.58, 21.95], [39.42, 22.8], [39.45, 23.7], [39.6142, 24.4686]] },
];

export interface MapLine { id: RouteId; key: string; d: string; end: Pt; dur: number; begin: number }

export const MAP_LINES: MapLine[] = LINES.map((l) => {
  const pts = l.pts.map(project);
  return { id: l.id, key: l.key, d: smoothPath(pts), end: pts[pts.length - 1], dur: l.dur, begin: l.begin };
});

/* ── Route panel ────────────────────────────────────────────────────── */

export interface PanelRoute {
  id: RouteId;
  /** "Riyadh → Bahrain (Manama)" */
  title: string;
  tab: string;
  distance: string;
  time: string;
  via: string;
  /** "From 1,250 SAR", or the quote wording when the route has no fare. */
  price: string;
  /** The card's large fare line: the price, or "On request". */
  fare: string;
  hasFare: boolean;
  href: string;
  /** href is an English page on the Arabic homepage. */
  hrefEnglish?: boolean;
  wa: string;
  /** GA4 route name, as the route pages report it ("Riyadh-Bahrain"). */
  gaRoute: string;
}

interface RouteDef {
  id: RouteId;
  slug: string;
  title: { en: string; ar: string };
  tab: { en: string; ar: string };
  via: { en: string; ar: string };
  /** What the distance is measured to, where the title names several stops. */
  to?: { en: string; ar: string };
}

const DEFS: RouteDef[] = [
  {
    id: "bahrain", slug: "riyadh-to-bahrain-taxi-service",
    title: { en: "Riyadh → Bahrain (Manama)", ar: "الرياض ← البحرين (المنامة)" },
    tab: { en: "Bahrain", ar: "البحرين" },
    via: { en: "King Fahd Causeway", ar: "جسر الملك فهد" },
  },
  {
    id: "qatar", slug: "riyadh-to-qatar-taxi-service",
    title: { en: "Riyadh → Doha, Qatar", ar: "الرياض ← الدوحة، قطر" },
    tab: { en: "Qatar", ar: "قطر" },
    via: { en: "Via Al-Ahsa · Salwa – Abu Samra border", ar: "عبر الأحساء · منفذ سلوى – أبو سمرة" },
  },
  {
    id: "uae", slug: "riyadh-to-dubai-taxi-service",
    title: { en: "Riyadh → Abu Dhabi & Dubai", ar: "الرياض ← أبوظبي ودبي" },
    tab: { en: "UAE", ar: "الإمارات" },
    via: { en: "Al Batha – Ghuwaifat border", ar: "منفذ البطحاء – الغويفات" },
    to: { en: "to Dubai", ar: "إلى دبي" },
  },
  {
    id: "kuwait", slug: "riyadh-to-kuwait-taxi-service",
    title: { en: "Riyadh → Kuwait City", ar: "الرياض ← مدينة الكويت" },
    tab: { en: "Kuwait", ar: "الكويت" },
    via: { en: "Al Khafji – Nuwaiseeb border (coastal)", ar: "منفذ الخفجي – النويصيب (الساحلي)" },
  },
  {
    id: "umrah", slug: "riyadh-to-makkah-taxi-service",
    title: { en: "Riyadh → Makkah, Jeddah & Madinah", ar: "الرياض ← مكة وجدة والمدينة" },
    tab: { en: "Makkah & Madinah", ar: "مكة والمدينة" },
    via: { en: "Highway 40 via Taif · Makkah → Madinah ~450 km", ar: "طريق 40 عبر الطائف · من مكة إلى المدينة نحو 450 كم" },
    to: { en: "to Makkah", ar: "إلى مكة" },
  },
];

function enRoute(d: RouteDef): PanelRoute {
  const r = allRoutes.find((x) => x.slug === d.slug);
  if (!r) throw new Error(`gcc-map: no route data for ${d.slug}`);
  const fare = routeFare(d.slug);
  const name = `${r.origin} to ${r.destination}`;
  const distance = shortDistance(r.distance) + (d.to ? ` ${d.to.en}` : "");
  // "~7 h 40 min driving, plus the border": keep the border caveat.
  const time = shortTime(r.travelTime) + (/driving/.test(r.travelTime) ? " + border" : "");
  return {
    id: d.id, title: d.title.en, tab: d.tab.en, distance, time, via: d.via.en,
    price: fare ? `From ${fare.en}` : "Quote on WhatsApp",
    fare: fare ? `From ${fare.en}` : "On request",
    hasFare: Boolean(fare),
    href: `/${d.slug}`,
    // Same messages as the homepage route cards (lib/popularRoutes).
    wa: waLink(fare ? `Hi, I want to book ${name}` : `Hi, I'd like a quote for ${name} (${shortDistance(r.distance)}, ${shortTime(r.travelTime)})`),
    gaRoute: routeFromPath(`/${d.slug}`) ?? name,
  };
}

function arRoute(d: RouteDef): PanelRoute {
  const en = allRoutes.find((x) => x.slug === d.slug);
  if (!en) throw new Error(`gcc-map: no route data for ${d.slug}`);
  const ar = AR_ROUTES.get(d.slug);
  const fig = ar
    ? { time: shortTimeAr(ar.travelTime), distance: shortDistanceAr(ar.distance) }
    : figuresArFromEnglish(d.slug);
  if (!fig) throw new Error(`gcc-map: no figures for ${d.slug}`);
  const fare = routeFare(d.slug);
  const hasArPage = AR_PAGE_SLUGS.has(d.slug);
  const name = ar ? `${ar.origin} إلى ${ar.destination}` : d.title.ar.replace(" ← ", " إلى ");
  return {
    id: d.id, title: d.title.ar, tab: d.tab.ar,
    distance: fig.distance + (d.to ? ` ${d.to.ar}` : ""),
    time: fig.time + (ar && /قيادة/.test(ar.travelTime) ? " + الحدود" : ""),
    via: d.via.ar,
    price: fare ? `يبدأ من ${fare.ar}` : "اطلب السعر عبر واتساب",
    fare: fare ? `يبدأ من ${fare.ar}` : "عند الطلب",
    hasFare: Boolean(fare),
    href: hasArPage ? `/ar/${d.slug}` : `/${d.slug}`,
    hrefEnglish: !hasArPage,
    wa: waLink(fare
      ? `السلام عليكم، أرغب في حجز تاكسي من ${name}`
      : `السلام عليكم، أرغب في عرض سعر لتاكسي من ${name} (${fig.distance}، ${fig.time})`),
    gaRoute: routeFromPath(`/${d.slug}`) ?? en.origin + "-" + en.destination,
  };
}

export const PANEL_ROUTES: Record<"en" | "ar", PanelRoute[]> = {
  en: DEFS.map(enRoute),
  ar: DEFS.map(arRoute),
};
