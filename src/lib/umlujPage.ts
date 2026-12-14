/**
 * /services/umluj — content for the Dec 2026 redesign ("Red Sea coast —
 * choose your airport"). Replaces CityServicePage(umluj); the old cityData3
 * object stays for listings.
 *
 * PRICE: no fare is confirmed for Umluj, so transfers and multi-day hire all
 * read "price on WhatsApp" and the schema carries no Offer.
 *
 * TIMES: road routing (OpenStreetMap / OSRM), 15 Dec 2026, from Umluj town:
 * Red Sea International (RSI) 78 km (~1 h); Yanbu (YNB) 144 km (~1 h 50
 * min); Madinah (MED) 401 km (~4 h 50 min); Jeddah (JED) 472 km (~5 h 35
 * min); Al Wajh 170 km (~2 h). The old city page said Al Wajh ~4.5 hrs; it
 * is about 2–2.5 hours.
 *
 * PLACES: Waves Hotel Umluj and Al-Duqm Beach checked on the web, 15 Dec
 * 2026. Six Senses Southern Dunes is a Red Sea resort inland of the coast,
 * not in Umluj town, and is shown that way.
 */

import type { Lang } from "./fleetShowcase";
import type { Crumb } from "@/components/Breadcrumbs";

export const UM_PATH = "/services/umluj";
export const UM_CITY_VALUE = "Umluj";
export const UM_UPDATED = "15 December 2026";

export const UM_H1 = "Umluj Taxi & Private Driver — Red Sea Coast, Islands & Airport Transfers";
export const UM_SUB =
  "Private transfers between Umluj and Red Sea International, Yanbu, Madinah or Jeddah airports, plus a car and driver for the beaches, the boat harbour and day trips up the coast.";

export type AirportCard = {
  code: string;
  name: string;
  city: string;
  time: string;
  km: string;
  note: string;
  fill: string;
  href?: string;
  anchor?: string;
};

export const UM_AIRPORTS: AirportCard[] = [
  { code: "RSI", name: "Red Sea International", city: "Red Sea", time: "about 1 hour", km: "~80 km", note: "The nearest airport, north of Umluj.", fill: "Red Sea International Airport (RSI)" },
  { code: "YNB", name: "Prince Abdulmohsin bin Abdulaziz", city: "Yanbu", time: "about 2 hours", km: "~145 km", note: "Yanbu's airport, down the coast road.", fill: "Yanbu Airport (YNB)", href: "/yanbu-airport-taxi-service", anchor: "Yanbu Airport taxi" },
  { code: "MED", name: "Prince Mohammad bin Abdulaziz", city: "Madinah", time: "about 5 hours", km: "~400 km", note: "International flights; combine with a Madinah visit.", fill: "Madinah Airport (MED)", href: "/madina-airport-taxi-service", anchor: "Madinah Airport taxi" },
  { code: "JED", name: "King Abdulaziz International", city: "Jeddah", time: "about 5.5–6 hours", km: "~470 km", note: "The widest choice of international flights.", fill: "Jeddah Airport (JED)", href: "/jeddah-airport-taxi-service", anchor: "Jeddah Airport taxi" },
];

export const UM_COAST: { name: string; line: string; fill: string; tag: string }[] = [
  { name: "Umluj islands", line: "Low islands and pale sandbars a short boat ride offshore; the reason most people come.", fill: "Umluj harbour", tag: "Boat trip" },
  { name: "Umluj harbour", line: "Where boat trips to the islands leave from; we drop you at the jetty.", fill: "Umluj harbour", tag: "Harbour" },
  { name: "Al-Duqm Beach", line: "Public beach on the Umluj coast.", fill: "Al-Duqm Beach, Umluj", tag: "Beach" },
];

export const UM_DAYTRIP = {
  name: "Al Wajh day trip",
  time: "about 2–2.5 hours each way",
  line: "Up the coast road to the port town of Al Wajh; go early and come back the same evening, or stay over.",
};

export const UM_STAYS: { name: string; line: string; fill: string }[] = [
  { name: "Waves Hotel Umluj", line: "Hotel just north of the town.", fill: "Waves Hotel Umluj" },
  { name: "Six Senses Southern Dunes, The Red Sea", line: "In the wider Red Sea region, not in Umluj town.", fill: "Six Senses Southern Dunes, The Red Sea" },
];

export const UM_TIPS = [
  { title: "Best season", text: "Roughly October to April, when the sea is calmest for boat trips." },
  { title: "Start early", text: "Fuel stops thin out between towns; long legs are best begun in the morning." },
  { title: "Boats", text: "Island trips are booked with local boat operators; we get you to the harbour on time." },
];

