/**
 * Fleet showcase (Dec 2026): the owner's own vehicle photos, used by the
 * homepage section "Choose Your Car with Driver" and the /fleet and
 * /ar/fleet cards.
 *
 * PHOTOS: public/images/fleet/, from the owner's "fleet new" folder (11 Dec
 * 2026). Every licence plate is blurred, phone-camera watermarks are cropped
 * and a marketplace watermark (Umluj sedan) and shop signs (Corolla) are
 * blurred. WebP q80, no EXIF/GPS, at 400/800/1200 px and the full size
 * (max 1600). A few photos come from the Riyadh to Doha page
 * (/images/riyadh-to-doha/, 400 and 800 px) and are reused, not copied.
 *
 * NAMES: the owner asked (11 Dec) that photos whose model isn't certain show
 * the category only ("MPV", "Sedan"); the line-up of black SUVs is in the
 * fleet gallery only.
 *
 * SEATS: passenger figures already on the site are kept (route data and
 * FLEET_VEHICLES). For the new models the standard figure is used (a sedan
 * or compact SUV: 4 passengers; the Yukon XL and Expedition: 6, as for the
 * Yukon and Suburban). Tiggo and the MPV stay without a figure, as on the
 * Riyadh to Doha page. Bags only where the site already gives a figure.
 * No Wi-Fi/charger icons (owner, 11 Dec).
 *
 * PRICES: only fares that exist in the route data, for the route on the
 * card's tag: Riyadh ↔ Doha (RD_VEHICLES, same both ways per the owner) and
 * Riyadh ↔ Kuwait (KUWAIT_RIYADH_FARE). Everything else is "Get a quote".
 */

import { rdVehicle } from "./riyadhDoha";
import { KUWAIT_RIYADH_FARE } from "./routePricing";

export type Lang = "en" | "ar";
export type L = { en: string; ar: string };
export type FleetCat = "sedan" | "budget" | "premium" | "van";

export type FleetImage = {
  /** Largest file, used by the lightbox. */
  src: string;
  w: number;
  h: number;
  /** srcset entries, smallest first. */
  set: { src: string; w: number }[];
  alt: L;
  /** object-position for the card's 4:3 frame. */
  pos?: string;
  /** Very wide photos are shown whole instead of cropped. */
  contain?: boolean;
};

export type FleetTag = { label: L; href?: { en: string; ar?: string } };

export type FleetPrice = { amount: number; currency: "SAR" | "KWD"; route: L };

export type ShowcaseVehicle = {
  slug: string;
  name: L;
  cat: FleetCat;
  seats: number | null;
  bags: number | null;
  bestFor: L;
  images: FleetImage[];
  /** Route tags (from the photo's file name or the route it is priced on).
   *  Vehicles without one show the city tags. */
  routes?: FleetTag[];
  price?: FleetPrice;
  /** Shown on the homepage (max 8). */
  home?: boolean;
};

const DIR = "/images/fleet";

/** A photo processed into public/images/fleet. */
function img(name: string, w: number, h: number, alt: L, opts: { pos?: string; contain?: boolean } = {}): FleetImage {
  const set = [400, 800, 1200].filter((x) => x < w).map((x) => ({ src: `${DIR}/${name}-${x}.webp`, w: x }));
  set.push({ src: `${DIR}/${name}.webp`, w });
  return { src: `${DIR}/${name}.webp`, w, h, set, alt, ...opts };
}

/** A photo already on the Riyadh to Doha page (800×600 and 400×300). */
function rdImg(slug: string, alt: L): FleetImage {
  const base = `/images/riyadh-to-doha/${slug}-riyadh-to-doha`;
  return { src: `${base}.webp`, w: 800, h: 600, set: [{ src: `${base}-400.webp`, w: 400 }, { src: `${base}.webp`, w: 800 }], alt };
}

/* ── Tags ─────────────────────────────────────────────────────── */

