/**
 * /qatar-to-dammam-taxi-service — content for the Dec 2026 redesign
 * ("Vertical route map + stopover"). Replaces RoutePage(qatarToDammam).
 *
 * PRICE: no fare is confirmed for this route, so the page shows "Fixed
 * price on WhatsApp" everywhere and the Service schema carries no Offer.
 *
 * DISTANCES AND TIMES: road routing (OpenStreetMap / OSRM), 15 Dec 2026, from
 * West Bay, Doha:
 * - Doha → Abu Samra border: 103 km, ~1 h 10 min.
 * - Direct road, Abu Samra → central Dammam: 241 km, ~2 h 55 min (it does
 *   not pass Hofuf). Doha → Dammam or Al Khobar: 337 km, ~4 h driving;
 *   Doha → King Fahd International Airport: 355 km, ~4 h 10 min.
 * - Via Al-Ahsa: Doha → Hofuf 266 km (~3 h); Hofuf → Dammam 151 km
 *   (~1 h 45 min); Doha → Dammam via Hofuf 417 km, ~4 h 50 min driving.
 * Owner confirmed 15 Dec 2026: 337 km, 3 h 49 min driving (Google Maps),
 * so the page gives "337 km" and "about 3 h 50 min of driving". Border time at Abu Samra and Salwa
 * comes on top and varies; door-to-door figures are ranges.
 */

import { DAMMAM_HOTELS, HOTEL_NOTE, KHOBAR_HOTELS } from "./easternProvincePlaces";
import type { Lang } from "./fleetShowcase";
import type { Crumb } from "@/components/Breadcrumbs";
import type { ClassKey } from "./pageFleet";

export const QD_PATH = "/qatar-to-dammam-taxi-service";
export const QD_FROM_VALUE = "Doha, Qatar";
export const QD_TO_VALUE = "Dammam";
export const QD_UPDATED = "15 December 2026";

export const QD_H1 = "Qatar to Dammam Taxi — Private Car from Doha via Salwa Border";
export const QD_SUB =
  "One private car from your address in Doha, The Pearl, Lusail or Hamad Airport, through the Abu Samra and Salwa border posts, to your door in Dammam, Al Khobar, Dhahran or King Fahd International Airport.";

export const QD_FACTS = {
  distance: "337 km",
  distanceVia: "about 420 km via Al-Ahsa",
  drive: "about 3 h 50 min of driving",
  total: "about 4.5–5.5 hours door to door",
  airport: "about 5–6 hours to KFIA",
};

/** The vertical route, top to bottom. `branch` marks the optional stop. */
export const QD_ROUTE: { place: string; note: string; leg?: string; branch?: boolean; kind: "pickup" | "border" | "stop" | "drop" }[] = [
  { place: "Doha", note: "West Bay, The Pearl, Lusail, Al Wakrah or Hamad Airport", leg: "~103 km · about 1–1.25 h", kind: "pickup" },
  { place: "Abu Samra", note: "Qatar exit post", leg: "border time varies", kind: "border" },
  { place: "Salwa", note: "Saudi entry post", leg: "direct road ~240 km · about 3 h", kind: "border" },
  { place: "Al-Ahsa (Hofuf)", note: "Optional stop: oasis, Al Qarah, souq. Adds about 80 km", branch: true, kind: "stop" },
  { place: "Dammam · Khobar · KFIA", note: "Your door, hotel or the airport terminal", kind: "drop" },
];

export const QD_PICKUPS: { name: string; fill: string; airport?: boolean }[] = [
  { name: "West Bay", fill: "West Bay, Doha" },
  { name: "The Pearl", fill: "The Pearl, Doha" },
  { name: "Lusail", fill: "Lusail, Qatar" },
  { name: "Al Wakrah", fill: "Al Wakrah, Qatar" },
  { name: "Hamad International Airport", fill: "Hamad International Airport (DOH), Doha", airport: true },
];

/** Drop-off chips: hotel names only (the attraction guide lives on the
 *  Bahrain → Dammam page, not repeated here). */
export const QD_DROP_HOTELS = [
  ...DAMMAM_HOTELS.map((h) => ({ name: h.name, fill: h.fill, city: "Dammam" })),
  ...KHOBAR_HOTELS.map((h) => ({ name: h.name, fill: h.fill, city: "Al Khobar" })),
];

export const QD_STOPOVER = [
  { name: "Al-Ahsa Oasis", line: "UNESCO-listed palm oasis, millions of date palms." },
  { name: "Al Qarah Mountain", line: "Rock formation with cool, narrow cave passages." },
  { name: "Qaisariya Souq", line: "Historic covered market in old Hofuf." },
];

