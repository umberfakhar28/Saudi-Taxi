import { ABU_DHABI, DUBAI } from "@/lib/uae/places";
import { routeRow } from "./common";
import type { HubPage, HubPlace } from "./types";

/**
 * Saudi Arabia → UAE hub. Hero "TWO-CITY TOGGLE" (Dubai | Abu Dhabi,
 * CSS-only radios). Hotels, sights and airports are the lists checked for
 * the ten UAE route pages (lib/uae/places), so the two never disagree.
 * Climate: NOAA / WMO normals 1991–2020 for Dubai International and Zayed
 * International airports.
 */

const UPDATED = "26 December 2026";

const R_DXB = routeRow("riyadh-to-dubai-taxi-service");
const R_AUH = routeRow("riyadh-to-abu-dhabi-taxi-service");
const D_DXB = routeRow("dammam-to-dubai-taxi-service");
const D_AUH = routeRow("dammam-to-abu-dhabi-taxi-service");
const A_AUH = routeRow("al-ahsa-to-abu-dhabi-taxi-service");
const OUT = [R_DXB, R_AUH, D_DXB, D_AUH, A_AUH];
const lowest = OUT.filter((r) => r.amount != null).sort((a, b) => a.amount! - b.amount!)[0];

const tag = (city: string) => (p: { name: string; line: string; fill: string; tag?: string; icon?: HubPlace["icon"] }): HubPlace => ({ ...p, city });

