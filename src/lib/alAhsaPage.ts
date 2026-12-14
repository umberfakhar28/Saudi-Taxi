/**
 * /services/al-ahsa — content for the Dec 2026 redesign ("Heritage day
 * planner"). Replaces CityServicePage(alAhsa); the old cityData3 object stays
 * for listings and the GCC map.
 *
 * PRICE: no fare is confirmed for Al-Ahsa, so every price reads "on
 * WhatsApp" and the schema carries no Offer.
 *
 * TIMES: road routing (OpenStreetMap / OSRM), 15 Dec 2026, from central
 * Hofuf: Dammam 151 km (~1 h 45 min), King Fahd International Airport 168 km
 * (~1 h 55 min), Riyadh 326 km (~3 h 40 min), Salwa border 167 km (~1 h 55
 * min), Doha 268 km (~3 h driving, plus both border posts), Manama 193 km
 * (~2 h 20 min driving, plus the causeway posts). The old city page said
 * Dammam ~1 hr and Riyadh ~2.5 hrs; both were too short.
 *
 * PLACES: the attractions are the oasis and the sites listed with it by
 * UNESCO ("Al-Ahsa Oasis, an Evolving Cultural Landscape", 2018), plus Al
 * Qarah Mountain. Hotels checked on the web 15 Dec 2026; names are for
 * pickup reference only.
 */

export const AA_PATH = "/services/al-ahsa";
export const AA_CITY_VALUE = "Al-Ahsa (Hofuf)";
export const AA_UPDATED = "15 December 2026";

export const AA_H1 = "Al-Ahsa Taxi & Private Driver — Hofuf Tours, Airport & Intercity";
export const AA_SUB =
  "A car and driver for the oasis, the old souq and Al Qarah Mountain, plus private transfers from Hofuf and Mubarraz to Dammam Airport, Riyadh, Qatar and Bahrain.";

export type Slot = { time: string; place: string; note: string };

export const AA_PLANS: { id: string; title: string; hours: string; slots: Slot[] }[] = [
  {
    id: "half",
    title: "Half day: the essentials",
    hours: "about 4–5 hours",
    slots: [
      { time: "08:00", place: "Pickup at your hotel", note: "Hofuf or Mubarraz" },
      { time: "08:30", place: "Al Qarah Mountain", note: "Walk the narrow passages while it is cool" },
      { time: "10:30", place: "Palm groves of the oasis", note: "Short stop among the date gardens" },
      { time: "11:30", place: "Qaisariya Souq", note: "Old covered market: dates, spices and crafts" },
      { time: "12:30", place: "Back at your hotel", note: "Or drop-off anywhere in town" },
    ],
  },
  {
    id: "full",
    title: "Full day: oasis and heritage",
    hours: "about 8–9 hours",
    slots: [
      { time: "08:00", place: "Pickup at your hotel", note: "Hofuf or Mubarraz" },
      { time: "08:30", place: "Al Qarah Mountain", note: "Caves first, before the heat" },
      { time: "10:30", place: "Ibrahim Palace", note: "Ottoman-era fort in central Hofuf" },
      { time: "11:30", place: "Qaisariya Souq", note: "Browse and lunch nearby" },
      { time: "14:00", place: "Jawatha Mosque", note: "Early Islamic mosque site, north-east of Hofuf" },
      { time: "15:30", place: "Sahood Palace, Mubarraz", note: "Mud-brick fort on the oasis edge" },
      { time: "16:30", place: "Palm groves at sunset", note: "Then back to your hotel" },
    ],
  },
];

export type Sight = { name: string; line: string; fill: string };