export const QD_BORDER_STEPS = [
  { title: "Abu Samra (Qatar exit)", text: "Passports or Qatar IDs are checked and the car is cleared out of Qatar. You stay with your driver." },
  { title: "Salwa (Saudi entry)", text: "Passport or GCC ID, Saudi visa or Iqama, then customs. Your driver handles the car's papers and insurance." },
  { title: "On to Dammam", text: "The direct road runs about 240 km to Dammam; via Al-Ahsa it is about 80 km longer." },
];

export const QD_DOCUMENTS = [
  "Passport valid for 6+ months, or GCC national ID",
  "Saudi visa or eVisa, or Iqama if you live in Saudi Arabia",
  "Qatar ID (QID) if you live in Qatar",
  "Drop-off address in Dammam, Khobar or Dhahran",
];

export const QD_FAQS: { q: string; a: string }[] = [
  { q: "How much is a taxi from Doha to Dammam?", a: "We give you a fixed price per car on WhatsApp before you book, never per person." },
  { q: "What does the price include?", a: "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included." },
  { q: "How long does Doha to Dammam take?", a: "About 4.5–5.5 hours door to door on the direct road; border times vary." },
  { q: "How far is Doha from Dammam by road?", a: "337 km on the direct road, about 3 h 50 min of driving plus the border; or about 420 km via Al-Ahsa." },
  { q: "Does one driver take me all the way?", a: "Yes, the same car and driver from Doha to your door in Dammam, Khobar or Dhahran." },
  { q: "What documents do I need at Salwa?", a: "A passport or GCC ID, plus a Saudi visa or Iqama if you are not a GCC national; check the current rules first." },
  { q: "Can I stop in Al-Ahsa on the way?", a: "Yes, add a stop at the oasis, Al Qarah Mountain or Qaisariya Souq; we price it on WhatsApp." },
  { q: "Can you drop me at Dammam Airport (KFIA)?", a: "Yes; allow about 5–6 hours from Doha to the terminal, plus your airline's check-in time." },
];

/* ── Page content, one object per language (Dec 2026, Arabic twin) ───── */


export type QDRouteStop = (typeof QD_ROUTE)[number];

export type QDContent = {
  lang: Lang;
  path: string;
  fromValue: string;
  toValue: string;
  updated: string;
  h1: string;
  sub: string;
  crumbs: Crumb[];
  flags: [string, string];
  ticks: string[];
  heroWa: string;
  heroBook: string;
  map: { title: string; foot: string; optional: string };
  route: QDRouteStop[];
  book: { aria: string; head: string };
  quote: string;
  price: { kicker: string; title: string; big: string; list: string[]; wa: string };
  best: Partial<Record<ClassKey, string>>;
  carWa: (label: string, models: string) => string;
  carBtnWa: string;
  select: string;
  small: string;
  ends: { kicker: string; title: string; lede: string; pickupTitle: string; dropTitle: string; pickupNote: string };
  pickups: { name: string; fill: string; airport?: boolean }[];
  dropGroups: { label: string; items: { name: string; fill: string }[] }[];
  hotelNote: string;
  stop: { kicker: string; title: string; text: string; price: string; waText: string; wa: string };
  stopover: { name: string; line: string }[];
  border: { kicker: string; title: string; alt: string; steps: { title: string; text: string }[]; docHead: string; docs: string[]; warn: string };
  faq: { kicker: string; title: string; lede: string; items: { q: string; a: string }[] };
  more: { kicker: string; title: string; text: string };
  final: { title: string; text: string; wa: string; quote: string; updated: string };
  waMain: string;
  schema: { name: string; description: string; areaServed: string[] };
};