const R = {
  riyadhDoha: { label: { en: "Riyadh → Doha", ar: "الرياض إلى الدوحة" }, href: { en: "/riyadh-to-qatar-taxi-service", ar: "/ar/riyadh-to-qatar-taxi-service" } },
  qatarRiyadh: { label: { en: "Qatar → Riyadh", ar: "قطر إلى الرياض" }, href: { en: "/qatar-to-riyadh-taxi-service", ar: "/ar/qatar-to-riyadh-taxi-service" } },
  riyadhKuwait: { label: { en: "Riyadh → Kuwait", ar: "الرياض إلى الكويت" }, href: { en: "/riyadh-to-kuwait-taxi-service", ar: "/ar/riyadh-to-kuwait-taxi-service" } },
  kuwaitQatar: { label: { en: "Kuwait → Qatar", ar: "الكويت إلى قطر" } },
  kuwaitKhafji: { label: { en: "Kuwait → Khafji", ar: "الكويت إلى الخفجي" }, href: { en: "/kuwait-to-khafji-taxi-service" } },
  khafjiKuwait: { label: { en: "Khafji → Kuwait", ar: "الخفجي إلى الكويت" }, href: { en: "/khafji-to-kuwait-taxi-service" } },
  umluj: { label: { en: "Umluj", ar: "أملج" }, href: { en: "/services/umluj" } },
  redSeaAirport: { label: { en: "Red Sea International Airport", ar: "مطار البحر الأحمر الدولي" } },
  redSeaResorts: { label: { en: "Red Sea resorts", ar: "منتجعات البحر الأحمر" } },
} satisfies Record<string, FleetTag>;

/** City tags for vehicles without a route tag, most relevant first. */
export const CITY_TAGS: FleetTag[] = [
  { label: { en: "Riyadh", ar: "الرياض" }, href: { en: "/services/riyadh" } },
  { label: { en: "Doha", ar: "الدوحة" }, href: { en: "/destinations/doha" } },
  { label: { en: "Dammam", ar: "الدمام" }, href: { en: "/services/dammam" } },
  { label: { en: "Bahrain", ar: "البحرين" }, href: { en: "/saudi-arabia-to-bahrain-taxi-service" } },
  { label: { en: "Dubai", ar: "دبي" }, href: { en: "/destinations/dubai" } },
  { label: { en: "Abu Dhabi", ar: "أبوظبي" }, href: { en: "/destinations/abu-dhabi" } },
  { label: { en: "UAE", ar: "الإمارات" } },
];

/* ── Prices (route data only) ─────────────────────────────────── */

function rdPrice(slug: string): FleetPrice | undefined {
  const a = rdVehicle(slug).amount;
  return a == null ? undefined : { amount: a, currency: "SAR", route: R.riyadhDoha.label };
}

const KUWAIT_PRICE: FleetPrice = { amount: KUWAIT_RIYADH_FARE.amount, currency: KUWAIT_RIYADH_FARE.currency, route: R.riyadhKuwait.label };

/* ── Best-for lines ───────────────────────────────────────────── */

const BEST = {
  sedan: { en: "Couples, business trips and airport runs", ar: "للأزواج ورحلات العمل والتوصيل من المطار وإليه" },
  executive: { en: "Executives and VIP airport pickups", ar: "لرجال الأعمال واستقبال كبار الضيوف في المطار" },
  budget: { en: "Families and long trips on a budget", ar: "للعائلات والرحلات الطويلة بتكلفة أقل" },
  premium: { en: "Families, business groups and cross-border trips", ar: "للعائلات ومجموعات العمل والرحلات عبر الحدود" },
  van: { en: "Groups, Umrah parties and events", ar: "للمجموعات ورحلات العمرة والمناسبات" },
};

/* ── Vehicles ─────────────────────────────────────────────────── */

