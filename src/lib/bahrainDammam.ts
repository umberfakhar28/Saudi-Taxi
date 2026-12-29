/**
 * /bahrain-to-dammam-taxi-service — content for the Dec 2026 redesign
 * ("Causeway timeline"). Replaces RoutePage(bahrainToDammam) for the English
 * page only; the Arabic page keeps its own data (lib/ar/routeDataAr) until
 * the owner approves an Arabic update.
 *
 * FARE: sedan starting from 500 SAR per car, one way (owner, 4 Dec 2026, the
 * same as Dammam → Bahrain). MPV, premium SUV and van are not confirmed, so
 * they show "Fixed price on WhatsApp" and carry no Offer.
 *
 * DISTANCES AND TIMES: road routing (OpenStreetMap / OSRM), 15 Dec 2026, from
 * Bab Al Bahrain in central Manama: Al Khobar 50 km (~41 min driving),
 * Dhahran 62 km (~49 min), Dammam 71 km (~55 min), King Fahd International
 * Airport 104 km (~74 min). The causeway is 25 km long. Border time on top
 * varies (both posts, typically 20–60 minutes), so every figure is a range.
 */

import type { Lang } from "./fleetShowcase";
import type { Crumb } from "@/components/Breadcrumbs";
import { DAMMAM_HOTELS, DAMMAM_SIGHTS, HOTEL_NOTE, KHOBAR_HOTELS, KHOBAR_SIGHTS, type Place } from "./easternProvincePlaces";

export const BD_PATH = "/bahrain-to-dammam-taxi-service";
export const BD_FROM_VALUE = "Manama, Bahrain";
export const BD_TO_VALUE = "Dammam";
export const BD_SEDAN_FROM = 500;
export const BD_UPDATED = "15 December 2026";

export const BD_H1 = "Bahrain to Dammam Taxi — Private Car over King Fahd Causeway";
export const BD_SUB =
  "Your taxi from Bahrain to Dammam: one private car and driver from your hotel, home or Bahrain Airport, over the causeway and through both border posts, to your door in Dammam, Al Khobar, Dhahran or King Fahd International Airport.";

/** The crossing, left to right. `leg` is the time to the next step. */
export const BD_STEPS: { title: string; place: string; note: string; leg?: string }[] = [
  { title: "Pickup", place: "Manama", note: "Hotel, home, Seef, Juffair or Bahrain Airport", leg: "about 20–30 min" },
  { title: "Bahrain exit", place: "Causeway, Bahrain side", note: "Passport check; you stay in the car", leg: "border time varies" },
  { title: "The causeway", place: "King Fahd Causeway", note: "25 km over the sea, via the border island", leg: "about 15–20 min" },
  { title: "Saudi entry", place: "Causeway, Saudi side", note: "Passport or GCC ID, visa or Iqama; customs", leg: "then onward" },
  { title: "Drop-off", place: "Dammam · Khobar · Dhahran · KFIA", note: "Khobar ~15–20 min · Dammam or Dhahran ~25–35 min · KFIA ~45–60 min" },
];

export const BD_FACTS = {
  distance: "about 50–70 km",
  distanceNote: "Al Khobar ~50 km · Dhahran ~60 km · Dammam ~70 km · KFIA ~105 km from central Manama",
  causeway: "25 km",
  total: "about 1–2 hours",
  totalAirport: "about 1.5–2.5 hours to KFIA",
};