export const QD_EN: QDContent = {
  lang: "en",
  path: QD_PATH,
  fromValue: QD_FROM_VALUE,
  toValue: QD_TO_VALUE,
  updated: QD_UPDATED,
  h1: QD_H1,
  sub: QD_SUB,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Border Crossing", path: "/border-crossing" },
    { name: "Qatar → Dammam", path: QD_PATH },
  ],
  flags: ["Qatar", "Saudi Arabia"],
  ticks: [
    "One car and driver, no change at the border",
    `${QD_FACTS.distance} · ${QD_FACTS.total}`,
    "Fixed price per car, agreed before you travel",
  ],
  heroWa: "Get the price on WhatsApp",
  heroBook: "Book online",
  map: { title: "Doha → Dammam by road", foot: `Road routing (OpenStreetMap), ${QD_UPDATED}. Border times vary.`, optional: "optional" },
  route: QD_ROUTE,
  book: { aria: "Booking form: Qatar to Dammam", head: "Book Doha → Dammam" },
  quote: "price on WhatsApp",
  price: {
    kicker: "Price",
    title: "Doha to Dammam Taxi Price",
    big: "Fixed price on WhatsApp",
    list: ["Per car, not per person", "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included.", "Agreed before you book, no surprises"],
    wa: "Ask for today's price",
  },
  best: {
    mpv: "Families and small groups with luggage",
    premium: "Business travel and the most room for a long drive",
    van: "Groups of up to 15 travelling together",
  },
  carWa: (label, models) => `Hi, I'd like the fixed price for Doha to Dammam in a ${label} (${models}).`,
  carBtnWa: "Price on WhatsApp",
  select: "Select",
  small: "Travelling with a big group? The Force Urbania van seats up to 15; tell us your headcount and bags.",
  ends: {
    kicker: "Pickup & drop-off",
    title: "From Your Door in Qatar to Your Hotel in Dammam",
    lede: "Tap a pickup or a hotel and we fill it in the form. Starting from the Saudi side instead? See the [Dammam Airport to Qatar taxi](/dammam-airport-to-qatar-taxi-service).",
    pickupTitle: "Pickup in Qatar",
    dropTitle: "Drop-off hotels in Dammam & Al Khobar",
    pickupNote: "New to the city? Our [Doha destination guide](/destinations/doha) covers the districts.",
  },
  pickups: QD_PICKUPS,
  dropGroups: [
    { label: "Dammam", items: QD_DROP_HOTELS.filter((h) => h.city === "Dammam") },
    { label: "Al Khobar", items: QD_DROP_HOTELS.filter((h) => h.city === "Al Khobar") },
  ],
  hotelNote: HOTEL_NOTE,
  stop: {
    kicker: "Optional",
    title: "Break the Journey in Al-Ahsa",
    text: "After Salwa you can take the road through Hofuf instead of the direct one: about 80 km more, and a chance to stretch your legs at one of the Gulf's great oases. We plan the stop around your arrival time; see our [Al-Ahsa private driver page](/services/al-ahsa) for a full day there.",
    price: "Stopover priced on WhatsApp",
    waText: "Hi, I want Doha to Dammam with a stop in Al-Ahsa. Please send the price.",
    wa: "Add an Al-Ahsa stop",
  },
  stopover: QD_STOPOVER,
  border: {
    kicker: "Border guide",
    title: "Crossing at Abu Samra and Salwa",
    alt: "Private SUV in the lane of a land border checkpoint at golden hour",
    steps: QD_BORDER_STEPS,
    docHead: "What each passenger brings",
    docs: QD_DOCUMENTS,
    warn: "Times at the border vary by day and hour, and entry rules change: check the current requirements with the Saudi authorities or your embassy before you travel.",
  },
  faq: {
    kicker: "FAQ",
    title: "Doha to Dammam: Quick Answers",
    lede: "The full kilometre breakdown is in the [Doha to Dammam distance guide](/distance/doha-to-dammam).",
    items: QD_FAQS,
  },
  more: {
    kicker: "More from Qatar",
    title: "Other Trips Across the Salwa Border",
    text: "Going to the capital instead? The [Qatar to Riyadh taxi](/qatar-to-riyadh-taxi-service) uses the same border, and the [Riyadh to Qatar taxi](/riyadh-to-qatar-taxi-service) brings you back. For any Saudi city to Doha, see [Saudi Arabia to Qatar by taxi](/saudi-arabia-to-qatar-taxi-service). Once in the Eastern Province, the [Dammam Airport taxi](/dammam-airport-taxi-service) covers flights, and the [Bahrain to Dammam taxi](/bahrain-to-dammam-taxi-service) links you to Bahrain over the causeway.",
  },
  final: {
    title: "Doha to Dammam, One Car All the Way",
    text: "Tell us your date and pickup; we reply with a fixed price per car.",
    wa: "Book on WhatsApp",
    quote: "Get a quote",
    updated: "Last updated",
  },
  waMain: "Hi, I'd like the fixed price for a private car from Doha to Dammam.",
  schema: {
    name: "Qatar to Dammam Taxi",
    description: `${QD_SUB} ${QD_FACTS.distance} by road, ${QD_FACTS.total}.`,
    areaServed: ["Doha", "Dammam", "Al Khobar", "Dhahran", "Qatar", "Saudi Arabia"],
  },
};