export const AA_SIGHTS: Sight[] = [
  { name: "Al-Ahsa Oasis", line: "UNESCO World Heritage palm oasis, millions of date palms fed by springs.", fill: "Al-Ahsa Oasis, Al-Ahsa" },
  { name: "Al Qarah Mountain", line: "Rock hill with narrow, cool cave passages.", fill: "Al Qarah Mountain, Al-Ahsa" },
  { name: "Qaisariya Souq", line: "Historic covered market in old Hofuf.", fill: "Qaisariya Souq, Hofuf" },
  { name: "Ibrahim Palace", line: "Ottoman-era fort and mosque in central Hofuf.", fill: "Ibrahim Palace, Hofuf" },
  { name: "Jawatha Mosque", line: "One of the oldest mosque sites in the Eastern Province.", fill: "Jawatha Mosque, Al-Ahsa" },
  { name: "Sahood Palace", line: "Mud-brick fort in Mubarraz.", fill: "Sahood Palace, Mubarraz" },
  { name: "Khuzam Palace", line: "Historic palace on the north side of Hofuf.", fill: "Khuzam Palace, Hofuf" },
  { name: "Al Asfar Lake", line: "Desert lake and dunes east of the oasis.", fill: "Al Asfar Lake, Al-Ahsa" },
  { name: "Al Uqair historic port", line: "Old coastal port and customs house on the Gulf.", fill: "Al Uqair Port, Al-Ahsa" },
];

export const AA_CONNECTIONS: { to: string; time: string; note: string; href?: string; anchor?: string; fill: string; airport?: boolean }[] = [
  { to: "Dammam & KFIA", time: "about 1.5–2 hours", note: "King Fahd International Airport is the usual airport for Al-Ahsa.", href: "/dammam-airport-taxi-service", anchor: "Dammam Airport taxi", fill: "King Fahd International Airport (DMM), Dammam", airport: true },
  { to: "Riyadh", time: "about 3.5–4 hours", note: "Al-Ahsa is the usual rest stop on the Riyadh–Doha road.", href: "/services/riyadh", anchor: "Riyadh taxi service", fill: "Riyadh" },
  { to: "Salwa border & Doha", time: "about 2 h to Salwa; about 4–5 h to Doha", note: "Border time comes on top and varies.", href: "/qatar-to-dammam-taxi-service", anchor: "Qatar to Dammam taxi", fill: "Doha, Qatar" },
  { to: "Bahrain", time: "about 3–3.5 hours", note: "Over the King Fahd Causeway; border time varies.", href: "/bahrain-to-dammam-taxi-service", anchor: "Bahrain to Dammam taxi", fill: "Manama, Bahrain" },
];

export const AA_HOTELS: { name: string; line: string; fill: string }[] = [
  { name: "InterContinental Al Ahsa", line: "Large hotel in Hofuf, handy for the old town.", fill: "InterContinental Al Ahsa, Hofuf" },
  { name: "Somewhere Hotel Al Ahsa", line: "Boutique hotel in Al-Ahsa.", fill: "Somewhere Hotel Al Ahsa" },
  { name: "Lily Hotel Suite Mubarraz", line: "Apartment-style suites in Mubarraz.", fill: "Lily Hotel Suite, Mubarraz" },
];

export const AA_PRACTICAL = [
  { title: "Best months", text: "October to March is mild; summer days are very hot, so start sightseeing early." },
  { title: "Date season", text: "The harvest runs roughly July to September, when the souq and date markets are busiest." },
  { title: "Dress", text: "Modest clothing for the mosque and old town; comfortable shoes for the Al Qarah passages." },
  { title: "Spread out", text: "The sites sit across a large oasis, so a car and driver saves a lot of time." },
];

export const AA_FAQS: { q: string; a: string }[] = [
  { q: "Can I hire a car with a driver in Al-Ahsa for a day?", a: "Yes, by the half day or full day; we send the price on WhatsApp." },
  { q: "How far is Al-Ahsa from Dammam Airport?", a: "About 1.5–2 hours by road to King Fahd International Airport (KFIA)." },
  { q: "How long is the drive from Al-Ahsa to Riyadh?", a: "About 3.5–4 hours on the Riyadh–Dammam highway." },
  { q: "Can you take me from Al-Ahsa to Doha?", a: "Yes, via the Salwa border; about 4–5 hours, plus border time." },
  { q: "Is one day enough for Al-Ahsa?", a: "A full day covers Al Qarah, the souq, Ibrahim Palace, Jawatha and the palm groves." },
  { q: "Do your drivers speak English?", a: "Yes, English- and Arabic-speaking drivers are available; ask when you book." },
];