/** Pickup chips: each fills the form's From field. */
export const BD_PICKUPS: { name: string; fill: string; kind: "hotel" | "area" | "airport" }[] = [
  { name: "Four Seasons Hotel Bahrain Bay", fill: "Four Seasons Hotel Bahrain Bay, Manama", kind: "hotel" },
  { name: "The Ritz-Carlton, Bahrain", fill: "The Ritz-Carlton, Bahrain", kind: "hotel" },
  { name: "Conrad Bahrain Financial Harbour", fill: "Conrad Bahrain Financial Harbour, Manama", kind: "hotel" },
  { name: "InterContinental Regency Bahrain", fill: "InterContinental Regency Bahrain, Manama", kind: "hotel" },
  { name: "Sofitel Bahrain Zallaq Thalassa", fill: "Sofitel Bahrain Zallaq Thalassa", kind: "hotel" },
  { name: "Hilton Bahrain City Centre", fill: "Hilton Bahrain City Centre, Seef", kind: "hotel" },
  { name: "Raffles Al Areen Palace", fill: "Raffles Al Areen Palace, Bahrain", kind: "hotel" },
  { name: "Bahrain International Airport", fill: "Bahrain International Airport (BAH)", kind: "airport" },
  { name: "Seef", fill: "Seef, Bahrain", kind: "area" },
  { name: "Juffair", fill: "Juffair, Bahrain", kind: "area" },
  { name: "Amwaj Islands", fill: "Amwaj Islands, Bahrain", kind: "area" },
];

export const BD_DOCUMENTS = [
  "Passport valid for 6+ months, or GCC national ID",
  "Saudi visa or eVisa, or Saudi Iqama if you live in the Kingdom",
  "Bahrain residence permit (CPR) if you live in Bahrain",
  "Your pickup address and drop-off address",
];

/** One-line answers, as the owner asked. */
export const BD_FAQS: { q: string; a: string }[] = [
  { q: "How much is a taxi from Bahrain to Dammam?", a: "A sedan starts from **500 SAR per car**, one way; MPV, SUV and van fares are fixed on WhatsApp." },
  { q: "Do I stay in the same car across the causeway?", a: "Yes, one car and one driver from your Bahrain pickup to your door in Saudi Arabia." },
  { q: "How long is the trip?", a: "About 1–2 hours door to door to Dammam, Khobar or Dhahran; border times vary." },
  { q: "How far is Bahrain from Dammam by road?", a: "About 70 km from central Manama to central Dammam, including the 25 km causeway." },
  { q: "What documents do I need?", a: "A passport or GCC ID, plus a Saudi visa or Iqama if you are not a GCC national; check the current rules before you travel." },
  { q: "Can you drop me at Dammam Airport (KFIA)?", a: "Yes; allow about 1.5–2.5 hours from Manama to the terminal, plus your airline's check-in time." },
  { q: "Can you pick me up at Bahrain International Airport?", a: "Yes; send your flight number and we time the pickup to your landing." },
  { q: "Is the causeway open at night?", a: "Yes, it is open 24 hours and so are we; Thursday and Friday evenings are the busiest." },
];

/* ── Page content, one object per language (Dec 2026, Arabic twin) ───── */


export type BDStep = { title: string; place: string; note: string; leg?: string };
export type BDPickup = { name: string; fill: string; kind: "hotel" | "area" | "airport" };
export type BDCity = { tab: string; city: string; sights: Place[]; hotels: Place[]; alt: string; extra: string };

export type BDContent = {
  lang: Lang;
  path: string;
  fromValue: string;
  toValue: string;
  updated: string;
  h1: string;
  sub: string;
  crumbs: Crumb[];
  sar: (n: number) => string;
  eyebrow: { from: string; to: string };
  chips: string[];
  heroPrice: { label: string; small: string };
  heroAlt: string;
  book: { aria: string; head: string; note: string };
  quoteWord: { wa: string; from: (p: string) => string };
  steps: BDStep[];
  cross: { kicker: string; title: string; intro: string; timeNote: string };
  /** "Bahrain to Dammam distance by road" block (Dec 2026 GSC review): the
   *  redesign had dropped the distance from the page. Figures = BD_FACTS. */
  distance: { kicker: string; title: string; intro: string; cols: [string, string]; rows: [string, string][]; note: string };
  fares: {
    kicker: string; title: string; intro: string; caption: string;
    cols: [string, string, string, string];
    paxUpTo: (n: number) => string; paxAsk: string; paxLabel: string; fareLabel: string;
    onWa: string; from: string; book: string; getPrice: string; select: string; small: string;
  };
  rowWa: (label: string, models: string, price: string | null) => string;
  pickup: { kicker: string; title: string; intro: string };
  pickups: BDPickup[];
  hotelNote: string;
  guide: {
    kicker: string; title: string; intro: string; tabLabel: string;
    sightsTitle: (city: string) => string; hotelsTitle: (city: string) => string; dropHere: string;
    dammam: BDCity; khobar: BDCity;
  };
  docs: { kicker: string; title: string; text: string; items: string[]; warn: string };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  more: { kicker: string; title: string; text: string };
  final: { title: string; text: (from: string) => string; updated: string; wa: string; quote: string };
  waMain: (from: string) => string;
  schema: { name: string; description: (from: string) => string; areaServed: string[]; offerName: string };
};

