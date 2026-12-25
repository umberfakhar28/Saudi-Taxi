import { routeRow } from "./common";
import type { HubPage } from "./types";

/**
 * Saudi Arabia → Kuwait hub (new, Dec 2026). Hero "MAP-FIRST". Booking
 * intent ("Saudi Arabia to Kuwait taxi / car with driver"); the
 * informational "by road" intent stays with /guides/saudi-arabia-to-kuwait-by-road,
 * whose text is not reused here.
 *
 * Crossings: Al Khafji – Al Nuwaiseeb (coastal; our Riyadh, Dammam and
 * Khafji routes use it) and Ar-Ruqi – Al Salmi (inland, Hafar Al Batin
 * governorate; Saudipedia). Hotels: names checked for the Kuwait pages
 * (lib/kuwaitHotels) plus The Regency (Al Bida'a, Salmiya). Hilton Kuwait
 * Resort is left out: it is being rebuilt, reopening not confirmed.
 * Liberation Tower: exterior only (not open to visitors). Climate:
 * Meteo Climat normals 1991–2020, Kuwait City.
 */

const UPDATED = "26 December 2026";

const RUH = routeRow("riyadh-to-kuwait-taxi-service", { to: "Kuwait City" });
const DMM = routeRow("dammam-to-kuwait-taxi-service", { to: "Kuwait City" });
const KFJ = routeRow("khafji-to-kuwait-taxi-service", { from: "Al Khafji", to: "Kuwait City", km: "~125 km" });

