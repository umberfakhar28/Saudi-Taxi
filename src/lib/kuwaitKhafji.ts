/**
 * /kuwait-to-khafji-taxi-service: page data (designed layout, Dec 2026).
 * Kept free of React so routeData, the sitemap and routeFare() can read the
 * fares without pulling in the page component.
 *
 * FIGURES — map routing (OSRM, router.project-osrm.org), 12 Dec 2026:
 *   Kuwait City (Sharq) → Al Khafji centre   124.5 km, 85 min driving
 *     of which Kuwait City → Al Nuwaiseeb border ~106 km / ~70 min,
 *     and border → Khafji centre ~18 km / ~15 min
 *   Kuwait Airport (KWI) → Al Khafji        121.3 km, 86 min
 *   Salmiya → Al Khafji 116.7 km / 82 min; Fahaheel → Al Khafji 90.4 km / 65 min
 * The page used to say "1.5–2 hours to the border"; the map gives ~70 min.
 * BORDER WAIT: 30–90 minutes outside peak times is the figure this page
 * has always carried (not independently verified); Thursday/Friday evenings
 * and public holidays are longer.
 *
 * FARES — SAR (owner, 12 Dec 2026: "change currency to sar"; was KWD).
 * Kia K5 starting from 450 SAR one way (owner brief). Prado / Yukon were
 * given only as 65 KWD; their SAR figure is not confirmed yet, so they stay
 * null (card says "Quote on WhatsApp", no Offer in the schema) until the
 * owner gives it. Never convert between currencies ourselves.
 */

export const KK_PATH = "/kuwait-to-khafji-taxi-service";

export type KkVehicle = {
  slug: string;
  name: string;
  category: string;
  passengers: string;
  /** Absent when the bag capacity is not confirmed. */
  bags?: string;
  /** KK_CURRENCY, one way, "starting from"; null until the owner confirms it. */
  amount: number | null;
  image: { src: string; srcSet: string; width: number; height: number; alt: string };
};

const FLEET = "/images/fleet";
const R2B = "/images/routes/riyadh-to-bahrain";

export const KK_VEHICLES: KkVehicle[] = [
  {
    slug: "kia-k5",
    name: "Kia K5",
    category: "Sedan",
    passengers: "1–4",
    amount: 450,
    image: {
      src: `${FLEET}/kia-k5-exterior-kuwait-to-khafji.webp`,
      srcSet: `${FLEET}/kia-k5-exterior-kuwait-to-khafji-400.webp 400w, ${FLEET}/kia-k5-exterior-kuwait-to-khafji.webp 529w`,
      width: 529,
      height: 435,
      alt: "Grey Kia K5 sedan for a private Kuwait to Khafji taxi",
    },
  },
  {
    slug: "toyota-land-cruiser-prado",
    name: "Toyota Land Cruiser Prado",
    category: "Premium SUV",
    passengers: "1–6",
    amount: null,
    image: {
      src: `${R2B}/toyota-land-cruiser-prado-riyadh-to-bahrain.webp`,
      srcSet: `${R2B}/toyota-land-cruiser-prado-riyadh-to-bahrain-400.webp 400w, ${R2B}/toyota-land-cruiser-prado-riyadh-to-bahrain.webp 800w`,
      width: 800,
      height: 640,
      alt: "White Toyota Land Cruiser Prado for a private Kuwait to Khafji taxi",
    },
  },
  {
    slug: "gmc-yukon",
    name: "GMC Yukon",
    category: "Premium SUV",
    passengers: "1–6",
    bags: "6",
    amount: null,
    image: {
      src: `${R2B}/gmc-yukon-riyadh-to-bahrain.webp`,
      srcSet: `${R2B}/gmc-yukon-riyadh-to-bahrain-400.webp 400w, ${R2B}/gmc-yukon-riyadh-to-bahrain.webp 800w`,
      width: 800,
      height: 640,
      alt: "Black GMC Yukon for a private Kuwait to Khafji taxi",
    },
  },
];

/** The lowest confirmed fare: the "Starting from" figure everywhere. */
export const KK_FROM: number = Math.min(...KK_VEHICLES.flatMap((v) => (v.amount == null ? [] : [v.amount])));
export const KK_CURRENCY = "SAR" as const;
export const fare = (n: number) => `${n.toLocaleString("en-US")} ${KK_CURRENCY}`;

export const KK_FACTS = {
  distance: "~125 km",
  drive: "~1 h 25 min",
  toBorder: "~106 km, ~1 h 10 min",
  borderToTown: "~15 km",
  borderWait: "30–90 min",
  total: "2–3 hours",
  airport: "~121 km, ~1 h 25 min",
};

