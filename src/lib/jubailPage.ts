/**
 * /services/jubail — content for the Dec 2026 redesign ("Business | leisure
 * split"). Replaces CityServicePage(jubail); the old cityData2 object stays
 * for listings and the GCC map.
 *
 * PRICE: no Jubail fare is confirmed (the Jubail → Bahrain page also prices
 * on WhatsApp), so every route reads "price on WhatsApp" and the schema
 * carries no Offer.
 *
 * TIMES: road routing (OpenStreetMap / OSRM), 15 Dec 2026: Jubail city →
 * KFIA 82 km (~57 min), Jubail Industrial City → KFIA 93 km (~1 h 7 min),
 * → Dammam 99 km (~1 h 12 min), → Al Khobar 119 km (~1 h 24 min), → Riyadh
 * 469 km (~4 h 45 min), Jubail → Manama 158 km (~1 h 52 min driving, plus
 * the causeway posts). The old city page said Riyadh ~3.5 hrs; it is about
 * 4.5–5 hours.
 *
 * PLACES (web, 15 Dec 2026): Park Inn by Radisson Jubail Industrial City,
 * InterContinental Al Jubail Resort, Warwick Al Jubail (the former SAS
 * hotel at Fanateer), Al Nakheel Beach (Visit Saudi). Not shown, could not be
 * confirmed: Golden Tulip Al Jubail (may now trade under another name),
 * Jubail Mangrove Park (only planned), a "Jubail Marina". Dareen Beach is
 * not in Jubail and is left out.
 *
 * Re-checked 23 Dec 2026 at the owner's request (web search; Google Maps
 * itself cannot be read from here): Golden Tulip Al Jubail now trades as
 * "Mena Hotel Al Jubail" on booking sites, so it stays out; the Jubail
 * mangrove park is still only planned (Ma'aden / Royal Commission MoU; the
 * well-known "Jubail Mangrove Park" is in Abu Dhabi), so it stays out; the
 * marina is real as Al Fanateer Marina (Visit Saudi listing), so it is shown.
 */

import type { Lang } from "./fleetShowcase";
import type { Crumb } from "@/components/Breadcrumbs";

export const JB_PATH = "/services/jubail";
export const JB_CITY_VALUE = "Jubail";
export const JB_UPDATED = "15 December 2026";

export const JB_H1 = "Jubail Taxi Service — Airport, Bahrain & Intercity Transfers";
export const JB_SUB =
  "Private cars for Jubail Industrial City and Jubail city: King Fahd International Airport runs, plant-gate pickups, weekend trips to the beach and door-to-door rides to Dammam, Khobar, Bahrain and Riyadh.";

export type JPlace = { name: string; line: string; fill: string };

export const JB_BUSINESS_POINTS: { title: string; text: string }[] = [
  { title: "Plant and site gates", text: "Send your gate number and site pass details; the driver meets you at the right gate, not the main entrance." },
  { title: "Royal Commission area", text: "Pickups from offices, guesthouses and homes across the Royal Commission residential districts." },
  { title: "SABIC headquarters", text: "Visitor drop-offs and airport runs for meetings at SABIC and the major plants." },
  { title: "Shift-time tip", text: "Gate roads are busiest around weekday shift changes; book early-morning airport runs with a margin." },
];

export const JB_BUSINESS_HOTELS: JPlace[] = [
  { name: "Park Inn by Radisson Jubail Industrial City", line: "Hotel inside the Industrial City.", fill: "Park Inn by Radisson, Jubail Industrial City" },
  { name: "InterContinental Al Jubail Resort", line: "Resort hotel on the Industrial City seafront.", fill: "InterContinental Al Jubail Resort" },
];

export const JB_LEISURE: JPlace[] = [
  { name: "Al Nakheel Beach", line: "Public beach on the Jubail coast.", fill: "Al Nakheel Beach, Jubail" },
  { name: "Fanateer Corniche & Beach", line: "Long seafront walk and beach in the Industrial City.", fill: "Fanateer Corniche, Jubail" },
  { name: "Al Fanateer Marina", line: "Small marina on the Fanateer Corniche, with boat trips along the coast.", fill: "Al Fanateer Marina, Jubail" },
  { name: "Jubail Mall", line: "Shopping mall in Jubail city.", fill: "Jubail Mall" },
  { name: "Al Deffi Park", line: "Family park in the Al Deffi district.", fill: "Al Deffi Park, Jubail" },
];

export const JB_LEISURE_HOTELS: JPlace[] = [
  { name: "Warwick Al Jubail", line: "Hotel on the Fanateer seafront (formerly the SAS hotel).", fill: "Warwick Al Jubail" },
];

export const JB_ROUTES: { to: string; time: string; km: string; fill: string; href?: string; anchor?: string; airport?: boolean }[] = [
  { to: "King Fahd International Airport (KFIA)", time: "about 1–1.25 h", km: "~80–95 km", fill: "King Fahd International Airport (DMM), Dammam", href: "/dammam-airport-taxi-service", anchor: "Dammam Airport taxi", airport: true },
  { to: "Dammam", time: "about 1–1.25 h", km: "~100 km", fill: "Dammam", href: "/services/dammam", anchor: "Dammam taxi service" },
  { to: "Al Khobar", time: "about 1.25–1.5 h", km: "~120 km", fill: "Al Khobar", href: "/services/khobar", anchor: "Khobar taxi service" },
  { to: "Bahrain", time: "about 2.5–3 h incl. causeway", km: "~160 km", fill: "Manama, Bahrain", href: "/jubail-to-bahrain-taxi-service", anchor: "Jubail to Bahrain taxi" },
  { to: "Riyadh", time: "about 4.5–5 h", km: "~470 km", fill: "Riyadh" },
];