export const UM_FAQS: { q: string; a: string }[] = [
  { q: "Which airport is nearest to Umluj?", a: "Red Sea International (RSI), about 1 hour by road." },
  { q: "How long is Yanbu Airport to Umluj?", a: "About 2 hours on the coast road." },
  { q: "Can you drive me from Jeddah Airport to Umluj?", a: "Yes, about 5.5–6 hours door to door; we price it on WhatsApp." },
  { q: "Why is Umluj called the Maldives of Saudi Arabia?", a: "For its white sandbars and clear turquoise water around the offshore islands." },
  { q: "How far is Al Wajh from Umluj?", a: "About 170 km, roughly 2–2.5 hours each way." },
  { q: "Can I hire a car and driver for several days?", a: "Yes, by the day or for a multi-day trip; we send the price on WhatsApp." },
  { q: "Do you arrange the boat to the islands?", a: "No, boats are run by local operators; we drive you to and from the harbour." },
];

/* ── Page content, one object per language (Dec 2026, Arabic twin) ───── */


export type UMContent = {
  lang: Lang;
  path: string;
  cityValue: string;
  rsiValue: string;
  updated: string;
  h1: string;
  sub: string;
  crumbs: Crumb[];
  tag: string;
  pickTitle: string;
  airports: AirportCard[];
  airportWa: (city: string, code: string) => string;
  price: string;
  select: string;
  heroFoot: string;
  book: { aria: string; head: string };
  quote: string;
  coastHead: { kicker: string; title: string; lede: string; go: string };
  coast: typeof UM_COAST;
  daytrip: { kicker: string; name: string; time: string; line: string; waText: string; wa: string };
  multi: { title: string; text: string; waText: string; wa: string };
  stays: { kicker: string; title: string; items: typeof UM_STAYS; note: string };
  fleet: { kicker: string; title: string };
  tips: { kicker: string; title: string; items: typeof UM_TIPS; text: string };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  final: { title: string; text: string; wa: string; quote: string; updated: string };
  waMain: string;
  schema: { name: string; areaServed: string[] };
};

export const UM_EN: UMContent = {
  lang: "en",
  path: UM_PATH,
  cityValue: UM_CITY_VALUE,
  rsiValue: "Red Sea International Airport (RSI)",
  updated: UM_UPDATED,
  h1: UM_H1,
  sub: UM_SUB,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Services", path: "/our-services" },
    { name: "Umluj Taxi Service", path: UM_PATH },
  ],
  tag: "Often called the Maldives of Saudi Arabia",
  pickTitle: "Choose your airport",
  airports: UM_AIRPORTS,
  airportWa: (city, code) => `Hi, I need a private car from ${city} airport (${code}) to Umluj. Please send the price.`,
  price: "Price",
  select: "Select",
  heroFoot: `Road times from OpenStreetMap routing, ${UM_UPDATED}. Prices per car on WhatsApp.`,
  book: { aria: "Booking form: Umluj", head: "Book your Umluj transfer" },
  quote: "price on WhatsApp",
  coastHead: {
    kicker: "Beaches & islands",
    title: "The Umluj Coast by Car",
    lede: "The beaches sit far apart along the shore, so a car is the practical way between them. Tap a stop and we set it as your drop-off.",
    go: "Drop me here",
  },
  coast: UM_COAST,
  daytrip: {
    kicker: "Day trip",
    name: UM_DAYTRIP.name,
    time: `${UM_DAYTRIP.time} · ~170 km`,
    line: UM_DAYTRIP.line,
    waText: "Hi, I'd like a day trip from Umluj to Al Wajh with a car and driver. Please send the price.",
    wa: "Price on WhatsApp",
  },
  multi: {
    title: "Car with Driver for Several Days",
    text: "Airport pickup, the harbour each morning, a day up to Al Wajh and the drive back to your flight, with one driver throughout. Price on WhatsApp for your dates. For longer trips across the country, see [car with driver in Saudi Arabia](/car-with-driver-saudi-arabia).",
    waText: "Hi, I'd like a car with driver in Umluj for several days. Dates: ",
    wa: "Ask for a multi-day price",
  },
  stays: { kicker: "Stays", title: "Where Our Passengers Stay", items: UM_STAYS, note: "Hotel names are for pickup/drop-off reference; we are not affiliated with these hotels." },
  fleet: { kicker: "Fleet", title: "Cars for the Coast Road" },
  tips: {
    kicker: "Good to know",
    title: "Before You Travel",
    items: UM_TIPS,
    text: "Going further? We drive south to Yanbu with the [Yanbu taxi service](/services/yanbu), north and inland with the [Tabuk taxi service](/services/tabuk), and to the desert heritage of AlUla with the [AlUla taxi service](/services/alula). Read the [Red Sea coast travel guide](/guides/red-sea-coast-travel) and our [long-distance private transfers guide](/guides/long-distance-private-transfers) before a long drive.",
  },
  faq: { kicker: "FAQ", title: "Umluj Taxi: Quick Answers", items: UM_FAQS },
  final: { title: "Land, and We Drive You to the Coast", text: "Tell us your airport and flight time; we reply with a fixed price per car.", wa: "Book on WhatsApp", quote: "Get a quote", updated: "Last updated" },
  waMain: "Hi, I need a private car in Umluj. Please send the price.",
  schema: { name: "Umluj Taxi & Private Driver", areaServed: ["Umluj", "Al Wajh", "Yanbu", "Tabuk Province", "Red Sea coast"] },
};
