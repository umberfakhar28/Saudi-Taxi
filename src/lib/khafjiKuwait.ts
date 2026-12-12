/**
 * /khafji-to-kuwait-taxi-service: page data (designed layout, Dec 2026).
 * The reverse of /kuwait-to-khafji-taxi-service with its own layout; the
 * vehicles and fares are the same objects (KK_VEHICLES: Kia K5 from
 * 450 SAR, Prado / Yukon quote on WhatsApp), so the two pages cannot quote
 * different prices.
 *
 * FIGURES — map routing (OSRM, router.project-osrm.org), 12 Dec 2026, from
 * Al Khafji centre (48.49, 28.43). Driving only; border time comes on top:
 *   Kuwait City (Sharq) 124.4 km / 86 min · Kuwait Airport 118.8 km / 85 min
 *   Salmiya 116.3 / 80 · Hawally 117.2 / 80 · Al Rai 126.3 / 87
 *   Farwaniya 119.7 / 83 · Messilah 106.6 / 74 · Fahaheel 87.6 / 62
 *   Al Ahmadi 87.7 / 63
 * Khafji to the border: ~15 km (as on every page of the Kuwait cluster).
 * Border wait 30–90 min outside peak times: the figure this route has always
 * carried (not independently verified).
 *
 * DESTINATIONS: the list the Riyadh to Kuwait page already uses.
 * HOTELS: KUWAIT_HOTELS (lib/kuwaitHotels), areas checked Nov 2026.
 */
import { KK_PLACES } from "./kuwaitKhafji";

export const KQ_PATH = "/khafji-to-kuwait-taxi-service";
export const KQ_FROM_VALUE = "Al Khafji, Saudi Arabia";
export const KQ_TO_VALUE = "Kuwait City";

export const KQ_FACTS = {
  distance: "~125 km",
  drive: "~1 h 25 min",
  toBorder: "~15 km",
  borderToCity: "~110 km",
  borderWait: "30–90 min",
  total: "2–3 hours",
};

/** Drop-off areas in Kuwait, nearest first. */
export const KQ_AREAS = [
  { name: "Fahaheel", note: "Coastal town in the south, first stop on Route 40", km: "~88 km", time: "~1 h", fill: "Fahaheel, Kuwait" },
  { name: "Al Ahmadi", note: "The oil town, home to the Kuwait Oil Company", km: "~88 km", time: "~1 h", fill: "Ahmadi, Kuwait" },
  { name: "Messilah", note: "Beach resorts on the coast south of Salmiya", km: "~107 km", time: "~1 h 15 min", fill: "Messilah, Kuwait" },
  { name: "Salmiya", note: "Seafront district: Marina Mall, corniche, cafés", km: "~116 km", time: "~1 h 20 min", fill: "Salmiya, Kuwait" },
  { name: "Hawally", note: "Busy residential and shopping district", km: "~117 km", time: "~1 h 20 min", fill: "Hawally, Kuwait" },
  { name: "Kuwait Airport (KWI)", note: "Departures drop-off for your flight", km: "~119 km", time: "~1 h 25 min", fill: "Kuwait International Airport (KWI)" },
  { name: "Farwaniya", note: "Near the airport, hotels and offices", km: "~120 km", time: "~1 h 25 min", fill: "Farwaniya, Kuwait" },
  { name: "Kuwait City", note: "Sharq, the towers, the souq and the business district", km: "~125 km", time: "~1 h 25 min", fill: "Kuwait City" },
  { name: "Al Rai", note: "The Avenues Mall and the hotels around it", km: "~126 km", time: "~1 h 30 min", fill: "Al Rai, Kuwait" },
];

