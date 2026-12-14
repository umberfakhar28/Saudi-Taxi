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

export const BD_PATH = "/bahrain-to-dammam-taxi-service";
export const BD_FROM_VALUE = "Manama, Bahrain";
export const BD_TO_VALUE = "Dammam";
export const BD_SEDAN_FROM = 500;
export const BD_UPDATED = "15 December 2026";

export const BD_H1 = "Bahrain to Dammam Taxi — Private Car over King Fahd Causeway";
export const BD_SUB =
  "One private car and driver from your hotel, home or Bahrain Airport, over the causeway and through both border posts, to your door in Dammam, Al Khobar, Dhahran or King Fahd International Airport.";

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
