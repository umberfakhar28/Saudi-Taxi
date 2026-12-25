import { quoteRow } from "./common";
import type { HubPage } from "./types";

/**
 * Saudi Arabia → Jordan hub. Hero "CINEMATIC DESERT" (drawn night desert
 * until a Petra / Wadi Rum photo is supplied). No Jordan route page or
 * fare exists, so every row is a WhatsApp quote, as on the old page.
 * Distances and drive times: OpenStreetMap road routing, 26 Dec 2026;
 * the crossing on each row is the one that routing passes through.
 * Crossings (Jordan PSD): Al Haditha – Al Omari, Halat Ammar – Al
 * Mudawwara, Al Durra (Haql side). Climate: Jordan Meteorological
 * Department, Amman Civil Airport 1989–2018.
 */

const UPDATED = "26 December 2026";

const VIA_OMARI = "Al Haditha – Al Omari";
const VIA_MUDAWWARA = "Halat Ammar – Al Mudawwara";
const VIA_DURRA = "Al Durra";

export const JORDAN_HUB: HubPage = {
  key: "jordan",
  slug: "saudi-arabia-to-jordan-land-transfer",
  path: "/saudi-arabia-to-jordan-land-transfer",
  country: "Jordan",
  route: "Saudi Arabia to Jordan",
  title: "Saudi Arabia to Jordan Taxi | Private Transfer to Amman",
  meta: "Private car with driver from Tabuk, Madinah, Jeddah or Riyadh to Amman, Petra and Aqaba, door to door over the land border. Quote per car on WhatsApp.",
  h1: "Saudi Arabia to Jordan Taxi & Private Transfer",
  keywords: ["saudi arabia to jordan taxi", "car with driver from saudi arabia to jordan", "jordan by road from riyadh", "tabuk to amman taxi", "al haditha border", "halat ammar border"],
  ogImage: "/images/fleet/premium-suvs-lineup-night.webp",
  ogAlt: "Our premium SUVs lined up at night, ready for a long-distance drive",
  crumb: "Saudi Arabia → Jordan",
  hero: {
    kind: "cinematic",
    eyebrow: "Long-distance transfer · Saudi Arabia → Jordan",
    sub: "Door to door from Tabuk, Madinah, Jeddah or Riyadh to Amman, Petra, the Dead Sea or Aqaba, with the crossing planned before you leave.",
    images: [],
    facts: [
      { label: "Tabuk → Amman", value: "~456 km" },
      { label: "Tabuk → Aqaba", value: "~266 km" },
      { label: "Riyadh → Amman", value: "~1,440 km" },
    ],
  },
  form: { from: "Tabuk", to: "Amman, Jordan" },
  glance: [
    { label: "Capital", value: "Amman", icon: "capital" },
    { label: "Airports", value: "Queen Alia International (AMM) · King Hussein International, Aqaba (AQJ)", icon: "airport" },
    { label: "Border crossings", value: `${VIA_OMARI} · ${VIA_MUDAWWARA} · ${VIA_DURRA}`, icon: "border" },
    { label: "Drive time", value: "Tabuk → Amman ~5.5 h · Riyadh → Amman ~15 h of driving, plus the border", icon: "clock" },
    { label: "Currency", value: "Jordanian dinar (JOD)", icon: "currency" },
    { label: "Best time to visit", value: "March to May and September to November", icon: "sun" },
  ],
  routes: {
    kicker: "Jordan journeys",
    title: "Saudi Arabia to Jordan Routes",
    lead: "We have no fixed Jordan fares yet: every journey is priced per car on WhatsApp. Driving times exclude the border and rest stops.",
    out: [
      quoteRow("Tabuk", "Amman", "~456 km", "~5.5 h driving", VIA_MUDAWWARA),
      quoteRow("Tabuk", "Petra (Wadi Musa)", "~276 km", "~3 h 40 min driving", VIA_MUDAWWARA),
      quoteRow("Tabuk", "Aqaba", "~266 km", "~3 h 40 min driving", VIA_DURRA),
      quoteRow("Madinah", "Amman", "~1,135 km", "~13.5 h driving", VIA_MUDAWWARA),
      quoteRow("Riyadh", "Amman", "~1,440 km", "~15 h driving", VIA_OMARI),
      quoteRow("Jeddah", "Amman", "~1,430 km", "~16.5 h driving", VIA_DURRA),
    ],
    backTitle: "Coming back? Jordan to Saudi Arabia",
    backLead: "The same journeys in reverse, from your hotel in Jordan. Travellers entering Saudi Arabia need a valid Saudi visa, Iqama or GCC ID.",
    back: [
      quoteRow("Amman", "Tabuk", "~456 km", "~5.5 h driving", VIA_MUDAWWARA),
      quoteRow("Aqaba", "Tabuk", "~266 km", "~3 h 40 min driving", VIA_DURRA),
      quoteRow("Amman", "Riyadh", "~1,440 km", "~15 h driving", VIA_OMARI),
    ],
  },
  border: {
    title: "Which Saudi–Jordan Border Crossing?",
    lead: "Three road crossings link the two countries. Which one we use depends on where you start and where you are going; we confirm it with your quote.",
    crossings: [
      {
        name: VIA_MUDAWWARA,
        saudi: "Halat Ammar",
        other: "Al Mudawwara",
        line: "North of Tabuk: the usual crossing for Amman and Petra from Tabuk or Madinah.",
        steps: [
          { title: "Saudi exit at Halat Ammar", text: "About 130 km from Tabuk; passports stamped out." },
          { title: "Jordan entry at Al Mudawwara", text: "Jordanian passport control and customs." },
          { title: "Desert Highway north", text: "Past Ma'an (turn-off for Petra) to Amman." },
        ],
      },
      {
        name: VIA_DURRA,
        saudi: "Al Durra (Haql side)",
        other: "Al Durra",
        line: "On the Red Sea coast, about 30 km from Aqaba: the crossing for Aqaba.",
        steps: [
          { title: "Saudi exit near Haql", text: "Passports stamped out on the coast road." },
          { title: "Jordan entry at Al Durra", text: "Jordanian passport control and customs." },
          { title: "Into Aqaba", text: "A short drive to your Aqaba or Tala Bay address." },
        ],
      },
      {
        name: VIA_OMARI,
        saudi: "Al Haditha",
        other: "Al Omari",
        line: "In the north, near Al Qurayyat: the crossing for Amman from Riyadh and the east.",
        steps: [
          { title: "Saudi exit at Al Haditha", text: "Saudi passport control and customs." },
          { title: "Jordan entry at Al Omari", text: "Jordanian passport control and customs." },
          { title: "On to Amman", text: "About 165 km to the capital." },
        ],
      },
    ],
    docs: [
      "Passport valid for 6+ months",
      "Jordan entry for each passenger: a visa or visa on arrival where your passport allows it",
      "For the trip back: a valid Saudi visa, Iqama with exit and re-entry, or GCC ID",
      "Your hotel name or address in Jordan",
    ],
  },
  map: {
    title: "Map of the Roads into Jordan",
    lead: "Tabuk is the closest major Saudi city to the border; from Riyadh the road runs north-west through the desert to Al Haditha.",
    view: "-5 -22 500 318",
    lines: [
      [[46.6753, 24.7136], [43.97, 26.33], [41.69, 27.52], [40.2, 29.97], [37.93, 31.33], [37.155, 31.478], [35.91, 31.95]],
      [[39.6142, 24.4686], [39.3, 25.6], [38.5, 26.9], [37.4, 27.6], [36.5662, 28.3838], [36.0, 29.33], [35.73, 30.19], [35.91, 31.95]],
      [[36.5662, 28.3838], [35.3, 28.9], [34.94, 29.29], [34.958, 29.367], [35.0063, 29.5321]],
    ],
    pins: [
      { at: [46.6753, 24.7136], label: "Riyadh", kind: "city", dx: -4, dy: 9, anchor: "end" },
      { at: [39.6142, 24.4686], label: "Madinah", kind: "city", dy: 9, anchor: "middle" },
      { at: [36.5662, 28.3838], label: "Tabuk", kind: "city", dx: 6, anchor: "start" },
      { at: [37.155, 31.478], label: "Al Haditha – Al Omari", kind: "border", dx: 6, dy: 6, anchor: "start" },
      { at: [36.0, 29.33], label: "Halat Ammar – Al Mudawwara", kind: "border", dx: 6, anchor: "start" },
      { at: [34.958, 29.367], label: "Al Durra", kind: "border", dy: 12, anchor: "middle" },
      { at: [35.91, 31.95], label: "Amman", kind: "dest", dx: 6, dy: -2, anchor: "start" },
      { at: [35.0063, 29.5321], label: "Aqaba", kind: "dest", dy: -8, anchor: "middle" },
    ],
    stats: [
      { label: "Tabuk → Amman", value: "~456 km" },
      { label: "Tabuk → Aqaba", value: "~266 km" },
      { label: "Riyadh → Amman", value: "~1,440 km" },
    ],
    source: "OpenStreetMap road routing, December 2026. Border time and rest stops come on top.",
  },
  airportsTitle: "Airports in Jordan",
  airportsLead: "End the drive at the airport for your flight home, or start your trip to Saudi Arabia from arrivals.",
  airports: [
    { name: "Queen Alia International Airport", code: "AMM", line: "Amman's airport, south of the city.", fill: "Queen Alia International Airport (AMM), Amman" },
    { name: "King Hussein International Airport", code: "AQJ", line: "Aqaba's airport, north of the city.", fill: "King Hussein International Airport (AQJ), Aqaba" },
  ],
  hotelsTitle: "Hotels in Amman, Petra and the Dead Sea",
  hotelsLead: "Tap a hotel to set it as your drop-off.",
  hotels: [
    { name: "Four Seasons Hotel Amman", line: "On the hill above Abdoun.", fill: "Four Seasons Hotel Amman", tag: "Amman" },
    { name: "The St. Regis Amman", line: "By the Fifth Circle.", fill: "The St. Regis Amman", tag: "Amman" },
    { name: "Fairmont Amman", line: "By the Fifth Circle.", fill: "Fairmont Amman", tag: "Amman" },
    { name: "W Amman", line: "In the Abdali district.", fill: "W Amman, Abdali", tag: "Amman" },
    { name: "Kempinski Hotel Ishtar Dead Sea", line: "Resort on the Dead Sea shore at Sweimeh.", fill: "Kempinski Hotel Ishtar Dead Sea", tag: "Dead Sea" },
    { name: "Mövenpick Resort Petra", line: "At the entrance to Petra in Wadi Musa.", fill: "Mövenpick Resort Petra, Wadi Musa", tag: "Petra" },
  ],
  sightsTitle: "Jordan's Highlights",
  sightsLead: "Tap a place to make it your drop-off.",
  sights: [
    { name: "Petra", line: "The rose-red Nabataean city carved into the rock.", fill: "Petra Visitor Centre, Wadi Musa", icon: "heritage" },
    { name: "Wadi Rum", line: "Red desert valleys and camps, inland from Aqaba.", fill: "Wadi Rum Visitor Centre", icon: "cliff" },
    { name: "Dead Sea", line: "The lowest point on land; float in the salty water.", fill: "Dead Sea resorts, Sweimeh", icon: "beach" },
    { name: "Amman Citadel & Roman Theatre", line: "Hilltop ruins and the theatre below them in downtown Amman.", fill: "Amman Citadel, Amman", icon: "palace" },
    { name: "Jerash", line: "Colonnaded Roman city north of Amman.", fill: "Jerash archaeological site", icon: "heritage" },
    { name: "Aqaba & the Red Sea", line: "Beaches and coral reefs on Jordan's only coast.", fill: "Aqaba, Jordan", icon: "beach" },
  ],
  cities: {
    title: "Cities and Stops in Jordan",
    lead: "We drive to any address; these are the usual ones.",
    groups: [
      {
        label: "Cities",
        items: [
          { name: "Amman", line: "The capital, on its hills.", fill: "Amman, Jordan" },
          { name: "Aqaba", line: "Red Sea port and resort city.", fill: "Aqaba, Jordan" },
          { name: "Wadi Musa", line: "The town at the gate of Petra.", fill: "Wadi Musa, Jordan" },
          { name: "Ma'an", line: "Desert Highway town on the way north.", fill: "Ma'an, Jordan" },
        ],
      },
    ],
  },
  weather: {
    title: "Jordan Weather by Season",
    lead: "Amman sits high, so winters are cool and summers warm rather than Gulf-hot:",
    cities: [{ name: "Amman", highs: [13, 14, 18, 24, 28, 31, 33, 33, 31, 27, 20, 15] }],
    best: "Best seasons: spring and autumn.",
    source: "Approximate average daily highs, °C. Source: Jordan Meteorological Department, Amman Civil Airport, 1989–2018.",
    seasons: [
      { name: "Spring", months: "Mar – May", text: "Highs of 18 – 28 °C: the best time for Petra and Jerash." },
      { name: "Summer", months: "Jun – Aug", text: "Highs around 31 – 33 °C in Amman; hotter at Aqaba and the Dead Sea." },
      { name: "Autumn", months: "Sep – Nov", text: "Highs ease from 31 to 20 °C: pleasant for long sightseeing days." },
      { name: "Winter", months: "Dec – Feb", text: "Highs of 13 – 15 °C in Amman; pack a jacket." },
    ],
  },
  food: {
    title: "Jordanian Food to Try",
    lead: "Stop for a meal on the Desert Highway or wait for Amman.",
    items: [
      { name: "Mansaf", line: "Lamb in fermented yoghurt sauce over rice, the national dish.", icon: "rice" },
      { name: "Maqluba", line: "Rice, meat and vegetables, turned upside down to serve.", icon: "rice" },
      { name: "Knafeh", line: "Warm cheese pastry soaked in syrup.", icon: "sweet" },
      { name: "Falafel & hummus", line: "The breakfast staple of every Amman café.", icon: "bread" },
      { name: "Zarb", line: "Bedouin meat and vegetables slow-cooked under the sand.", icon: "grill" },
    ],
  },
  vehiclesTitle: "Cars for a Full-Day Drive",
  vehiclesLead: "These are long journeys: choose the comfort and luggage space you need.",
  faqTitle: "Saudi Arabia to Jordan: FAQs",
  faqs: [
    { q: "How much is a taxi from Saudi Arabia to Jordan?", a: "Every Jordan journey is priced per car on WhatsApp, for your route and date." },
    { q: "How far is Tabuk from Amman by road?", a: "About 456 km, around 5.5 hours of driving plus the border." },
    { q: "Which border do you use from Riyadh?", a: "Usually Al Haditha – Al Omari; from Tabuk it is Halat Ammar – Al Mudawwara." },
    { q: "Can you drive to Petra or Aqaba directly?", a: "Yes, door to door; Tabuk to Aqaba is about 266 km via Al Durra." },
    { q: "Can I combine Jordan with Umrah?", a: "Yes, we can plan Madinah or Jeddah as the start or end of the trip." },
    { q: "Do I need a visa for Jordan?", a: "Many travellers do; check current entry rules before you travel." },
  ],
  related: [
    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia → UAE", line: "Al Batha border to Dubai" },
    { href: "/saudi-arabia-to-kuwait-taxi-service", label: "Saudi Arabia → Kuwait", line: "Al Khafji border to Kuwait City" },
    { href: "/services/tabuk", label: "Tabuk transfers", line: "The closest city to the border" },
    { href: "/tabuk-airport-taxi-service", label: "Tabuk Airport taxi", line: "Fly in, drive to Jordan" },
    { href: "/guides/long-distance-private-transfers", label: "Long-distance private transfers", line: "How a full-day drive works" },
    { href: "/umrah-transport-package", label: "Umrah transport package", line: "Combine Umrah with Jordan" },
    { href: "/border-crossing", label: "All border crossings", line: "Every route we run" },
  ],
  final: { title: "Plan Your Drive to Jordan", text: "Send your start city, date and Jordan address; we reply with the route, the crossing and the price per car." },
  order: [
    { k: "glance", v: "table" },
    { k: "routes", v: "table" },
    { k: "border", v: "accordion" },
    { k: "map", v: "side" },
    { k: "sights", v: "mosaic" },
    { k: "hotels", v: "list" },
    { k: "airports", v: "cards" },
    { k: "cities", v: "cards" },
    { k: "weather", v: "seasons" },
    { k: "food", v: "row" },
    { k: "vehicles", v: "cards" },
    { k: "faq", v: "list" },
    { k: "related" },
    { k: "final", v: "gold" },
  ],
  schema: {
    name: "Saudi Arabia to Jordan Private Transfer",
    areaServed: ["Jordan", "Saudi Arabia"],
    airports: [
      { name: "Queen Alia International Airport", iataCode: "AMM" },
      { name: "King Hussein International Airport", iataCode: "AQJ" },
    ],
  },
  updated: UPDATED,
};
