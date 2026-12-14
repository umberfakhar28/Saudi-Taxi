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
