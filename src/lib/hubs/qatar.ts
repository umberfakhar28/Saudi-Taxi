import { quoteRow, routeRow } from "./common";
import type { HubPage } from "./types";

/**
 * Saudi Arabia → Qatar hub. Hero "DEPARTURE BOARD": the board lists the
 * same rows as the route grid, so its fares are the route pages' own.
 * Al-Ahsa and Al Khobar have no route page yet: quote rows, distances
 * from OpenStreetMap routing (26 Dec 2026), as are Doha → Salwa (~100 km)
 * and Salwa → Dammam (~242 km). Hotels and sights: the names checked for
 * the Riyadh → Doha page; Al Zubarah UNESCO-listed since 2013. Lusail
 * Stadium is left out: visitor access isn't confirmed. Climate: Qatar
 * Meteorology Department normals 1992–2021.
 */

const UPDATED = "26 December 2026";

const RUH = routeRow("riyadh-to-qatar-taxi-service", { to: "Doha" });

export const QATAR_HUB: HubPage = {
  key: "qatar",
  slug: "saudi-arabia-to-qatar-taxi-service",
  path: "/saudi-arabia-to-qatar-taxi-service",
  country: "Qatar",
  route: "Saudi Arabia to Qatar",
  title: "Saudi Arabia to Qatar Taxi | Salwa Border Car to Doha",
  meta: `GCC taxi from Riyadh, Dammam, Al-Ahsa or Khobar to Doha via the Salwa – Abu Samra border. One car, one driver, fares per car ${RUH.fare ?? "on WhatsApp"}.`,
  h1: "Saudi Arabia to Qatar Taxi",
  keywords: ["saudi to qatar by road", "gcc taxi service qatar to saudi", "doha to salwa border distance", "salwa to dammam distance", "riyadh to doha taxi"],
  ogImage: "/images/qatar-to-dammam/border-checkpoint-golden-hour.webp",
  ogAlt: "Road border checkpoint at golden hour on the way between Saudi Arabia and Qatar",
  crumb: "Saudi Arabia → Qatar",
  hero: {
    kind: "departureBoard",
    eyebrow: "Departures to Doha · Salwa – Abu Samra",
    sub: "Pick your city on the board: every row is a private car with driver to your address in Doha, Lusail or The Pearl.",
    images: [],
    facts: [
      { label: "Border", value: "Salwa – Abu Samra" },
      { label: "Doha to border", value: "~100 km" },
      { label: "Fare", value: "Per car" },
    ],
  },
  form: { from: "Riyadh", to: "Doha, Qatar" },
  glance: [
    { label: "Capital", value: "Doha", icon: "capital" },
    { label: "Airport", value: "Hamad International (DOH)", icon: "airport" },
    { label: "Border crossing", value: "Salwa (Saudi) – Abu Samra (Qatar)", icon: "border" },
    { label: "Drive time", value: "Riyadh 6.5 – 7.5 h · Dammam Airport 4.5 – 5.5 h, border included", icon: "clock" },
    { label: "Currency", value: "Qatari riyal (QAR)", icon: "currency" },
    { label: "Best time to visit", value: "November to March, average highs 23 – 30 °C", icon: "sun" },
  ],
  routes: {
    kicker: "Qatar routes",
    title: "Every Taxi Route from Saudi Arabia to Doha",
    lead: "Fares come from each route's own page and are per car, one way. Cities without a fixed fare are quoted on WhatsApp.",
    out: [
      RUH,
      routeRow("dammam-airport-to-qatar-taxi-service", { from: "Dammam Airport (DMM)", to: "Doha" }),
      quoteRow("Al-Ahsa (Hofuf)", "Doha", "~262 km", "~3 h driving, plus the border"),
      quoteRow("Al Khobar", "Doha", "~326 km", "~3 h 50 min driving, plus the border"),
    ],
    backTitle: "Coming back? Qatar to Saudi Arabia",
    backLead: "From your hotel or Hamad International Airport, across Abu Samra and Salwa.",
    back: [
      routeRow("qatar-to-riyadh-taxi-service", { from: "Doha" }),
      routeRow("qatar-to-dammam-taxi-service", { from: "Doha" }),
    ],
  },
  border: {
    title: "The Salwa – Abu Samra Crossing, Step by Step",
    lead: "The only land border between the two countries. Doha is about 100 km beyond it, and Dammam about 242 km on the Saudi side.",
    crossings: [
      {
        name: "Salwa – Abu Samra",
        saudi: "Salwa",
        other: "Abu Samra",
        line: "Used by every Saudi–Qatar road trip, from Riyadh, the Eastern Province or Al-Ahsa.",
        steps: [
          { title: "Salwa (Saudi exit)", text: "Passports are stamped out of Saudi Arabia and the car's papers are checked." },
          { title: "Between the posts", text: "A short drive across the line, in the same car." },
          { title: "Abu Samra (Qatar entry)", text: "Qatari passport control and customs, plus the car's entry formalities." },
          { title: "On to Doha", text: "About 100 km north to your address in Doha, Lusail or The Pearl." },
        ],
      },
    ],
    docs: [
      "Passport valid for 6+ months, or GCC national ID",
      "Qatar entry for each passenger (visa, visa waiver or GCC ID, depending on your passport)",
      "Saudi residents: a valid exit and re-entry visa",
      "Your hotel booking or the address in Qatar",
    ],
  },
  map: {
    title: "Map: Riyadh and the Eastern Province to Doha",
    lead: "Both roads meet near Al-Ahsa and run south-east to Salwa, then north up the Qatar peninsula.",
    view: "455 190 215 100",
    lines: [
      [[46.6753, 24.7136], [47.6, 24.97], [48.7, 25.24], [49.587, 25.38], [50.3, 25.0], [50.82, 24.74], [51.2, 24.95], [51.531, 25.2854]],
      [[50.1033, 26.4207], [49.9, 25.9], [49.587, 25.38]],
    ],
    pins: [
      { at: [46.6753, 24.7136], label: "Riyadh", kind: "city", dy: 6 },
      { at: [50.1033, 26.4207], label: "Dammam", kind: "city", dx: -4, anchor: "end" },
      { at: [49.587, 25.38], label: "Al-Ahsa", kind: "city", dx: -4, dy: -2, anchor: "end" },
      { at: [50.82, 24.74], label: "Salwa – Abu Samra", kind: "border", dy: 8, anchor: "middle" },
      { at: [51.531, 25.2854], label: "Doha", kind: "dest", dx: 4, anchor: "start" },
    ],
    stats: [
      { label: "Riyadh → Doha", value: "~580 km" },
      { label: "Salwa → Dammam", value: "~242 km" },
      { label: "Doha → Salwa border", value: "~100 km" },
    ],
    source: "Distances from our route pages and OpenStreetMap road routing, December 2026. Border time comes on top and varies.",
  },
  airportsTitle: "Hamad International Airport Pickups",
  airportsLead: "Flying out of Doha after the drive, or landing there and heading to Saudi Arabia? We use the airport as either end.",
  airports: [
    { name: "Hamad International Airport", code: "DOH", line: "Doha's airport, on the east side of the city.", fill: "Hamad International Airport (DOH), Doha" },
  ],
  hotelsTitle: "Doha Hotels on Our Drop-off List",
  hotelsLead: "Tap a hotel to put it in the form as your drop-off.",
  hotels: [
    { name: "Four Seasons Hotel Doha", line: "Waterfront hotel on the Corniche.", fill: "Four Seasons Hotel Doha, West Bay", tag: "West Bay" },
    { name: "Mandarin Oriental, Doha", line: "City hotel next to Souq Waqif.", fill: "Mandarin Oriental, Doha, Msheireb", tag: "Msheireb Downtown" },
    { name: "The Ritz-Carlton, Doha", line: "Waterfront hotel with its own marina.", fill: "The Ritz-Carlton, Doha, West Bay Lagoon", tag: "West Bay Lagoon" },
    { name: "Raffles Doha", line: "All-suite hotel in one of the Katara Towers.", fill: "Raffles Doha, Katara Towers, Lusail", tag: "Lusail" },
    { name: "Marsa Malaz Kempinski, The Pearl", line: "Resort on its own island at The Pearl.", fill: "Marsa Malaz Kempinski, The Pearl, Doha", tag: "The Pearl" },
  ],
  sightsTitle: "Sightseeing in Doha",
  sightsLead: "One line each; tap a place to make it your drop-off.",
  sights: [
    { name: "Museum of Islamic Art", line: "I. M. Pei's museum on its own promontory off the Corniche.", fill: "Museum of Islamic Art, Doha", icon: "museum" },
    { name: "Souq Waqif", line: "The rebuilt old market: spices, falcons and restaurants.", fill: "Souq Waqif, Doha", icon: "shopping" },
    { name: "Katara Cultural Village", line: "Amphitheatre, galleries and a beach between West Bay and The Pearl.", fill: "Katara Cultural Village, Doha", icon: "heritage" },
    { name: "The Pearl-Qatar", line: "Island district of marinas, cafés and shops.", fill: "The Pearl-Qatar, Doha", icon: "beach" },
    { name: "National Museum of Qatar", line: "The 'desert rose' building at the east end of the Corniche.", fill: "National Museum of Qatar, Doha", icon: "museum" },
    { name: "Doha Corniche", line: "Seven-kilometre bay walk facing the West Bay towers.", fill: "Doha Corniche", icon: "beach" },
    { name: "Aspire Park", line: "Large park with a lake, beside Aspire Zone.", fill: "Aspire Park, Doha", icon: "park" },
    { name: "Qatar National Library", line: "Open-plan library in Education City.", fill: "Qatar National Library, Education City", icon: "museum" },
    { name: "Al Zubarah Fort", line: "UNESCO-listed fort and old town on the north-west coast.", fill: "Al Zubarah Fort, Qatar", icon: "heritage" },
  ],
  cities: {
    title: "Other Cities and Day Trips in Qatar",
    lead: "We drive to any address in Qatar. Tap a place to set it as your drop-off.",
    groups: [
      {
        label: "Cities",
        items: [
          { name: "Lusail", line: "Qatar's new city: Lusail Boulevard and the marina.", fill: "Lusail, Qatar" },
          { name: "Al Wakrah", line: "Seafront town south of Doha with an old souq.", fill: "Al Wakrah, Qatar" },
          { name: "Al Rayyan", line: "West of Doha, home to Education City.", fill: "Al Rayyan, Qatar" },
          { name: "Al Khor", line: "Fishing town on the north-east coast.", fill: "Al Khor, Qatar" },
          { name: "Mesaieed", line: "Industrial port town in the south.", fill: "Mesaieed, Qatar" },
          { name: "Dukhan", line: "Oil town on the west coast.", fill: "Dukhan, Qatar" },
        ],
      },
      {
        label: "Day trips",
        items: [
          { name: "Inland Sea (Khor Al Adaid)", line: "Dunes meeting the sea; a 4x4 desert tour is needed, which we don't run.", fill: "Inland Sea tour meeting point, Mesaieed" },
          { name: "Purple Island", line: "Mangroves and a walkway near Al Khor.", fill: "Purple Island, Al Khor" },
          { name: "Al Thakhira Mangroves", line: "Mangrove lagoon north of Al Khor.", fill: "Al Thakhira Mangroves, Qatar" },
          { name: "Fuwairit Beach", line: "Quiet beach on the north-east coast.", fill: "Fuwairit Beach, Qatar" },
          { name: "Zekreet & Film City", line: "Rock formations and a film set on the west coast.", fill: "Film City, Zekreet, Qatar" },
        ],
      },
    ],
  },
  weather: {
    title: "Doha Weather by Month",
    lead: "Average daily highs through the year:",
    cities: [{ name: "Doha", highs: [23, 24, 28, 33, 39, 42, 42, 41, 39, 36, 30, 25] }],
    best: "Most comfortable: November to March.",
    source: "Approximate averages, °C. Source: Qatar Meteorology Department climate normals 1992–2021.",
  },
  food: {
    title: "What to Eat in Qatar",
    lead: "Souq Waqif is the easiest place to try them all.",
    items: [
      { name: "Machboos", line: "Spiced rice with lamb, chicken or fish.", icon: "rice" },
      { name: "Harees", line: "Slow-cooked wheat and meat, a Ramadan favourite.", icon: "soup" },
      { name: "Luqaimat", line: "Fried dough balls with date syrup.", icon: "sweet" },
      { name: "Saloona", line: "A light, spiced meat or vegetable stew.", icon: "soup" },
      { name: "Karak tea", line: "Strong sweet tea with milk and cardamom, sold everywhere.", icon: "coffee" },
    ],
  },
  vehiclesTitle: "Choose Your Car to Doha",
  vehiclesLead: "Every class makes the full trip; the fare depends on the car and your starting city.",
  faqTitle: "Saudi Arabia to Qatar by Road: FAQs",
  faqs: [
    { q: "How much is a taxi from Riyadh to Doha?", a: `It starts ${RUH.fare ?? "with a WhatsApp quote"} per car, one way.` },
    { q: "What is the Doha to Salwa border distance?", a: "About 100 km, roughly an hour and ten minutes by road." },
    { q: "What is the Salwa to Dammam distance?", a: "About 242 km, around 3 hours; see the [Doha to Dammam distance guide](/distance/doha-to-dammam)." },
    { q: "Which border do you use for Saudi to Qatar by road?", a: "Salwa on the Saudi side and Abu Samra on the Qatari side, the only land crossing." },
    { q: "Do you run a GCC taxi service from Qatar to Saudi?", a: "Yes, from Doha to [Riyadh](/qatar-to-riyadh-taxi-service) or [Dammam](/qatar-to-dammam-taxi-service), door to door." },
    { q: "Can you pick up from Al-Ahsa or Al Khobar?", a: "Yes, both are regular pickups; we quote the fare on WhatsApp." },
    { q: "Do I need a visa for Qatar?", a: "It depends on your passport; check current entry rules before you travel." },
  ],
  related: [
    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia → UAE", line: "Al Batha border to Dubai and Abu Dhabi" },
    { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia → Bahrain", line: "King Fahd Causeway to Manama" },
    { href: "/destinations/doha", label: "Doha city guide", line: "Transfers around Doha" },
    { href: "/destinations/the-pearl-qatar", label: "The Pearl-Qatar", line: "Island district" },
    { href: "/destinations/lusail", label: "Lusail", line: "Qatar's new city" },
    { href: "/distance/doha-to-riyadh", label: "Doha to Riyadh distance", line: "Road, time and border" },
    { href: "/blog/doha-travel-guide-from-riyadh", label: "Doha travel guide from Riyadh", line: "Plan the trip" },
    { href: "/border-crossing", label: "All border crossings", line: "Every GCC route we run" },
  ],
  final: { title: "Ready for Doha?", text: "Tell us your city, date and hotel on WhatsApp and we send the fare per car." },
  order: [
    { k: "routes", v: "table" },
    { k: "glance", v: "table" },
    { k: "border", v: "steps" },
    { k: "sights", v: "cards" },
    { k: "hotels", v: "chips" },
    { k: "cities", v: "columns" },
    { k: "map", v: "wide" },
    { k: "airports", v: "cards" },
    { k: "weather", v: "bars" },
    { k: "food", v: "list" },
    { k: "vehicles", v: "cards" },
    { k: "faq", v: "accordion" },
    { k: "related" },
    { k: "final", v: "gold" },
  ],
  schema: {
    name: "Saudi Arabia to Qatar Taxi",
    areaServed: ["Qatar", "Saudi Arabia"],
    airports: [{ name: "Hamad International Airport", iataCode: "DOH" }],
  },
  updated: UPDATED,
};