export const SHOWCASE: ShowcaseVehicle[] = [
  // Budget SUV & MPV
  {
    slug: "suzuki-ertiga", cat: "budget", seats: 6, bags: null, home: true,
    name: { en: "Suzuki Ertiga", ar: "سوزوكي إرتيغا" },
    bestFor: BEST.budget,
    routes: [R.riyadhDoha], price: rdPrice("suzuki-ertiga"),
    images: [
      rdImg("suzuki-ertiga", { en: "Suzuki Ertiga MPV parked at night before a private Riyadh to Doha transfer", ar: "سيارة سوزوكي إرتيغا متوقفة ليلاً قبل رحلة خاصة من الرياض إلى الدوحة" }),
      img("suzuki-ertiga-exterior", 719, 1472, { en: "White Suzuki Ertiga 7-seat MPV, a budget private car with driver for Riyadh to Doha trips", ar: "سيارة سوزوكي إرتيغا بيضاء بسبعة مقاعد، سيارة خاصة مع سائق بسعر مناسب لرحلات الرياض إلى الدوحة" }, { pos: "50% 55%" }),
    ],
  },
  {
    slug: "toyota-veloz", cat: "budget", seats: 6, bags: null, home: true,
    name: { en: "Toyota Veloz", ar: "تويوتا فيلوز" },
    bestFor: BEST.budget,
    routes: [R.riyadhDoha], price: rdPrice("toyota-veloz"),
    images: [
      img("toyota-veloz-exterior", 1200, 1600, { en: "White Toyota Veloz family MPV with driver, ready for a Riyadh to Doha taxi trip", ar: "سيارة تويوتا فيلوز عائلية بيضاء مع سائق، جاهزة لرحلة تاكسي من الرياض إلى الدوحة" }, { pos: "50% 40%" }),
    ],
  },
  {
    slug: "chery-tiggo", cat: "budget", seats: null, bags: null,
    name: { en: "Chery Tiggo", ar: "شيري تيجو" },
    bestFor: BEST.budget,
    routes: [R.riyadhDoha],
    images: [
      img("chery-tiggo-exterior", 1200, 1600, { en: "White Chery Tiggo SUV with driver, front view, for private trips between Riyadh and Doha", ar: "سيارة شيري تيجو بيضاء مع سائق، منظر أمامي، للرحلات الخاصة بين الرياض والدوحة" }, { pos: "50% 52%" }),
      rdImg("chery-tiggo", { en: "Chery Tiggo SUV parked on a street before a Riyadh to Doha transfer", ar: "سيارة شيري تيجو متوقفة في الشارع قبل رحلة من الرياض إلى الدوحة" }),
    ],
  },
  {
    slug: "kia-sportage", cat: "budget", seats: 4, bags: null,
    name: { en: "Kia Sportage", ar: "كيا سبورتاج" },
    bestFor: BEST.budget,
    images: [
      img("kia-sportage-exterior", 1200, 1600, { en: "Grey Kia Sportage compact SUV with driver, parked in the desert", ar: "سيارة كيا سبورتاج رمادية مع سائق، متوقفة في الصحراء" }, { pos: "50% 66%" }),
    ],
  },
  {
    slug: "mpv", cat: "budget", seats: null, bags: null,
    name: { en: "MPV", ar: "سيارة عائلية MPV" },
    bestFor: BEST.budget,
    images: [
      img("family-mpv-exterior-night", 1600, 1044, { en: "White family MPV with sliding doors, private car with driver, side view at night", ar: "سيارة عائلية بيضاء بأبواب منزلقة، سيارة خاصة مع سائق، منظر جانبي ليلاً" }, { pos: "50% 60%" }),
    ],
  },

  // Sedans
  {
    slug: "toyota-camry", cat: "sedan", seats: 4, bags: 3, home: true,
    name: { en: "Toyota Camry", ar: "تويوتا كامري" },
    bestFor: BEST.sedan,
    images: [
      img("toyota-camry-exterior", 1600, 1200, { en: "White 2025 Toyota Camry sedan with driver for airport transfers and city trips in Saudi Arabia", ar: "سيارة تويوتا كامري 2025 بيضاء مع سائق للتوصيل من المطار والتنقل داخل المدن في السعودية" }),
    ],
  },
  {
    slug: "toyota-corolla", cat: "sedan", seats: 4, bags: null,
    name: { en: "Toyota Corolla", ar: "تويوتا كورولا" },
    bestFor: BEST.sedan,
    images: [
      img("toyota-corolla-exterior", 1600, 1200, { en: "Grey Toyota Corolla sedan with driver, side view, for short city and airport trips", ar: "سيارة تويوتا كورولا رمادية مع سائق، منظر جانبي، للمشاوير القصيرة والمطار" }, { pos: "50% 55%" }),
    ],
  },
  {
    slug: "hyundai-sonata", cat: "sedan", seats: 4, bags: null,
    name: { en: "Hyundai Sonata", ar: "هيونداي سوناتا" },
    bestFor: BEST.sedan,
    images: [
      img("hyundai-sonata-exterior", 1204, 1600, { en: "White Hyundai Sonata sedan with driver on a road outside the city", ar: "سيارة هيونداي سوناتا بيضاء مع سائق على طريق خارج المدينة" }, { pos: "50% 55%" }),
    ],
  },
  {
    slug: "kia-k5", cat: "sedan", seats: 4, bags: null,
    name: { en: "Kia K5", ar: "كيا K5" },
    bestFor: BEST.sedan,
    routes: [R.kuwaitKhafji, R.khafjiKuwait],
    images: [
      img("kia-k5-exterior-kuwait-to-khafji", 529, 435, { en: "Grey Kia K5 sedan with driver used for trips between Kuwait and Khafji", ar: "سيارة كيا K5 رمادية مع سائق للرحلات بين الكويت والخفجي" }),
    ],
  },
  {
    slug: "ford-taurus", cat: "sedan", seats: 3, bags: 2,
    name: { en: "Ford Taurus", ar: "فورد تورس" },
    bestFor: BEST.sedan,
    images: [
      img("ford-taurus-exterior", 1280, 1142, { en: "Black Ford Taurus sedan with driver, front view, in a covered car park", ar: "سيارة فورد تورس سوداء مع سائق، منظر أمامي، في موقف سيارات مغطى" }),
    ],
  },
  {
    slug: "sedan", cat: "sedan", seats: 4, bags: null,
    name: { en: "Sedan", ar: "سيدان" },
    bestFor: BEST.sedan,
    routes: [R.umluj, R.redSeaAirport, R.redSeaResorts],
    images: [
      img("sedan-exterior-umluj-red-sea", 738, 238, { en: "Red sedan with driver for Umluj, Red Sea International Airport and Red Sea resort transfers", ar: "سيارة سيدان حمراء مع سائق للتنقل في أملج ومطار البحر الأحمر الدولي ومنتجعات البحر الأحمر" }, { contain: true }),
    ],
  },
  {
    slug: "lexus-es", cat: "sedan", seats: 4, bags: 3, home: true,
    name: { en: "Lexus ES", ar: "لكزس ES" },
    bestFor: BEST.executive,
    images: [
      img("lexus-es-exterior", 960, 1280, { en: "Black Lexus ES executive sedan with driver for business travel and VIP airport pickups", ar: "سيارة لكزس ES سوداء فاخرة مع سائق لرحلات العمل واستقبال كبار الضيوف في المطار" }, { pos: "50% 55%" }),
    ],
  },
  {
    slug: "lexus-ls", cat: "sedan", seats: 4, bags: null,
    name: { en: "Lexus LS", ar: "لكزس LS" },
    bestFor: BEST.executive,
    images: [
      img("lexus-ls-exterior", 1600, 1600, { en: "Black Lexus LS flagship sedan with driver, front view, for VIP and executive trips", ar: "سيارة لكزس LS سوداء فاخرة مع سائق، منظر أمامي، لرحلات كبار الضيوف ورجال الأعمال" }, { pos: "50% 45%" }),
    ],
  },

  // Premium SUV
  {
    slug: "gmc-yukon", cat: "premium", seats: 6, bags: 6, home: true,
    name: { en: "GMC Yukon", ar: "جي إم سي يوكون" },
    bestFor: BEST.premium,
    routes: [R.riyadhDoha, R.riyadhKuwait], price: rdPrice("gmc-yukon"),
    images: [
      rdImg("gmc-yukon", { en: "Black GMC Yukon private car with driver for Riyadh to Doha trips", ar: "سيارة جي إم سي يوكون سوداء خاصة مع سائق لرحلات الرياض إلى الدوحة" }),
      img("gmc-yukon-exterior-rear", 1200, 1600, { en: "Black GMC Yukon SLE seen from the rear, parked outside a villa", ar: "سيارة جي إم سي يوكون سوداء من الخلف، متوقفة أمام فيلا" }, { pos: "50% 42%" }),
      img("chevrolet-tahoe-gmc-yukon-lineup", 960, 724, { en: "Line-up of GMC Yukon and Chevrolet Tahoe SUVs from our fleet, ready for transfers", ar: "صف من سيارات جي إم سي يوكون وشيفروليه تاهو من أسطولنا، جاهزة للتوصيل" }),
    ],
  },
  {
    slug: "chevrolet-tahoe", cat: "premium", seats: 5, bags: 4,
    name: { en: "Chevrolet Tahoe", ar: "شيفروليه تاهو" },
    bestFor: BEST.premium,
    routes: [R.riyadhDoha], price: rdPrice("chevrolet-tahoe"),
    images: [
      rdImg("chevrolet-tahoe", { en: "Black Chevrolet Tahoe SUV with driver for a private Riyadh to Doha taxi", ar: "سيارة شيفروليه تاهو سوداء مع سائق لرحلة خاصة من الرياض إلى الدوحة" }),
      img("chevrolet-tahoe-gmc-yukon-lineup", 960, 724, { en: "White Chevrolet Tahoe SUVs parked beside black GMC Yukons from our fleet", ar: "سيارات شيفروليه تاهو بيضاء بجانب سيارات جي إم سي يوكون سوداء من أسطولنا" }),
    ],
  },
  {
    slug: "chevrolet-suburban", cat: "premium", seats: 6, bags: 7, home: true,
    name: { en: "Chevrolet Suburban", ar: "شيفروليه سوبربان" },
    bestFor: BEST.premium,
    images: [
      img("chevrolet-suburban-exterior", 1600, 1200, { en: "Black Chevrolet Suburban long SUV with driver for families and long cross-border trips", ar: "سيارة شيفروليه سوبربان سوداء طويلة مع سائق للعائلات والرحلات الطويلة عبر الحدود" }, { pos: "50% 62%" }),
      img("chevrolet-suburban-exterior-rear", 899, 1599, { en: "Black Chevrolet Suburban from the rear, parked outside a villa, black and white photo", ar: "سيارة شيفروليه سوبربان سوداء من الخلف أمام فيلا، صورة بالأبيض والأسود" }, { pos: "50% 50%" }),
    ],
  },
  {
    slug: "gmc-yukon-xl", cat: "premium", seats: 6, bags: null,
    name: { en: "GMC Yukon XL", ar: "جي إم سي يوكون XL" },
    bestFor: BEST.premium,
    images: [
      img("gmc-yukon-xl-exterior", 1600, 900, { en: "Silver GMC Yukon XL long-wheelbase SUV with driver, side view", ar: "سيارة جي إم سي يوكون XL فضية طويلة مع سائق، منظر جانبي" }, { pos: "50% 70%" }),
    ],
  },
  {
    slug: "ford-expedition", cat: "premium", seats: 6, bags: null,
    name: { en: "Ford Expedition", ar: "فورد إكسبيديشن" },
    bestFor: BEST.premium,
    images: [
      img("ford-expedition-exterior", 1086, 1448, { en: "Silver Ford Expedition full-size SUV with driver in the desert at sunset", ar: "سيارة فورد إكسبيديشن فضية كبيرة مع سائق في الصحراء وقت الغروب" }, { pos: "50% 52%" }),
    ],
  },
  {
    slug: "toyota-land-cruiser-prado", cat: "premium", seats: 6, bags: null,
    name: { en: "Toyota Land Cruiser Prado", ar: "تويوتا لاند كروزر برادو" },
    bestFor: BEST.premium,
    routes: [R.riyadhKuwait, R.kuwaitQatar], price: KUWAIT_PRICE,
    images: [
      img("toyota-land-cruiser-prado-exterior-riyadh-to-kuwait", 1125, 1122, { en: "White Toyota Land Cruiser Prado with driver for Riyadh to Kuwait and Kuwait to Qatar trips", ar: "سيارة تويوتا لاند كروزر برادو بيضاء مع سائق لرحلات الرياض إلى الكويت والكويت إلى قطر" }, { pos: "50% 58%" }),
    ],
  },

  // Group van
  {
    slug: "force-urbania", cat: "van", seats: 15, bags: null, home: true,
    name: { en: "Force Urbania", ar: "فورس أوربانيا" },
    bestFor: BEST.van,
    routes: [R.qatarRiyadh, R.riyadhDoha], price: rdPrice("force-urbania") && { ...rdPrice("force-urbania")!, route: R.qatarRiyadh.label },
    images: [
      img("force-urbania-exterior-qatar-to-riyadh", 900, 1600, { en: "Black Force Urbania van with up to 15 seats for group trips from Qatar to Riyadh", ar: "فان فورس أوربانيا أسود حتى 15 مقعداً لرحلات المجموعات من قطر إلى الرياض" }, { pos: "50% 58%" }),
    ],
  },
  {
    slug: "toyota-coaster", cat: "van", seats: 22, bags: 15, home: true,
    name: { en: "Toyota Coaster", ar: "تويوتا كوستر" },
    bestFor: BEST.van,
    images: [
      img("toyota-coaster-exterior", 1200, 1600, { en: "White Toyota Coaster minibus with driver for Umrah groups and large parties", ar: "حافلة تويوتا كوستر بيضاء مع سائق لمجموعات العمرة والمجموعات الكبيرة" }, { pos: "50% 55%" }),
    ],
  },
  {
    slug: "hyundai-staria", cat: "van", seats: 7, bags: 6,
    name: { en: "Hyundai Staria", ar: "هيونداي ستاريا" },
    bestFor: BEST.van,
    images: [
      img("hyundai-staria-exterior", 768, 1376, { en: "Black Hyundai Staria people carrier with driver at a hotel VIP entrance", ar: "سيارة هيونداي ستاريا سوداء مع سائق عند مدخل كبار الضيوف في فندق" }, { pos: "50% 62%" }),
    ],
  },
];

