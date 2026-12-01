export type AirportCode = "JED" | "MED" | "DMM" | "RUH" | "AHB" | "TIF" | "TUU" | "YNB" | "ULH";

export interface AirportRoute {
  id: string;
  airportCode: AirportCode;
  from: string;
  to: string;
  time: string;
  distance: string;
  vehicles: Array<"sedan" | "suv" | "van" | "luxury">;
  /** Link to an existing dedicated route/tour page, if one exists. */
  href?: string;
}

export const AIRPORT_ROUTES: AirportRoute[] = [
  // Jeddah — King Abdulaziz International (JED)
  { id: "jed-makkah", airportCode: "JED", from: "Jeddah Airport (JED)", to: "Makkah Hotels", time: "~1.5 hrs", distance: "~80 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/jeddah-to-makkah-taxi-service" },
  { id: "jed-madinah", airportCode: "JED", from: "Jeddah Airport (JED)", to: "Madinah Hotels", time: "~4.5 hrs", distance: "~420 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/jeddah-airport-to-madinah-taxi-service" },
  { id: "jed-city", airportCode: "JED", from: "Jeddah Airport (JED)", to: "Jeddah City Hotels", time: "~30 min", distance: "~20 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/jeddah-city-tour-services-in-saudi-arabia" },
  { id: "jed-taif", airportCode: "JED", from: "Jeddah Airport (JED)", to: "Taif", time: "~2.5-3 hrs", distance: "~180 km", vehicles: ["sedan", "suv", "van"], href: "/taif-airport-taxi-service" },

  // Madinah — Prince Mohammad Bin Abdulaziz (MED)
  // Haram: 17.8 km by road (OSRM, 1 Dec 2026); it used to say ~15 km.
  { id: "med-madinah", airportCode: "MED", from: "Madinah Airport (MED)", to: "Madinah Hotels", time: "20–30 min", distance: "~18 km", vehicles: ["sedan", "suv", "van", "luxury"] },
  { id: "med-makkah", airportCode: "MED", from: "Madinah Airport (MED)", to: "Makkah Hotels", time: "4–5 hrs", distance: "~450 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/madinah-to-makkah-taxi-service" },
  { id: "med-jed", airportCode: "MED", from: "Madinah Airport (MED)", to: "Jeddah Airport (KAIA)", time: "~4.5 hrs", distance: "~420 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/madinah-to-jeddah-airport-taxi-service" },

  // Dammam — King Fahd International (DMM)
  { id: "dmm-bahrain", airportCode: "DMM", from: "Dammam Airport (DMM)", to: "Bahrain (King Fahd Causeway)", time: "~1.5–2.5 hrs", distance: "~100 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/dammam-airport-to-bahrain-taxi-service" },
  { id: "dmm-khobar", airportCode: "DMM", from: "Dammam Airport (DMM)", to: "Khobar / Dhahran", time: "~30–40 min", distance: "~30 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/dammam-airport-taxi-service" },
  { id: "dmm-riyadh", airportCode: "DMM", from: "Dammam Airport (DMM)", to: "Riyadh", time: "~3.5–4.5 hrs", distance: "~400 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/dammam-airport-to-riyadh-taxi-service" },
  { id: "dmm-qatar", airportCode: "DMM", from: "Dammam Airport (DMM)", to: "Qatar (Salwa Border)", time: "~2.5-3 hrs", distance: "~230 km", vehicles: ["sedan", "suv", "van"], href: "/dammam-airport-to-qatar-taxi-service" },

  // Riyadh — King Khalid International (RUH)
  { id: "ruh-city", airportCode: "RUH", from: "Riyadh Airport (RUH)", to: "Riyadh City Hotels", time: "~35–50 min", distance: "~35 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/riyadh" },
  { id: "ruh-makkah", airportCode: "RUH", from: "Riyadh Airport (RUH)", to: "Makkah Hotels", time: "~9–10 hrs", distance: "~870 km", vehicles: ["suv", "van", "luxury"], href: "/riyadh-to-makkah-taxi-service" },
  { id: "ruh-dammam", airportCode: "RUH", from: "Riyadh Airport (RUH)", to: "Dammam", time: "~3.5-4.5 hrs", distance: "~400 km", vehicles: ["sedan", "suv", "van"], href: "/riyadh-to-dammam-airport-taxi-service" },
  // Cross-border: the Riyadh route pages' own figures (from the city).
  { id: "ruh-bahrain", airportCode: "RUH", from: "Riyadh Airport (RUH)", to: "Bahrain", time: "4.5–5.5 hrs", distance: "~470 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/riyadh-to-bahrain-taxi-service" },
  { id: "ruh-qatar", airportCode: "RUH", from: "Riyadh Airport (RUH)", to: "Qatar (Doha)", time: "6.5–7.5 hrs", distance: "~580 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/riyadh-to-qatar-taxi-service" },
  { id: "ruh-kuwait", airportCode: "RUH", from: "Riyadh Airport (RUH)", to: "Kuwait", time: "~7 h 40 min + border", distance: "~648 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/riyadh-to-kuwait-taxi-service" },
  { id: "ruh-dubai", airportCode: "RUH", from: "Riyadh Airport (RUH)", to: "Dubai", time: "11–12.5 hrs", distance: "~1,000 km", vehicles: ["suv", "van", "luxury"], href: "/riyadh-to-dubai-taxi-service" },

  // Abha — Abha International Airport (AHB)
  { id: "ahb-city", airportCode: "AHB", from: "Abha Airport (AHB)", to: "Abha City Centre", time: "~25-35 min", distance: "~20 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/abha" },
  { id: "ahb-khamis", airportCode: "AHB", from: "Abha Airport (AHB)", to: "Khamis Mushait", time: "~25-30 min", distance: "~25 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/khamis-mushait" },
  { id: "ahb-souda", airportCode: "AHB", from: "Abha Airport (AHB)", to: "Al Souda", time: "~45 min", distance: "~35 km", vehicles: ["sedan", "suv", "van"] },

  // Taif — Taif Regional Airport (TIF)
  { id: "tif-makkah", airportCode: "TIF", from: "Taif Airport (TIF)", to: "Makkah Hotels", time: "~1.5 hrs", distance: "~90 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/makkah" },
  { id: "tif-city", airportCode: "TIF", from: "Taif Airport (TIF)", to: "Taif City Centre", time: "~20 min", distance: "~20 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/taif" },
  { id: "tif-alshafa", airportCode: "TIF", from: "Taif Airport (TIF)", to: "Al Shafa / Al Hada", time: "~45 min", distance: "~35 km", vehicles: ["sedan", "suv", "van"] },

  // Tabuk — Tabuk Regional Airport (TUU) — W7 P1
  { id: "tuu-city", airportCode: "TUU", from: "Tabuk Airport (TUU)", to: "Tabuk City", time: "~15–20 min", distance: "~8 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/tabuk" },
  { id: "tuu-neom", airportCode: "TUU", from: "Tabuk Airport (TUU)", to: "NEOM / Haql", time: "~2.5 hrs", distance: "~230 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/neom" },
  { id: "tuu-wadidisah", airportCode: "TUU", from: "Tabuk Airport (TUU)", to: "Wadi Disah Canyon", time: "~2 hrs", distance: "~90 km", vehicles: ["suv", "van"] },
  { id: "tuu-alula", airportCode: "TUU", from: "Tabuk Airport (TUU)", to: "AlUla", time: "~4 hrs", distance: "~360 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/alula" },

  // Yanbu — Yanbu Airport (YNB) — W7 P1
  { id: "ynb-city", airportCode: "YNB", from: "Yanbu Airport (YNB)", to: "Yanbu City / Industrial City", time: "~15–20 min", distance: "~10 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/yanbu" },
  { id: "ynb-madinah", airportCode: "YNB", from: "Yanbu Airport (YNB)", to: "Madinah", time: "~2.5 hrs", distance: "~230 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/madinah" },
  { id: "ynb-jeddah", airportCode: "YNB", from: "Yanbu Airport (YNB)", to: "Jeddah", time: "~4 hrs", distance: "~340 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/jeddah" },

  // AlUla — AlUla Regional Airport (ULH) — W7 P1
  { id: "ulh-city", airportCode: "ULH", from: "AlUla Airport (ULH)", to: "AlUla Old Town / Banyan Tree", time: "~20–25 min", distance: "~18 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/alula" },
  { id: "ulh-hegra", airportCode: "ULH", from: "AlUla Airport (ULH)", to: "Hegra (Madain Saleh)", time: "~25 min", distance: "~20 km", vehicles: ["sedan", "suv", "van", "luxury"] },
  { id: "ulh-tabuk", airportCode: "ULH", from: "AlUla Airport (ULH)", to: "Tabuk", time: "~4 hrs", distance: "~360 km", vehicles: ["sedan", "suv", "van", "luxury"], href: "/services/tabuk" },
];