export const JB_FAQS: { q: string; a: string }[] = [
  { q: "How long is the drive from Jubail to Dammam Airport?", a: "About 1–1.25 hours to King Fahd International Airport (KFIA)." },
  { q: "Can your driver pick me up at a plant gate?", a: "Yes; send the gate number and your site pass details when you book." },
  { q: "How long is Jubail to Bahrain by car?", a: "About 2.5–3 hours including the King Fahd Causeway; border times vary." },
  { q: "How long is Jubail to Riyadh?", a: "About 4.5–5 hours, roughly 470 km by road." },
  { q: "How much is a taxi in Jubail?", a: "We give a fixed price per car on WhatsApp before you book." },
  { q: "Do you offer regular staff transport for companies?", a: "Yes, see our [corporate transportation](/corporate-transportation-services) service." },
  { q: "Which beaches can you take us to in Jubail?", a: "Al Nakheel Beach and Fanateer Corniche & Beach are the usual family trips." },
  { q: "Is there an airport in Jubail?", a: "No scheduled airline flights; most travellers fly into King Fahd International Airport in Dammam." },
];

/* ── Page content, one object per language (Dec 2026, Arabic twin) ───── */


export type JBContent = {
  lang: Lang;
  path: string;
  cityValue: string;
  updated: string;
  h1: string;
  sub: string;
  crumbs: Crumb[];
  heroAlt: string;
  heroFacts: [string, string, string];
  book: { aria: string; head: string };
  quote: string;
  hotelNote: string;
  switch: { title: string; label: string; business: string; leisure: string; hint: string };
  business: { title: string; points: typeof JB_BUSINESS_POINTS; text: string; hotelsTitle: string; hotels: JPlace[]; waText: string; wa: string };
  leisure: { title: string; places: JPlace[]; hotelsTitle: string; hotels: JPlace[]; waText: string; wa: string };
  routesHead: { kicker: string; title: string; lede: string };
  routes: typeof JB_ROUTES;
  routeWa: (to: string) => string;
  price: string;
  select: string;
  fleet: { kicker: string; title: string };
  faq: { kicker: string; title: string; items: { q: string; a: string }[] };
  onward: { kicker: string; text: string };
  final: { title: string; text: string; wa: string; quote: string; updated: string };
  waMain: string;
  schema: { name: string; areaServed: string[] };
};

export const JB_EN: JBContent = {
  lang: "en",
  path: JB_PATH,
  cityValue: JB_CITY_VALUE,
  updated: JB_UPDATED,
  h1: JB_H1,
  sub: JB_SUB,
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Services", path: "/our-services" },
    { name: "Jubail Taxi Service", path: JB_PATH },
  ],
  heroAlt: "Coastal highway at sunset with the Jubail Industrial City skyline across the water",
  heroFacts: ["KFIA about 1–1.25 h", "24/7, plant shifts included", "Fixed price per car"],
  book: { aria: "Booking form: Jubail", head: "Book a Jubail ride" },
  quote: "price on WhatsApp",
  hotelNote: "Hotel names are for pickup/drop-off reference; we are not affiliated with these hotels.",
  switch: { title: "What brings you to Jubail?", label: "Trip type", business: "Business", leisure: "Leisure", hint: "Tap any hotel or place to set it as your drop-off in the form." },
  business: {
    title: "For work in the Industrial City",
    points: JB_BUSINESS_POINTS,
    text: "Moving a team every day? Our [corporate transportation](/corporate-transportation-services) service runs regular staff transfers, and the [business travel guide](/guides/business-travel) covers planning a work trip in Saudi Arabia.",
    hotelsTitle: "Business hotels",
    hotels: JB_BUSINESS_HOTELS,
    waText: "Hi, I need a car for a business trip in Jubail Industrial City. Please send the price.",
    wa: "Business booking on WhatsApp",
  },
  leisure: {
    title: "Beaches, parks and the mall",
    places: JB_LEISURE,
    hotelsTitle: "Seafront stay",
    hotels: JB_LEISURE_HOTELS,
    waText: "Hi, I need a car in Jubail for a family day out. Please send the price.",
    wa: "Family trip on WhatsApp",
  },
  routesHead: { kicker: "From Jubail", title: "Airport & Intercity Rides from Jubail", lede: `Road times from OpenStreetMap routing (${JB_UPDATED}). Price per car on WhatsApp.` },
  routes: JB_ROUTES,
  routeWa: (to) => `Hi, I need a private car from Jubail to ${to}. Please send the price.`,
  price: "Price",
  select: "Select",
  fleet: { kicker: "Fleet", title: "Choose Your Car" },
  faq: { kicker: "FAQ", title: "Jubail Taxi: Quick Answers", items: JB_FAQS },
  onward: {
    kicker: "Coming from Bahrain?",
    text: "We drive across the causeway straight to your gate with the [Bahrain to Jubail taxi](/bahrain-to-jubail-taxi-service); the [Bahrain to Jubail distance guide](/distance/bahrain-to-jubail) has the kilometres. Staying in Dammam or Khobar instead? Book the [Bahrain to Dammam taxi](/bahrain-to-dammam-taxi-service).",
  },
  final: { title: "Need a Car in Jubail Today?", text: "Send your pickup, time and destination; we reply with a fixed price per car.", wa: "Book on WhatsApp", quote: "Get a quote", updated: "Last updated" },
  waMain: "Hi, I need a taxi in Jubail. Please send the price.",
  schema: { name: "Jubail Taxi Service", areaServed: ["Jubail", "Jubail Industrial City", "Dammam", "Al Khobar", "Eastern Province"] },
};