/** Extra photos for the fleet gallery grid (not a card's first photo). */
export const GALLERY_EXTRA: FleetImage[] = [
  img("premium-suvs-lineup-night", 1200, 1600, { en: "Row of black full-size SUVs from our fleet lined up at night", ar: "صف من سيارات الدفع الرباعي السوداء الكبيرة من أسطولنا ليلاً" }, { pos: "50% 45%" }),
];

/** Every photo once, for the /fleet gallery grid. */
export function galleryImages(): FleetImage[] {
  const seen = new Set<string>();
  const out: FleetImage[] = [];
  for (const im of [...SHOWCASE.flatMap((v) => v.images), ...GALLERY_EXTRA]) {
    if (seen.has(im.src)) continue;
    seen.add(im.src);
    out.push(im);
  }
  return out;
}

export const HOME_SHOWCASE = SHOWCASE.filter((v) => v.home);

export const CAT_ORDER: FleetCat[] = ["sedan", "budget", "premium", "van"];

/** Cards in filter order: sedans, budget, premium, vans. */
export function byCategory(list: ShowcaseVehicle[]): ShowcaseVehicle[] {
  return CAT_ORDER.flatMap((c) => list.filter((v) => v.cat === c));
}

/** The booking form's Vehicle list. */
export function bookingVehicles(lang: Lang) {
  return byCategory(SHOWCASE).map((v) => ({ value: v.slug, label: v.name[lang] }));
}

export function formatFleetPrice(p: FleetPrice, lang: Lang): string {
  const n = p.amount.toLocaleString("en-US");
  if (lang === "ar") return `${n} ${p.currency === "SAR" ? "ريال" : "دينار كويتي"}`;
  return `${n} ${p.currency}`;
}

/** "Hi, I want to book a {Vehicle}{ for {Route}}" */
export function fleetWaText(v: ShowcaseVehicle, lang: Lang): string {
  const route = v.routes?.[0]?.label[lang];
  if (lang === "ar") return `مرحباً، أريد حجز ${v.name.ar}${route ? ` لرحلة ${route}` : ""}`;
  const name = v.name.en;
  const article = /^[AEIOU]/.test(name) ? "an" : "a";
  return `Hi, I want to book ${article} ${name}${route ? ` for ${route}` : ""}`;
}