/** One meeting-point/terminal entry for the airport page's terminal guide (§7). */
export interface AirportTerminal {
  name: string;
  type: string;
  /** Which carriers/routes use this terminal. Optional on purpose: airline-to-
   * terminal allocations change (RUH reshuffled its in Feb 2026) and a wrong
   * one sends a passenger to the wrong building. Omit it rather than state an
   * allocation we haven't verified against the airport's own published list —
   * AirportPage.tsx drops the line entirely when it's absent. */
  flights?: string;
  meeting: string;
  facilities: string[];
}

export interface AirportPageInfo {
  code: AirportCode;
  name: string;
  fullName: string;
  city: string;
  /** JED, RUH, MED, DMM get the "Major Hub" badge — everyone else doesn't. */
  isMajorHub: boolean;
  distanceFromCity: string;
  annualPassengers?: string;
  heroImage: string;
  intro: string;
  /** This airport's own page — a literal field (not a derived lookup) so the
   * link-graph crawler can see it, and so adding an airport is a one-line
   * data change rather than also touching a routing helper. */
  pageHref: string;
  relatedLinks: { href: string; label: string }[];
  /**
   * Per-terminal meeting-point breakdown (Airport Page Spec §7). Omit (or
   * leave empty) for a single-terminal airport — AirportPage.tsx then
   * renders a short single pickup-point section instead of the 3-up grid,
   * controlled by this flag rather than by a separate template.
   */
  terminals?: AirportTerminal[];
  /** Real, existing pages only — never a slug that doesn't resolve. */
  relatedServices: { href: string; label: string }[];
  /** Dedicated /guides/* terminal-map page, where one exists (JED, RUH only). */
  guidePageHref?: string;

  // --- Phase 3 Airport Template additions (standardization pass) — all
  // optional so every field degrades gracefully instead of forcing a
  // section onto an airport where it doesn't genuinely apply. ---
  /** Hotel districts genuinely reachable from this airport — district-level,
   * not named-property partnership claims that can't be verified. */
  hotelZones?: { name: string; note: string }[];
  /** Present only where corporate/business travel is a genuine use case for
   * this airport — omitted entirely elsewhere rather than padded in. */
  businessInfo?: { intro: string; areas: { name: string; note: string }[] };
  /** Present only where Umrah/Ziyarat travel is genuinely relevant to this
   * airport (JED, MED) — links to the dedicated service pages instead of
   * duplicating their content here. */
  religiousTravel?: { intro: string; links: { href: string; label: string }[] };
  /** 2-3 practical, non-invented travel considerations specific to this
   * airport (terminal quirks, luggage/family notes, peak periods, etc.). */
  practicalInfo?: { title: string; note: string }[];
  /** 1-2 genuine, airport-specific reviews. Omitted entirely rather than
   * padded with a generic quote. */
  reviews?: { name: string; origin: string; text: string }[];
  /** Editorial freshness stamp for terminal/procedure information — only
   * ever set when this content has actually just been reviewed. */
  lastReviewed?: string;