export const UAE_HUB: HubPage = {
  key: "uae",
  slug: "saudi-arabia-to-uae-taxi-service",
  path: "/saudi-arabia-to-uae-taxi-service",
  country: "UAE",
  route: "Saudi Arabia to UAE",
  title: "Saudi Arabia to UAE Taxi | Car with Driver to Dubai",
  meta: `Car with driver from Riyadh, Dammam or Al-Ahsa to Dubai and Abu Dhabi via Al Batha – Al Ghuwaifat. Door to door, fares per car ${lowest.fare}.`,
  h1: "Saudi Arabia to UAE Taxi",
  keywords: ["saudi arabia to uae taxi", "car with driver from saudi arabia to uae", "uae by road from riyadh", "al batha border", "ghuwaifat border", "private transfer saudi to dubai"],
  ogImage: "/images/routes/uae/dubai-to-riyadh-hero.webp",
  ogAlt: "Chevrolet Suburban on a palm-lined road in Dubai with the Burj Al Arab behind",
  crumb: "Saudi Arabia → UAE",
  hero: {
    kind: "twoCity",
    eyebrow: "Cross-border · Al Batha – Al Ghuwaifat",
    sub: "Pick your city: the same private car and driver run every road from Saudi Arabia into the Emirates.",
    images: [
      {
        src: "/images/routes/uae/dubai-to-riyadh-hero.webp",
        set: [{ src: "/images/routes/uae/dubai-to-riyadh-hero-800.webp", w: 800 }, { src: "/images/routes/uae/dubai-to-riyadh-hero.webp", w: 1600 }],
        w: 1600,
        h: 900,
        alt: "Chevrolet Suburban on a palm-lined road in Dubai, the Burj Al Arab behind it",
        pos: "60% 50%",
      },
      {
        src: "/images/distance/abu-dhabi.webp",
        set: [{ src: "/images/distance/abu-dhabi-800.webp", w: 800 }, { src: "/images/distance/abu-dhabi.webp", w: 1536 }],
        w: 1536,
        h: 1024,
        alt: "Sheikh Zayed Grand Mosque in Abu Dhabi reflected in its pools at sunrise",
        pos: "50% 45%",
      },
    ],
    facts: [],
    toggle: [
      {
        name: "Dubai",
        to: "Dubai, UAE",
        facts: [
          { label: "From Riyadh", value: `${R_DXB.km}, ${R_DXB.time.replace(/ \(incl\. border\)/, "")}` },
          { label: "From Dammam", value: `${D_DXB.km}, ${D_DXB.time.replace(/ \(incl\. border\)/, "")}` },
          { label: "Airports", value: "DXB · DWC" },
        ],
      },
      {
        name: "Abu Dhabi",
        to: "Abu Dhabi, UAE",
        facts: [
          { label: "From Riyadh", value: `${R_AUH.km}, ${R_AUH.time.replace(/ driving, plus the border/, " + border")}` },
          { label: "From Dammam", value: `${D_AUH.km}, ${D_AUH.time.replace(/ \(incl\. border\)/, "")}` },
          { label: "Airport", value: "AUH" },
        ],
      },
    ],
  },
  form: { from: "Riyadh", to: "Dubai, UAE" },
  glance: [
    { label: "Capital", value: "Abu Dhabi", icon: "capital" },
    { label: "Airports", value: "Dubai International (DXB), Al Maktoum (DWC), Zayed International (AUH)", icon: "airport" },
    { label: "Border crossing", value: "Al Batha (Saudi) – Al Ghuwaifat (UAE)", icon: "border" },
    { label: "Drive time", value: `Riyadh → Dubai ${R_DXB.time.replace(/ \(incl\. border\)/, "")} · Dammam → Abu Dhabi ${D_AUH.time.replace(/ \(incl\. border\)/, "")}, border included`, icon: "clock" },
    { label: "Currency", value: "UAE dirham (AED)", icon: "currency" },
    { label: "Best time to visit", value: "November to March, average highs 24 – 30 °C", icon: "sun" },
  ],
  routes: {
    kicker: "UAE routes",
    title: "Saudi Arabia to UAE Routes: Dubai and Abu Dhabi",
    lead: "Scroll the cards: each one opens that route's page, and the fare is the one it shows. Prices per car, one way.",
    out: [
      ...OUT,
      routeRow("doha-to-dubai-taxi-service", { via: "From Qatar, through Saudi Arabia" }),
      routeRow("doha-to-abu-dhabi-taxi-service", { via: "From Qatar, through Saudi Arabia" }),
    ],
    backTitle: "Coming back? UAE to Saudi Arabia",
    backLead: "Riyadh and Dammam from your hotel or the airport in Dubai or Abu Dhabi.",
    back: [
      routeRow("dubai-to-riyadh-taxi-service"),
      routeRow("dubai-to-dammam-taxi-service"),
      routeRow("abu-dhabi-to-riyadh-taxi-service"),
      routeRow("abu-dhabi-to-dammam-taxi-service"),
    ],
  },
  border: {
    title: "Al Batha – Al Ghuwaifat: How the Crossing Works",
    lead: "Every Saudi–UAE road trip uses this one crossing in the far south-east of the Eastern Province. The two posts are a short drive apart.",
    crossings: [
      {
        name: "Al Batha – Al Ghuwaifat",
        saudi: "Al Batha",
        other: "Al Ghuwaifat",
        line: "On Route 10 in Saudi Arabia, which becomes the E11 coast road in the UAE.",
        steps: [
          { title: "Al Batha (Saudi exit)", text: "Passports are stamped out of Saudi Arabia; the driver shows the car's papers." },
          { title: "Al Ghuwaifat (UAE entry)", text: "UAE passport control and customs, in the same car." },
          { title: "The E11", text: "Along the coast through Al Ruwais to Abu Dhabi, then on to Dubai." },
        ],
      },
    ],
    docs: [
      "Passport valid for 6+ months, or GCC national ID",
      "UAE entry for each passenger: a visa, or visa on arrival where your passport allows it",
      "Saudi residents: a valid exit and re-entry visa",
      "A copy of your hotel booking or the UAE address",
    ],
  },
  map: {
    title: "Route Map: Riyadh and Dammam to the Emirates",
    lead: "From Riyadh the road runs south-east across the desert to Al Batha; from Dammam it comes down through Al-Ahsa. Both join the E11 on the UAE side.",
    view: "455 195 345 105",
    lines: [
      [[46.6753, 24.7136], [47.95, 24.45], [49.1, 24.18], [50.4, 24.1], [51.62, 24.1], [52.7, 24.12], [53.6, 24.2], [54.3773, 24.4539], [54.85, 24.85], [55.2708, 25.2048]],
      [[50.1033, 26.4207], [49.9, 25.9], [49.587, 25.38], [50.2, 24.7], [51.0, 24.25], [51.62, 24.1]],
    ],
    pins: [
      { at: [46.6753, 24.7136], label: "Riyadh", kind: "city", dx: 3, dy: -5, anchor: "start" },
      { at: [50.1033, 26.4207], label: "Dammam", kind: "city", dx: -4, anchor: "end" },
      { at: [49.587, 25.38], label: "Al-Ahsa", kind: "city", dx: -4, anchor: "end" },
      { at: [51.62, 24.1], label: "Al Batha – Al Ghuwaifat", kind: "border", dy: 8, anchor: "middle" },
      { at: [54.3773, 24.4539], label: "Abu Dhabi", kind: "dest", dy: 8, anchor: "middle" },
      { at: [55.2708, 25.2048], label: "Dubai", kind: "dest", dx: -5, dy: -4, anchor: "end" },
    ],
    stats: [
      { label: "Riyadh → Dubai", value: R_DXB.km },
      { label: "Riyadh → Abu Dhabi", value: R_AUH.km },
      { label: "Dammam → Abu Dhabi", value: D_AUH.km },
    ],
    source: "Distances from our route pages (OpenStreetMap road routing). Border time comes on top and varies.",
  },
  airportsTitle: "UAE Airports We Serve",
  airportsLead: "Start or end the trip at the terminal: we meet you at arrivals or drop you at departures.",
  airports: [...DUBAI.airports, ...ABU_DHABI.airports],
  hotelsTitle: "Hotels in Dubai and Abu Dhabi",
  hotelsLead: "Switch city, then tap a hotel to set it as your drop-off.",
  hotelExtra: DUBAI.hotelExtra,
  hotels: [...DUBAI.hotels.map(tag("Dubai")), ...ABU_DHABI.hotels.map(tag("Abu Dhabi"))],
  sightsTitle: "What to See in the Emirates",
  sightsLead: "Switch city, then tap a place to make it your drop-off.",
  sights: [...DUBAI.sights.map(tag("Dubai")), ...ABU_DHABI.sights.map(tag("Abu Dhabi"))],
  cities: {
    title: "Districts and Day Trips",
    lead: "Choose a district for your drop-off; we drive to the exact address.",
    groups: [
      { label: "Dubai", items: DUBAI.areas.map((a) => ({ name: a.name.replace(/ hotels$/, ""), line: "Dubai district", fill: a.fill })) },
      { label: "Abu Dhabi", items: ABU_DHABI.areas.map((a) => ({ name: a.name, line: "Abu Dhabi district", fill: a.fill })) },
    ],
  },
  weather: {
    title: "UAE Weather: When to Travel",
    lead: "Average daily highs in Dubai and Abu Dhabi, month by month:",
    cities: [
      { name: "Dubai", highs: [24, 26, 29, 34, 38, 40, 42, 42, 40, 36, 31, 27] },
      { name: "Abu Dhabi", highs: [25, 27, 30, 35, 40, 41, 43, 43, 41, 37, 31, 27] },
    ],
    best: "Best months: November to March.",
    source: "Approximate averages, °C. Source: NOAA / WMO climate normals 1991–2020, Dubai International and Zayed International airports.",
  },
  food: {
    title: "Emirati Food to Try",
    lead: "Five tastes of the Emirates, from the coffee pot to the street stall.",
    items: [
      { name: "Luqaimat", line: "Crisp dumplings drizzled with date syrup.", icon: "sweet" },
      { name: "Al harees", line: "Wheat and meat cooked for hours until smooth.", icon: "soup" },
      { name: "Machboos", line: "Spiced rice with meat or fish and dried lime.", icon: "rice" },
      { name: "Shawarma", line: "The street-corner classic, wrapped to go.", icon: "grill" },
      { name: "Emirati coffee & dates", line: "Cardamom coffee in small cups, served with dates.", icon: "coffee" },
    ],
  },
  vehiclesTitle: "Cars for the Long Drive to the UAE",
  vehiclesLead: "A long day on the road: pick the space you need, and we confirm the fare for your route.",
  faqTitle: "Saudi Arabia to UAE Taxi: FAQs",
  faqs: [
    { q: "How much is a taxi from Saudi Arabia to the UAE?", a: `Fares start ${lowest.fare} per car (${lowest.from} to ${lowest.to}); Riyadh to Dubai starts ${R_DXB.fare}.` },
    { q: "How long is the drive from Riyadh to Dubai by road?", a: `About ${R_DXB.km.replace("~", "")}, ${R_DXB.time.replace(/ \(incl\. border\)/, "")} with the border; see the [distance guide](/distance/riyadh-to-dubai).` },
    { q: "Which border do you cross?", a: "Al Batha on the Saudi side and Al Ghuwaifat on the UAE side." },
    { q: "Is this a door-to-door private transfer?", a: "Yes, one car and one driver from your address in Saudi Arabia to your hotel in the UAE." },
    { q: "Can you take me to Dubai or Abu Dhabi airport?", a: "Yes, to DXB, DWC or AUH departures, or from arrivals for the trip back." },
    { q: "Should I fly or drive to the UAE?", a: "Driving suits families with luggage and door-to-door trips; read [fly or drive](/blog/fly-or-drive-saudi-to-uae)." },
    { q: "Do I need a visa for the UAE?", a: "It depends on your passport; check current entry rules before you travel." },
  ],
  related: [
    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia → Qatar", line: "Salwa border to Doha" },
    { href: "/saudi-arabia-to-kuwait-taxi-service", label: "Saudi Arabia → Kuwait", line: "Al Khafji border to Kuwait City" },
    { href: "/destinations/dubai", label: "Dubai city guide", line: "Transfers around Dubai" },
    { href: "/destinations/abu-dhabi", label: "Abu Dhabi city guide", line: "Transfers around the capital" },
    { href: "/distance/dammam-to-dubai", label: "Dammam to Dubai distance", line: "Road, time and border" },
    { href: "/blog/riyadh-to-abu-dhabi-by-road", label: "Riyadh to Abu Dhabi by road", line: "Road guide" },
    { href: "/blog/upcoming-events-in-uae", label: "Upcoming events in the UAE", line: "Plan around the calendar" },
    { href: "/border-crossing", label: "All border crossings", line: "Every GCC route we run" },
  ],
  final: { title: "Book Your Car to the UAE", text: "Send the city, date and hotel; we reply on WhatsApp with the price per car." },
  order: [
    { k: "glance", v: "cards" },
    { k: "routes", v: "scroll" },
    { k: "vehicles", v: "cards" },
    { k: "hotels", v: "tabs" },
    { k: "sights", v: "tabs" },
    { k: "border", v: "split" },
    { k: "map", v: "wide" },
    { k: "airports", v: "cards" },
    { k: "cities", v: "columns" },
    { k: "weather", v: "bars" },
    { k: "food", v: "cards" },
    { k: "faq", v: "list" },
    { k: "related" },
    { k: "final", v: "light" },
  ],
  schema: {
    name: "Saudi Arabia to UAE Taxi",
    areaServed: ["United Arab Emirates", "Saudi Arabia"],
    airports: [
      { name: "Dubai International Airport", iataCode: "DXB" },
      { name: "Al Maktoum International Airport", iataCode: "DWC" },
      { name: "Zayed International Airport", iataCode: "AUH" },
    ],
  },
  updated: UPDATED,
};