/** Form suggestions (HeroSearchBar extraPlaces). */
export const KK_PLACES = [
  { id: "kk-kuwait-city", label: "Kuwait City", sublabel: "Kuwait", type: "city" as const, value: "Kuwait City", searchTerms: ["Kuwait", "Kuwait City", "الكويت", "مدينة الكويت"] },
  { id: "kk-kwi", label: "Kuwait International Airport (KWI)", sublabel: "Kuwait", type: "airport" as const, value: "Kuwait International Airport (KWI)", searchTerms: ["KWI", "Kuwait airport", "مطار الكويت"] },
  { id: "kk-salmiya", label: "Salmiya", sublabel: "Kuwait", type: "city" as const, value: "Salmiya, Kuwait", searchTerms: ["Salmiya", "السالمية"] },
  { id: "kk-fahaheel", label: "Fahaheel", sublabel: "Kuwait", type: "city" as const, value: "Fahaheel, Kuwait", searchTerms: ["Fahaheel", "الفحيحيل"] },
  { id: "kk-ahmadi", label: "Ahmadi", sublabel: "Kuwait", type: "city" as const, value: "Ahmadi, Kuwait", searchTerms: ["Ahmadi", "الأحمدي"] },
  { id: "kk-khafji", label: "Al Khafji", sublabel: "Saudi Arabia", type: "city" as const, value: "Al Khafji, Saudi Arabia", searchTerms: ["Khafji", "Al Khafji", "الخفجي"] },
];
export const KK_FROM_VALUE = "Kuwait City";
export const KK_TO_VALUE = "Al Khafji, Saudi Arabia";

/**
 * Places in Khafji. Corniche, beach, fish market and harbour: confirmed by
 * 2+ independent travel pages (Sajil blog, Take Your Backpack, TravelDojo,
 * Dec 2026). Al Khafji Park and the amusement park: from the owner's brief,
 * not found in those sources. Images are slots until the owner sends photos.
 */
export const KK_SIGHTS = [
  { name: "Al Khafji Corniche", tag: "Sunset", fill: "Al Khafji Corniche, Al Khafji", blurb: "The waterfront promenade along the Gulf: an evening walk, sea views and cafés nearby.", alt: "Al Khafji Corniche waterfront promenade at sunset" },
  { name: "Khafji Beach", tag: "Weekends", fill: "Khafji Beach, Al Khafji", blurb: "Sandy shore at the edge of town, busiest on Thursday and Friday evenings. Swim only where it is permitted.", alt: "Sandy Khafji beach on the Arabian Gulf" },
  { name: "Al Khafji Park", tag: "Families", fill: "Al Khafji Park, Al Khafji", blurb: "Green space in town for a picnic or a break after the drive.", alt: "Families relaxing in a park in Al Khafji" },
  { name: "Khafji Amusement Park", tag: "Families", fill: "Khafji Amusement Park, Al Khafji", blurb: "Rides and games for children, best visited in the cooler evening hours.", alt: "Family rides at an amusement park in Al Khafji" },
  { name: "Khafji Fish Market & Harbour", tag: "Seafood", fill: "Khafji Fish Market, Al Khafji", blurb: "The morning catch, mostly shrimp and hammour, landed by the small boats in the fishing harbour.", alt: "Fresh shrimp and fish at the Khafji fish market by the harbour" },
];

/**
 * Hotels and serviced apartments in Al Khafji: each listed on both Kayak and
 * Traveloka (checked 12 Dec 2026). Names, area and type only: no prices,
 * ratings, photos or partnership claims.
 */
export const KK_HOTELS = [
  { name: "Raoum Inn Hotel Apartments – Corniche", area: "Corniche, Al Khafji", type: "Hotel apartments" },
  { name: "Raoum Inn Serviced Apartments – Khafji Southern", area: "South Al Khafji", type: "Serviced apartments" },
  { name: "Almuhaidb Residence Al Khafji", area: "Al Khafji", type: "Serviced apartments" },
  { name: "Nuzol Tala Serviced Apartments", area: "Al Khafji", type: "Serviced apartments" },
];

export const KK_FAQS = [
  { q: "How far is Khafji from Kuwait?", a: "About **125 km** by road from Kuwait City, via the **Al Nuwaiseeb** border on the coast." },
  { q: "How long does Kuwait to Khafji take?", a: "About **1 h 25 min** of driving; **2–3 hours** door to door with the border." },
  { q: "How much is a taxi from Kuwait to Khafji, per car or per person?", a: `**Starting from ${fare(KK_FROM)} per car**, not per person, one way. Prices may vary by date and availability.` },
  { q: "Is the Al Nuwaiseeb border open 24 hours?", a: "**Yes**, it is open 24 hours. Waits are usually **30–90 min**, longer on Thursday and Friday evenings." },
  { q: "What documents do I need to enter Saudi Arabia?", a: "A **passport** with a valid **Saudi visa** or **Iqama**; GCC nationals usually cross on their **national ID**." },
  { q: "Can you pick me up at Kuwait Airport?", a: "**Yes.** We meet arrivals at **KWI** with flight tracking; Khafji is about **121 km** from the airport." },
  { q: "Can I continue to Dammam Airport?", a: "**Yes.** Book [Khafji to Dammam Airport](/khafji-to-dammam-airport-taxi-service) or ask for one combined trip." },
  { q: "Do you serve Neutral Zone oil field workers?", a: "**Yes**, contractors and staff of the shared **Saudi–Kuwait Neutral Zone** operations use this route regularly." },
];