  // --- Phase 8 Airport standardization pass — cross-links into the Tour and
  // Destination families that didn't exist when this file was first written. ---
  /** Real /taif-ziyarat-taxi-service-style Tour family pages reachable from
   * this airport — only set where a genuine match exists (JED, TIF, ULH). */
  tourLinks?: { href: string; label: string }[];
  /** Slugs into DESTINATIONS (@/lib/destinationData) — only set where this
   * airport genuinely serves as the entry point for cross-border travel to
   * that destination (currently DMM → Bahrain/Qatar via the causeway and
   * Salwa border). */
  relatedDestinationSlugs?: string[];

  // --- GSC Part 2 (Dec 2026): unique, airport-specific content. The nine
  // airport pages shared 41–57% of their text (5-word shingles), mostly
  // template copy. Each field below replaces a generic block when set. ---
  /** Measured road distances to local landmarks (OSRM, 1 Dec 2026; times are
   * the free-flow figure rounded up to a range). Shown above the intercity
   * rows of AIRPORT_ROUTES in one table. `replaces` hides that route row. */
  localDistances?: { place: string; km: string; time: string; href?: string; replaces?: string }[];
  /** Paragraphs about arriving at this airport; replaces the generic text. */
  arrivalGuide?: string[];
  /** This airport's own arrival walkthrough; replaces the generic 4 steps. */
  arrivalSteps?: { label: string; text: string }[];
  /** Drop-off rules at the main destinations from this airport. */
  dropOffs?: { name: string; note: string }[];
  /** Replaces the generic traffic footnote under the distance table. */
  trafficNote?: string;
}