export const KUWAIT_HUB: HubPage = {
  key: "kuwait",
  slug: "saudi-arabia-to-kuwait-taxi-service",
  path: "/saudi-arabia-to-kuwait-taxi-service",
  country: "Kuwait",
  route: "Saudi Arabia to Kuwait",
  title: "Saudi Arabia to Kuwait Taxi | Car with Driver, Door to Door",
  meta: `Private car with driver from Riyadh, Dammam or Al Khafji to Kuwait City via the Saudi–Kuwait border. Fares per car ${KFJ.fare}. Book on WhatsApp.`,
  h1: "Saudi Arabia to Kuwait Taxi",
  keywords: ["saudi arabia to kuwait", "saudi kuwait border", "kuwait saudi border", "saudi to kuwait distance", "kuwait to riyadh by car", "private driver kuwait", "chauffeur service in kuwait"],
  ogImage: "/images/home/routes/riyadh-to-kuwait-route.webp",
  ogAlt: "Private car on a desert highway, seen from above",
  crumb: "Saudi Arabia → Kuwait",
  hero: {
    kind: "mapFirst",
    eyebrow: "Cross-border · Saudi Arabia → Kuwait",
    sub: "Two land crossings, one private car: from your door in Riyadh, Dammam or Al Khafji to Kuwait City.",
    images: [],
    facts: [
      { label: "Riyadh → Kuwait City", value: RUH.km },
      { label: "Dammam → Kuwait City", value: DMM.km },
      { label: "Al Khafji → Kuwait City", value: "~125 km" },
    ],
  },
  form: { from: "Riyadh", to: "Kuwait City" },
  glance: [
    { label: "Capital", value: "Kuwait City", icon: "capital" },
    { label: "Airport", value: "Kuwait International (KWI)", icon: "airport" },
    { label: "Border crossings", value: "Al Khafji – Al Nuwaiseeb (coast) · Ar-Ruqi – Al Salmi (inland)", icon: "border" },
    { label: "Drive time", value: "Riyadh ~7 h 40 min driving · Dammam ~4.5 h driving, plus the border", icon: "clock" },
    { label: "Currency", value: "Kuwaiti dinar (KWD)", icon: "currency" },
    { label: "Best time to visit", value: "November to March, average highs 20 – 27 °C", icon: "sun" },
  ],
  routes: {
    kicker: "Kuwait routes",
    title: "Taxi Routes from Saudi Arabia to Kuwait",
    lead: "Each route links to its own page; the fare shown is that page's, per car, one way.",
    out: [RUH, DMM, KFJ],
    backTitle: "Coming back? Kuwait to Saudi Arabia",
    backLead: "Many travellers search the other way round: these run from Kuwait City or Kuwait airport.",
    back: [
      routeRow("kuwait-to-riyadh-taxi-service", { from: "Kuwait City" }),
      routeRow("kuwait-to-dammam-taxi-service", { from: "Kuwait City" }),
      routeRow("kuwait-to-khafji-taxi-service", { from: "Kuwait City", to: "Al Khafji" }),
    ],
    note: "Want the road itself, stop by stop? [Full road guide: Saudi Arabia to Kuwait by road](/guides/saudi-arabia-to-kuwait-by-road).",
  },
  border: {
    title: "The Saudi–Kuwait Border: Two Crossings",
    lead: "Our routes use the coastal crossing at Al Khafji. The inland crossing serves the Hafar Al Batin side; ask us if your trip starts there.",
    crossings: [
      {
        name: "Al Khafji – Al Nuwaiseeb",
        saudi: "Al Khafji",
        other: "Al Nuwaiseeb",
        line: "The coastal crossing on the Gulf highway, used from Riyadh, Dammam, Al Khobar and Al Khafji.",
        steps: [
          { title: "Saudi exit at Al Khafji", text: "Passports are stamped out and the car's papers checked." },
          { title: "Kuwait entry at Al Nuwaiseeb", text: "Kuwaiti passport control and customs, in the same car." },
          { title: "Route 40 north", text: "About 110 km past Fahaheel and Ahmadi to Kuwait City." },
        ],
      },
      {
        name: "Ar-Ruqi – Al Salmi",
        saudi: "Ar-Ruqi",
        other: "Al Salmi",
        line: "The inland crossing in Hafar Al Batin governorate, reaching Kuwait through Jahra.",
        steps: [
          { title: "Saudi exit at Ar-Ruqi", text: "Saudi passport control and customs." },
          { title: "Kuwait entry at Al Salmi", text: "Kuwaiti passport control and customs." },
          { title: "East to the city", text: "Through Jahra to Kuwait City; quoted on WhatsApp." },
        ],
      },
    ],
    docs: [
      "Passport valid for 6+ months, or GCC national ID",
      "Kuwait entry for each passenger: a visa, eVisa or GCC ID, depending on your passport",
      "Saudi residents: a valid exit and re-entry visa",
      "Your hotel booking or the address in Kuwait",
    ],
  },
  map: {
    title: "Distance and Route Map to Kuwait City",
    lead: "From Riyadh and Dammam the road heads up the Gulf coast to Al Khafji; the inland crossing at Ar-Ruqi lies further west.",
    view: "440 70 250 216",
    lines: [
      [[46.6753, 24.7136], [47.25, 25.6], [47.95, 26.6], [48.45, 27.5], [48.56, 28.1], [48.49, 28.42], [48.42, 28.535], [48.15, 28.95], [47.9774, 29.3759]],
      [[50.1033, 26.4207], [49.6225, 27.0174], [48.9, 27.6], [48.56, 28.1]],
    ],
    pins: [
      { at: [46.6753, 24.7136], label: "Riyadh", kind: "city", dy: 7, anchor: "middle" },
      { at: [50.1033, 26.4207], label: "Dammam", kind: "city", dx: -4, anchor: "end" },
      { at: [49.6225, 27.0174], label: "Jubail", kind: "city", dx: -4, anchor: "end" },
      { at: [48.42, 28.535], label: "Al Khafji – Al Nuwaiseeb", kind: "border", dx: -5, anchor: "end" },
      { at: [46.66, 29.07], label: "Ar-Ruqi – Al Salmi", kind: "border", dx: 4, dy: 8, anchor: "start" },
      { at: [47.9774, 29.3759], label: "Kuwait City", kind: "dest", dy: -5, anchor: "middle" },
    ],
    stats: [
      { label: "Riyadh → Kuwait City", value: RUH.km },
      { label: "Dammam → Kuwait City", value: DMM.km },
      { label: "Al Khafji → Kuwait City", value: "~125 km" },
    ],
    source: "Distances from our route pages (OpenStreetMap road routing). Border time comes on top and varies.",
  },
  airportsTitle: "Kuwait International Airport",
  airportsLead: "Drive in and fly home from KWI, or land there and ride to Saudi Arabia.",
  airports: [
    { name: "Kuwait International Airport", code: "KWI", line: "South of the city at Farwaniya, about 25 – 35 minutes from the centre.", fill: "Kuwait International Airport (KWI)" },
  ],
  hotelsTitle: "Kuwait Hotels for Your Drop-off",
  hotelsLead: "Tap a hotel and it becomes the drop-off in the form.",
  hotelExtra: "Hilton Kuwait Resort is being rebuilt, so it is not listed.",
  hotels: [
    { name: "Four Seasons Hotel Kuwait at Burj Alshaya", line: "Luxury hotel in Sharq, Kuwait City.", fill: "Four Seasons Hotel Kuwait at Burj Alshaya, Kuwait City", tag: "Sharq" },
    { name: "JW Marriott Kuwait City", line: "Business hotel in the city centre.", fill: "JW Marriott Kuwait City", tag: "City centre" },
    { name: "Waldorf Astoria Kuwait", line: "Luxury hotel at The Avenues, Al Rai.", fill: "Waldorf Astoria Kuwait, Al Rai", tag: "Al Rai" },
    { name: "Jumeirah Messilah Beach", line: "Beach resort on the coast south of Salmiya.", fill: "Jumeirah Messilah Beach, Kuwait", tag: "Messilah" },
    { name: "The Regency Hotel, Kuwait", line: "Beachfront hotel in Al Bida'a, Salmiya.", fill: "The Regency Hotel, Salmiya, Kuwait", tag: "Salmiya" },
  ],
  sightsTitle: "Places to Visit in Kuwait",
  sightsLead: "Swipe through and tap a place to set it as your drop-off.",
  sights: [
    { name: "Kuwait Towers", line: "The three towers on the Gulf Road, Kuwait's landmark.", fill: "Kuwait Towers, Kuwait City", icon: "tower" },
    { name: "Grand Mosque", line: "Kuwait's largest mosque, in the city centre.", fill: "Grand Mosque, Kuwait City", icon: "mosque" },
    { name: "Souq Al-Mubarakiya", line: "The old market for dates, spices and street food.", fill: "Souq Al-Mubarakiya, Kuwait City", icon: "shopping" },
    { name: "Sheikh Abdullah Al-Salem Cultural Centre", line: "Museums of science, nature and space on the Gulf Road.", fill: "Sheikh Abdullah Al-Salem Cultural Centre, Kuwait City", icon: "museum" },
    { name: "Al Shaheed Park", line: "Gardens, lakes and museums in the heart of the city.", fill: "Al Shaheed Park, Kuwait City", icon: "park" },
    { name: "Liberation Tower", line: "Telecom tower, seen from outside; it is not open to visitors.", fill: "Liberation Tower, Kuwait City", icon: "tower" },
    { name: "The Avenues Mall", line: "One of the region's largest malls, in Al Rai.", fill: "The Avenues Mall, Al Rai, Kuwait", icon: "shopping" },
    { name: "Marina Crescent & Marina Mall", line: "Seafront walk and mall in Salmiya.", fill: "Marina Mall, Salmiya, Kuwait", icon: "beach" },
    { name: "Failaka Island", line: "Island of ancient ruins, reached by ferry from the Salmiya area.", fill: "Salmiya ferry terminal, Kuwait", icon: "heritage" },
  ],
  cities: {
    title: "Areas We Drive To in Kuwait",
    lead: "Tap an area for your drop-off; the driver takes you to the exact address.",
    groups: [
      {
        label: "Areas",
        items: [
          { name: "Kuwait City", line: "Sharq, the towers, the souq and the business district.", fill: "Kuwait City" },
          { name: "Salmiya", line: "The seafront district: Marina Mall and cafés.", fill: "Salmiya, Kuwait" },
          { name: "Hawalli", line: "Busy residential and shopping district.", fill: "Hawally, Kuwait" },
          { name: "Fahaheel", line: "Coastal town in the south, first stop after the border.", fill: "Fahaheel, Kuwait" },
          { name: "Jahra", line: "West of the city, on the road from Al Salmi.", fill: "Jahra, Kuwait" },
        ],
      },
    ],
  },
  weather: {
    title: "Kuwait Weather and the Best Time to Go",
    lead: "Kuwait has some of the hottest summers in the Gulf; winter is mild.",
    cities: [{ name: "Kuwait City", highs: [20, 22, 27, 33, 40, 45, 47, 46, 43, 36, 27, 22] }],
    best: "Best months: November to March.",
    source: "Approximate average daily highs, °C. Source: Meteo Climat normals 1991–2020, Kuwait City.",
  },
  food: {
    title: "Kuwaiti Dishes to Try",
    lead: "Souq Al-Mubarakiya has most of them under one roof.",
    items: [
      { name: "Machboos", line: "Spiced rice with chicken or lamb, the everyday favourite.", icon: "rice" },
      { name: "Mutabbaq zubaidi", line: "Pomfret fish over rice, a Kuwaiti classic.", icon: "fish" },
      { name: "Gabout", line: "Stuffed flour dumplings in a tomato stew.", icon: "soup" },
      { name: "Mashkhool", line: "Plain white rice cooked with onion, served with fish.", icon: "rice" },
      { name: "Luqaimat", line: "Sweet fried dough with date syrup.", icon: "sweet" },
    ],
  },
  vehiclesTitle: "Cars for the Kuwait Run",
  vehiclesLead: "Choose the size you need; each card opens WhatsApp with that car named.",
  faqTitle: "Saudi Arabia to Kuwait: Questions Answered",
  faqs: [
    { q: "How much is a taxi from Saudi Arabia to Kuwait?", a: `Al Khafji to Kuwait starts ${KFJ.fare} and Riyadh ${RUH.fare} per car; Dammam is quoted on WhatsApp.` },
    { q: "What is the Saudi to Kuwait distance by road?", a: `${RUH.km} from Riyadh and ${DMM.km} from Dammam; see [Riyadh to Kuwait](/distance/riyadh-to-kuwait) and [Dammam to Kuwait](/distance/dammam-to-kuwait).` },
    { q: "How long is Kuwait to Riyadh by car?", a: "About 7 h 40 min of driving, plus the border." },
    { q: "Where is the Saudi–Kuwait border?", a: "At Al Khafji – Al Nuwaiseeb on the coast and Ar-Ruqi – Al Salmi inland." },
    { q: "Do you offer a private driver or chauffeur service in Kuwait?", a: "Yes, airport rides, city transfers and a driver by the day; see [Kuwait City](/destinations/kuwait-city)." },
    { q: "Do I change cars at the border?", a: "No, the same car and driver take you from your door to Kuwait." },
    { q: "Do I need a visa for Kuwait?", a: "It depends on your passport; check current entry rules before you travel." },
  ],
  related: [
    { href: "/guides/saudi-arabia-to-kuwait-by-road", label: "Full road guide: Saudi Arabia to Kuwait by road", line: "The road, stops and documents" },
    { href: "/destinations/kuwait-city", label: "Kuwait City", line: "Transfers and a driver by the day" },
    { href: "/distance/riyadh-to-kuwait", label: "Riyadh to Kuwait distance", line: "Road, time and border" },
    { href: "/distance/dammam-to-kuwait", label: "Dammam to Kuwait distance", line: "Road, time and border" },
    { href: "/distance/khafji-to-kuwait", label: "Khafji to Kuwait distance", line: "The short hop over the border" },
    { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia → Bahrain", line: "King Fahd Causeway to Manama" },
    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia → Qatar", line: "Salwa border to Doha" },
    { href: "/border-crossing", label: "All border crossings", line: "Every GCC route we run" },
  ],
  final: { title: "Book Your Car to Kuwait", text: "Share your pickup, date and Kuwait address on WhatsApp; we send the fare per car." },
  order: [
    { k: "routes", v: "list" },
    { k: "border", v: "split" },
    { k: "glance", v: "cards" },
    { k: "sights", v: "scroll" },
    { k: "hotels", v: "cards" },
    { k: "cities", v: "chips" },
    { k: "airports", v: "row" },
    { k: "food", v: "cards" },
    { k: "weather", v: "strip" },
    { k: "vehicles", v: "rows" },
    { k: "faq", v: "cards" },
    { k: "related" },
    { k: "final", v: "navy" },
  ],
  schema: {
    name: "Saudi Arabia to Kuwait Taxi",
    areaServed: ["Kuwait", "Saudi Arabia"],
    airports: [{ name: "Kuwait International Airport", iataCode: "KWI" }],
  },
  updated: UPDATED,
};
