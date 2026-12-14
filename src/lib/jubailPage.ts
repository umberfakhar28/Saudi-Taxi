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
 */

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
