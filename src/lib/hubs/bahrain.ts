import { routeRow } from "./common";
import type { HubPage } from "./types";

/**
 * Saudi Arabia → Bahrain hub. Hero "BRIDGE SPLIT". Route figures come
 * from the route pages (routeRow). Hotels: the names already checked for
 * the Bahrain → Dammam page (InterContinental Regency Bahrain and Hilton
 * Bahrain City Centre are the current names). Climate: NOAA 1991–2020
 * normals, Bahrain International Airport. Airport → Al Khobar distances:
 * OpenStreetMap routing, 26 Dec 2026.
 */

const UPDATED = "26 December 2026";

const DMM = routeRow("dammam-to-bahrain-taxi-service");
const RUH = routeRow("riyadh-to-bahrain-taxi-service");
const sar = (r: { fare: string | null }) => r.fare?.replace(/^from /, "") ?? "a WhatsApp quote";

export const BAHRAIN_HUB: HubPage = {
  key: "bahrain",
  slug: "saudi-arabia-to-bahrain-taxi-service",
  path: "/saudi-arabia-to-bahrain-taxi-service",
  country: "Bahrain",
  route: "Saudi Arabia to Bahrain",
  title: "Saudi Arabia to Bahrain Taxi | Causeway Car with Driver",
  meta: `Private car with driver from Dammam, Khobar, Jubail or Riyadh over King Fahd Causeway to Manama. Fares per car from ${sar(DMM)}. Book on WhatsApp.`,
  h1: "Saudi Arabia to Bahrain Taxi",
  keywords: ["bahrain to saudi taxi", "saudi to bahrain taxi", "king fahd causeway taxi", "taxi from bahrain to saudi arabia", "saudi to bahrain by road"],
  ogImage: "/images/king-fahd-causeway-saudi-bahrain-border-crossing.webp",
  ogAlt: "Aerial view of the King Fahd Causeway border island between Saudi Arabia and Bahrain",
  crumb: "Saudi Arabia → Bahrain",
  hero: {
    kind: "bridgeSplit",
    eyebrow: "Cross-border taxi · King Fahd Causeway",
    sub: "One car and one driver from your door in the Eastern Province or Riyadh to your hotel in Manama, Seef or Juffair.",
    images: [
      {
        src: "/images/king-fahd-causeway-saudi-bahrain-border-crossing.webp",
        w: 1000,
        h: 713,
        alt: "Aerial view of the King Fahd Causeway border island, where the Saudi and Bahraini posts stand",
        pos: "58% 50%",
      },
    ],
    facts: [
      { label: "Causeway", value: "~25 km" },
      { label: "From Dammam", value: "1 – 2 h" },
      { label: "Fare", value: "Per car" },
    ],
  },
  form: { from: "Dammam", to: "Manama, Bahrain" },
  glance: [
    { label: "Capital", value: "Manama", icon: "capital" },
    { label: "Airport", value: "Bahrain International (BAH), Muharraq", icon: "airport" },
    { label: "Border crossing", value: "King Fahd Causeway, ~25 km", icon: "border" },
    { label: "Drive time", value: "Dammam 1 – 2 h · Riyadh 4.5 – 5.5 h, causeway included", icon: "clock" },
    { label: "Currency", value: "Bahraini dinar (BHD)", icon: "currency" },
    { label: "Best time to visit", value: "November to March, average highs 21 – 26 °C", icon: "sun" },
  ],
  routes: {
    kicker: "Bahrain routes",
    title: "Taxi Routes from Saudi Arabia to Bahrain",
    lead: "Every Bahrain route we run, with the fare from that route's own page. Prices are per car, one way.",
    out: [
      DMM,
      routeRow("khobar-to-bahrain-taxi-service", { from: "Al Khobar" }),
      routeRow("dammam-airport-to-bahrain-taxi-service", { from: "Dammam Airport (DMM)" }),
      routeRow("jubail-to-bahrain-taxi-service"),
      RUH,
    ],
    backTitle: "Coming back? Bahrain to Saudi Arabia",
    backLead: "The same car service in reverse, from your hotel in Bahrain.",
    back: [
      routeRow("bahrain-to-dammam-taxi-service"),
      routeRow("bahrain-to-jubail-taxi-service"),
      routeRow("bahrain-to-riyadh-taxi-service"),
    ],
  },
  border: {
    title: "Crossing the King Fahd Causeway",
    lead: "Both border posts sit on one artificial island halfway across, so you clear Saudi exit and Bahrain entry within a few hundred metres. You stay in the car.",
    crossings: [
      {
        name: "King Fahd Causeway",
        saudi: "Saudi post (island)",
        other: "Bahrain post (island)",
        line: "The only road between the two countries, about 25 km from Al Khobar's shore to Bahrain.",
        steps: [
          { title: "Toll gate", text: "The driver pays the causeway toll; it is already in your fare." },
          { title: "Saudi exit", text: "Passports are stamped out of Saudi Arabia and the driver shows the car's papers." },
          { title: "Bahrain entry", text: "Bahraini passport control and customs, a short way along the same island." },
          { title: "Into Bahrain", text: "The last stretch of causeway, then the highway to Manama, Seef or Juffair." },
        ],
      },
    ],
    docs: [
      "Passport valid for 6+ months, or GCC national ID",
      "Bahrain entry for each passenger: a visa, eVisa or visa on arrival where your passport allows it",
      "Saudi residents: a valid exit and re-entry visa on your Iqama",
      "Your hotel name or address in Bahrain",
    ],
  },
  map: {
    title: "Route Map: Eastern Province to Manama",
    lead: "From Riyadh the road runs east on Highway 40 to the coast; from Dammam and Al Khobar it is a short drive to the causeway.",
    view: "448 150 190 135",
    lines: [
      [[46.6753, 24.7136], [47.6, 25.12], [48.7, 25.62], [49.67, 25.94], [50.08, 26.27], [50.25, 26.2], [50.333, 26.186], [50.586, 26.2285]],
      [[49.6225, 27.0174], [50.0, 26.62], [50.1033, 26.4207], [50.2083, 26.2172], [50.333, 26.186]],
    ],
    pins: [
      { at: [46.6753, 24.7136], label: "Riyadh", kind: "city", dy: 6 },
      { at: [49.6225, 27.0174], label: "Jubail", kind: "city", dx: -5, anchor: "end" },
      { at: [50.1033, 26.4207], label: "Dammam", kind: "city", dx: -5, anchor: "end" },
      { at: [50.2083, 26.2172], label: "Al Khobar", kind: "city", dx: -4, dy: 6, anchor: "end" },
      { at: [50.333, 26.186], label: "Causeway posts", kind: "border", dy: 9, anchor: "middle" },
      { at: [50.586, 26.2285], label: "Manama", kind: "dest", dy: -6, anchor: "middle" },
    ],
    stats: [
      { label: "Dammam → Manama", value: "~65 km, 1 – 2 h" },
      { label: "Riyadh → Manama", value: "~470 km, 4.5 – 5.5 h" },
      { label: "Causeway", value: "~25 km" },
    ],
    source: "Distances and times from our route pages (OpenStreetMap road routing); the causeway adds border time, which varies.",
  },
  airportsTitle: "Airports for Your Pickup or Drop-off",
  airportsLead: "We meet you at arrivals or drop you at departures on either side of the causeway.",
  airports: [
    { name: "Bahrain International Airport", code: "BAH", line: "On Muharraq island, about 50 km from Al Khobar by road plus the causeway.", fill: "Bahrain International Airport (BAH)" },
    { name: "King Fahd International Airport", code: "DMM", line: "Dammam's airport, about 60 km from Al Khobar with no border on the way.", fill: "King Fahd International Airport (DMM), Dammam" },
  ],
  hotelsTitle: "Hotels in Bahrain We Drive To",
  hotelsLead: "Tap a hotel to set it as your drop-off; the form fills in and you can send it on WhatsApp.",
  hotels: [
    { name: "Four Seasons Hotel Bahrain Bay", line: "On its own island in Bahrain Bay, Manama.", fill: "Four Seasons Hotel Bahrain Bay, Manama", tag: "Bahrain Bay" },
    { name: "The Ritz-Carlton, Bahrain", line: "Beach resort in Seef.", fill: "The Ritz-Carlton, Bahrain", tag: "Seef" },
    { name: "Conrad Bahrain Financial Harbour", line: "Tower hotel by the Financial Harbour.", fill: "Conrad Bahrain Financial Harbour, Manama", tag: "Manama" },
    { name: "InterContinental Regency Bahrain", line: "City hotel in central Manama.", fill: "InterContinental Regency Bahrain, Manama", tag: "Manama" },
    { name: "Hilton Bahrain City Centre", line: "Business hotel in Seef.", fill: "Hilton Bahrain City Centre, Seef", tag: "Seef" },
    { name: "Sofitel Bahrain Zallaq Thalassa", line: "Beach and spa resort on the west coast.", fill: "Sofitel Bahrain Zallaq Thalassa", tag: "Zallaq" },
    { name: "Raffles Al Areen Palace", line: "All-villa resort in the south, near Al Areen.", fill: "Raffles Al Areen Palace, Bahrain", tag: "Al Areen" },
  ],
  sightsTitle: "Places to Visit in Bahrain",
  sightsLead: "Tap any place to make it your drop-off.",
  sights: [
    { name: "Bahrain Fort (Qal'at al-Bahrain)", line: "UNESCO-listed fort and dig site on the north coast.", fill: "Bahrain Fort (Qal'at al-Bahrain)", icon: "heritage" },
    { name: "Bahrain National Museum", line: "The country's history from Dilmun onwards, by the sea in Manama.", fill: "Bahrain National Museum, Manama", icon: "museum" },
    { name: "Bab Al Bahrain & Manama Souq", line: "The old gateway and the market lanes behind it.", fill: "Bab Al Bahrain, Manama", icon: "shopping" },
    { name: "Al Fateh Grand Mosque", line: "One of the largest mosques in the region; visitors welcome outside prayer times.", fill: "Al Fateh Grand Mosque, Juffair", icon: "mosque" },
    { name: "Bahrain Bay", line: "Waterfront promenade and towers near the Four Seasons.", fill: "Bahrain Bay, Manama", icon: "beach" },
    { name: "The Avenues Bahrain", line: "Seafront mall on the Bahrain Bay shore.", fill: "The Avenues Bahrain, Manama", icon: "shopping" },
    { name: "Amwaj Islands", line: "Man-made islands of marinas, cafés and beaches in Muharraq.", fill: "Amwaj Islands, Bahrain", icon: "beach" },
    { name: "Tree of Life", line: "A lone mesquite tree in the southern desert, centuries old.", fill: "Tree of Life, Bahrain", icon: "park" },
    { name: "Al Areen Wildlife Park", line: "Reserve for Arabian oryx and desert animals in the south.", fill: "Al Areen Wildlife Park, Bahrain", icon: "park" },
    { name: "Bahrain International Circuit", line: "The Sakhir Formula 1 circuit, with events through the year.", fill: "Bahrain International Circuit, Sakhir", icon: "road" },
  ],
  cities: {
    title: "Areas We Cover in Bahrain",
    lead: "Choose the area for your drop-off; we take you to the exact address.",
    groups: [
      {
        label: "Areas",
        items: [
          { name: "Manama", line: "The capital: souq, Bahrain Bay and the Financial Harbour.", fill: "Manama, Bahrain" },
          { name: "Seef", line: "Malls and hotels on the north-west shore.", fill: "Seef, Bahrain" },
          { name: "Juffair", line: "Restaurants and apartment hotels near the Grand Mosque.", fill: "Juffair, Bahrain" },
          { name: "Amwaj", line: "Island community with marinas and beach clubs.", fill: "Amwaj Islands, Bahrain" },
          { name: "Muharraq", line: "The old pearling town and the airport.", fill: "Muharraq, Bahrain" },
        ],
      },
    ],
  },
  weather: {
    title: "Weather in Bahrain and the Best Time to Go",
    lead: "The causeway is open all year; winter is the comfortable season for sightseeing.",
    cities: [{ name: "Manama", highs: [21, 22, 26, 31, 36, 39, 40, 40, 38, 34, 28, 23] }],
    best: "Best months: November to March.",
    source: "Approximate average daily highs, °C. Source: NOAA climate normals 1991–2020, Bahrain International Airport.",
    seasons: [
      { name: "Cool season", months: "Dec – Feb", text: "Highs around 21 – 23 °C. Ideal for the souq, the fort and the beaches." },
      { name: "Warm spring", months: "Mar – Apr", text: "Highs from 26 to 31 °C. Good for weekends, with warm afternoons." },
      { name: "Hot summer", months: "May – Sep", text: "Highs of 36 – 40 °C. Plan indoor visits; the car is air-conditioned." },
      { name: "Autumn", months: "Oct – Nov", text: "Highs fall from 34 to 28 °C as the heat eases." },
    ],
  },
  food: {
    title: "Bahraini Food to Try",
    lead: "Ask your driver to stop at a local restaurant on the way in.",
    items: [
      { name: "Machboos", line: "Spiced rice with chicken, lamb or fish, the national dish.", icon: "rice" },
      { name: "Muhammar", line: "Sweet rice cooked with dates or sugar, served with fish.", icon: "rice" },
      { name: "Halwa Bahraini", line: "A soft, saffron and rosewater sweet sold in the souq.", icon: "sweet" },
      { name: "Balaleet", line: "Sweet vermicelli topped with an omelette, often for breakfast.", icon: "sweet" },
    ],
  },
  vehiclesTitle: "Cars for the Causeway",
  vehiclesLead: "Choose the size you need; we send the price on WhatsApp for your exact route.",
  weekend: {
    kicker: "Weekend in Bahrain from Saudi",
    title: "How to Plan a Weekend in Bahrain from Saudi Arabia",
    lead: "Bahrain is close enough for a two-night break from the Eastern Province. One plan, with the same driver both ways:",
    days: [
      { day: "Thursday evening", plan: "Leave after work and check in at Seef, Juffair or Bahrain Bay. Thursday and Friday evenings are the busiest at the causeway." },
      { day: "Friday", plan: "Bahrain Fort in the morning, the National Museum, then Bab Al Bahrain and the souq." },
      { day: "Saturday", plan: "Al Fateh Grand Mosque outside prayer times, lunch at The Avenues or Bahrain Bay, then the drive home." },
    ],
    tips: [
      "Book the return when you book the trip out, so the car is waiting.",
      "Allow extra time for the causeway queue in both directions.",
      "Read our [weekend in Bahrain guide](/blog/bahrain-weekend-trip-from-saudi-arabia) for more ideas.",
    ],
  },
  flyDrive: {
    title: "Fly into Bahrain Instead of Dammam?",
    lead: "Some travellers to the Eastern Province compare flights into Bahrain (BAH) with Dammam (DMM). The practical differences:",
    rows: [
      { label: "To Al Khobar by road", fly: "About 50 km, plus the causeway border", drive: "About 60 km, no border" },
      { label: "Entry needed", fly: "Bahrain entry, then Saudi entry at the causeway", drive: "Saudi entry only" },
      { label: "Border time", fly: "Varies with the day and hour", drive: "None" },
      { label: "Fares and timings", fly: "Compare for your dates", drive: "Compare for your dates" },
    ],
    verdict: "If you only need the Eastern Province, Dammam is simpler. Bahrain can suit you when its flights fit better or you want a night there; we can meet you at BAH either way.",
  },
  faqTitle: "Saudi Arabia to Bahrain: Questions",
  faqs: [
    { q: "How much is a taxi from Saudi Arabia to Bahrain?", a: `Dammam to Bahrain starts ${DMM.fare} and Riyadh ${RUH.fare} per car; other routes are quoted on WhatsApp.` },
    { q: "How many hours from Bahrain to Saudi Arabia by road?", a: "Manama to Dammam takes 1 – 2 hours with the causeway; Riyadh takes 4.5 – 5.5 hours." },
    { q: "What is the distance from Saudi to Bahrain by road?", a: "About 65 km from Dammam and 470 km from Riyadh; see the [Bahrain to Dammam distance guide](/distance/bahrain-to-dammam)." },
    { q: "Is it better to drive across the causeway or fly?", a: "For Dammam or Al Khobar the drive is the practical choice; for Riyadh, weigh 4.5 – 5.5 hours door to door against flight and airport time." },
    { q: "Do I change cars at the border?", a: "No, the same car and driver take you across the causeway to your door." },
    { q: "Can you pick me up in Bahrain for the trip back?", a: "Yes, from any hotel, home or Bahrain International Airport." },
    { q: "What do I need to cross?", a: "A valid passport or GCC ID and Bahrain entry; check current entry rules before you travel." },
  ],
  related: [
    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia → Qatar", line: "Salwa border to Doha" },
    { href: "/saudi-arabia-to-kuwait-taxi-service", label: "Saudi Arabia → Kuwait", line: "Al Khafji border to Kuwait City" },
    { href: "/destinations/manama", label: "Manama city guide", line: "Transfers around Bahrain" },
    { href: "/distance/bahrain-to-riyadh", label: "Bahrain to Riyadh distance", line: "Road, time and stops" },
    { href: "/distance/bahrain-to-jubail", label: "Bahrain to Jubail distance", line: "Causeway and onward road" },
    { href: "/guides/bahrain-saudi-commuter-guide", label: "Bahrain–Saudi commuter guide", line: "For regular crossings" },
    { href: "/blog/bahrain-to-dammam-travel-options", label: "Bahrain to Dammam travel options", line: "Taxi, bus or car" },
    { href: "/border-crossing", label: "All border crossings", line: "Every GCC route we run" },
  ],
  final: { title: "Book Your Car to Bahrain", text: "Send your pickup, date and hotel on WhatsApp; we reply with the price per car." },
  order: [
    { k: "glance", v: "strip" },
    { k: "routes", v: "cards" },
    { k: "border", v: "timeline" },
    { k: "weekend" },
    { k: "map", v: "side" },
    { k: "hotels", v: "list" },
    { k: "sights", v: "numbered" },
    { k: "flyDrive" },
    { k: "airports", v: "row" },
    { k: "cities", v: "chips" },
    { k: "food", v: "row" },
    { k: "weather", v: "seasons" },
    { k: "vehicles", v: "rows" },
    { k: "faq", v: "split" },
    { k: "related" },
    { k: "final", v: "navy" },
  ],
  schema: {
    name: "Saudi Arabia to Bahrain Taxi",
    areaServed: ["Bahrain", "Saudi Arabia"],
    airports: [
      { name: "Bahrain International Airport", iataCode: "BAH" },
      { name: "King Fahd International Airport", iataCode: "DMM" },
    ],
  },
  updated: UPDATED,
};