/** Things to see in Kuwait; `fill` goes into the form's To field. */
export const KQ_SIGHTS = [
  { name: "Kuwait Towers", tag: "Landmark", blurb: "Three towers on the Gulf Road, Kuwait's best-known landmark.", fill: "Kuwait Towers, Kuwait City" },
  { name: "The Avenues Mall", tag: "Shopping", blurb: "One of the region's largest malls, in Al Rai.", fill: "The Avenues Mall, Al Rai, Kuwait" },
  { name: "Souq Al-Mubarakiya", tag: "Souq & food", blurb: "The old market in the city centre: spices, dates and street food.", fill: "Souq Al-Mubarakiya, Kuwait City" },
  { name: "Salmiya & Marina Mall", tag: "Seafront", blurb: "The seafront district, with the corniche, Marina Mall and cafés.", fill: "Marina Mall, Salmiya, Kuwait", href: "/destinations/salmiya" },
  { name: "Grand Mosque", tag: "Culture", blurb: "Kuwait's largest mosque, in the heart of the city.", fill: "Grand Mosque, Kuwait City" },
  { name: "Al Hamra Tower", tag: "Views & dining", blurb: "Kuwait's tallest building, with shops and dining at its base.", fill: "Al Hamra Tower, Kuwait City" },
  { name: "Sheikh Jaber Al-Ahmad Cultural Centre", tag: "Arts", blurb: "Kuwait's opera house and cultural centre on the Gulf Road.", fill: "Sheikh Jaber Al-Ahmad Cultural Centre, Kuwait City" },
  { name: "Al Shaheed Park", tag: "Parks", blurb: "A large city park with gardens, lakes and museums.", fill: "Al Shaheed Park, Kuwait City", href: "/destinations/al-shaheed-park" },
  { name: "Failaka Island", tag: "Day trip", blurb: "Island with ancient ruins, reached by ferry from Salmiya.", fill: "Salmiya ferry terminal, Kuwait", href: "/destinations/failaka-island" },
];

/** Form suggestions: the Kuwait → Khafji list plus the extra drop-off areas. */
export const KQ_PLACES = [
  ...KK_PLACES.map((p) => ({ ...p, id: p.id.replace(/^kk-/, "kq-") })),
  { id: "kq-hawally", label: "Hawally", sublabel: "Kuwait", type: "city" as const, value: "Hawally, Kuwait", searchTerms: ["Hawally", "حولي"] },
  { id: "kq-rai", label: "Al Rai", sublabel: "Kuwait", type: "city" as const, value: "Al Rai, Kuwait", searchTerms: ["Al Rai", "Rai", "Avenues", "الري"] },
  { id: "kq-farwaniya", label: "Farwaniya", sublabel: "Kuwait", type: "city" as const, value: "Farwaniya, Kuwait", searchTerms: ["Farwaniya", "الفروانية"] },
  { id: "kq-messilah", label: "Messilah", sublabel: "Kuwait", type: "city" as const, value: "Messilah, Kuwait", searchTerms: ["Messilah", "Mesila", "المسيلة"] },
];

/** FAQ: short answers, key words bold. FAQPage schema reads the same text. */
export const KQ_FAQS = [
  { q: "How far is Khafji from Kuwait City?", a: "About **125 km** by road. The **Al Nuwaiseeb** border is only about **15 km** from Khafji." },
  { q: "How long does Khafji to Kuwait take?", a: "About **1 h 25 min** of driving, or **2–3 hours** door to door with the border." },
  { q: "How much is a taxi from Khafji to Kuwait?", a: "**Starting from 450 SAR per car**, not per person, one way. SUVs: **quote on WhatsApp**." },
  { q: "Is Al Nuwaiseeb the closest crossing from Khafji?", a: "**Yes.** It is the coastal crossing just north of Khafji and the direct way into Kuwait." },
  { q: "What do I need to enter Kuwait?", a: "A **passport** or, for GCC citizens, a **national ID**. Others need a **Kuwait visa or eVisa**; rules change, so check before you travel." },
  { q: "Is vehicle insurance required at the border?", a: "**Yes.** Kuwaiti vehicle insurance and the road toll are bought at the border. They are **in your fare**; your driver handles them." },
  { q: "Can you drop me at Kuwait Airport?", a: "**Yes.** **Kuwait International Airport (KWI)** is about 119 km from Khafji; we time the pickup around the border." },
  { q: "Can I start at Dammam Airport instead?", a: "**Yes.** Book [Dammam Airport to Khafji](/dammam-airport-to-khafji-taxi-service), or ask us to arrange the whole trip in one booking." },
];