const SAR_EN = (n: number) => `${n.toLocaleString("en-US")} SAR`;

export const BD_EN: BDContent = {
  lang: "en",
  path: BD_PATH,
  fromValue: BD_FROM_VALUE,
  toValue: BD_TO_VALUE,
  updated: BD_UPDATED,
  h1: BD_H1,
  sub: BD_SUB,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Border Crossing", path: "/border-crossing" },
    { name: "Bahrain → Dammam", path: BD_PATH },
  ],
  sar: SAR_EN,
  eyebrow: { from: "Bahrain", to: "Saudi Arabia · King Fahd Causeway" },
  chips: ["Door to door", "Same car across the border", "24/7"],
  heroPrice: { label: "Sedan from", small: "per car, not per person · one way" },
  heroAlt: "Private black SUV on a coastal road at sunset, with the Bahrain skyline across the water, on the way to the King Fahd Causeway",
  book: { aria: "Booking form: Bahrain to Dammam", head: "Book Bahrain → Dammam", note: "· reply on WhatsApp, usually within minutes" },
  quoteWord: { wa: "price on WhatsApp", from: (p) => `from ${p}` },
  steps: BD_STEPS,
  cross: {
    kicker: "The crossing",
    title: "Manama to Dammam, Step by Step",
    intro: `**${BD_FACTS.distance}** by road, of which **${BD_FACTS.causeway}** is the causeway. Door to door takes ${BD_FACTS.total} to Dammam, Khobar or Dhahran, and ${BD_FACTS.totalAirport}. Step-by-step figures are in the [Bahrain to Dammam distance guide](/distance/bahrain-to-dammam).`,
    timeNote: `Driving times from OpenStreetMap road routing, checked ${BD_UPDATED}. Border time varies with the day and hour; Thursday and Friday evenings are the busiest.`,
  },
  distance: {
    kicker: "Distance",
    title: "Bahrain to Dammam Distance by Road",
    intro: "Bahrain to Dammam is **about 70 km** by road from central Manama, including the **25 km** King Fahd Causeway. Dammam to Bahrain is the same road the other way.",
    cols: ["From central Manama to", "Road distance"],
    rows: [
      ["Al Khobar", "about 50 km"],
      ["Dhahran", "about 60 km"],
      ["Dammam", "about 70 km"],
      ["King Fahd International Airport (KFIA)", "about 105 km"],
    ],
    note: `Door to door: ${BD_FACTS.total} to Dammam, Khobar or Dhahran, ${BD_FACTS.totalAirport}. More detail: [Bahrain to Dammam distance guide](/distance/bahrain-to-dammam).`,
  },
  fares: {
    kicker: "Fares",
    title: "Bahrain to Dammam Taxi Price",
    intro: "Prices are **per car, not per person**, one way. Fuel, the causeway toll and border fees are included. The return trip is the [Dammam to Bahrain taxi](/dammam-to-bahrain-taxi-service).",
    caption: "Bahrain to Dammam fares by vehicle class, per car, one way",
    cols: ["Vehicle", "Passengers", "Fare, one way", "Book"],
    paxUpTo: (n) => `up to ${n}`,
    paxAsk: "ask us",
    paxLabel: "Passengers",
    fareLabel: "Fare",
    onWa: "Fixed price on WhatsApp",
    from: "from",
    book: "Book",
    getPrice: "Get price",
    select: "Select",
    small: "Big shopping haul or extra suitcases? Tell us and we send a larger car. Prices may vary by date and availability.",
  },
  rowWa: (label, models, price) => price == null
    ? `Hi, I'd like the fixed price for Bahrain to Dammam in a ${label} (${models}).`
    : `Hi, I want to book Bahrain to Dammam in a ${label} (${models}), from ${price} per car.`,
  pickup: { kicker: "Pickup", title: "Pickup Anywhere in Bahrain", intro: "Tap a hotel or area and we put it in the form as your pickup. Any other address in Bahrain works too." },
  pickups: BD_PICKUPS,
  hotelNote: HOTEL_NOTE,
  guide: {
    kicker: "Arrival guide",
    title: "Arriving in Dammam & Al Khobar",
    intro: "Where our passengers head after the causeway. Tap a place or hotel and we set it as your drop-off. Flying out instead? See the [Dammam Airport taxi](/dammam-airport-taxi-service).",
    tabLabel: "Arrival city",
    sightsTitle: (c) => `Places to see in ${c}`,
    hotelsTitle: (c) => `Hotels in ${c}`,
    dropHere: "Drop me here",
    dammam: { tab: "Dammam", city: "Dammam", sights: DAMMAM_SIGHTS, hotels: DAMMAM_HOTELS, alt: "Palm-lined seafront promenade in the Eastern Province with towers and a water tower on the skyline", extra: "Dammam is ~25–35 min from the causeway's Saudi side" },
    khobar: { tab: "Al Khobar", city: "Al Khobar", sights: KHOBAR_SIGHTS, hotels: KHOBAR_HOTELS, alt: "Black SUV with its door open on the Al Khobar corniche at sunset, the water tower behind", extra: "Al Khobar is the first city off the causeway, ~15–20 min" },
  },
  docs: {
    kicker: "Before you go",
    title: "Documents for the Causeway",
    text: "Your driver handles the car's papers, insurance and the toll. Each passenger needs their own documents at both posts.",
    items: BD_DOCUMENTS,
    warn: "Entry rules change: check the current requirements with the Saudi authorities or your embassy before you travel.",
  },
  faq: { kicker: "FAQ", title: "Bahrain to Dammam: Quick Answers", items: BD_FAQS },
  more: {
    kicker: "Beyond Dammam",
    title: "Going Further from the Causeway",
    text: "Heading on past Dammam? We drive up the coast with the [Bahrain to Jubail taxi](/bahrain-to-jubail-taxi-service), and the [Jubail taxi service](/services/jubail) covers the Industrial City once you are there. Inland, our [Al-Ahsa private driver](/services/al-ahsa) runs oasis day trips from Hofuf. Coming back from the Saudi side, book the [Khobar to Bahrain taxi](/khobar-to-bahrain-taxi-service); travelling from further away, there is the [Qatar to Dammam taxi](/qatar-to-dammam-taxi-service) via Salwa and the [Riyadh to Bahrain taxi](/riyadh-to-bahrain-taxi-service).",
  },
  final: {
    title: "Ready to Cross the Causeway?",
    text: (f) => `Sedan from ${f} per car, door to door, day or night.`,
    updated: "Last updated",
    wa: "Book on WhatsApp",
    quote: "Get a quote",
  },
  waMain: (f) => `Hi, I want to book a private car from Bahrain to Dammam (sedan from ${f} per car).`,
  schema: {
    name: "Bahrain to Dammam Taxi",
    description: (f) => `${BD_SUB} Sedan starting from ${f} per car, one way.`,
    areaServed: ["Manama", "Dammam", "Al Khobar", "Dhahran", "Bahrain", "Saudi Arabia"],
    offerName: "Bahrain to Dammam: Sedan, one way, per car",
  },
};