export const AIRPORTS: AirportPageInfo[] = [
  {
    code: "JED",
    name: "Jeddah Airport",
    fullName: "King Abdulaziz International Airport",
    city: "Jeddah",
    isMajorHub: true,
    distanceFromCity: "19 km north of Jeddah city centre",
    annualPassengers: "40+ million passengers a year",
    heroImage: "/images/airport-terminal.jpg",
    intro: "Saudi Arabia's main gateway for Umrah pilgrims and international arrivals, with meet-and-greet pickup from all three terminals.",
    pageHref: "/jeddah-airport-taxi-service",
    localDistances: [
      { place: "Haramain railway station (airport)", km: "3 km", time: "~10 min" },
      { place: "Mall of Arabia", km: "11 km", time: "15–25 min" },
      { place: "Red Sea Mall and North Corniche", km: "20 km", time: "25–35 min" },
      { place: "Obhur", km: "25 km", time: "30–40 min" },
      { place: "Al-Balad (historic Jeddah)", km: "25 km", time: "30–45 min" },
      { place: "Central Corniche (King Fahd's Fountain)", km: "27 km", time: "35–50 min" },
      { place: "King Abdullah Economic City (KAEC)", km: "100 km", time: "75–90 min" },
    ],
    arrivalGuide: [
      "King Abdulaziz International is three separate arrival points: Terminal 1, the new Terminal 4, and the halls of the Hajj and Umrah Terminal. They are a drive apart, not a walk, so the terminal printed on your ticket matters more here than at any other Saudi airport. Send it with your flight number.",
      "Most passengers do not stop in Jeddah at all and continue straight to Makkah, about 80 km away. If you are flying in for Umrah, your flight crosses the Miqat before landing, so pilgrims normally enter Ihram before or during the flight; the driver can still stop for prayer on the way.",
      "Jeddah itself runs along the coast. From Terminal 1, the hotels in the north (Obhur, the North Corniche) are 20–30 minutes away, while Al-Balad and the central Corniche are 30–45 minutes south through city traffic.",
      "The Haramain High Speed Railway has its own airport station, about 3 km by road from Terminal 1. The train suits light travellers; with heavy bags, children or a group, a car goes door to door with no transfer at either end.",
    ],
    arrivalSteps: [
      { label: "Check your terminal", text: "Your ticket shows Terminal 1, Terminal 4 or a Hajj and Umrah hall code such as B3. Send it with your flight number." },
      { label: "Passport control", text: "At peak Umrah times passport control and baggage claim can take a while. We follow the flight, and the 60 free minutes start when you land." },
      { label: "Meet at your terminal", text: "Your driver waits at your terminal's arrivals exit with a name board. In the Hajj and Umrah halls, keep your phone on for a WhatsApp message." },
      { label: "Makkah or the city", text: "Straight on to your Makkah hotel, or into Jeddah: the north is closest, Al-Balad and the old Corniche are further south." },
    ],
    dropOffs: [
      { name: "Makkah hotels near the Haram", note: "Traffic around the Haram is controlled. On busy days the driver stops at the nearest permitted point and helps with the bags." },
      { name: "Al-Balad", note: "The historic lanes are narrow and partly pedestrian. Drop-off is at the edge of the district, as close to your hotel as cars may go." },
      { name: "Corniche and Obhur hotels", note: "Waterfront hotels have their own entrances. Drop-off is at the door." },
      { name: "Haramain station at the airport", note: "A short hop from the terminals for travellers taking the train on to Makkah or Madinah." },
    ],
    trafficNote: "Times are for normal traffic. Jeddah's evening rush and the road to Makkah are slowest in Ramadan and the weeks around Hajj.",
    relatedLinks: [
      { href: "/umrah-transport-package", label: "Umrah Transport Package" },
      { href: "/jeddah-city-tour-services-in-saudi-arabia", label: "Jeddah City Tour" },
      { href: "/jeddah-to-makkah-taxi-service", label: "Jeddah to Makkah Taxi" },
      { href: "/guides/rent-a-car-vs-private-driver", label: "Airport Taxi vs Private Transfer" },
    ],
    terminals: [
      {
        // Jeddah terminals updated 20 Nov 2026: Terminal 4 (the rebuilt South
        // Terminal) opened in stages from 27 Sep 2026, and North Terminal
        // flights moved to T4 and the Hajj and Umrah halls from 17 Oct 2026.
        // Airlines are still moving, so no airline lists.
        name: "Terminal 1",
        type: "Main Terminal",
        flights: "The main terminal, used by most domestic and international airlines. Confirm your terminal with your airline.",
        meeting: "Exit through Gates 5–6 into the arrival hall. Your driver waits at the designated meeting area with a name board.",
        facilities: ["Immigration and customs", "Baggage claim carousels 1–8", "Currency exchange", "SIM card vendors (STC, Mobily, Zain)", "Prayer facilities"],
      },
      {
        name: "Hajj and Umrah Terminal",
        type: "Hajj, Umrah and Other Flights",
        flights: "A separate complex of halls (codes such as B3) for Hajj and Umrah flights and some regular flights. Send the hall code on your ticket with your flight number.",
        meeting: "Your driver waits at your hall's arrivals exit with a name board. The halls are large, so keep your phone on for a WhatsApp message.",
        facilities: ["Dedicated Hajj immigration counters", "Group coordination for large parties", "Luggage assistance", "Direct transport on to Makkah or Madinah"],
      },
      {
        name: "Terminal 4",
        type: "New Terminal (2026)",
        flights: "The rebuilt former South Terminal, open in stages since 27 September 2026. Airlines are moving here in phases.",
        meeting: "After baggage claim, walk out through arrivals — your driver waits at the exit with a name board.",
        facilities: ["Baggage claim", "Arrivals hall", "Ground transport pickup"],
      },
    ],
    relatedServices: [
      { href: "/airport-transfer-for-umrah", label: "Airport Transfer for Umrah" },
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
      { href: "/umrah-transport-package", label: "Umrah Transport Package" },
    ],
    guidePageHref: "/guides/king-abdulaziz-airport",
    lastReviewed: "August 2026",
    tourLinks: [
      { href: "/jeddah-city-tour-services-in-saudi-arabia", label: "Jeddah City Tour" },
    ],
    hotelZones: [
      { name: "Corniche waterfront hotels", note: "Sea-view hotels along the Red Sea promenade, a straightforward transfer from any of the three terminals." },
      { name: "North Jeddah hotel corridor", note: "Newer international hotel brands near Red Sea Mall, popular with business and transit travelers." },
      { name: "Al-Balad guesthouses", note: "Smaller heritage-district stays for travelers exploring the historic old town before continuing on." },
    ],
    religiousTravel: {
      intro: "For most pilgrims, KAIA is only a stop on the way to Makkah or Madinah rather than a destination in itself — we run this connection daily, including overnight arrivals timed around long-haul flight schedules, with Ihram-friendly vehicles and drivers who understand pilgrim etiquette.",
      links: [
        { href: "/umrah-transport-package", label: "Umrah Transport Package" },
        { href: "/jeddah-to-makkah-taxi-service", label: "Jeddah Airport to Makkah Taxi" },
        { href: "/jeddah-airport-to-madinah-taxi-service", label: "Jeddah Airport to Madinah Taxi" },
        { href: "/guides/umrah-transportation", label: "Umrah Transportation Guide" },
      ],
    },
    practicalInfo: [
      { title: "Confirm your terminal", note: "KAIA has three distinct terminals with different meeting points — tell us your flight number so your driver waits at the right one." },
      { title: "Terminals are changing", note: "Terminal 4 opened in September 2026 and airlines are moving in phases. Confirm your terminal with your airline, and send us your flight number." },
      { title: "Ramadan and Hajj congestion", note: "Roads toward Makkah get noticeably heavier during Ramadan evenings and the weeks before Hajj — build in extra time." },
    ],
    reviews: [],
  },
  {
    code: "MED",
    name: "Madinah Airport",
    fullName: "Prince Mohammad Bin Abdulaziz International Airport",
    city: "Madinah",
    isMajorHub: true,
    distanceFromCity: "about 18 km by road from the Prophet's Mosque",
    heroImage: "/images/airport-terminal.jpg",
    intro: "The closest airport to the Prophet's Mosque, minutes from Madinah's hotel district — ideal for Umrah and Ziyarat arrivals.",
    pageHref: "/madina-airport-taxi-service",
    localDistances: [
      { place: "Prophet's Mosque (central hotel belt)", km: "18 km", time: "20–30 min", replaces: "med-madinah" },
      { place: "Mount Uhud and Sayyid al-Shuhada Mosque", km: "14 km", time: "15–25 min" },
      { place: "Haramain railway station (Madinah)", km: "15 km", time: "25–30 min" },
      { place: "Masjid al-Qiblatayn", km: "18 km", time: "20–30 min" },
      { place: "Seven Mosques (Masjid al-Fath)", km: "18 km", time: "20–30 min" },
      { place: "Quba Mosque", km: "25 km", time: "25–35 min" },
      { place: "Miqat at Dhul Hulaifa (Abyar Ali)", km: "29 km", time: "30–40 min" },
    ],
    arrivalGuide: [
      "Prince Mohammad Bin Abdulaziz International is the airport for the Prophet's Mosque: about 18 km by road, usually 20–30 minutes to the central hotels. Most passengers here are on Umrah or Ziyarat, often in family groups with several large bags, so send the number of bags with the number of passengers and we match the vehicle to both.",
      "The streets closest to the mosque are a restricted zone. Your driver goes to your hotel entrance where traffic allows it; where it does not, the driver stops at the nearest permitted point and agrees the spot with you on WhatsApp before you arrive.",
      "Many travellers start their trip here and finish in Makkah. On that drive, pilgrims enter Ihram at the Miqat of Dhul Hulaifa (Abyar Ali) on the south-west edge of the city, about 29 km from the airport; tell us and the driver waits there while you change and pray.",
      "The Haramain High Speed Railway station is about 15 km from the airport by road. If you are combining the train with a car, we cover the airport, the station and your hotel in any order.",
    ],
    arrivalSteps: [
      { label: "Send your flight number", text: "Your flight number tells the driver when you land, and the pickup moves with any delay." },
      { label: "Passport control and bags", text: "Clear passport control and collect your bags. We follow the flight, and the 60 minutes of free waiting start when you land." },
      { label: "Name board at the exit", text: "Your driver waits at the arrivals exit with a name board and helps load the bags." },
      { label: "Hotel or Ziyarat first", text: "Go straight to your hotel, or stop at Uhud on the way: it sits near the airport road and adds little time." },
    ],
    dropOffs: [
      { name: "Hotels around the Prophet's Mosque", note: "Inside the restricted streets the driver stops at the nearest permitted point, agreed with you on WhatsApp, and helps you with the bags." },
      { name: "Quba Mosque", note: "South of the Haram, about 25 km from the airport. Easiest as a separate Ziyarat once you have checked in." },
      { name: "Haramain railway station", note: "Drop-off at the station entrance for trains to Makkah and Jeddah. Arrive in good time before your train." },
      { name: "Miqat at Dhul Hulaifa", note: "On the way to Makkah: the driver parks and waits while you change into Ihram and pray, then continues south." },
    ],
    trafficNote: "Times are for normal traffic. Around the Haram, allow extra time at prayer times, on Fridays, in Ramadan and in the busiest Umrah weeks.",
    relatedLinks: [
      { href: "/umrah-transport-package", label: "Umrah Transport Package" },
      { href: "/madina-airport-taxi-service", label: "Madinah Airport Taxi Service" },
    ],
    relatedServices: [
      { href: "/airport-transfer-for-umrah", label: "Airport Transfer for Umrah" },
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
    ],
    lastReviewed: "August 2026",
    hotelZones: [
      { name: "Central Haram hotel belt", note: "The closest hotel cluster to the Prophet's Mosque, a short transfer from the airport." },
      { name: "Anbar district", note: "Mid-range hotels a short walk further from the mosque than the central belt." },
    ],
    religiousTravel: {
      intro: "Madinah Airport is the closest airport in Saudi Arabia to a holy site — most arrivals here are Umrah or Ziyarat travelers heading straight to the Prophet's Mosque hotel district, and our drivers plan pickup around Rawdah timing where requested.",
      links: [
        { href: "/umrah-transport-package", label: "Umrah Transport Package" },
        { href: "/ziyarat-services-in-saudi-arabia", label: "Ziyarat Services" },
        { href: "/madinah-to-makkah-taxi-service", label: "Madinah to Makkah Taxi" },
        { href: "/guides/umrah-transportation", label: "Umrah Transportation Guide" },
      ],
    },
    practicalInfo: [
      { title: "Shortest holy-site transfer", note: "At about 18 km by road from the Haram, this is one of the shortest airport-to-holy-site transfers of any Saudi city — typically 20–30 minutes." },
      { title: "Restricted-zone pickup", note: "Vehicles can't enter the area immediately around the Prophet's Mosque — your driver waits at the nearest designated point." },
    ],
    reviews: [],
  },
  {
    code: "DMM",
    name: "Dammam Airport",
    fullName: "King Fahd International Airport",
    city: "Dammam",
    isMajorHub: true,
    // Flagged for a quick fact-check: KFIA is well known for being unusually
    // far from the city it serves (it's one of the largest airports in the
    // world by land area) — "roughly" rather than a falsely precise figure.
    distanceFromCity: "roughly 50 km north-west of Dammam city centre",
    heroImage: "/images/airport-terminal.jpg",
    intro: "The Eastern Province gateway — the starting point for our GCC cross-border transfers to Bahrain, Qatar, and Khafji, plus Riyadh and local Khobar/Dhahran routes.",
    pageHref: "/dammam-airport-taxi-service",
    relatedLinks: [
      { href: "/dammam-airport-to-bahrain-taxi-service", label: "Dammam Airport → Bahrain" },
      { href: "/dammam-airport-to-qatar-taxi-service", label: "Dammam Airport → Qatar" },
      { href: "/dammam-airport-to-khafji-taxi-service", label: "Dammam Airport → Khafji" },
      { href: "/border-crossing", label: "All Border Crossing Routes" },
    ],
    relatedServices: [
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
      { href: "/corporate-transportation-services", label: "Corporate Transportation" },
    ],
    lastReviewed: "August 2026",
    relatedDestinationSlugs: ["manama", "doha"],
    hotelZones: [
      { name: "Dammam Corniche hotels", note: "Waterfront hotels convenient for both leisure visitors and a short airport transfer." },
      { name: "Khobar business hotel corridor", note: "The Eastern Province's densest concentration of business-traveler hotels, about 30 minutes from the airport." },
    ],
    businessInfo: {
      intro: "King Fahd International is one of the largest airports in the world by land area, and a large share of arrivals here are Aramco-affiliated executives and Eastern Province business travelers moving on to Dhahran, Khobar, or the King Fahd Causeway for cross-border meetings.",
      areas: [
        { name: "Dhahran (Aramco / KFUPM)", note: "The corporate and academic core of the Eastern Province, a regular airport transfer destination." },
        { name: "Khobar business district", note: "Prince Turki Street's office towers, roughly 30 minutes from the airport." },
        { name: "King Fahd Causeway", note: "The gateway for business trips across the border into Bahrain." },
      ],
    },
    practicalInfo: [
      { title: "Large airport footprint", note: "KFIA is unusually large by land area — allow extra time to reach the terminal building itself once inside the airport boundary." },
      { title: "Gateway to GCC routes", note: "This is our starting point for cross-border transfers to Bahrain, Qatar, and Khafji — mention your onward destination when booking." },
    ],
    reviews: [],
  },
  {
    code: "RUH",
    name: "Riyadh Airport",
    fullName: "King Khalid International Airport",
    city: "Riyadh",
    isMajorHub: true,
    distanceFromCity: "35 km north of Riyadh city centre",
    heroImage: "/images/airport-terminal.jpg",
    intro: "The capital's main airport, serving government, business, and leisure travelers across Riyadh and long-distance transfers to the Holy Cities.",
    pageHref: "/riyadh-airport-taxi-service",
    localDistances: [
      { place: "Riyadh Front", km: "22 km", time: "25–35 min" },
      { place: "Riyadh North railway station", km: "26 km", time: "30–40 min" },
      { place: "King Abdullah Financial District (KAFD)", km: "30 km", time: "30–45 min" },
      { place: "Riyadh Park and Boulevard City", km: "32 km", time: "30–45 min" },
      { place: "Olaya (Kingdom Centre)", km: "37 km", time: "35–50 min", replaces: "ruh-city" },
      { place: "Diriyah (At-Turaif)", km: "38 km", time: "35–50 min" },
      { place: "Diplomatic Quarter", km: "45 km", time: "40–55 min" },
    ],
    arrivalGuide: [
      "King Khalid International sits about 35 km north of central Riyadh. The city's business addresses line up along King Fahd Road and Olaya, so the drive to KAFD or Olaya is one straight run south: 30–45 minutes outside the rush hours, longer between 7 and 9 am and 4 and 7 pm on weekdays.",
      "The airport has five passenger terminals, and airlines have changed terminals more than once. Your flight number tells us which one you land at, so the driver is outside the right building.",
      "Most of our Riyadh Airport bookings are business arrivals: a meeting in KAFD, an appointment in the Diplomatic Quarter, or a hotel in Olaya. The Riyadh Metro also serves the airport; a car is the simpler choice with luggage, for Diriyah or the Diplomatic Quarter, or late at night.",
      "Riyadh is also where our long cross-border drives start. You can land at RUH and continue by car the same day to Bahrain, Qatar, Kuwait or the UAE.",
    ],
    arrivalSteps: [
      { label: "Send your flight number", text: "With five terminals, the flight number is how the driver knows which building to wait at." },
      { label: "Passport control and bags", text: "We follow the flight. The 60 free minutes start when you land, not at the scheduled time." },
      { label: "Meet outside the terminal", text: "Your driver meets you outside the terminal or in the airport parking area, with a name board. For company bookings it can show your company's name." },
      { label: "Straight to the meeting", text: "Hotel, office or a multi-stop day: tell us the stops in advance and the driver plans the order." },
    ],
    dropOffs: [
      { name: "KAFD", note: "The district has its own internal roads. Drop-off is at your building's entrance where cars are allowed, or the nearest permitted point." },
      { name: "Diplomatic Quarter", note: "Entry passes a security checkpoint. Carry your passport or ID, and give us the embassy or address when you book." },
      { name: "Diriyah", note: "Drop-off at the visitor entrance for At-Turaif and Bujairi, or at your hotel in Diriyah." },
      { name: "Boulevard City and event venues", note: "On Riyadh Season event nights, roads near the venues close or slow down. The driver uses the drop-off area closest to your gate." },
    ],
    trafficNote: "Times are for normal traffic. Weekday rush hours and Riyadh Season event nights (roughly October to March) add time.",
    relatedLinks: [
      // Previously contained a self-link to /riyadh-airport-taxi-service —
      // removed; replaced with links that actually take the reader somewhere.
      { href: "/services/riyadh", label: "Riyadh Taxi Service" },
      { href: "/guides/king-khalid-airport", label: "King Khalid Airport Terminal Guide" },
      { href: "/riyadh-to-makkah-taxi-service", label: "Riyadh to Makkah Taxi" },
      // Someone reading the RUH page after a cancelled or rerouted flight is
      // exactly the audience for the alternative-airports comparison. Also
      // gives that page a crawler-visible inbound link: its only others come
      // from AnnouncementSlider and FlightDisruptionBanner, and the link-graph
      // tool scans only Navbar/Footer among components, so it was still being
      // reported as orphaned by `npm run seo:links`.
      { href: "/riyadh-alternative-airports", label: "Riyadh Alternative Airports" },
    ],
    relatedServices: [
      { href: "/corporate-transportation-services", label: "Corporate Transportation" },
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
    ],
    guidePageHref: "/guides/king-khalid-airport",
    // All five passenger terminals, each carrying only what we can actually
    // stand behind: we collect from every terminal, and the driver meets the
    // passenger outside the terminal or in the airport parking area.
    //
    // No `flights` line on any of them — deliberately. The previous version
    // assigned carriers per terminal ("Most international carriers" on T5,
    // "Domestic Saudia flights" on T1/T3/T4). RUH reshuffled its terminal
    // allocations in February 2026 and public sources still disagree about
    // the result, so those claims could not be verified and could have sent
    // a passenger to the wrong building. Terminal 2 was missing entirely
    // despite `airportFaqs.ts` correctly stating the airport has five.
    //
    // Which terminal a given flight uses is confirmed from the flight number
    // at booking (see practicalInfo below) rather than asserted here. Restore
    // a `flights` line only from the airport's own published allocation.
    terminals: [
      {
        name: "Terminal 1",
        type: "Passenger Terminal",
        meeting: "Your driver meets you outside the terminal or in the airport parking area.",
        facilities: ["Baggage claim", "Ground transport pickup area"],
      },
      {
        name: "Terminal 2",
        type: "Passenger Terminal",
        meeting: "Your driver meets you outside the terminal or in the airport parking area.",
        facilities: ["Baggage claim", "Ground transport pickup area"],
      },
      {
        name: "Terminal 3",
        type: "Passenger Terminal",
        meeting: "Your driver meets you outside the terminal or in the airport parking area.",
        facilities: ["Baggage claim", "Ground transport pickup area"],
      },
      {
        name: "Terminal 4",
        type: "Passenger Terminal",
        meeting: "Your driver meets you outside the terminal or in the airport parking area.",
        facilities: ["Baggage claim", "Ground transport pickup area"],
      },
      {
        name: "Terminal 5",
        type: "Passenger Terminal",
        meeting: "Your driver meets you outside the terminal or in the airport parking area.",
        facilities: ["Baggage claim", "Ground transport pickup area"],
      },
    ],
    lastReviewed: "October 14, 2026",
    hotelZones: [
      { name: "Olaya hotel corridor", note: "Riyadh's densest concentration of international hotel brands, about 35–50 minutes from the airport." },
      { name: "KAFD hotels", note: "Newer high-rise hotels built for conference and corporate travelers visiting the financial district." },
      { name: "Diriyah", note: "A smaller, boutique hotel cluster near the At-Turaif heritage site." },
    ],
    businessInfo: {
      intro: "Riyadh Airport serves the capital's government, financial and diplomatic traffic, and most of our RUH bookings are business travelers heading into KAFD, Olaya, or a ministry appointment rather than tourism.",
      areas: [
        { name: "KAFD", note: "Saudi Arabia's flagship financial district, a regular multi-stop meeting circuit from the airport." },
        { name: "Olaya business corridor", note: "Corporate towers along King Fahd Road, within a short transfer of most business hotels." },
        { name: "Diplomatic Quarter", note: "Embassy and government-appointment traffic, a frequent RUH pickup destination." },
      ],
    },
    practicalInfo: [
      { title: "Confirm your terminal", note: "RUH has five passenger terminals and the airline-to-terminal allocation can change — tell us your flight number so your driver meets you at the right one." },
      { title: "Riyadh Season traffic", note: "Evenings near Boulevard City and major venues get significantly busier roughly October–March — build in extra time on event nights." },
    ],
    reviews: [],
  },
  {
    code: "AHB",
    name: "Abha Airport",
    fullName: "Abha International Airport",
    city: "Abha",
    isMajorHub: false,
    // Flagged for a fact-check pass — moderate rather than high confidence.
    distanceFromCity: "about 20 km east of central Abha, between the city and Khamis Mushait",
    heroImage: "/images/airport-terminal.jpg",
    intro: "The gateway to Asir Province's mountain scenery and cool highland climate. The airport sits between Abha and Khamis Mushait, so both cities are a short drive from arrivals, with Al Souda's highland resorts a little further up the mountain. Longer journeys start here too: north to Riyadh, Jeddah and Madinah, and across the south to Jazan, Najran, Bisha and Al Baha.",
    pageHref: "/abha-airport-taxi-service",
    relatedLinks: [
      { href: "/services/abha", label: "Abha Taxi Service" },
      { href: "/services/khamis-mushait", label: "Khamis Mushait Taxi Service" },
      { href: "/distance/abha-to-riyadh", label: "Abha to Riyadh: Distance & Travel Time" },
      { href: "/distance/abha-to-jeddah", label: "Abha to Jeddah: Distance & Travel Time" },
      { href: "/guides/regional-airport-transfer-guide", label: "Regional Airport Transfer Guide" },
    ],
    relatedServices: [
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
      { href: "/educational-tours-transport", label: "Educational Tours Transport" },
    ],
    lastReviewed: "August 2026",
    hotelZones: [
      { name: "Abha city-centre hotels", note: "The most convenient base for Lake Park and central attractions, a short drive from the airport." },
      { name: "Khamis Mushait hotels", note: "The larger neighbouring city, roughly the same distance from the terminal as Abha itself." },
      { name: "Al Souda highland stays", note: "Higher-elevation accommodation for visitors prioritising the coolest possible climate." },
    ],
    practicalInfo: [
      { title: "One terminal, one arrivals hall", note: "Abha has a single passenger terminal, so there is no terminal to confirm when you book — your driver meets you at the one arrivals exit." },
      { title: "Check your flight before you travel", note: "Schedules at regional airports can change at short notice. Confirm your flight directly with your airline before setting out, and tell us if your arrival time moves so the pickup can follow it." },
      { title: "Peak summer season", note: "June–August draws a steady wave of domestic tourism escaping the heat elsewhere — book ahead, as demand for pickups rises too." },
      { title: "Winter mist", note: "Mountain roads to Al Souda and Habala can see fog in winter; our drivers are experienced with the conditions." },
    ],
    reviews: [],
  },
  {
    code: "TIF",
    name: "Taif Airport",
    fullName: "Taif Regional Airport",
    city: "Taif",
    isMajorHub: false,
    // Flagged for a fact-check pass — moderate rather than high confidence.
    distanceFromCity: "around 25 km south of central Taif",
    heroImage: "/images/airport-terminal.jpg",
    intro: "A mountain-route gateway serving Taif and the scenic drive up from Makkah — a popular summer escape from the Red Sea coast heat.",
    pageHref: "/taif-airport-taxi-service",
    relatedLinks: [
      { href: "/services/taif", label: "Taif Taxi Service" },
      { href: "/taif-ziyarat-taxi-service", label: "Taif Ziyarat Tour" },
      { href: "/guides/regional-airport-transfer-guide", label: "Regional Airport Transfer Guide" },
    ],
    relatedServices: [
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
      { href: "/educational-tours-transport", label: "Educational Tours Transport" },
    ],
    lastReviewed: "August 2026",
    tourLinks: [
      { href: "/taif-ziyarat-taxi-service", label: "Taif Ziyarat Tour" },
    ],
    hotelZones: [
      { name: "Taif city-centre hotels", note: "The most convenient base for Souq Al-Dabab and Shubra Palace, a short drive from the airport." },
      { name: "Al-Hada resort-area hotels", note: "Mountain-view stays popular with summer visitors escaping the coastal heat." },
    ],
    practicalInfo: [
      { title: "Mountain road transfer", note: "The drive down toward Makkah is a scenic switchback route — allow a little extra time versus a flat-highway equivalent distance." },
      { title: "Rose season demand", note: "Roughly March into early April, Taif sees a real visitor surge for the rose harvest — book ahead if traveling then." },
    ],
    reviews: [],
  },
  {
    code: "TUU",
    name: "Tabuk Airport",
    fullName: "Tabuk Regional Airport",
    city: "Tabuk",
    isMajorHub: false,
    distanceFromCity: "8 km from Tabuk city centre",
    heroImage: "/images/airport-terminal.jpg",
    intro: "Northwest Saudi Arabia's gateway — the closest airport for NEOM contractor logistics, Wadi Disah day trips, and the drive on to AlUla or the Aqaba border.",
    pageHref: "/tabuk-airport-taxi-service",
    relatedLinks: [
      { href: "/services/tabuk", label: "Tabuk Taxi Service" },
      { href: "/services/neom", label: "NEOM Transfers" },
      { href: "/guides/regional-airport-transfer-guide", label: "Regional Airport Transfer Guide" },
      { href: "/guides/rent-a-car-vs-private-driver", label: "Chauffeur vs Taxi Guide" },
    ],
    relatedServices: [
      { href: "/corporate-transportation-services", label: "Corporate Transportation" },
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
    ],
    lastReviewed: "August 2026",
    hotelZones: [
      { name: "Tabuk city-centre hotels", note: "The main accommodation base for visitors exploring Tabuk Castle and the railway museum." },
    ],
    businessInfo: {
      intro: "Tabuk Airport functions as a gateway for NEOM workforce travel, and a meaningful share of arrivals here are contractors and consultants continuing on to the project by road.",
      areas: [
        { name: "NEOM/Haql corridor", note: "The primary route for workforce and business travel toward the project zone." },
        { name: "Aqaba border crossing", note: "Used by international teams and business travelers continuing into Jordan or Egypt." },
      ],
    },
    practicalInfo: [
      { title: "NEOM-driven demand", note: "Airport traffic patterns tend to track NEOM project activity more than tourist seasons — confirm your onward site before booking." },
      { title: "Long onward distances", note: "Routes to Wadi Disah, AlUla or NEOM sites can mean several hours on the road after landing — plan accordingly." },
    ],
    reviews: [],
  },
  {
    code: "YNB",
    name: "Yanbu Airport",
    fullName: "Yanbu Airport",
    city: "Yanbu",
    isMajorHub: false,
    distanceFromCity: "10 km from Yanbu city centre",
    heroImage: "/images/airport-terminal.jpg",
    intro: "Serving Yanbu's dual economy — petrochemical industry and contractor travel on weekdays, Red Sea dive tourism the rest of the year, plus a short run on to Madinah.",
    pageHref: "/yanbu-airport-taxi-service",
    relatedLinks: [
      { href: "/services/yanbu", label: "Yanbu Taxi Service" },
      { href: "/services/madinah", label: "Madinah Taxi Service" },
      { href: "/guides/regional-airport-transfer-guide", label: "Regional Airport Transfer Guide" },
      // YNB is the coast's own regional airport — the arrival point the Red
      // Sea coast guide sends central-coast travellers to.
      { href: "/guides/red-sea-coast-travel", label: "Travelling Saudi Arabia's Red Sea Coast" },
    ],
    relatedServices: [
      { href: "/corporate-transportation-services", label: "Corporate Transportation" },
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
    ],
    lastReviewed: "August 2026",
    hotelZones: [
      { name: "Yanbu waterfront hotels", note: "Corniche-adjacent stays convenient for both business and leisure visitors." },
    ],
    businessInfo: {
      intro: "Yanbu Airport serves a real petrochemical and contractor travel base alongside its growing dive-tourism season, and airport transfers regularly connect straight to the Industrial City and Royal Commission offices.",
      areas: [
        { name: "Yanbu Industrial City", note: "Major petrochemical and manufacturing facilities, a regular airport transfer destination." },
        { name: "Royal Commission offices", note: "Administrative offices tied to the Industrial City's operation." },
      ],
    },
    practicalInfo: [
      { title: "Short airport transfer", note: "At 10km from the city, this is one of the shorter airport transfers on this list — typically 15–20 minutes." },
      { title: "Dive season", note: "Roughly October through April is when Red Sea diving conditions are calmest and demand for dive-site drop-offs peaks." },
    ],
    reviews: [],
  },
  {
    code: "ULH",
    name: "AlUla Airport",
    fullName: "AlUla Regional Airport",
    city: "AlUla",
    isMajorHub: false,
    distanceFromCity: "18 km from AlUla Old Town",
    heroImage: "/images/airport-terminal.jpg",
    intro: "The arrivals point for Saudi Arabia's flagship heritage destination — resort and Old Town pickups timed around Hegra visits and AlUla's seasonal cultural events.",
    pageHref: "/alula-airport-taxi-service",
    relatedLinks: [
      { href: "/services/alula", label: "AlUla Taxi Service" },
      { href: "/services/tabuk", label: "Tabuk Taxi Service" },
    ],
    relatedServices: [
      { href: "/hotel-transfers", label: "Hotel Transfers" },
      { href: "/private-taxi", label: "Private Taxi" },
      { href: "/educational-tours-transport", label: "Educational Tours Transport" },
    ],
    lastReviewed: "August 2026",
    tourLinks: [
      { href: "/reliable-alula-tour-taxi-service-in-saudi-arabia", label: "AlUla Tour" },
    ],
    hotelZones: [
      { name: "Old Town resort area", note: "AlUla's main concentration of resort and boutique hotel stays, a short transfer from the airport." },
      { name: "Ashar Valley", note: "Newer accommodation closer to the Arts District and evening event venues." },
    ],
    practicalInfo: [
      { title: "Event season demand", note: "Roughly October through March, hotels, drivers, and tour slots all get busiest — book your transfer ahead during this window." },
      { title: "Guide required at Hegra", note: "Your transfer gets you to the site, but Hegra itself requires a separately booked licensed guide through Saudi Tourism." },
    ],
    reviews: [],
  },
];
