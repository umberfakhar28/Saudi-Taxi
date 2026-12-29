import type { RouteData } from "@/components/RoutePage";
import type { LandingVehicle } from "./routeLanding";
import { KUWAIT_HOTELS } from "./kuwaitHotels";
import { RD_VEHICLES } from "./riyadhDoha";
import { KK_CURRENCY, KK_FROM, KK_VEHICLES } from "./kuwaitKhafji";
import { SWITCH_CAR, SWITCH_CAR_FARE } from "./switchCar";
import { uaeRouteData } from "./uae/routeRecords";
import { RIYADH_ABU_DHABI, ABU_DHABI_RIYADH, AL_AHSA_ABU_DHABI, DOHA_DUBAI, DOHA_ABU_DHABI } from "./uae/pagesB";
import {
  CROSS_BORDER_EXCLUSIONS,
  CROSS_BORDER_INCLUSIONS,
  KSA_KUWAIT_CHECKLIST,
  KUWAIT_RIYADH_FARE,
  RIYADH_KUWAIT_FARE,
  type RoutePricing,
} from "@/lib/routePricing";

/**
 * Kuwait → Riyadh: starting from 3,000 SAR one way per car (owner,
 * 12 Dec 2026; was 230 KWD). From KUWAIT_RIYADH_FARE. The car cards show
 * "Quote on WhatsApp", not a figure each.
 */
const KUWAIT_RIYADH_PRICING: RoutePricing = {
  ...KUWAIT_RIYADH_FARE,
  includes: CROSS_BORDER_INCLUSIONS,
  excludes: CROSS_BORDER_EXCLUSIONS,
  confirmedOn: "12 December 2026",
};

/**
 * Riyadh → Kuwait: starting from 3,000 SAR one way per car (owner,
 * 12 Dec 2026; was 230 KWD). From RIYADH_KUWAIT_FARE, which the Arabic page
 * shares. The car cards show "Quote on WhatsApp", not a figure each.
 */
const RIYADH_KUWAIT_PRICING: RoutePricing = {
  ...RIYADH_KUWAIT_FARE,
  includes: CROSS_BORDER_INCLUSIONS,
  excludes: CROSS_BORDER_EXCLUSIONS,
  confirmedOn: "12 December 2026",
};

/**
 * Riyadh <-> Doha fares, per vehicle, one way, "starting from" (owner,
 * 4 Dec 2026; same both ways): Ertiga / Veloz 1,500 SAR, Tahoe / Yukon
 * 2,500 SAR, Urbania 4,500 SAR, Chery Tiggo on request. Built from
 * RD_VEHICLES (lib/riyadhDoha.ts) so every page shows the same figures.
 * Was sedan 1,700 / Yukon 3,000 SAR (10 Nov 2026).
 */
const RIYADH_DOHA_FARE_ROWS = RD_VEHICLES.map((v) => ({
  vehicle: v.name.en,
  passengers: v.seats ? v.seats.en.replace(/ passengers$/, "") : "Ask us",
  luggage: v.bags != null ? String(v.bags) : "Ask us",
  amount: v.amount,
}));

/** Vehicle list for the Riyadh <-> Doha route entries (same list both ways). */
const RIYADH_DOHA_VEHICLE_OPTIONS = RD_VEHICLES.map((v) => ({
  name: v.name.en,
  capacity: [v.seats?.en, v.bags != null ? `${v.bags} large bags` : null].filter(Boolean).join(" · ") || "Capacity on request",
  note: v.amount != null ? `Starting from ${v.amount.toLocaleString("en-US")} SAR per car, one way.` : "Price on request: ask on WhatsApp.",
}));

/** The two vehicles confirmed for the Kuwait cross-border routes. */
const KUWAIT_VEHICLE_SLUGS = ["toyota-land-cruiser-prado", "gmc-yukon"];

/* ── 1. Dammam Airport → Bahrain ────────────────────────────── */
export const dammamAirportToBahrain: RouteData = {
  slug: "dammam-airport-to-bahrain-taxi-service",
  tags: ["gcc", "airport"],
  priority: 1,
  reverseSlug: "bahrain-to-dammam-taxi-service",
  fromSlug: "dammam",
  origin: "Dammam Airport",
  destination: "Bahrain",
  isCrossBorder: true,
  borderCrossingName: "King Fahd Causeway",
  eyebrow: "Airport to Border Transfer",
  h1: "Dammam Airport to Bahrain — Chauffeur & Car Transfer Service",
  intro: "Direct taxi transfer from King Fahd International Airport (DMM) to the King Fahd Causeway and on to Bahrain. Meet-and-greet pickup, a sedan starting from 550 SAR, and drivers experienced with the busiest GCC land crossing.",
  breadcrumbLabel: "Dammam Airport → Bahrain",
  // Map routing (OSRM), Nov 2026: 102 km from the airport to Manama. Was ~65 km.
  distance: "~100 km",
  travelTime: "1.5 – 2.5 hours (incl. causeway)",
  heroImage: "/images/airport-terminal.jpg",
  overviewTitle: "Fastest Way from Dammam Airport to Bahrain",
  overviewParagraphs: [
    "Landing at King Fahd International Airport and heading straight to Bahrain is one of the most common cross-border trips in the Eastern Province. Our drivers meet you at DMM arrivals and take the direct route onto the King Fahd Causeway — the 25 km bridge connecting Saudi Arabia to Bahrain — avoiding the need to first transit through Dammam or Khobar city traffic.",
    "The causeway itself has its own passport control and customs point roughly midway across. Our vehicles are causeway-permitted and our drivers know the lanes, peak-hour patterns, and documentation checks so your crossing is as fast as possible.",
    "The journey runs door to door: your driver takes you from DMM arrivals across the causeway and on to your address in Manama, Seef or wherever you are staying in Bahrain, in the same vehicle, with the crossing handled for you.",
  ],
  borderProcessTitle: "King Fahd Causeway Crossing Process",
  borderProcessParagraphs: [
    "After landing at DMM, your driver will be waiting at arrivals with a name sign. The drive to the causeway entry point takes roughly 45–55 minutes from the airport, mostly via the Dammam–Al Khobar coastal highway.",
    "At the Saudi exit checkpoint, all passengers present passports and GCC nationals present their national ID. Vehicle documentation is checked, and a toll/passage fee applies at the Saudi side gate before crossing onto the bridge itself.",
    "On the Bahrain side, passport control issues an entry stamp or checks your pre-approved eVisa. Most nationalities can obtain a Bahrain visa on arrival or eVisa online in advance — we recommend applying at least 48 hours before travel to avoid delays.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Bahrain eVisa or visa-on-arrival eligibility confirmation",
    "GCC national ID (for Saudi/Bahraini/GCC citizens)",
    "Iqama or valid Saudi residency proof (for expatriates)",
    "Confirmed pickup flight number and drop-off address",
  ],
  pickupPoints: ["DMM Airport arrivals hall (Terminal 1)", "Dammam city hotels", "Al Khobar Corniche hotels", "Dhahran business district", "Half Moon Bay resorts"],
  dropoffInfo: "Drop-off is at your address in Bahrain — a Manama or Seef hotel, a residence, or Bahrain International Airport for an onward flight. Share the exact address when you book.",
  // Owner, 20 Nov 2026: sedan starting from 550 SAR, causeway toll included.
  fareTable: {
    heading: "Dammam Airport to Bahrain Taxi Fare",
    intro: "Per car, not per seat, with the causeway toll included. Picking up in the city instead? Our [Dammam to Bahrain taxi](/dammam-to-bahrain-taxi-service) starts from 500 SAR.",
    currency: "SAR",
    direction: "one-way",
    basis: "starting",
    confirmedOn: "20 November 2026",
    rows: [
      { vehicle: "Sedan (Toyota Camry or similar)", passengers: "1–4", luggage: "3", amount: 550 },
      { vehicle: "SUV (GMC Yukon or similar)", passengers: "1–6", luggage: "6", amount: null },
      { vehicle: "Van (Toyota Hiace or similar)", passengers: "6–10", luggage: "8+", amount: null },
    ],
    notes: [
      "Per vehicle, one way. Prices may vary by date, vehicle and availability.",
      "The fare covers your driver, fuel, the causeway toll and the vehicle's border fees. Your final fare is confirmed on WhatsApp before you book.",
      "Visas, extra stops and waiting beyond the first free hour are not included. SUV and van fares are quoted on WhatsApp.",
    ],
    includedHeading: "What's Included in Your Dammam Airport to Bahrain Fare",
    includes: CROSS_BORDER_INCLUSIONS,
    excludes: CROSS_BORDER_EXCLUSIONS,
  },
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Ideal for solo or couple airport-to-causeway transfers." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra luggage space for longer Bahrain stays." },
    { name: "Van", capacity: "6–10 passengers", note: "Best for families or groups crossing together." },
  ],
  faqs: [
    { q: "How much is a taxi from Dammam Airport to Bahrain?", a: "A sedan is starting from 550 SAR, per car, one way, with the causeway toll included. SUV and van fares on WhatsApp." },
    { q: "Can your taxi drive all the way into Manama?", a: "Yes — we drive you door to door, from DMM arrivals through the causeway crossing to your address in Manama or anywhere else in Bahrain, with licensed drivers who make this crossing regularly." },
    { q: "Do I need a visa before arriving at the causeway?", a: "Most nationalities can get a Bahrain eVisa online in advance or a visa-on-arrival at the causeway checkpoint. GCC nationals cross with just their national ID. We recommend confirming your visa route 48 hours before travel." },
    { q: "How long does the causeway crossing itself take?", a: "The 25 km bridge takes about 20–30 minutes to drive, but total crossing time including passport and customs checks is usually 45–75 minutes depending on traffic and time of day." },
    { q: "Can you pick me up for a late-night DMM flight arrival?", a: "Yes, we operate 24/7. Late-night causeway crossings are quieter and often faster than daytime, though visa counters may have reduced staffing after midnight." },
    { q: "What's the best time of day to cross to avoid queues?", a: "Weekday mornings (before 10am) and late evenings are typically fastest. Thursday and Friday evenings see the heaviest weekend leisure traffic." },
  ],
  relatedRoutes: [
    { href: "/dammam-to-bahrain-taxi-service", label: "Picking up in Dammam, Al Khobar or Dhahran instead? Dammam to Bahrain taxi" },
    { href: "/jubail-to-bahrain-taxi-service", label: "Jubail to Bahrain Taxi" },
    { href: "/khobar-to-bahrain-taxi-service", label: "Taxi from Khobar to Bahrain" },
    { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain to Dammam Taxi" },
    { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia to Bahrain Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/dammam-airport-taxi-service", label: "Dammam Airport Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Ready to Cross to Bahrain?",
  lastReviewed: "20 November 2026",
  reviews: [],
};

/* ── 2. Dammam Airport → Khafji ─────────────────────────────── */
export const dammamAirportToKhafji: RouteData = {
  slug: "dammam-airport-to-khafji-taxi-service",
  tags: ["business", "airport"],
  priority: 2,
  reverseSlug: "khafji-to-dammam-airport-taxi-service",
  fromSlug: "dammam",
  origin: "Dammam Airport",
  destination: "Khafji",
  isCrossBorder: false,
  eyebrow: "Airport to Border Town Transfer",
  h1: "Dammam Airport to Khafji — Private Taxi & Cross-Border Transfer",
  intro: "Comfortable intercity transfer from King Fahd International Airport to Khafji, Saudi Arabia's northernmost Gulf coast city and the gateway crossing point to Kuwait. Direct highway route, fixed pricing, and drivers familiar with the Al Khafji corridor.",
  breadcrumbLabel: "Dammam Airport → Khafji",
  // Map routing (OSRM), Nov 2026: 283 km, about 3.1 hours. Was "~180 km,
  // 2 – 2.5 hours", which was wrong.
  distance: "~280 km",
  travelTime: "about 3 hours",
  heroImage: "/images/airport-terminal.jpg",
  overviewTitle: "Direct Transfer to Khafji from King Fahd International Airport",
  overviewParagraphs: [
    "Khafji sits at the northern tip of Saudi Arabia's Eastern Province, on the Gulf coast facing Kuwait. It's a key stop for travelers connecting onward to Kuwait, for workers in the Khafji Joint Operations oil zone, and for visitors exploring the Neutral Zone heritage of the area.",
    "The drive from Dammam Airport follows Highway 95 north along the coast through Jubail and Ras Tanura before reaching Khafji — a straightforward, well-maintained route that takes roughly two hours outside of peak periods.",
    "Because Khafji is inside Saudi Arabia, this is a domestic transfer with no border formalities — just a smooth, direct highway drive. It's the ideal first leg for travelers planning to continue on to the Kuwait border via our companion Khafji to Kuwait service.",
  ],
  documents: [
    "Valid ID or passport (for identification purposes only — no border crossing on this route)",
    "Confirmed flight number for airport pickup",
    "Destination address or hotel name in Khafji",
  ],
  pickupPoints: ["DMM Airport arrivals hall", "Jubail Industrial City (en route stop available)", "Ras Tanura area", "Al Khafji city center", "Khafji Joint Operations compound"],
  dropoffInfo: "We drop off directly at your Khafji hotel, residential compound, or business address — including the Khafji Joint Operations (KJO) area for oil and gas industry travelers.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 2-hour coastal highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular with KJO business travelers needing extra space." },
    { name: "Van", capacity: "6–10 passengers", note: "For crews or families traveling together to Khafji." },
  ],
  faqs: [
    { q: "Is this route a border crossing?", a: "No — Khafji is a Saudi city, so this is a straightforward domestic transfer. No passport control or customs formalities apply on this leg of the journey." },
    { q: "How far is Khafji from the Kuwait border?", a: "Khafji sits right at the Saudi–Kuwait border. If you need to continue into Kuwait, book our dedicated Khafji to Kuwait taxi service for the cross-border leg." },
    { q: "Do you serve the Khafji Joint Operations (KJO) compound?", a: "Yes, we regularly transfer oil and gas industry travelers to and from the KJO compound and surrounding accommodation." },
    { q: "Can I stop in Jubail on the way?", a: "Yes, a short stop in Jubail Industrial City can be arranged along the route at no extra routing complexity — just mention it when booking." },
    { q: "Is the highway to Khafji well maintained?", a: "Yes, Highway 95 along the Gulf coast is a modern, well-signed dual carriageway for the entire route from Dammam to Khafji." },
  ],
  relatedRoutes: [
    { href: "/khafji-to-kuwait-taxi-service", label: "Khafji to Kuwait Taxi" },
    { href: "/dammam-to-kuwait-taxi-service", label: "Dammam to Kuwait Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/dammam-airport-taxi-service", label: "Dammam Airport Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Khafji Transfer",
  practicalInfo: [
    { title: "No border on this leg", note: "Khafji is inside Saudi Arabia, so this is a domestic transfer only — the border formalities begin on the separate Khafji to Kuwait leg." },
    { title: "KJO shift patterns", note: "If you're a KJO contractor, let us know your shift schedule — pickup times outside standard hours are routine on this corridor." },
  ],
  reviews: [],
};

/* ── 3. Dammam Airport → Qatar ──────────────────────────────── */
export const dammamAirportToQatar: RouteData = {
  slug: "dammam-airport-to-qatar-taxi-service",
  tags: ["gcc", "airport"],
  priority: 1,
  reverseSlug: "qatar-to-dammam-taxi-service",
  fromSlug: "dammam",
  origin: "Dammam Airport",
  destination: "Qatar",
  isCrossBorder: true,
  borderCrossingName: "Salwa / Abu Samra Border",
  eyebrow: "Airport to Border Transfer",
  h1: "Dammam Airport to Qatar Private Taxi & Border Transfer — 24/7",
  intro: "Direct land transfer from King Fahd International Airport in Dammam to Doha, Qatar, via the Salwa (Abu Samra) border crossing. One vehicle, one driver, door-to-door — no need to change transport mid-journey.",
  breadcrumbLabel: "Dammam Airport → Qatar",
  // Map routing (OSRM), Nov 2026: 351 km, about 4.1 h driving. Was ~440 km.
  distance: "~350 km",
  travelTime: "4.5 – 5.5 hours (incl. border)",
  heroImage: "/images/airport-terminal.jpg",
  overviewTitle: "Non-Stop Transfer from Dammam Airport to Doha",
  overviewParagraphs: [
    "Flying into King Fahd International Airport and continuing overland to Qatar is a popular option for business travelers, event attendees, and families who prefer a private, direct journey over connecting flights. Our service picks you up at DMM arrivals and drives the entire route to Doha in one vehicle.",
    "The route runs south through Al-Ahsa and Hofuf before reaching the Salwa border crossing (Abu Samra on the Qatari side) — the sole land gateway between the two countries, extensively upgraded in recent years to handle high passenger volumes efficiently.",
    "Unlike the Bahrain causeway, Saudi-registered vehicles with proper authorization are able to complete the full journey into Qatar, meaning your driver stays with you from DMM arrivals all the way to your Doha hotel, residence, or Hamad International Airport.",
  ],
  borderProcessTitle: "Salwa / Abu Samra Crossing Process",
  borderProcessParagraphs: [
    "From DMM Airport, the drive to the Salwa border takes roughly 2.5–3 hours via the Al-Ahsa route. We build in a rest stop along the way for longer journeys.",
    "At the Saudi exit post, passengers clear passport control and the vehicle undergoes a standard customs check. On the Qatari side at Abu Samra, travelers present a valid passport along with a Hayya Card (for event ticket holders) or an approved Qatar visa for non-GCC nationals.",
    "GCC nationals cross with just their national ID. The Abu Samra facility has been significantly modernized, and typical processing during off-peak hours is 30–60 minutes total for both sides combined.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Hayya Card or valid Qatar entry visa (non-GCC nationals)",
    "GCC national ID (for Saudi/Qatari/GCC citizens)",
    "Confirmed pickup flight details at DMM",
    "Doha drop-off address or hotel confirmation",
  ],
  pickupPoints: ["DMM Airport arrivals hall (Terminal 1)", "Dammam city hotels", "Al Khobar business district", "Al-Ahsa (en route stop available)", "Dhahran corporate offices"],
  dropoffInfo: "Direct door-to-door drop-off anywhere in Doha — hotels, residential towers, corporate offices, or Hamad International Airport (DOH) for onward connections.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the long-distance drive with reclining seats." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra legroom and luggage space for the 4.5–5.5 hour journey." },
    { name: "Van", capacity: "6–10 passengers", note: "Popular for event groups and families heading to Doha." },
  ],
  faqs: [
    { q: "Does the driver stay with me for the whole trip to Doha?", a: "Yes. Unlike the Bahrain causeway route, our vehicles and drivers are authorized to complete the full journey from DMM Airport into Qatar and to your final Doha address." },
    { q: "What does the price include?", a: "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included." },
    { q: "Do I need a Hayya Card for this route?", a: "A Hayya Card is required only if you're attending an event that issues one; otherwise a standard Qatar visa or GCC national ID applies. Check current entry requirements before booking." },
    { q: "How long is the total trip including the border?", a: "Typically 4.5–5.5 hours door-to-door, including the drive from DMM, the Salwa/Abu Samra crossing, and the final leg into Doha." },
    { q: "Is it cheaper than flying DMM to Doha?", a: "For groups of 2 or more, the private taxi is often comparable to or cheaper than multiple flight tickets, plus you avoid layovers and extra airport transfers on both ends." },
    { q: "Can I be dropped at Hamad International Airport instead of a hotel?", a: "Yes, we can route your drop-off directly to Hamad International Airport (DOH) if you have an onward connecting flight." },
  ],
  relatedRoutes: [
    { href: "/distance/doha-to-dammam", label: "Doha–Dammam Distance & Travel Time Guide" },
    { href: "/qatar-to-dammam-taxi-service", label: "Qatar to Dammam Taxi" },
    { href: "/qatar-to-riyadh-taxi-service", label: "Qatar to Riyadh Taxi" },
    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia to Qatar Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Doha Transfer",
  lastReviewed: "August 2026",
  stops: [
    { name: "Al-Ahsa / Hofuf", note: "A scheduled midway rest stop on longer journeys — fuel, food, and prayer facilities along the route." },
  ],
  reviews: [],
};

/* ── 4. Dammam Airport → Riyadh ─────────────────────────────── */
export const dammamAirportToRiyadh: RouteData = {
  slug: "dammam-airport-to-riyadh-taxi-service",
  tags: ["business", "airport"],
  priority: 1,
  reverseSlug: "riyadh-to-dammam-airport-taxi-service",
  fromSlug: "dammam",
  toSlug: "riyadh",
  origin: "Dammam Airport",
  destination: "Riyadh",
  isCrossBorder: false,
  eyebrow: "Intercity Airport Transfer",
  h1: "Dammam Airport to Riyadh — Executive Car Transfer Service",
  intro: "Private intercity transfer from King Fahd International Airport straight to Riyadh — the capital's business district, government offices, or your hotel. Fixed pricing, executive vehicles, and door-to-door comfort on the Dammam–Riyadh highway.",
  breadcrumbLabel: "Dammam Airport → Riyadh",
  distance: "~400 km",
  travelTime: "3.5 – 4.5 hours",
  heroImage: "/images/airport-terminal.jpg",
  overviewTitle: "Direct Highway Transfer from Dammam Airport to Riyadh",
  overviewParagraphs: [
    "The Dammam–Riyadh corridor is one of Saudi Arabia's busiest intercity routes, connecting the Eastern Province's oil and logistics hub to the capital's government and financial center. Many executives, officials, and families prefer a private door-to-door transfer over a domestic connecting flight, especially with luggage or when arriving outside regular flight schedules.",
    "The route follows Highway 40, a modern, well-lit dual carriageway crossing the eastern desert plateau, with rest-stop facilities roughly at the midpoint near Al-Ahsa/Hofuf turnoff for longer journeys.",
    "Whether you're heading into KAFD, Olaya, Diriyah, or a government ministry appointment, our drivers plan the route around Riyadh's peak traffic hours to get you to your exact destination efficiently.",
  ],
  documents: [
    "Valid ID or passport for identification",
    "Confirmed flight number for airport pickup",
    "Riyadh drop-off address or hotel confirmation",
  ],
  pickupPoints: ["DMM Airport arrivals hall (Terminal 1)", "Dammam city hotels", "Al Khobar business district", "Dhahran corporate offices", "King Fahd Causeway (combined itineraries)"],
  dropoffInfo: "Direct drop-off anywhere in Riyadh — KAFD, Olaya, Diriyah, government ministries, or King Khalid International Airport (RUH) for onward connections.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Ideal for solo executive travel between the two cities." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular for families and business teams with extra luggage." },
    { name: "Van", capacity: "6–10 passengers", note: "Best for corporate groups traveling together to Riyadh." },
  ],
  faqs: [
    { q: "Is it faster to fly or take a private taxi from Dammam to Riyadh?", a: "Flying is faster in the air, but once you factor in check-in, security, and baggage collection at both airports, a direct door-to-door taxi (3.5–4.5 hours) is often comparable in total time and far more convenient with luggage." },
    { q: "Can you arrange a corporate account for regular Dammam–Riyadh transfers?", a: "Yes, we offer monthly invoiced corporate accounts for businesses that regularly move staff between the Eastern Province and Riyadh." },
    { q: "Do you offer a rest stop on the way?", a: "Yes, drivers can stop near the Al-Ahsa/Hofuf area roughly midway if requested, or continue non-stop if you prefer the fastest transfer." },
    { q: "Can I book a late-night pickup after an international DMM arrival?", a: "Yes, we run 24/7. Overnight departures also mean lighter traffic and a smoother drive into Riyadh." },
    { q: "Do you serve King Khalid International Airport as a drop-off?", a: "Yes, if you have an onward flight from Riyadh, we can drop you directly at RUH instead of a city address." },
  ],
  relatedRoutes: [
    { href: "/riyadh-to-dammam-guide", label: "Riyadh to Dammam Travel Guide" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/dammam-airport-taxi-service", label: "Dammam Airport Taxi Service" },
    { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi Service" },
  ],
  ctaText: "Book Your Riyadh Transfer",
  stops: [
    { name: "Al-Ahsa / Hofuf", note: "Optional midway stop for a break, roughly halfway between the airport and Riyadh." },
  ],
  practicalInfo: [
    { title: "Luggage-heavy arrivals", note: "This route is popular with travelers carrying more luggage than a domestic flight allows — the trunk space is factored in when we assign your vehicle." },
    { title: "Overnight flights", note: "We run this transfer 24/7 — a late-night DMM arrival means lighter Highway 40 traffic into Riyadh." },
  ],
  reviews: [],
};

/* ── 5. Bahrain → Dammam ────────────────────────────────────── */
export const bahrainToDammam: RouteData = {
  slug: "bahrain-to-dammam-taxi-service",
  tags: ["gcc"],
  priority: 1,
  reverseSlug: "dammam-to-bahrain-taxi-service",
  toSlug: "dammam",
  origin: "Bahrain",
  destination: "Dammam",
  isCrossBorder: true,
  borderCrossingName: "King Fahd Causeway",
  // Starting from 500 SAR per car, sedan, one way: the same fare as the
  // Dammam → Bahrain direction (owner confirmed for this direction, 4 Dec 2026).
  pricing: {
    currency: "SAR",
    amount: 500,
    basis: "starting",
    direction: "one-way",
    vehicleSlugs: ["toyota-camry"],
    includes: CROSS_BORDER_INCLUSIONS,
    excludes: CROSS_BORDER_EXCLUSIONS,
    confirmedOn: "4 December 2026",
  },
  eyebrow: "Border Crossing Transfer",
  h1: "Bahrain to Dammam Taxi — Private Car over King Fahd Causeway",
  intro: "Private door-to-door transfer from Bahrain across the King Fahd Causeway into Dammam, Saudi Arabia — one vehicle and a licensed driver from your Bahrain address through the crossing to the Eastern Province.",
  breadcrumbLabel: "Bahrain → Dammam",
  distance: "~65 km",
  travelTime: "1 – 2 hours (incl. causeway)",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Door-to-Door Crossing from Bahrain into Dammam",
  overviewParagraphs: [
    "Traveling from Manama, Seef, or anywhere in Bahrain into Saudi Arabia's Eastern Province is a frequent trip for shoppers, families, weekend visitors, and business travelers. The King Fahd Causeway is the only land link between the two countries, and getting the logistics right on both sides makes the difference between a smooth trip and a frustrating one.",
    "We cover the full journey: a licensed driver collects you from your hotel or residence in Bahrain, takes you across the causeway, and continues directly into Dammam, Khobar or Dhahran once you have cleared Saudi passport control and customs.",
    "The crossing itself is the part most travellers worry about. Our drivers make it regularly, know the lanes and the paperwork checks, and stay with you through it — so a booking is one journey rather than a set of legs you have to join up yourself.",
  ],
  borderProcessTitle: "Crossing from Bahrain to Saudi Arabia",
  borderProcessParagraphs: [
    "Your driver collects you in Bahrain and reaches the causeway entry point in roughly 20–25 minutes from central Manama, depending on traffic.",
    "At the Bahrain exit post, standard passport checks apply. On the Saudi side, GCC nationals cross with a national ID; other nationalities need a valid Saudi visa or Iqama (residency permit) if returning as a resident.",
    "Once you have cleared Saudi immigration and customs, the drive continues to your final address — typically a further 25–35 minutes to central Dammam, Khobar or Dhahran.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi visa, Iqama (residency permit), or GCC national ID",
    "Confirmed Bahrain pickup address and time",
    "Dammam/Khobar/Dhahran drop-off address",
  ],
  pickupPoints: ["Manama hotels", "Seef District", "Bahrain International Airport", "Juffair area", "Amwaj Islands"],
  dropoffInfo: "Standard onward drop-off anywhere in Dammam, Al Khobar, or Dhahran — hotels, residential compounds, or King Fahd International Airport for onward flights.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Efficient for solo or couple crossings into Dammam." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra space for shopping trips and family visits." },
    { name: "Van", capacity: "6–10 passengers", note: "For families or groups making the trip together." },
  ],
  faqs: [
    { q: "Do I stay in the same vehicle across the causeway?", a: "Yes — the booking is door to door. Your driver takes you through the crossing and on to your address in the Eastern Province." },
    { q: "Do GCC nationals need a visa to enter Saudi Arabia this way?", a: "No, GCC nationals cross with just their national ID. Other nationalities need a valid Saudi visa or valid Iqama if returning as a resident." },
    { q: "How much time should I allow from Bahrain to catch a flight at Dammam Airport?", a: "Allow for the causeway crossing, then roughly 45–55 minutes from the causeway to King Fahd International Airport, plus the check-in time your airline advises. Leave extra margin on Thursday and Friday evenings, when the causeway is busiest." },
    { q: "Can you drop me directly at Dammam Airport for a flight?", a: "Yes, we can route your final drop-off to King Fahd International Airport instead of a city address if you have an onward flight." },
    { q: "How far in advance should I book a Bahrain to Dammam transfer?", a: "At least 24 hours ahead where you can, so the pickup is scheduled around the quieter crossing times and the right vehicle is reserved for your group." },
    { q: "Is the causeway busy on weekends?", a: "Yes, Thursday and Friday evenings see the heaviest weekend leisure traffic in both directions. Weekday mornings are typically the quickest time to cross." },
    { q: "What is the road distance from Bahrain to Dammam?", a: "Around 65 km including the King Fahd Causeway itself — short in distance, though total journey time runs 1–2 hours once passport and customs processing at the mid-causeway checkpoint are included. See our full distance and travel-time guide for a detailed breakdown." },
    { q: "How long does the Bahrain to Dammam journey actually take?", a: "Plan for 1–2 hours door to door. Roughly 20–25 minutes from central Manama to the causeway entry point, then the crossing itself (the variable part, depending on checkpoint traffic), then a further 25–35 minutes into Dammam, Khobar or Dhahran. Weekday mornings run at the quicker end of that range." },
    { q: "Is the King Fahd Causeway open 24 hours?", a: "Yes, the causeway operates around the clock, and we run this transfer 24/7 — including overnight crossings, which are typically quieter at the checkpoint than daytime or weekend-evening ones." },
    { q: "Can you collect me from Bahrain International Airport?", a: "Yes — airport pickup in Bahrain is one of our standard collection points for this route, alongside Manama hotels, Seef, Juffair and Amwaj Islands. Share your flight number when booking so the pickup is timed to your landing." },
    { q: "I'm crossing for shopping — is there space for bags on the return?", a: "Yes, and it's worth mentioning at booking. Shopping trips into the Eastern Province are one of the most common reasons for this crossing, and if you expect to return with significantly more luggage than you left with, we'll allocate an SUV or van rather than a sedan." },
  ],
  practicalInfo: [
    { title: "Weekend timing", note: "Thursday and Friday evenings carry the heaviest leisure traffic across the causeway in both directions. If your schedule is flexible, a weekday morning crossing is consistently the quickest." },
    { title: "Documents decide your crossing speed", note: "The single biggest variable you control is paperwork readiness — GCC national ID, or passport plus valid Saudi visa or Iqama, in hand before you reach the checkpoint rather than in a bag in the boot." },
    { title: "Onward Eastern Province destinations", note: "Dammam, Al Khobar and Dhahran are each a slightly different final leg from the causeway exit. Confirming which one you're heading to at booking lets the Saudi-side driver plan the route rather than ask on arrival." },
  ],
  relatedRoutes: [
    { href: "/distance/bahrain-to-dammam", label: "Bahrain to Dammam Distance & Travel Time Guide" },
    { href: "/guides/bahrain-saudi-commuter-guide", label: "Commuting Between Bahrain & the Eastern Province" },
    { href: "/dammam-to-bahrain-taxi-service", label: "Dammam to Bahrain Taxi (return trip)" },
    { href: "/dammam-airport-to-bahrain-taxi-service", label: "Dammam Airport to Bahrain Taxi" },
    { href: "/khobar-to-bahrain-taxi-service", label: "Khobar to Bahrain Taxi" },
    { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia to Bahrain Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/riyadh-to-bahrain-taxi-service", label: "Riyadh to Bahrain Taxi" },
    { href: "/bahrain-to-jubail-taxi-service", label: "Bahrain to Jubail Transfer" },
    { href: "/jubail-to-bahrain-taxi-service", label: "Jubail to Bahrain Taxi" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Crossing to Dammam",
  lastReviewed: "August 2026",
  reviews: [],
};

/* ── 5b. Bahrain → Jubail ───────────────────────────────────────
   Search Query Content Map, §D — the one new route page the query audit
   justified: every other significant Bahrain<->Saudi city pair (Dammam,
   Riyadh) already has its own dedicated page in this family, so a
   Jubail-only FAQ buried on the city page would be the inconsistent
   choice. Distinct content angle from bahrainToDammam: Jubail's traffic is
   overwhelmingly contractor/business travel (SABIC, the Royal Commission,
   Industrial City gate access), not the shopper/family framing that fits
   Dammam and Khobar. */
export const bahrainToJubail: RouteData = {
  slug: "bahrain-to-jubail-taxi-service",
  tags: ["gcc", "business"],
  priority: 2,
  reverseSlug: "jubail-to-bahrain-taxi-service",
  toSlug: "jubail",
  origin: "Bahrain",
  destination: "Jubail",
  isCrossBorder: true,
  borderCrossingName: "King Fahd Causeway",
  eyebrow: "Border Crossing Transfer",
  h1: "Bahrain to Jubail Taxi & Private Transfer Service",
  intro: "Private car and chauffeur transfer from Bahrain across the King Fahd Causeway and on to Jubail Industrial City — the extended leg past Dammam and Khobar that a regular causeway taxi doesn't cover.",
  breadcrumbLabel: "Bahrain → Jubail",
  distance: "~160 km (causeway + onward leg)",
  travelTime: "2.5 – 3 hours (incl. causeway)",
  heroImage: "/destinations/dammam-eastern-province-skyline.webp",
  overviewTitle: "Bahrain to Jubail: The Causeway Plus the Onward Leg",
  overviewParagraphs: [
    "Jubail sits roughly an hour further up the coast from Dammam and Khobar, which means a Bahrain to Jubail trip is really two legs joined into one booking: the King Fahd Causeway crossing itself, then a further stretch north into Jubail Industrial City or the Royal Commission residential district.",
    "A meaningful share of this route's travelers are contractors, technical staff, and business visitors continuing on to a SABIC or petrochemical-sector assignment rather than stopping in Dammam — Jubail's own service area is built around that same traffic, and this route exists specifically to connect the two without a separate booking or a layover in Khobar.",
    "The booking covers the whole run door to door: one vehicle and a licensed driver from your Bahrain address, across the causeway, and north to your final gate or address in Jubail.",
  ],
  borderProcessTitle: "Crossing from Bahrain, Then On to Jubail",
  borderProcessParagraphs: [
    "Your driver collects you from your hotel, residence or Bahrain International Airport and reaches the causeway checkpoint in roughly 20–25 minutes from central Manama.",
    "GCC nationals cross with a national ID; other nationalities need a valid Saudi visa or Iqama if returning as a resident. Once you have cleared Saudi passport control and customs, the drive continues north without a change of vehicle.",
    "The final stretch from the causeway through Dammam/Khobar and up to Jubail typically adds another 50–70 minutes, depending on which part of the Industrial City or residential district you're headed to.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi visa, Iqama (residency permit), or GCC national ID",
    "Confirmed Bahrain pickup address and time",
    "Jubail gate, site, or address details for first-time Industrial City arrivals",
  ],
  pickupPoints: ["Manama hotels", "Seef District", "Bahrain International Airport", "Juffair area"],
  dropoffInfo: "Standard drop-off anywhere in Jubail — Industrial City gates, SABIC headquarters area, Royal Commission guesthouses, or the Jubail Commercial Area. Confirm your exact gate or site pass requirements in advance for first-time contractor arrivals.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for a solo contractor or business traveler making the full trip." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra room for technical staff traveling with equipment or extra luggage." },
    { name: "Van", capacity: "6–10 passengers", note: "For project teams or family groups making the trip together." },
  ],
  faqs: [
    { q: "Do I stay in the same vehicle across the causeway?", a: "Yes — one vehicle and driver cover the journey from your Bahrain pickup, through the crossing, to your address or site gate in Jubail." },
    { q: "Is Bahrain to Jubail a common route, or mostly one-off trips?", a: "It's a regular route for us — a steady share of our Bahrain pickups are contractors and technical staff continuing on to Jubail Industrial City or a Royal Commission assignment, not just Dammam or Khobar." },
    { q: "Do your drivers have access to Jubail Industrial City gates?", a: "Yes — the same drivers who serve Jubail's own contractor traffic run this route, and are familiar with the major entry gates and standard site-pass procedures." },
    { q: "How much longer is this than a Bahrain to Dammam trip?", a: "Roughly 50–70 minutes longer than stopping in Dammam or Khobar, since Jubail is a further stretch up the coast — worth knowing when planning arrival timing." },
    { q: "Can you drop me at a specific SABIC or contractor site?", a: "Yes — share your exact gate, site, or address when booking, and for first-time arrivals we recommend confirming badge/pass requirements a day ahead so the driver isn't held up at security." },
    { q: "Is there an airport in Jubail I could fly into instead?", a: "No — Jubail has no airport of its own. Most travelers either take this causeway route from Bahrain or connect via King Fahd International Airport in Dammam, about an hour south of Jubail." },
    { q: "How far in advance should I book?", a: "At least 24 hours ahead where you can, so the pickup time, the vehicle and any site-gate requirements in Jubail are all confirmed before you travel." },
  ],
  relatedRoutes: [
    { href: "/distance/bahrain-to-jubail", label: "Bahrain to Jubail Distance & Travel Time Guide" },
    { href: "/jubail-to-bahrain-taxi-service", label: "Jubail to Bahrain Taxi (return trip)" },
    { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain to Dammam Taxi" },
    { href: "/services/jubail", label: "Jubail Taxi Service" },
    { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia to Bahrain Taxi" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Jubail Transfer",
  lastReviewed: "August 26, 2026",
};

/* ── 6. Qatar → Riyadh ──────────────────────────────────────── */
export const qatarToRiyadh: RouteData = {
  slug: "qatar-to-riyadh-taxi-service",
  tags: ["gcc"],
  priority: 1,
  reverseSlug: "riyadh-to-qatar-taxi-service",
  toSlug: "riyadh",
  origin: "Qatar",
  destination: "Riyadh",
  isCrossBorder: true,
  borderCrossingName: "Salwa / Abu Samra Border",
  eyebrow: "Long-Distance Border Transfer",
  h1: "Doha to Riyadh Taxi — Private Car from Qatar to Riyadh",
  intro: "Private door-to-door transfer from Doha, Qatar, to Riyadh, Saudi Arabia's capital, via the Salwa (Abu Samra) land border. One vehicle for the entire journey — no layovers, no changing rides, direct to your Riyadh destination.",
  breadcrumbLabel: "Qatar → Riyadh",
  distance: "~580 km",
  travelTime: "6.5 – 7.5 hours (incl. border)",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Non-Stop Land Transfer from Doha to Riyadh",
  overviewParagraphs: [
    "For business travelers, diplomatic missions, and families who prefer a private overland journey to flying, the Doha–Riyadh route is a long but comfortable drive across the Salwa border into the heart of Saudi Arabia. It's especially popular around major events, GCC summits, and for travelers avoiding connecting flights.",
    "The journey departs Doha westward to the Abu Samra border post, crosses into Saudi Arabia at Salwa, then continues north-west across the Eastern Province and central desert plateau to Riyadh — one continuous route covered by a single vehicle and driver.",
    "Given the distance, we build in a scheduled rest stop roughly midway (typically near Al-Ahsa or Hofuf), and offer executive vehicles with extra legroom for the multi-hour drive.",
  ],
  borderProcessTitle: "Salwa / Abu Samra Crossing on This Route",
  borderProcessParagraphs: [
    "From central Doha, the drive to Abu Samra takes around 1 hour. Passengers present passports for Qatari exit formalities before proceeding to the Saudi entry post at Salwa.",
    "GCC nationals cross with their national ID; other nationalities need a valid Saudi visa. Vehicle customs checks apply on both sides, and the crossing typically takes 30–60 minutes combined during off-peak hours.",
    "After clearing into Saudi Arabia, the remaining drive to Riyadh continues via Al-Ahsa and the eastern highway network — roughly 5 hours from the border to the capital.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi entry visa or GCC national ID",
    "Qatar exit clearance (standard for residents/visitors)",
    "Riyadh drop-off address or hotel confirmation",
    "Flight or onward travel details if applicable",
  ],
  pickupPoints: ["Doha hotels (West Bay, The Pearl)", "Hamad International Airport", "Lusail", "Al Wakrah", "Doha corporate offices"],
  dropoffInfo: "Direct drop-off anywhere in Riyadh — KAFD, Olaya, Diriyah, government ministries, or King Khalid International Airport for onward connections.",
  // Same fares as Riyadh to Doha (owner, 20 Nov 2026).
  fareTable: {
    heading: "Doha to Riyadh Taxi Price",
    intro: "One fixed fare per vehicle, whether you travel alone or fill every seat. The same fares apply in both directions.",
    currency: "SAR",
    direction: "one-way",
    confirmedOn: "20 November 2026",
    rows: RIYADH_DOHA_FARE_ROWS,
    notes: [
      "Prices are per vehicle, not per person.",
      "The fare covers fuel, tolls, your driver for the whole journey, and the vehicle's border fees and insurance for the crossing.",
      "Visas, meals, extra stops and extra waiting time are not included. Prices may vary by date and availability. The Chery Tiggo and round trips are quoted on WhatsApp, and we confirm the final fare there before you book.",
    ],
    includedHeading: "What's Included in Your Doha to Riyadh Fare",
    includes: CROSS_BORDER_INCLUSIONS,
    excludes: CROSS_BORDER_EXCLUSIONS,
  },
  vehicleOptions: RIYADH_DOHA_VEHICLE_OPTIONS,
  faqs: [
    { q: "How much is a taxi from Doha to Riyadh?", a: "Starting from 1,500 SAR one way per vehicle in a Suzuki Ertiga or Toyota Veloz, 2,500 SAR in a Chevrolet Tahoe or GMC Yukon, and 4,500 SAR in a Force Urbania van. A Chery Tiggo is quoted on WhatsApp." },
    { q: "Is a single driver used for the entire Doha to Riyadh trip?", a: "Yes, one vehicle and driver cover the full route from Doha, through the Salwa border, to your final Riyadh destination — no vehicle changes required." },
    { q: "How long does the full journey take?", a: "Typically 6.5–7.5 hours including the border crossing and a scheduled rest stop, depending on traffic and border processing times." },
    { q: "Do I need a visa to enter Saudi Arabia from Qatar this way?", a: "Non-GCC nationals need a valid Saudi entry visa. GCC nationals can cross with just their national ID." },
    { q: "Can this trip be booked for a group or delegation?", a: "Yes, we regularly arrange multi-vehicle convoys for delegations, corporate groups, and event attendees traveling between Doha and Riyadh." },
    { q: "Is it better to fly or drive this route?", a: "Flying is faster overall, but for groups, those with excess luggage, or travelers who prefer privacy and flexibility over airport processes, the direct drive is a strong alternative." },
  ],
  relatedRoutes: [
    { href: "/riyadh-to-qatar-taxi-service", label: "Riyadh to Doha Taxi" },
    { href: "/distance/doha-to-riyadh", label: "Doha to Riyadh Distance & Travel Time Guide" },
    { href: "/dammam-airport-to-qatar-taxi-service", label: "Dammam Airport to Qatar Taxi" },
    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia to Qatar Taxi" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Doha to Riyadh Transfer",
  lastReviewed: "20 November 2026",
  stops: [
    { name: "Al-Ahsa area", note: "Scheduled rest stop roughly midway through Saudi Arabia, after clearing the Salwa border." },
  ],
  reviews: [],
};

/* ── 7. Khafji → Kuwait ─────────────────────────────────────── */
export const khafjiToKuwait: RouteData = {
  slug: "khafji-to-kuwait-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "kuwait-to-khafji-taxi-service",
  origin: "Khafji",
  destination: "Kuwait",
  isCrossBorder: true,
  borderCrossingName: "Al Khafji / Al Nuwaiseeb Border",
  eyebrow: "Border Crossing Transfer",
  h1: "Khafji to Kuwait Private Taxi & Border Transfer — 24/7",
  intro: "Direct taxi transfer from Al Khafji, Saudi Arabia, across the Al Nuwaiseeb border crossing into Kuwait. The shortest and most direct land route between the two countries — ideal for business travelers, workers, and families.",
  breadcrumbLabel: "Khafji → Kuwait",
  // Map routing (OSRM), 12 Dec 2026: 124.4 km and 86 min of driving to
  // central Kuwait City. The page is the bespoke KhafjiKuwaitPage
  // (lib/khafjiKuwait.ts); this entry feeds the hubs, sitemap and routeFare().
  distance: "~15 km to border / ~125 km to Kuwait City",
  travelTime: "~1 h 25 min driving, 2 – 3 hours with the border",
  // Same fares as Kuwait → Khafji (KK_VEHICLES): from 450 SAR.
  pricing: {
    currency: KK_CURRENCY,
    amount: KK_FROM,
    basis: "starting",
    direction: "one-way",
    vehicleSlugs: KK_VEHICLES.filter((v) => v.amount != null).map((v) => v.slug),
    includes: CROSS_BORDER_INCLUSIONS,
    excludes: CROSS_BORDER_EXCLUSIONS,
    confirmedOn: "12 December 2026",
  },
  vehicleSlugs: KUWAIT_VEHICLE_SLUGS,
  checklist: KSA_KUWAIT_CHECKLIST,
  heroImage: "/images/fleet-suv.jpg",
  overviewTitle: "Shortest Land Route from Saudi Arabia into Kuwait",
  overviewParagraphs: [
    "Al Khafji, Saudi Arabia's northernmost Gulf coast city, sits just a short drive from the Al Nuwaiseeb border crossing — the primary land gateway into Kuwait for travelers, commuters, and the region's oil and gas workforce. It's the most direct crossing point between the two countries, far shorter than routing via Riyadh.",
    "Our drivers handle the short approach from Khafji to the border, guide you through the crossing, and continue the drive north into Kuwait — typically ending in Kuwait City, Al Ahmadi, or Fahaheel depending on your destination.",
    "This route is especially popular with GCC nationals, cross-border commuters working in the joint Neutral Zone oil fields, and families with connections on both sides of the border.",
  ],
  borderProcessTitle: "Al Nuwaiseeb Border Crossing Process",
  borderProcessParagraphs: [
    "From Khafji city center, the drive to the Saudi exit checkpoint takes about 15–20 minutes. Passengers present passports and vehicle documents at the Saudi post.",
    "GCC nationals cross with their national ID card — no passport stamp required in most cases. Non-GCC nationals need a valid Kuwait entry visa, which can often be arranged as a visa-on-arrival for eligible passport holders or in advance online.",
    "The crossing is open 24 hours and well-equipped for regular commuter and commercial traffic. Processing typically takes 30–90 minutes outside peak periods, but can extend to several hours on Thursday/Friday evenings and public holidays — we plan pickup times around known busy windows where possible. A mandatory third-party vehicle insurance policy and a small road toll are purchased at the border complex before crossing.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Kuwait entry visa or visa-on-arrival eligibility (non-GCC nationals)",
    "GCC national ID (for Saudi/Kuwaiti/GCC citizens)",
    "Iqama or Saudi residency proof (for expatriates)",
    "Kuwait drop-off address confirmation",
  ],
  pickupPoints: ["Al Khafji city center", "Khafji Joint Operations (KJO) compound", "Khafji hotels", "Ras Al Khafji coastal area"],
  dropoffInfo: "Direct drop-off in Kuwait City, Al Ahmadi, Fahaheel, or Kuwait International Airport for onward connections.",
  // Owns the border searches ("khafji border kuwait", "nuwaiseeb border",
  // "تاكسي الخفجي"): docs/seo/kuwait/keyword-map.md.
  contentSections: [
    {
      id: "khafji-nuwaiseeb-border",
      placement: "afterBorder",
      eyebrow: "Border guide",
      heading: "The Al Khafji–Al Nuwaiseeb Border Crossing (Khafji Border, Kuwait)",
      paragraphs: [
        "The Al Khafji–Al Nuwaiseeb crossing is the coastal land border between Saudi Arabia and Kuwait, on the Gulf road: Route 95 on the Saudi side and Route 40 on the Kuwaiti side. Al Khafji is the Saudi post; Al Nuwaiseeb (also written Nuwaiseb) is the Kuwaiti post.",
        "It is the crossing for trips from Khafji and Dammam, and the one our [Riyadh to Kuwait taxi](/riyadh-to-kuwait-taxi-service) uses. You pass the Saudi exit post and then the Kuwaiti entry post in the same car: your driver handles the vehicle's insurance, toll and papers, and each passenger shows their own passport or GCC ID.",
      ],
      table: {
        head: ["", "Detail"],
        rows: [
          ["Saudi post", "Al Khafji (منفذ الخفجي)"],
          ["Kuwaiti post", "Al Nuwaiseeb (منفذ النويصيب)"],
          ["From Khafji city", "About 15 km, 15–20 minutes"],
          ["On to Kuwait City", "About 125 km from Khafji in total, about 1.5 hours of driving"],
          ["Open", "24 hours"],
          ["Waiting time", "Varies; Thursday and Friday evenings and public holidays are busiest"],
          ["Driver handles", "Vehicle insurance, toll and vehicle papers"],
          ["You bring", "Passport or GCC ID, and a Kuwait visa or eVisa if your nationality needs one"],
        ],
      },
      outro: [
        "Coming from further south? See the [Dammam to Kuwait taxi](/dammam-to-kuwait-taxi-service) and the full [Saudi Arabia to Kuwait by road guide](/guides/saudi-arabia-to-kuwait-by-road).",
      ],
      subtle: true,
    },
  ],
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Quick and efficient for the short border crossing route." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular with oil and gas industry commuters." },
    { name: "Van", capacity: "6–10 passengers", note: "For crews and families crossing together." },
  ],
  faqs: [
    { q: "Is Al Nuwaiseeb the closest crossing from Khafji to Kuwait?", a: "Yes, Al Nuwaiseeb (Al Khafji border post) is the primary and most direct land crossing between Saudi Arabia and Kuwait, just a short drive from Khafji city." },
    { q: "Do GCC nationals need a visa for this crossing?", a: "No, GCC nationals can cross with just their national ID card in most cases — no visa or passport stamp typically required." },
    { q: "Can non-GCC nationals get a visa on arrival at this border?", a: "Many nationalities are eligible for a Kuwait visa-on-arrival at land borders, but requirements change — we recommend confirming your specific eligibility before travel." },
    { q: "How long can the border crossing take?", a: "The Al Nuwaiseeb crossing runs 24 hours and is usually 30–90 minutes for passenger vehicles, but Thursday/Friday evenings and public holidays can see waits of 2–4 hours. We schedule pickups to avoid the worst peak windows where possible." },
    { q: "Is vehicle insurance required to cross?", a: "Yes, a mandatory third-party vehicle insurance policy and a small road toll are purchased at the border complex before entering Kuwait — this is included in our service and handled by your driver." },
    { q: "Do you serve workers commuting to the Neutral Zone oil fields?", a: "Yes, this route is regularly used by workers and contractors in the shared Saudi-Kuwait Neutral Zone oil operations, and we're familiar with the schedules and pickup points involved." },
    { q: "Can I combine this with a Dammam Airport pickup?", a: "Yes — book our Dammam Airport to Khafji service first, then continue with this Khafji to Kuwait leg, or ask us to arrange the combined itinerary in one booking." },
  ],
  relatedRoutes: [
    { href: "/kuwait-to-khafji-taxi-service", label: "Kuwait to Khafji taxi" },
    { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait taxi" },
    { href: "/distance/khafji-to-kuwait", label: "Khafji to Kuwait Distance & Border Crossing Time" },
    { href: "/kuwait-to-dammam-taxi-service", label: "Kuwait to Dammam Taxi" },
    { href: "/dammam-airport-to-khafji-taxi-service", label: "Dammam Airport to Khafji Taxi" },
    { href: "/dammam-to-kuwait-taxi-service", label: "Dammam to Kuwait Taxi" },
    { href: "/kuwait-to-riyadh-taxi-service", label: "Kuwait to Riyadh Taxi" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Kuwait Border Crossing",
  lastReviewed: "19 November 2026",
};

/* ── 8. Riyadh → Bahrain ────────────────────────────────────── */
/**
 * One priced vehicle on the Riyadh to Bahrain page. Photos come from the
 * owner's fleet folder (Nov 2026): cropped to 5:4, number plates covered
 * with a Gulf Trip Service badge, served as 800w and 400w WebP.
 */
const R2B_IMAGES = "/images/routes/riyadh-to-bahrain";
const R2K_IMAGES = "/images/routes/riyadh-to-kuwait";
function r2bVehicle(slug: string, name: string, category: string, passengers: string, luggage: string | undefined, amount: number | null, alt?: string): LandingVehicle {
  const base = `${R2B_IMAGES}/${slug}-riyadh-to-bahrain`;
  return {
    name, category, passengers, luggage, amount,
    image: {
      src: `${base}.webp`,
      srcSet: [{ src: `${base}-400.webp`, width: 400 }, { src: `${base}.webp`, width: 800 }],
      width: 800,
      height: 640,
      alt: alt ?? `${name} for private Riyadh to Bahrain taxi`,
    },
  };
}

export const riyadhToBahrain: RouteData = {
  slug: "riyadh-to-bahrain-taxi-service",
  tags: ["gcc"],
  priority: 1,
  reverseSlug: "bahrain-to-riyadh-taxi-service",
  fromSlug: "riyadh",
  origin: "Riyadh",
  destination: "Bahrain",
  isCrossBorder: true,
  borderCrossingName: "King Fahd Causeway",
  eyebrow: "Long-Distance Border Transfer",
  // No dash in the H1 (Nov 2026 brief). Rendered by RouteLanding.
  h1: "Riyadh to Bahrain Taxi and Executive Car Transfer",
  intro: "A private Riyadh to Bahrain taxi takes you from any Riyadh address across the King Fahd Causeway to Manama, Seef, Bahrain International Circuit or Bahrain International Airport, in one vehicle with one licensed driver. The drive is about 470 km and usually takes 4.5 to 5.5 hours including the causeway. Fixed fares are 1,250 SAR one way in an executive sedan and 1,500 SAR in an SUV or premium sedan.",
  breadcrumbLabel: "Riyadh to Bahrain Taxi",
  distance: "~470 km",
  travelTime: "4.5 – 5.5 hours (incl. causeway)",
  heroImage: "/images/routes/luxury-riyadh-to-bahrain-transfer.webp",
  heroImageAlt: "Luxury private car transfer from Riyadh to Bahrain via King Fahd Causeway",
  overviewTitle: "Direct Transfer from the Capital to Bahrain",
  overviewParagraphs: [
    "Travelers heading from Riyadh to Bahrain for business, weekend leisure trips, or family visits often prefer a private overland transfer to avoid connecting flights or airport-to-airport logistics on both ends. The route runs east across the Najd plateau to Dammam and Al Khobar before reaching the King Fahd Causeway.",
    "Our drivers cover the full route in an executive vehicle — the long drive east, the causeway crossing, and the final stretch into Manama, Seef or your Bahrain address — so the journey is one booking from your door to the destination.",
    "This route is popular around Bahrain Grand Prix weekends, GCC business travel, and family visits, when demand for reliable, private cross-border transport peaks.",
  ],
  borderProcessTitle: "Crossing the King Fahd Causeway from Riyadh",
  borderProcessParagraphs: [
    "The drive from Riyadh to the causeway takes roughly 4 hours, east on Highway 40 to Dammam and then through Al Khobar. We schedule a rest stop along the way for comfort.",
    "At the Saudi exit checkpoint, GCC nationals cross with their national ID; other nationalities require a valid Saudi exit clearance if resident, or standard passport control if visiting.",
    "On the Bahrain side, entry is via eVisa, visa-on-arrival or GCC ID depending on nationality. Once you are through, the drive continues straight to your address in the city.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Bahrain eVisa or visa-on-arrival eligibility confirmation",
    "GCC national ID (for Saudi/Bahraini/GCC citizens)",
    "Iqama plus a valid exit and re-entry visa (for Saudi residents)",
    "Confirmed Bahrain drop-off address",
  ],
  pickupPoints: ["Riyadh hotels (Olaya, KAFD)", "King Khalid International Airport", "Diriyah", "Riyadh corporate offices"],
  dropoffInfo: "Coordinated onward drop-off anywhere in Bahrain — Manama, Seef District, Bahrain International Circuit, or Bahrain International Airport.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–4 passengers", note: "Toyota Camry, 1,250 SAR one way." },
    { name: "SUV or Premium Sedan", capacity: "1–6 passengers", note: "GMC Yukon, Chevrolet Tahoe, Lexus ES, Ford Taurus and more, 1,500 SAR one way." },
    { name: "Van", capacity: "6–10 passengers", note: "For families or groups traveling together to Bahrain." },
  ],
  // Short, direct answers (Nov 2026 briefs: 25 words or fewer, key fact in
  // bold). RouteLanding renders the bold; FAQPage schema gets plain text.
  // Search-intent pass (12 Nov): distance, driving across, airport, bus,
  // and Bahrain taxi cost added; per-car, journey time and same-vehicle
  // answers merged into them. No competitor questions (owner, 12 Nov).
  faqs: [
    { q: "How much is a taxi from Riyadh to Bahrain?", a: "**1,250 SAR** in a sedan, **1,500 SAR** in an SUV or premium sedan, one way per car. Vans are priced on request." },
    { q: "How far is Riyadh from Bahrain by road?", a: "About **470 km** via Highway 40 and the King Fahd Causeway, usually **4.5–5.5 hours** door to door." },
    { q: "Can you drive from Saudi Arabia to Bahrain?", a: "**Yes**, over the **King Fahd Causeway**. Our car and driver cross with you, so you never change vehicles." },
    { q: "What documents do I need to cross into Bahrain by road?", a: "A **passport valid for 6+ months** plus a Bahrain visa, or a GCC ID. Saudi residents also need an Iqama and exit and re-entry visa." },
    { q: "Do you pick up from Riyadh airport?", a: "**Yes**, from every King Khalid Airport terminal, with **flight tracking** and the **first hour of waiting free**." },
    { q: "Is there a bus from Riyadh to Bahrain?", a: "**Yes**, intercity buses run station to station on a fixed timetable. A **private taxi goes door to door** and leaves when you're ready." },
    { q: "Is a taxi in Bahrain expensive?", a: "From Riyadh it's a **fixed fare**, with no meter running. Four people sharing a 1,250 SAR sedan pay **about 313 SAR each**." },
    { q: "Is this route busy during Bahrain Grand Prix weekends?", a: "**Yes, very busy.** Book early and expect longer causeway queues on race weekend." },
    { q: "Can you arrange a return trip as well?", a: "**Yes.** Book both legs together and we confirm the return price on WhatsApp before you travel." },
    { q: "Do you offer executive vehicles for this route?", a: "**Yes.** A Toyota Camry for **1,250 SAR**, or a Lexus ES, GMC Yukon or Chevrolet Tahoe for **1,500 SAR**." },
  ],
  relatedRoutes: [
    { href: "/distance/bahrain-to-riyadh", label: "Bahrain–Riyadh Distance & Travel Time Guide" },
    { href: "/bahrain-to-riyadh-taxi-service", label: "Bahrain to Riyadh Taxi" },
    { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain to Dammam Taxi" },
    { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia to Bahrain Taxi" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Riyadh to Bahrain Taxi",
  lastReviewed: "11 November 2026",
  stops: [
    { name: "Highway 40 rest stop", note: "Scheduled rest stop on the long drive east, before Dammam and the causeway crossing into Bahrain." },
  ],
  reviews: [],
  // Fares confirmed by the owner in the November 2026 briefs: per vehicle,
  // one way. 1,250 SAR for the Camry (was 1,000 until 12 Nov); 1,500 SAR for the Tahoe, Yukon,
  // Sequoia, Ford Taurus and Lexus ES (Lexus confirmed 12 Nov). Vans have
  // no confirmed fare.
  landing: {
    airportsServed: [{ name: "King Khalid International Airport", iataCode: "RUH" }],
    hero: {
      subheading: "Your private Riyadh to Bahrain taxi: one car and one licensed private driver from your door in Riyadh to your address in Bahrain, at a fixed fare agreed before you travel.",
      chips: [
        { icon: "shieldCheck", label: "Licensed drivers" },
        { icon: "clock", label: "24/7" },
        { icon: "car", label: "Same car across the causeway" },
        { icon: "messageCircle", label: "WhatsApp booking" },
      ],
      priceBadge: "Starting from 1,250 SAR",
      bookOnlineHref: "/book-online?from=Riyadh&to=Bahrain&mode=transfers",
      image: {
        src: "/images/routes/luxury-riyadh-to-bahrain-transfer.webp",
        srcSet: [
          { src: "/images/routes/luxury-riyadh-to-bahrain-transfer-768.webp", width: 768 },
          { src: "/images/routes/luxury-riyadh-to-bahrain-transfer-1280.webp", width: 1280 },
          { src: "/images/routes/luxury-riyadh-to-bahrain-transfer.webp", width: 1672 },
        ],
        width: 1672,
        height: 941,
        alt: "Luxury private car transfer from Riyadh to Bahrain via King Fahd Causeway",
        title: "Riyadh to Bahrain Private Transfer – Gulf Trip Service",
      },
    },
    form: {
      heading: "Book Your Riyadh to Bahrain Transfer",
      subheading: "Pick a date and a car. You confirm everything on the next step.",
      maxPassengers: 10,
      footerNote: "100% Private Transfers · Never Shared · Pickup from Any City in Saudi Arabia",
    },
    highlights: {
      heading: "Riyadh to Bahrain Route at a Glance",
      intro: "Private, door-to-door transfer from any Riyadh address to Manama, Seef, BIC or Bahrain Airport. One car, one driver, about **470 km by road** across the King Fahd Causeway, in **4.5–5.5 hours**, from **1,250 SAR**.",
      items: [
        { icon: "mapPin", label: "Distance", value: "~470 km" },
        { icon: "clock", label: "Journey time", value: "4.5–5.5 hrs incl. causeway", emphasis: true },
        { icon: "landmark", label: "Border", value: "King Fahd Causeway" },
        { icon: "route", label: "Route", value: "Highway 40 via Dammam and Al Khobar" },
        { icon: "coffee", label: "Rest stop", value: "1 rest stop included" },
        { icon: "tag", label: "Fixed fare", value: "Starting from 1,250 SAR", emphasis: true },
      ],
      note: "Times are estimates and vary with traffic and causeway queues.",
      link: { href: "/distance/bahrain-to-riyadh", label: "Riyadh to Bahrain distance by road" },
    },
    prices: {
      heading: "Riyadh to Bahrain Taxi Fare 2026",
      intro: "Fixed **per-car** fares, not per seat. One price covers the whole vehicle, fuel, tolls and causeway fees.",
      currency: "SAR",
      confirmedOn: "11 November 2026",
      // Capacities come from the fleet roster (fleetVehicles.ts) where the
      // owner has confirmed them. Models not in the roster use the page's
      // conservative SUV figure (5 passengers, 4 bags) or no bag figure,
      // and are listed for the owner to confirm.
      groups: [
        {
          heading: "Sedan · 1,250 SAR",
          vehicles: [
            r2bVehicle("toyota-camry", "Toyota Camry", "Executive Sedan", "1–4", "3", 1250, "Toyota Camry, a Riyadh to Bahrain cab for up to four"),
          ],
        },
        {
          heading: "SUV & Premium · 1,500 SAR",
          vehicles: [
            r2bVehicle("gmc-yukon", "GMC Yukon", "SUV", "1–6", "6", 1500, "Riyadh to Bahrain limousine (GMC Yukon)"),
            r2bVehicle("chevrolet-tahoe", "Chevrolet Tahoe", "SUV", "1–5", "4", 1500, "Chevrolet Tahoe, a private car Riyadh to Bahrain"),
            r2bVehicle("toyota-sequoia", "Toyota Sequoia", "SUV", "1–5", "4", 1500),
            r2bVehicle("ford-expedition", "Ford Expedition", "SUV", "1–5", "4", 1500),
            r2bVehicle("toyota-land-cruiser", "Toyota Land Cruiser", "SUV", "1–5", "4", 1500),
            r2bVehicle("toyota-land-cruiser-prado", "Toyota Land Cruiser Prado", "SUV", "1–6", undefined, 1500),
            // Sedans, not SUVs: priced at 1,500 SAR on the owner's instruction.
            r2bVehicle("ford-taurus", "Ford Taurus", "Premium Sedan", "1–3", "2", 1500),
            r2bVehicle("lexus-es", "Lexus ES", "Premium Sedan", "1–4", "3", 1500),
          ],
        },
        {
          heading: "Van · on request",
          vehicles: [
            r2bVehicle("toyota-hiace", "Toyota Hiace", "Van", "6–10", "8+", null),
            r2bVehicle("honda-odyssey", "Honda Odyssey", "Family Van", "1–6", undefined, null),
            r2bVehicle("toyota-innova", "Toyota Innova", "Family Van", "1–6", undefined, null),
            r2bVehicle("gac-mpv", "GAC MPV", "Family Van", "1–6", undefined, null),
          ],
        },
      ],
      privateVsShared: {
        title: "Private car or a shared seat?",
        body: "Shared seat services charge per person and wait until the car is full. A private car leaves when you are ready and goes door to door, and a family of three or four in a 1,250 SAR sedan pays about 313 to 417 SAR each.",
      },
      // Airport waiting confirmed by the owner 12 Nov: first hour free,
      // extra time charged. The extra-stop charge has no figure yet.
      fareFactors: {
        heading: "What affects the fare",
        items: [
          { icon: "car", label: "Vehicle type" },
          { icon: "mapPin", label: "Pickup outside Riyadh city, or extra stops" },
          { icon: "clock", label: "Airport waiting after the first free hour" },
        ],
      },
      note: "These rates are one way. Visas, personal entry fees and extra waiting time are not included, and round trips are quoted on WhatsApp. These are our own cars, photographed by our team; compare every model in [our fleet](/fleet).",
    },
    videos: {
      heading: "See Our Cars Before You Book",
      intro: "Short walkarounds filmed by our team. Number plates are covered for privacy.",
      items: [
        {
          src: "/videos/riyadh-to-bahrain/mitsubishi-outlander-walkaround.mp4",
          poster: "/videos/riyadh-to-bahrain/mitsubishi-outlander-walkaround-poster.webp",
          captions: "/videos/riyadh-to-bahrain/no-audio.vtt",
          width: 476,
          height: 848,
          title: "Mitsubishi Outlander exterior walkaround",
          description: "A walk around one of our Mitsubishi Outlander SUVs, front to back.",
          duration: "PT46S",
          uploadDate: "2026-11-11",
        },
        {
          src: "/videos/riyadh-to-bahrain/suv-cabin-walkaround.mp4",
          poster: "/videos/riyadh-to-bahrain/suv-cabin-walkaround-poster.webp",
          captions: "/videos/riyadh-to-bahrain/no-audio.vtt",
          width: 464,
          height: 832,
          title: "Ford SUV cabin walkaround",
          description: "Inside one of our Ford SUVs: the front cabin, the second-row seats and the rear space.",
          duration: "PT43S",
          uploadDate: "2026-11-11",
        },
      ],
    },
    timeline: {
      heading: "Your Journey from Riyadh to Bahrain",
      intro: "Riyadh to Bahrain by car, with one driver for the whole trip. This is how the day runs.",
      steps: [
        { icon: "home", title: "Pickup in Riyadh", body: "Your driver collects you from your home, hotel or office in Olaya, KAFD or Diriyah, or from arrivals at King Khalid International Airport." },
        { icon: "route", title: "Highway 40 east", body: "The longest stretch of the day: east across the Najd plateau towards the Eastern Province." },
        { icon: "coffee", title: "Rest stop", body: "One planned break on the highway before Dammam, for prayer, coffee or a stretch. Tell us when you book if you need more." },
        { icon: "landmark", title: "King Fahd Causeway", body: "Through Dammam and Al Khobar to the causeway. You pass the Saudi exit and the Bahrain entry posts without changing vehicles." },
        { icon: "mapPin", title: "Drop-off in Bahrain", body: "Straight to your address in Manama, Seef, Bahrain International Circuit or Bahrain International Airport." },
      ],
      image: {
        src: `${R2B_IMAGES}/sunset-suv-desert-causeway.webp`,
        srcSet: [
          { src: `${R2B_IMAGES}/sunset-suv-desert-causeway-768.webp`, width: 768 },
          { src: `${R2B_IMAGES}/sunset-suv-desert-causeway.webp`, width: 1280 },
        ],
        alt: "SUV driving across the desert at sunset on the Riyadh to Bahrain route",
        width: 1280,
        height: 720,
      },
      airport: {
        heading: "Riyadh Airport to Bahrain Taxi",
        pickup: {
          title: "Pickup at King Khalid International Airport (RUH)",
          points: [
            "Meet and greet at the arrivals exit of every terminal, 1 to 5",
            "Your driver waits with a name board",
            "Flight tracking, so a delayed landing doesn't cost you the pickup",
            "First hour of waiting free; extra waiting time is charged",
          ],
        },
        dropoff: {
          title: "Drop-off at Bahrain International Airport (BAH)",
          body: "Flying out of Bahrain? Leave Riyadh 7 to 8 hours before departure: about 5 hours on the road and across the causeway, plus check-in.",
        },
        links: "Landing somewhere else? See [other airports near Riyadh](/riyadh-alternative-airports). For rides into the city, see our [Riyadh airport taxi](/riyadh-airport-taxi-service).",
        whatsappMessage: "Hi, I want to book Riyadh Airport to Bahrain",
        ctaLabel: "Book an airport pickup",
      },
    },
    waysToTravel: {
      eyebrow: "Compare options",
      heading: "How to Get from Riyadh to Bahrain by Road",
      intro: "Five ways to make the trip, and what each one involves.",
      head: ["Option", "Door to door", "Connections", "Time", "Best for"],
      // Generic on purpose: no operator names or ticket prices. Checked 12
      // Nov 2026: buses run Riyadh–Manama station to station (sources
      // disagree on direct vs via the Eastern Province); rail reaches Dammam
      // only, the Saudi–Bahrain rail link is planned (target 2030).
      rows: [
        { option: "Private taxi (us)", doorToDoor: true, connections: "None", time: "4.5–5.5 h", bestFor: "Families, business, luggage", recommended: true },
        { option: "Shared seat taxi", doorToDoor: false, connections: "Fixed pickup points", time: "Varies, waits to fill", bestFor: "Solo budget travel" },
        { option: "Intercity bus", doorToDoor: false, connections: "Bus station at each end", time: "Longer, fixed timetable", bestFor: "Low budget" },
        { option: "Train and taxi", doorToDoor: false, connections: "Train to Dammam, then a car across the causeway", time: "Longer, 2+ legs", bestFor: "Travellers who prefer rail" },
        { option: "Flight", doorToDoor: false, connections: "Airport at each end", time: "About 1.5 h flying, plus airport time", bestFor: "Solo, light luggage" },
      ],
      takeaway: "For two or more people, or anyone with luggage, a private car is the simplest way to go by road: no stations, no waiting for seats to fill, one fixed fare. Travelling alone with hand luggage, a bus or flight can cost less.",
    },
    crossing: {
      heading: "Crossing the King Fahd Causeway",
      intro: "The 25 km causeway links Al Khobar in Saudi Arabia with Bahrain. The Saudi exit and Bahrain entry posts sit on an island halfway across, and you pass both in the same car.",
      driverHeading: "What your driver handles",
      driver: [
        "The vehicle's registration, insurance and causeway paperwork",
        "The vehicle's causeway fees and tolls, already in your fare",
        "Choosing the right lanes at the Saudi exit and the Bahrain entry",
        "Keeping you and your luggage in one car from door to door",
      ],
      passengerHeading: "What you need",
      passenger: [
        "A passport valid for at least 6 months",
        "A Bahrain eVisa, or a visa on arrival if your nationality is eligible",
        "Your GCC ID, or your Iqama plus a valid exit and re-entry visa if you live in Saudi Arabia",
        "The full address of your drop-off in Bahrain",
      ],
      selfDrive: "Can you drive from Bahrain to Saudi Arabia, or the other way, yourself? Yes, the King Fahd Causeway is open to private cars, but each car needs insurance valid in both countries and pays the causeway toll. Travelling with us, your driver takes care of both.",
      callout: "Entry rules change. Please verify with official authorities before travel.",
      outro: "New to land borders? Read [how our border crossings work](/border-crossing) before you go.",
    },
    included: {
      heading: "Included in Every Riyadh to Bahrain Taxi",
      items: [
        { icon: "car", title: "Private vehicle", body: "Reserved for your party alone, never shared." },
        { icon: "shieldCheck", title: "Licensed driver", body: "One driver for the whole journey, causeway included." },
        { icon: "home", title: "Door to door", body: "Pickup and drop-off at the addresses you give us." },
        { icon: "luggage", title: "Help with luggage", body: "Your driver loads and unloads your bags." },
        { icon: "landmark", title: "Same car across the causeway", body: "No changing vehicles and no walking across the border." },
        { icon: "fuel", title: "Fuel, tolls and causeway fees", body: "Part of the fixed fare, with nothing to pay at the border." },
        { icon: "coffee", title: "Planned rest stop", body: "A break on the long drive east." },
        { icon: "messageCircle", title: "24/7 WhatsApp support", body: "Our team is on WhatsApp before and during your trip." },
      ],
    },
    howToBook: {
      heading: "How to Book Your Riyadh to Bahrain Taxi",
      steps: [
        { icon: "messageCircle", title: "Send your route", body: "Share your pickup, drop-off, date and passenger count on WhatsApp or in the form." },
        { icon: "tag", title: "Confirm details and price", body: "We confirm the vehicle, the driver and your fixed fare." },
        { icon: "badgeCheck", title: "Get confirmation", body: "You receive your driver and vehicle details ahead of pickup." },
        { icon: "car", title: "Driver pickup", body: "Your driver meets you at the agreed address, on time." },
        { icon: "mapPin", title: "Drop-off in Bahrain", body: "A direct, private journey to your exact address." },
      ],
    },
    nearby: {
      heading: "Explore Nearby Destinations from Riyadh",
      intro: "Other places we drive to, on both sides of the causeway.",
      items: [
        { href: "/services/riyadh", name: "Riyadh", blurb: "Airport, hotel and city transfers across the capital.", image: { src: "/destinations/riyadh-skyline-kingdom-centre.webp", alt: "Riyadh skyline with the Kingdom Centre tower", width: 1672, height: 941 } },
        { href: "/services/dammam", name: "Dammam", blurb: "Taxis and airport transfers in the Eastern Province.", image: { src: "/destinations/dammam-eastern-province-skyline.webp", alt: "Dammam skyline in the Eastern Province of Saudi Arabia", width: 1672, height: 941 } },
        { href: "/services/khobar", name: "Al Khobar", blurb: "The last Saudi city before the King Fahd Causeway.", image: { src: `${R2B_IMAGES}/al-khobar-waterfront.webp`, alt: "Executive sedan on the Al Khobar waterfront in the Eastern Province of Saudi Arabia", width: 1200, height: 800 } },
        { href: "/services/al-ahsa", name: "Al-Ahsa", blurb: "Date-palm oasis and UNESCO World Heritage site.", image: { src: `${R2B_IMAGES}/al-ahsa-date-palm-oasis.webp`, alt: "GMC Yukon among the palm groves of the Al-Ahsa oasis in eastern Saudi Arabia", width: 1200, height: 800 } },
        { href: "/destinations/manama", name: "Manama", blurb: "Bahrain's capital, from the souq to the Seef malls.", image: { src: "/destinations/manama-skyline-world-trade-center.webp", alt: "Manama skyline with the Bahrain World Trade Center", width: 1600, height: 900 } },
        { href: "/destinations/doha", name: "Doha", blurb: "Qatar's capital, by road from Riyadh via Salwa.", image: { src: "/destinations/doha-corniche-skyline.webp", alt: "Doha Corniche skyline in Qatar", width: 1600, height: 900 } },
        { href: "/destinations/dubai", name: "Dubai", blurb: "Long-distance transfers from Saudi Arabia to the UAE.", image: { src: "/destinations/dubai-skyline-burj-khalifa.webp", alt: "Dubai skyline with the Burj Khalifa", width: 1600, height: 900 } },
      ],
    },
    returnTrip: { text: "Travelling back?", href: "/bahrain-to-riyadh-taxi-service", label: "Bahrain to Riyadh taxi price" },
    popularRoutes: {
      heading: "Other Popular Routes",
      items: [
        { href: "/dammam-to-bahrain-taxi-service", from: "Dammam", to: "Bahrain", tag: "Cross-border" },
        { href: "/jubail-to-bahrain-taxi-service", from: "Jubail", to: "Bahrain", tag: "Cross-border" },
        { href: "/bahrain-to-dammam-taxi-service", from: "Bahrain", to: "Dammam", tag: "Cross-border" },
        { href: "/saudi-arabia-to-bahrain-taxi-service", from: "Saudi Arabia", to: "Bahrain", tag: "Cross-border" },
        { href: "/riyadh-to-qatar-taxi-service", from: "Riyadh", to: "Doha", tag: "Cross-border" },
        { href: "/riyadh-to-dubai-taxi-service", from: "Riyadh", to: "Dubai", tag: "Cross-border" },
        { href: "/qatar-to-riyadh-taxi-service", from: "Qatar", to: "Riyadh", tag: "Cross-border" },
        { href: "/dammam-airport-to-bahrain-taxi-service", from: "Dammam Airport", to: "Bahrain", tag: "Airport" },
      ],
      servicesHeading: "Related services",
      services: [
        { href: "/hotels/riyadh/the-ritz-carlton-riyadh", label: "The Ritz-Carlton Riyadh transfers" },
        { href: "/private-taxi", label: "Private taxi service" },
      ],
    },
  },
};

/* ── 9. Dammam → Kuwait ─────────────────────────────────────── */
export const dammamToKuwait: RouteData = {
  slug: "dammam-to-kuwait-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "kuwait-to-dammam-taxi-service",
  fromSlug: "dammam",
  origin: "Dammam",
  destination: "Kuwait",
  isCrossBorder: true,
  borderCrossingName: "Al Khafji / Al Nuwaiseeb Border",
  eyebrow: "Border Crossing Transfer",
  h1: "Dammam to Kuwait — Private Car & Chauffeur Transfer",
  intro: "Direct door-to-door transfer from Dammam and the Eastern Province to Kuwait via the Al Nuwaiseeb border crossing at Khafji. A single vehicle covers the entire journey, ideal for business travelers, families, and oil industry commuters.",
  breadcrumbLabel: "Dammam → Kuwait",
  distance: "~410 km",
  // Map routing (OSRM), Nov 2026: 413 km, about 4.4 hours of driving.
  travelTime: "~4.5 h driving, 5 – 6 hours with the border",
  vehicleSlugs: KUWAIT_VEHICLE_SLUGS,
  checklist: KSA_KUWAIT_CHECKLIST,
  heroImage: "/images/fleet-suv.jpg",
  overviewTitle: "Direct Transfer from Dammam to Kuwait",
  overviewParagraphs: [
    "Dammam and the wider Eastern Province have deep business and family ties to Kuwait, with the Al Nuwaiseeb crossing near Khafji offering the most direct route north. Our service covers the full journey in one vehicle, avoiding the need to book separate legs or arrange your own onward transport.",
    "The drive follows the Gulf coast highway north past Jubail to Khafji before reaching the Saudi–Kuwait border, then continues into Kuwait City or your specific destination such as Al Ahmadi or Fahaheel.",
    "This route is especially popular with corporate travelers, oil and gas sector employees, and families making regular visits between the two countries.",
  ],
  borderProcessTitle: "Crossing into Kuwait via Al Nuwaiseeb",
  borderProcessParagraphs: [
    "From Dammam, the drive to the border takes about 3.5 hours along the coastal Highway 95, passing Jubail and Khafji.",
    "At the Saudi exit checkpoint, GCC nationals present their national ID, while other nationalities complete standard passport and exit formalities. Vehicle documentation is checked before crossing.",
    "On the Kuwaiti side at Al Nuwaiseeb, entry is via GCC ID for GCC nationals or a valid Kuwait visa/visa-on-arrival for eligible other nationalities. The crossing is open 24 hours and typically adds 30–90 minutes to the total journey, though Thursday/Friday evenings and holidays can see longer queues. A mandatory third-party vehicle insurance policy and small road toll are purchased at the border complex.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Kuwait entry visa or visa-on-arrival eligibility (non-GCC nationals)",
    "GCC national ID (for Saudi/Kuwaiti/GCC citizens)",
    "Iqama or Saudi residency proof (for expatriates)",
    "Confirmed Kuwait drop-off address",
  ],
  pickupPoints: ["Dammam city hotels", "Al Khobar Corniche", "Dhahran business district", "King Fahd International Airport", "Jubail Industrial City"],
  dropoffInfo: "Direct drop-off in Kuwait City, Al Ahmadi, Fahaheel, or Kuwait International Airport for onward connections.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 5–6 hour coastal highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular with corporate travelers and families." },
    { name: "Van", capacity: "6–10 passengers", note: "For groups or families making the trip together." },
  ],
  faqs: [
    { q: "Does the same driver take me all the way to Kuwait City?", a: "Yes, one vehicle and driver cover the entire route from Dammam, through the Al Nuwaiseeb border, to your final Kuwait destination." },
    { q: "Is this faster than routing through Riyadh?", a: "Yes, the Khafji/Al Nuwaiseeb crossing is the most direct route from the Eastern Province into Kuwait — significantly shorter than routing via central Saudi Arabia." },
    { q: "Do you serve oil and gas industry travelers on this route?", a: "Yes, we regularly transfer corporate and industry travelers between the Eastern Province and Kuwait's business and energy sector hubs." },
    { q: "What documents do GCC nationals need?", a: "GCC nationals cross with just their national ID — no visa or passport stamp is typically required for this route." },
    { q: "Can I break the journey into two legs via Khafji?", a: "Yes, you can book our Dammam Airport to Khafji and Khafji to Kuwait services separately if you want a stopover, or book this combined direct route for a single non-stop journey." },
  ],
  relatedRoutes: [
    { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait taxi" },
    { href: "/distance/dammam-to-kuwait", label: "Dammam to Kuwait Distance & Travel Time Guide" },
    { href: "/kuwait-to-dammam-taxi-service", label: "Kuwait to Dammam Taxi" },
    { href: "/khafji-to-kuwait-taxi-service", label: "Khafji to Kuwait Taxi" },
    { href: "/kuwait-to-riyadh-taxi-service", label: "Kuwait to Riyadh Taxi" },
    { href: "/dammam-airport-to-khafji-taxi-service", label: "Dammam Airport to Khafji Taxi" },
    { href: "/guides/saudi-arabia-to-kuwait-by-road", label: "Saudi Arabia to Kuwait by road guide" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Kuwait Transfer",
  lastReviewed: "19 November 2026",
};

/* ── 10. Kuwait → Dammam ────────────────────────────────────── */
export const kuwaitToDammam: RouteData = {
  slug: "kuwait-to-dammam-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "dammam-to-kuwait-taxi-service",
  toSlug: "dammam",
  origin: "Kuwait",
  destination: "Dammam",
  isCrossBorder: true,
  borderCrossingName: "Al Nuwaiseeb / Khafji Border",
  eyebrow: "Border Crossing Transfer",
  h1: "Kuwait to Dammam — Chauffeur & Car Transfer Service",
  intro: "Direct door-to-door transfer from Kuwait City to Dammam and the Eastern Province via the Al Nuwaiseeb border crossing at Khafji. One vehicle for the entire journey — ideal for business travelers, families, and oil industry commuters.",
  breadcrumbLabel: "Kuwait → Dammam",
  distance: "~410 km",
  // Map routing (OSRM), Nov 2026: 413 km, about 4.4 hours of driving.
  travelTime: "~4.5 h driving, 5 – 6 hours with the border",
  vehicleSlugs: KUWAIT_VEHICLE_SLUGS,
  checklist: KSA_KUWAIT_CHECKLIST,
  heroImage: "/images/fleet-suv.jpg",
  overviewTitle: "Direct Transfer from Kuwait to Dammam",
  overviewParagraphs: [
    "Kuwait and Saudi Arabia's Eastern Province share close business and family ties, with the Al Nuwaiseeb crossing near Khafji offering the most direct route south. Our service covers the full journey in one vehicle, so there's no need to arrange separate legs or onward transport once you cross the border.",
    "The drive departs Kuwait City southbound along the coastal highway, crosses into Saudi Arabia at Al Nuwaiseeb, then continues past Khafji and Jubail before reaching Dammam, Al Khobar, or Dhahran.",
    "This route is popular with corporate travelers, oil and gas sector employees, and families making regular visits between the two countries.",
  ],
  borderProcessTitle: "Crossing into Saudi Arabia via Al Nuwaiseeb",
  borderProcessParagraphs: [
    "From central Kuwait City, the drive to the Al Nuwaiseeb border post takes roughly 1 – 1.5 hours depending on your starting point.",
    "At the Kuwaiti exit checkpoint, GCC nationals present their national ID, while other nationalities complete standard passport and exit formalities. Vehicle documentation is checked before crossing.",
    "On the Saudi side, entry is via GCC national ID for GCC nationals or a valid Saudi visa/Iqama for other nationalities and returning residents. The crossing is open 24 hours and typically adds 30–90 minutes to the total journey, though Thursday/Friday evenings and holidays can see longer queues.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi entry visa, Iqama (residency permit), or GCC national ID",
    "Kuwait exit clearance (standard for residents/visitors)",
    "Confirmed Dammam/Khobar/Dhahran drop-off address",
  ],
  pickupPoints: ["Kuwait City hotels", "Kuwait International Airport", "Al Ahmadi", "Fahaheel", "Salmiya"],
  dropoffInfo: "Direct drop-off in Dammam, Al Khobar, or Dhahran — hotels, residential compounds, or King Fahd International Airport for onward flights.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 5–6 hour coastal highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular with corporate travelers and families." },
    { name: "Van", capacity: "6–10 passengers", note: "For groups or families making the trip together." },
  ],
  faqs: [
    { q: "Does the same driver take me all the way to Dammam?", a: "Yes, one vehicle and driver cover the entire route from Kuwait, through the Al Nuwaiseeb border, to your final Dammam-area destination." },
    { q: "Is this the most direct route from Kuwait to the Eastern Province?", a: "Yes, the Al Nuwaiseeb/Khafji crossing is the shortest and most commonly used land route between Kuwait and Saudi Arabia's Eastern Province." },
    { q: "What do GCC nationals need to cross?", a: "GCC nationals cross with just their national ID — no visa or passport stamp is typically required for this route." },
    { q: "Can I be dropped directly at Dammam Airport?", a: "Yes, we can route your drop-off directly to King Fahd International Airport if you have an onward flight." },
    { q: "Can I break the journey into two legs via Khafji?", a: "Yes — you can book a Kuwait to Khafji leg and a separate Khafji onward connection if you prefer a stopover, or book this route for a single non-stop journey." },
  ],
  relatedRoutes: [
    { href: "/distance/dammam-to-kuwait", label: "Dammam–Kuwait Distance & Travel Time Guide" },
    { href: "/dammam-to-kuwait-taxi-service", label: "Dammam to Kuwait Taxi" },
    { href: "/khafji-to-kuwait-taxi-service", label: "Khafji to Kuwait Taxi" },
    { href: "/kuwait-to-khafji-taxi-service", label: "Kuwait to Khafji taxi" },
    { href: "/kuwait-to-riyadh-taxi-service", label: "Kuwait to Riyadh Taxi" },
    { href: "/dammam-airport-to-khafji-taxi-service", label: "Dammam Airport to Khafji Taxi" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Dammam Transfer",
  lastReviewed: "19 November 2026",
};

/* ── 11. Kuwait → Riyadh ────────────────────────────────────── */
export const kuwaitToRiyadh: RouteData = {
  slug: "kuwait-to-riyadh-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "riyadh-to-kuwait-taxi-service",
  toSlug: "riyadh",
  origin: "Kuwait",
  destination: "Riyadh",
  isCrossBorder: true,
  borderCrossingName: "Al Nuwaiseeb / Al Khafji Border",
  eyebrow: "Long-Distance Border Transfer",
  h1: "Kuwait to Riyadh — Private Taxi & Cross-Border Transfer",
  intro: "Private door-to-door transfer from Kuwait City to Riyadh by road, across the Kuwait–Saudi land border. One vehicle for the full journey — a comfortable overland alternative to flying, especially for groups and travelers with luggage.",
  breadcrumbLabel: "Kuwait → Riyadh",
  // Owner-confirmed route (19 Nov 2026): Route 40 in Kuwait to the Al
  // Nuwaiseeb / Al Khafji crossing, then Routes 95, 550 and 65 to Riyadh.
  // Driving time excludes the border, which varies.
  distance: "~648 km by road",
  travelTime: "~7 h 40 min driving, plus the border",
  durationHours: "About 7 hours 40 minutes driving",
  pricing: KUWAIT_RIYADH_PRICING,
  unpricedLabel: "Quote on WhatsApp",
  vehiclesSubheading: "Starting from 3,000 SAR per car, one way. Ask on WhatsApp for the Prado or Yukon quote.",
  pricingSubheading: "Starting from 3,000 SAR per car, not per seat. Each car is quoted on WhatsApp.",
  vehicleSlugs: KUWAIT_VEHICLE_SLUGS,
  checklist: KSA_KUWAIT_CHECKLIST,
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Direct Overland Transfer from Kuwait to Riyadh",
  overviewParagraphs: [
    "For business travelers, GCC nationals, and families who prefer a private overland journey to flying, the Kuwait–Riyadh route runs south-west from Kuwait City into Saudi Arabia and on across the desert interior to the capital.",
    "The route leaves Kuwait on Route 40 to the Al Nuwaiseeb / Al Khafji border on the coast, then runs down Routes 95, 550 and 65 to Riyadh: about 648 km, roughly 7 hours 40 minutes of driving before border time. The inland Al Ruqi'i / Al Salmi crossing is an alternative we use only when it suits your pickup or conditions on the day.",
    "Given the distance, we build in a scheduled rest stop roughly midway, and offer executive vehicles with extra legroom for the multi-hour drive.",
  ],
  borderProcessTitle: "Crossing the Saudi–Kuwait Border",
  borderProcessParagraphs: [
    "After leaving Kuwait City, passengers present passports (or GCC ID) for Kuwaiti exit formalities at the border before proceeding to the Saudi entry post.",
    "GCC nationals cross with their national ID; other nationalities need a valid Saudi visa. Vehicle customs checks apply on both sides.",
    "After clearing into Saudi Arabia, the remaining drive to Riyadh continues via the eastern highway network — several hours across open desert road.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi entry visa or GCC national ID",
    "Kuwait exit clearance (standard for residents/visitors)",
    "Riyadh drop-off address or hotel confirmation",
  ],
  pickupPoints: ["Kuwait City hotels", "Kuwait International Airport", "Salmiya", "Hawally", "Al Ahmadi", "Fahaheel", "Kuwait corporate offices"],
  originAreas: ["Kuwait City", "Salmiya", "Hawally", "Al Ahmadi", "Fahaheel", "Kuwait International Airport"],
  destinationAreas: ["Olaya", "KAFD", "Diplomatic Quarter", "Diriyah", "King Khalid International Airport"],
  dropoffInfo: "Direct drop-off anywhere in Riyadh — KAFD, Olaya, Diriyah, government ministries, or King Khalid International Airport for onward connections.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats and extra comfort for the long journey." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular for families and business travelers with luggage." },
    { name: "Van", capacity: "6–10 passengers", note: "For delegations or groups traveling together to Riyadh." },
  ],
  faqs: [
    { q: "How much does a private taxi from Kuwait to Riyadh cost?", a: "Fares start from 3,000 SAR one way for the whole car, not per seat. For the Toyota Land Cruiser Prado or the GMC Yukon, ask for a quote on WhatsApp. Prices may vary depending on date and availability; we confirm your final fare on WhatsApp before you book." },
    { q: "What is included in the price?", a: "The private vehicle for your party alone, a licensed driver for the whole journey, door-to-door pickup and drop-off, border fees and vehicle insurance, road tolls and fuel, one free hour of waiting on airport pickups, and a planned rest stop. Your own passport and visa remain your responsibility, and waiting beyond the first hour is charged hourly." },
    { q: "Are border fees and tolls included?", a: "Yes. The border fees, the vehicle insurance for the crossing and the road tolls are all covered by the confirmed fare — there is nothing extra to pay at the border." },
    { q: "Will we have to walk across the border?", a: "No. You stay in the same vehicle with the same driver for the whole journey, and there is no changing cars at the crossing. Passengers do still present their own passports and complete immigration themselves — that part cannot be done on your behalf — but there is no walking across." },
    { q: "How long does the drive from Kuwait to Riyadh take?", a: "Roughly 7 hours 40 minutes of driving for about 648 km, plus however long the border takes on the day, which varies. See the [Kuwait to Riyadh distance by road](/distance/riyadh-to-kuwait) for the full breakdown." },
    { q: "Which border crossing does the route use?", a: "The coastal Al Nuwaiseeb (Kuwait) / Al Khafji (Saudi) crossing, then Routes 95, 550 and 65 to Riyadh. The inland Al Ruqi'i / Al Salmi crossing is used only when it suits your pickup or conditions on the day." },
    { q: "Which vehicles are available on this route?", a: "Two: the Toyota Land Cruiser Prado and the GMC Yukon, both seating up to 6 passengers. Ask on WhatsApp for a quote on either; the choice comes down to space and comfort." },
    { q: "Do I need a visa to enter Saudi Arabia this way?", a: "Non-GCC nationals need a valid Saudi entry visa or e-visa. GCC nationals generally cross on their national ID. Requirements differ by nationality and residency and do change — confirm yours with the relevant embassy before booking." },
    { q: "Is a single driver used for the entire trip?", a: "Yes, one vehicle and one driver cover the full route from Kuwait, across the border, to your final Riyadh destination." },
    { q: "Can this trip be booked for a group or delegation?", a: "Yes. Each vehicle seats up to 6, so larger groups are arranged as a multi-vehicle convoy. Tell us the total headcount when you enquire and we will quote accordingly." },
    { q: "Is it better to fly or drive this route?", a: "Flying is faster. Driving suits groups, travellers with luggage that would cost extra in the hold, and anyone who would rather go door to door than through two airports — and one fare covers the whole vehicle rather than each seat." },
  ],
  relatedRoutes: [
    { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait taxi" },
    { href: "/distance/riyadh-to-kuwait", label: "Riyadh–Kuwait Distance & Travel Time Guide" },
    { href: "/kuwait-to-dammam-taxi-service", label: "Kuwait to Dammam Taxi" },
    { href: "/dammam-to-kuwait-taxi-service", label: "Dammam to Kuwait Taxi" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi Service" },
    { href: "/guides/saudi-arabia-to-kuwait-by-road", label: "Saudi Arabia to Kuwait by road guide" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Riyadh Transfer",
  lastReviewed: "19 November 2026",
  switchCar: SWITCH_CAR.kuwaitRiyadh,
  stops: [
    { name: "Midway rest stop", note: "A scheduled break roughly halfway through the desert crossing, before continuing into Riyadh." },
  ],
};

/* ── 12. Qatar → Dammam ─────────────────────────────────────── */
export const qatarToDammam: RouteData = {
  slug: "qatar-to-dammam-taxi-service",
  tags: ["gcc"],
  priority: 1,
  reverseSlug: "dammam-airport-to-qatar-taxi-service",
  toSlug: "dammam",
  origin: "Qatar",
  destination: "Dammam",
  isCrossBorder: true,
  borderCrossingName: "Salwa / Abu Samra Border",
  eyebrow: "Border Crossing Transfer",
  h1: "Doha to Dammam Taxi — Qatar to Dammam Private Car, 24/7",
  intro: "Direct door-to-door transfer from Doha, Qatar, to Dammam and the Eastern Province via the Salwa (Abu Samra) border crossing. One vehicle, one driver, all the way to your Dammam-area destination.",
  breadcrumbLabel: "Qatar → Dammam",
  // Map routing (OSRM), Nov 2026: 327 km, about 3.9 h driving. Was ~440 km.
  distance: "~330 km",
  travelTime: "4.5 – 5.5 hours (incl. border)",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Non-Stop Transfer from Doha to Dammam",
  overviewParagraphs: [
    "Traveling from Doha to Saudi Arabia's Eastern Province is a common trip for business travelers, event attendees, and families with ties on both sides of the Salwa border. Our service picks you up in Doha and drives the entire route to Dammam in one vehicle.",
    "The route runs north-west from Doha to the Abu Samra border post, crosses into Saudi Arabia at Salwa, then continues through Al-Ahsa and Hofuf before reaching Dammam, Al Khobar, or Dhahran.",
    "Unlike the Bahrain causeway, Saudi-authorized vehicles are able to complete the full journey from Qatar into Saudi Arabia, meaning your driver stays with you from Doha all the way to your final destination.",
  ],
  borderProcessTitle: "Salwa / Abu Samra Crossing Process",
  borderProcessParagraphs: [
    "From central Doha, the drive to the Abu Samra border takes around 1 hour. Passengers present passports for Qatari exit formalities before proceeding to the Saudi entry post at Salwa.",
    "GCC nationals cross with their national ID; other nationalities need a valid Saudi visa. Vehicle customs checks apply on both sides, and the crossing typically takes 30–60 minutes combined during off-peak hours.",
    "After clearing into Saudi Arabia, the remaining drive to Dammam continues via Al-Ahsa and the eastern highway network.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi entry visa or GCC national ID",
    "Qatar exit clearance (standard for residents/visitors)",
    "Dammam/Khobar/Dhahran drop-off address",
  ],
  pickupPoints: ["Doha hotels (West Bay, The Pearl)", "Hamad International Airport", "Lusail", "Al Wakrah"],
  dropoffInfo: "Direct drop-off in Dammam, Al Khobar, or Dhahran — hotels, residential compounds, or King Fahd International Airport for onward flights.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 4.5–5.5 hour highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular with business travelers and families." },
    { name: "Van", capacity: "6–10 passengers", note: "For groups or families making the trip together." },
  ],
  faqs: [
    { q: "Does the driver stay with me for the whole trip to Dammam?", a: "Yes. Unlike the Bahrain causeway route, our vehicles and drivers are authorized to complete the full journey from Doha into Saudi Arabia and to your final Dammam-area address." },
    { q: "How long is the total trip including the border?", a: "Typically 4.5–5.5 hours door-to-door, including the drive from Doha, the Salwa/Abu Samra crossing, and the final leg into Dammam." },
    { q: "Do I need a visa to enter Saudi Arabia this way?", a: "Non-GCC nationals need a valid Saudi entry visa. GCC nationals can cross with just their national ID." },
    { q: "Is it cheaper than flying Doha to Dammam?", a: "For groups of 2 or more, the private taxi is often comparable to or cheaper than multiple flight tickets, plus you avoid layovers and extra airport transfers on both ends." },
    { q: "Can I be dropped directly at Dammam Airport instead of a hotel?", a: "Yes, we can route your drop-off directly to King Fahd International Airport if you have an onward flight." },
  ],
  relatedRoutes: [
    { href: "/distance/doha-to-dammam", label: "Doha to Dammam Distance & Travel Time Guide" },
    { href: "/dammam-airport-to-qatar-taxi-service", label: "Dammam Airport to Qatar Taxi" },
    { href: "/qatar-to-riyadh-taxi-service", label: "Qatar to Riyadh Taxi" },
    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia to Qatar Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Dammam Transfer",
  lastReviewed: "August 2026",
  reviews: [],
};

/* ── 13. Dammam → Abu Dhabi ─────────────────────────────────── */
export const dammamToAbuDhabi: RouteData = {
  slug: "dammam-to-abu-dhabi-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "abu-dhabi-to-dammam-taxi-service",
  fromSlug: "dammam",
  origin: "Dammam",
  destination: "Abu Dhabi",
  // Suzuki Ertiga 2,200 SAR per car, one way (owner brief, 21 Dec 2026).
  // The page itself is UaeRoutePage (lib/uae/pagesA.ts); this feeds the
  // homepage card, /routes and routeFare. SUVs stay "Quote on WhatsApp".
  pricing: {
    currency: "SAR",
    amount: 2200,
    basis: "fixed",
    direction: "one-way",
    vehicleSlugs: ["suzuki-ertiga"],
    includes: CROSS_BORDER_INCLUSIONS,
    excludes: CROSS_BORDER_EXCLUSIONS,
    confirmedOn: "21 December 2026",
  },
  isCrossBorder: true,
  borderCrossingName: "Al Batha / Ghuwaifat Border",
  eyebrow: "Long-Distance Border Transfer",
  h1: "Dammam to Abu Dhabi Taxi — Private Car via Al Batha Border",
  intro: "Private long-distance overland transfer from Dammam to Abu Dhabi via the Al Batha (Ghuwaifat) border crossing into the UAE. A single executive vehicle for the full journey — a private, direct alternative to flying for groups and travelers with luggage.",
  breadcrumbLabel: "Dammam → Abu Dhabi",
  // Map routing (OSRM), Nov 2026: 706 km, about 6.9 h driving via Al Batha. Was ~700 km.
  distance: "~700 km",
  travelTime: "8 – 9.5 hours (incl. border)",
  heroImage: "/images/routes/uae/dammam-to-abu-dhabi-hero.webp",
  heroImageAlt: "Private car at the Louvre Abu Dhabi, end of the Dammam to Abu Dhabi transfer",
  overviewTitle: "Direct Overland Transfer from Dammam to Abu Dhabi",
  overviewParagraphs: [
    "This is a genuine long-haul overland journey — about 700 km — and is best suited to travelers who specifically want a private, direct drive rather than flying: groups moving together, those with significant luggage, or travelers who prefer to avoid airport-to-airport connections on both ends.",
    "The route runs south-east from Dammam through Saudi Arabia's Eastern Province and along the Gulf coast toward the Al Batha / Ghuwaifat border crossing into the UAE, then continues to Abu Dhabi.",
    "Given the distance, we schedule one or more rest stops along the way and use executive-grade vehicles built for long-distance comfort.",
  ],
  borderProcessTitle: "Crossing at Al Batha / Ghuwaifat",
  borderProcessParagraphs: [
    "The drive from Dammam to the Ghuwaifat border post takes several hours along the Gulf coastal highway.",
    "GCC nationals cross with their national ID; other nationalities should confirm current UAE visa-on-arrival eligibility or arrange a visa in advance. Vehicle customs checks apply on both sides.",
    "After clearing into the UAE, the remaining drive continues along the coastal highway into Abu Dhabi.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "UAE entry visa or visa-on-arrival eligibility confirmation (non-GCC nationals — please confirm current requirements for your nationality)",
    "GCC national ID (for Saudi/Emirati/GCC citizens)",
    "Iqama or Saudi residency proof (for expatriates)",
    "Abu Dhabi drop-off address confirmation",
  ],
  pickupPoints: ["Dammam city hotels", "Al Khobar Corniche", "Dhahran business district", "King Fahd International Airport"],
  dropoffInfo: "Direct drop-off anywhere in Abu Dhabi — Corniche, Saadiyat Island, government districts, or Zayed International Airport for onward connections.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats and extra comfort for the multi-hour drive." },
    { name: "Luxury SUV", capacity: "1–5 passengers", note: "Recommended for this distance — extra legroom, comfort, and luggage space." },
    { name: "Van", capacity: "6–10 passengers", note: "For families or groups traveling together on the long-haul route." },
  ],
  faqs: [
    { q: "Is this really a private taxi drive the whole way?", a: "Yes — one vehicle and driver cover the entire ~700 km route from Dammam through the Ghuwaifat border to Abu Dhabi. Given the distance, we recommend this option mainly for groups, those with heavy luggage, or travelers who specifically prefer a private overland journey; flying remains the faster option for solo travelers in a hurry." },
    { q: "How long does the full journey take?", a: "Typically 8–9.5 hours including the border crossing and scheduled rest stops, depending on traffic and border processing times." },
    { q: "Do I need a UAE visa for this route?", a: "GCC nationals cross with just their national ID. Other nationalities should confirm current UAE visa-on-arrival eligibility or arrange a visa in advance of travel — requirements vary by nationality." },
    { q: "Can this be booked for a group or delegation?", a: "Yes, we arrange multi-vehicle convoys for delegations, corporate groups, and families making this trip together." },
    { q: "Do you recommend flying instead for this distance?", a: "For a single traveler in a hurry, flying is usually faster and more practical. This overland option suits groups, those with excess luggage, or travelers who value a private, uninterrupted journey over airport processes on both ends." },
  ],
  relatedRoutes: [
    { href: "/distance/dammam-to-abu-dhabi", label: "Dammam to Abu Dhabi Distance & Travel Time Guide" },
    { href: "/dammam-to-dubai-taxi-service", label: "Dammam to Dubai Taxi" },
    { href: "/dubai-to-dammam-taxi-service", label: "Dubai to Dammam Taxi" },
    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Abu Dhabi Transfer",
  lastReviewed: "August 2026",
  stops: [
    { name: "Scheduled rest stop", note: "One or more breaks are built into this ~700 km drive — timed for fuel, food, and prayer along the Gulf coastal highway." },
  ],
  practicalInfo: [
    { title: "This is a genuine long-haul drive", note: "About 700 km — best suited to groups, heavy luggage, or travelers who specifically prefer a private overland journey over flying." },
    { title: "Overnight departure option", note: "Leaving in the evening avoids daytime heat and traffic on the long coastal stretch." },
  ],
  reviews: [],
};

/* ── 14. Dammam → Dubai ─────────────────────────────────────── */
export const dammamToDubai: RouteData = {
  slug: "dammam-to-dubai-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "dubai-to-dammam-taxi-service",
  fromSlug: "dammam",
  origin: "Dammam",
  destination: "Dubai",
  isCrossBorder: true,
  borderCrossingName: "Al Batha / Ghuwaifat Border",
  eyebrow: "Long-Distance Border Transfer",
  h1: "Dammam to Dubai — Private Taxi & Cross-Border Transfer",
  intro: "Private long-distance overland transfer from Dammam to Dubai via the Al Batha (Ghuwaifat) border crossing into the UAE. A single executive vehicle for the full journey — a private, direct alternative to flying for groups and travelers with luggage.",
  breadcrumbLabel: "Dammam → Dubai",
  // Map routing (OSRM), Nov 2026: 803 km, about 7.8 h driving via Al Batha. Was ~800 km.
  distance: "~800 km",
  travelTime: "9 – 10.5 hours (incl. border)",
  heroImage: "/images/routes/uae/dammam-to-dubai-hero.webp",
  heroImageAlt: "Private car with driver at Dubai Mall, end of the Dammam to Dubai transfer",
  overviewTitle: "Direct Overland Transfer from Dammam to Dubai",
  overviewParagraphs: [
    "This is a genuine long-haul overland journey — about 800 km — and is best suited to travelers who specifically want a private, direct drive rather than flying: groups moving together, those with significant luggage, or travelers who prefer to avoid airport-to-airport connections on both ends.",
    "The route runs south-east from Dammam through Saudi Arabia's Eastern Province and along the Gulf coast toward the Al Batha / Ghuwaifat border crossing into the UAE, then continues across Abu Dhabi emirate to Dubai.",
    "Given the distance, we schedule one or more rest stops along the way and use executive-grade vehicles built for long-distance comfort.",
  ],
  borderProcessTitle: "Crossing at Al Batha / Ghuwaifat",
  borderProcessParagraphs: [
    "The drive from Dammam to the Ghuwaifat border post takes several hours along the Gulf coastal highway.",
    "GCC nationals cross with their national ID; other nationalities should confirm current UAE visa-on-arrival eligibility or arrange a visa in advance. Vehicle customs checks apply on both sides.",
    "After clearing into the UAE, the remaining drive continues via Abu Dhabi and the E11 highway into Dubai.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "UAE entry visa or visa-on-arrival eligibility confirmation (non-GCC nationals — please confirm current requirements for your nationality)",
    "GCC national ID (for Saudi/Emirati/GCC citizens)",
    "Iqama or Saudi residency proof (for expatriates)",
    "Dubai drop-off address confirmation",
  ],
  pickupPoints: ["Dammam city hotels", "Al Khobar Corniche", "Dhahran business district", "King Fahd International Airport"],
  dropoffInfo: "Direct drop-off anywhere in Dubai — Downtown, Marina, Business Bay, or Dubai International Airport for onward connections.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats and extra comfort for the multi-hour drive." },
    { name: "Luxury SUV", capacity: "1–5 passengers", note: "Recommended for this distance — extra legroom, comfort, and luggage space." },
    { name: "Van", capacity: "6–10 passengers", note: "For families or groups traveling together on the long-haul route." },
  ],
  faqs: [
    { q: "Is this really a private taxi drive the whole way?", a: "Yes — one vehicle and driver cover the entire ~800 km route from Dammam through the Ghuwaifat border to Dubai. Given the distance, we recommend this option mainly for groups, those with heavy luggage, or travelers who specifically prefer a private overland journey; flying remains the faster option for solo travelers in a hurry." },
    { q: "How long does the full journey take?", a: "Typically 9–10.5 hours including the border crossing and scheduled rest stops, depending on traffic and border processing times." },
    { q: "Do I need a UAE visa for this route?", a: "GCC nationals cross with just their national ID. Other nationalities should confirm current UAE visa-on-arrival eligibility or arrange a visa in advance of travel — requirements vary by nationality." },
    { q: "Can this be booked for a group or delegation?", a: "Yes, we arrange multi-vehicle convoys for delegations, corporate groups, and families making this trip together." },
    { q: "Do you recommend flying instead for this distance?", a: "For a single traveler in a hurry, flying is usually faster and more practical. This overland option suits groups, those with excess luggage, or travelers who value a private, uninterrupted journey over airport processes on both ends." },
  ],
  relatedRoutes: [
    { href: "/distance/dammam-to-dubai", label: "Dammam to Dubai Distance & Travel Time Guide" },
    { href: "/dubai-to-dammam-taxi-service", label: "Dubai to Dammam Taxi" },
    { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam to Abu Dhabi Taxi" },
    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Dubai Transfer",
  lastReviewed: "August 2026",
  stops: [
    { name: "Scheduled rest stop", note: "One or more breaks are built into this ~800 km drive — timed for fuel, food, and prayer via Abu Dhabi." },
  ],
  practicalInfo: [
    { title: "This is a genuine long-haul drive", note: "About 800 km — best suited to groups, heavy luggage, or travelers who specifically prefer a private overland journey over flying." },
    { title: "Plan for a full day", note: "9–10.5 hours means this is realistically a full-day journey — we build the schedule around your preferred arrival time." },
  ],
  reviews: [],
};

/* ── 15. Dubai → Dammam ─────────────────────────────────────── */
export const dubaiToDammam: RouteData = {
  slug: "dubai-to-dammam-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "dammam-to-dubai-taxi-service",
  toSlug: "dammam",
  origin: "Dubai",
  destination: "Dammam",
  isCrossBorder: true,
  borderCrossingName: "Al Batha / Ghuwaifat Border",
  eyebrow: "Long-Distance Border Transfer",
  h1: "Dubai to Dammam — Chauffeur & Car Transfer Service",
  intro: "Private long-distance overland transfer from Dubai to Dammam via the Al Batha (Ghuwaifat) border crossing into Saudi Arabia. A single executive vehicle for the full journey — a private, direct alternative to flying for groups and travelers with luggage.",
  breadcrumbLabel: "Dubai → Dammam",
  // Map routing (OSRM), Nov 2026: 803 km, about 7.8 h driving via Al Batha. Was ~800 km.
  distance: "~800 km",
  travelTime: "9 – 10.5 hours (incl. border)",
  heroImage: "/images/routes/uae/dubai-to-dammam-hero.webp",
  heroImageAlt: "Private car at Dubai Marina at dusk, start of the Dubai to Dammam trip",
  overviewTitle: "Direct Overland Transfer from Dubai to Dammam",
  overviewParagraphs: [
    "This is a genuine long-haul overland journey — about 800 km — and is best suited to travelers who specifically want a private, direct drive rather than flying: groups moving together, those with significant luggage, or travelers who prefer to avoid airport-to-airport connections on both ends.",
    "The route runs west from Dubai across Abu Dhabi emirate toward the Al Batha / Ghuwaifat border crossing into Saudi Arabia, then continues along the Gulf coast to Dammam.",
    "Given the distance, we schedule one or more rest stops along the way and use executive-grade vehicles built for long-distance comfort.",
  ],
  borderProcessTitle: "Crossing at Al Batha / Ghuwaifat",
  borderProcessParagraphs: [
    "The drive from Dubai to the Ghuwaifat border post takes several hours via Abu Dhabi and the E11 highway.",
    "GCC nationals cross with their national ID; other nationalities need a valid Saudi visa or Iqama if returning as a resident. Vehicle customs checks apply on both sides.",
    "After clearing into Saudi Arabia, the remaining drive continues along the Gulf coastal highway into Dammam.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi entry visa, Iqama (residency permit), or GCC national ID",
    "UAE exit clearance (standard for residents/visitors)",
    "Dammam drop-off address confirmation",
  ],
  pickupPoints: ["Dubai hotels (Downtown, Marina)", "Dubai International Airport", "Business Bay", "Jumeirah"],
  dropoffInfo: "Direct drop-off in Dammam, Al Khobar, or Dhahran — hotels, residential compounds, or King Fahd International Airport for onward flights.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats and extra comfort for the multi-hour drive." },
    { name: "Luxury SUV", capacity: "1–5 passengers", note: "Recommended for this distance — extra legroom, comfort, and luggage space." },
    { name: "Van", capacity: "6–10 passengers", note: "For families or groups traveling together on the long-haul route." },
  ],
  faqs: [
    { q: "Is this really a private taxi drive the whole way?", a: "Yes — one vehicle and driver cover the entire ~800 km route from Dubai through the Ghuwaifat border to Dammam. Given the distance, we recommend this option mainly for groups, those with heavy luggage, or travelers who specifically prefer a private overland journey; flying remains the faster option for solo travelers in a hurry." },
    { q: "How long does the full journey take?", a: "Typically 9–10.5 hours including the border crossing and scheduled rest stops, depending on traffic and border processing times." },
    { q: "Do I need a Saudi visa for this route?", a: "Non-GCC nationals need a valid Saudi entry visa. GCC nationals can cross with just their national ID." },
    { q: "Can this be booked for a group or delegation?", a: "Yes, we arrange multi-vehicle convoys for delegations, corporate groups, and families making this trip together." },
    { q: "Do you recommend flying instead for this distance?", a: "For a single traveler in a hurry, flying is usually faster and more practical. This overland option suits groups, those with excess luggage, or travelers who value a private, uninterrupted journey over airport processes on both ends." },
  ],
  relatedRoutes: [
    { href: "/distance/dammam-to-dubai", label: "Dammam–Dubai Distance & Travel Time Guide" },
    { href: "/dammam-to-dubai-taxi-service", label: "Dammam to Dubai Taxi" },
    { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam to Abu Dhabi Taxi" },
    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Dammam Transfer",
  lastReviewed: "August 2026",
  stops: [
    { name: "Scheduled rest stop", note: "One or more breaks are built into this ~800 km drive via Abu Dhabi and the Ghuwaifat border." },
  ],
  reviews: [],
};

/* ── 16. Bahrain → Riyadh ───────────────────────────────────── */
export const bahrainToRiyadh: RouteData = {
  slug: "bahrain-to-riyadh-taxi-service",
  tags: ["gcc"],
  priority: 1,
  reverseSlug: "riyadh-to-bahrain-taxi-service",
  toSlug: "riyadh",
  origin: "Bahrain",
  destination: "Riyadh",
  isCrossBorder: true,
  borderCrossingName: "King Fahd Causeway",
  eyebrow: "Long-Distance Border Transfer",
  h1: "Bahrain to Riyadh Taxi: Private Car by Road over King Fahd Causeway",
  intro: "Going from Bahrain to Riyadh by car? Our private taxi takes you by road from your Bahrain address over the King Fahd Causeway to your door in Riyadh: about 470 km and 4.5–5.5 hours, with one car and one licensed driver the whole way.",
  breadcrumbLabel: "Bahrain → Riyadh",
  distance: "~470 km",
  travelTime: "4.5 – 5.5 hours (incl. causeway)",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Door-to-Door Transfer from Bahrain to the Capital",
  overviewParagraphs: [
    "Travelers heading from Bahrain to Riyadh for business, government appointments, or family visits often prefer a private overland transfer to avoid connecting flights or airport-to-airport logistics. The route begins with the King Fahd Causeway crossing, then continues west across the Najd plateau to Riyadh.",
    "A licensed driver collects you from your hotel or residence in Bahrain and takes you across the causeway. Once you have cleared Saudi passport control and customs, the same executive vehicle continues directly to the capital.",
    "This route is popular around Bahrain Grand Prix weekends, GCC business travel, and family visits, when demand for reliable, private cross-border transport peaks.",
  ],
  borderProcessTitle: "Crossing the King Fahd Causeway to Riyadh",
  borderProcessParagraphs: [
    "Your driver collects you in Bahrain and reaches the causeway entry point in roughly 20–25 minutes from central Manama, depending on traffic.",
    "At the Bahrain exit post, standard passport checks apply. On the Saudi side, GCC nationals cross with a national ID; other nationalities need a valid Saudi visa or Iqama if returning as a resident.",
    "Once you have cleared Saudi immigration and customs, the long final leg begins — roughly 4 hours via Highway 40 through Al-Ahsa and Dammam, with a scheduled rest stop along the way.",
  ],
  contentSections: [
    {
      id: "by-road",
      placement: "afterOverview",
      heading: "Bahrain to Riyadh by Road: Route, Distance and Time",
      paragraphs: [
        "Bahrain to Riyadh by car is about 470 km: the 25 km King Fahd Causeway, then Highway 40 west past Al Khobar and Dammam across the desert to the capital. You stay in the same car the whole way, border posts included.",
      ],
      table: {
        head: ["Part of the journey", "Typical time"],
        rows: [
          ["Central Manama to the causeway", "About 20–25 minutes"],
          ["King Fahd Causeway, Bahrain exit and Saudi entry", "Border time varies with the day and hour"],
          ["Causeway to Riyadh on Highway 40, with a rest stop", "About 4 hours"],
          ["Whole trip, door to door (about 470 km)", "4.5–5.5 hours"],
        ],
      },
      outro: [
        "Quickest crossings are usually on weekday mornings; Thursday and Saturday evenings and the Bahrain Grand Prix weekend are the slowest. Full breakdown: [Bahrain to Riyadh distance by road](/distance/bahrain-to-riyadh).",
      ],
    },
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi visa, Iqama (residency permit), or GCC national ID",
    "Confirmed Bahrain pickup address and time",
    "Riyadh drop-off address or hotel confirmation",
  ],
  pickupPoints: ["Manama hotels", "Seef District", "Bahrain International Airport", "Juffair area"],
  dropoffInfo: "Direct drop-off anywhere in Riyadh — KAFD, Olaya, Diriyah, government ministries, or King Khalid International Airport for onward connections.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats for the long causeway-to-Riyadh leg." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra comfort and luggage space for the journey." },
    { name: "Van", capacity: "6–10 passengers", note: "For families or groups traveling together to Riyadh." },
  ],
  // Same fares as Riyadh to Bahrain (owner, 20 Nov 2026), taken from that
  // page's price cards so the two can never differ.
  fareTable: {
    heading: "Bahrain to Riyadh Taxi Price",
    intro: "Fixed per-car fares, not per seat. The same fares apply in both directions.",
    currency: "SAR",
    direction: "one-way",
    confirmedOn: "20 November 2026",
    rows: riyadhToBahrain.landing!.prices.groups.flatMap((g) => g.vehicles).map((v) => ({
      vehicle: v.name,
      passengers: v.passengers,
      luggage: v.luggage ?? "Ask us",
      amount: v.amount,
    })),
    notes: [
      "Prices are per vehicle, one way, and cover fuel, tolls and the causeway fees.",
      "Visas, personal entry fees and extra waiting time are not included. Vans and round trips are quoted on WhatsApp.",
    ],
    includedHeading: "What's Included in Your Bahrain to Riyadh Fare",
    includes: CROSS_BORDER_INCLUSIONS,
    excludes: CROSS_BORDER_EXCLUSIONS,
  },
  faqs: [
    { q: "How much is a taxi from Bahrain to Riyadh?", a: "From 1,250 SAR one way in a Toyota Camry, or 1,500 SAR in an SUV or premium sedan, per vehicle. Vans are quoted on WhatsApp." },
    { q: "Do I stay in the same vehicle across the causeway?", a: "Yes — one vehicle and driver cover the whole journey, from your Bahrain pickup through the crossing to your Riyadh address." },
    { q: "How long is Bahrain to Riyadh by car?", a: "Typically 4.5–5.5 hours door to door, including the causeway crossing and the drive on to the capital." },
    { q: "How far is Bahrain to Riyadh by road?", a: "About 470 km from central Manama to Riyadh, including the 25 km King Fahd Causeway." },
    { q: "Is this route busy during Bahrain Grand Prix weekends?", a: "Yes, demand and causeway traffic both increase significantly during F1 weekends — we recommend booking well in advance for those dates." },
    { q: "Do GCC nationals need a visa for this route?", a: "No, GCC nationals cross with just their national ID. Other nationalities need a valid Saudi visa or valid Iqama if returning as a resident." },
    { q: "Do you offer executive vehicles for this route?", a: "Yes, we offer executive sedans with extra comfort features suited to the longer Bahrain-to-Riyadh distance." },
  ],
  relatedRoutes: [
    { href: "/distance/bahrain-to-riyadh", label: "Bahrain to Riyadh Distance & Travel Time Guide" },
    { href: "/riyadh-to-bahrain-taxi-service", label: "Riyadh to Bahrain taxi" },
    { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia to Bahrain Taxi" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Riyadh Transfer",
  lastReviewed: "20 November 2026",
  reviews: [],
};

/* ── 17. Riyadh → Dubai ─────────────────────────────────────── */
/*
 * Riyadh to Dubai: redesigned 28 Nov 2026 (owner brief; report in
 * docs/seo/routes/riyadh-to-dubai-report.md). Moved from RoutePage to the
 * designed layout.
 *
 * Fare: GMC Yukon and Chevrolet Tahoe, starting from 3,000 SAR per car, one
 * way (owner, 28 Nov 2026). Executive Sedan and Van removed from this page.
 * Capacities as on the Riyadh to Bahrain page: Yukon 1–6 / 6 bags, Tahoe
 * 1–5 / 4 bags. Whether border and road fees are inside the fare is not
 * confirmed, so the page does not say.
 *
 * Figures match /distance/riyadh-to-dubai: ~1,000 km, 10–11 h driving,
 * 11–12.5 h with the border; ~440 km to Al Batha, ~450 km Al Ghuwaifat to
 * Dubai.
 *
 * Hotels checked 28 Nov 2026: Burj Al Arab (closed April 2026 for an
 * 18-month restoration) and Armani Hotel Dubai (closed April 2026 for
 * refurbishment) left out. Names and areas only; no photos, prices,
 * ratings or partnership claims.
 */
// Owner photos (Dec 2026), WebP in /public/images/routes/riyadh-to-dubai.
const R2D_IMG = "/images/routes/riyadh-to-dubai";
const R2D_HERO = `${R2D_IMG}/riyadh-to-dubai-hero`;
/** A hotel card with the owner's photo (1200×800 + 600 for srcset). */
const hotelPhoto = (file: string, name: string, area: string, city: string) => ({
  src: `${R2D_IMG}/${file}.webp`,
  srcSet: [
    { src: `${R2D_IMG}/${file}-600.webp`, width: 600 },
    { src: `${R2D_IMG}/${file}.webp`, width: 1200 },
  ],
  alt: `${name}, ${area}, ${city}: Riyadh to ${city} taxi drop-off`,
  width: 1200,
  height: 800,
});
const hotelSlot = (name: string, area: string, city: string) => ({
  todo: "1200×800 photo of the hotel (owner to supply)",
  alt: `${name}, ${area}, ${city}: Riyadh to ${city} taxi drop-off`,
  width: 1200,
  height: 800,
});

export const riyadhToDubai: RouteData = {
  slug: "riyadh-to-dubai-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "dubai-to-riyadh-taxi-service",
  fromSlug: "riyadh",
  origin: "Riyadh",
  destination: "Dubai",
  isCrossBorder: true,
  borderCrossingName: "Al Batha / Ghuwaifat Border",
  eyebrow: "Saudi Arabia to UAE · Private Car with Driver",
  h1: "Riyadh to Dubai Taxi: Private Car with Driver, Door to Door",
  intro: "Private Riyadh to Dubai taxi: one GMC Yukon or Chevrolet Tahoe with a licensed driver, door to door via the Al Batha / Ghuwaifat border. About 1,000 km in 11–12.5 hours, starting from 3,000 SAR per car.",
  breadcrumbLabel: "Riyadh to Dubai Taxi",
  // Map routing (OSRM), Nov 2026: 996 km, about 10.4 h driving via Route 10 and Al Batha.
  distance: "~1,000 km",
  travelTime: "11 – 12.5 hours (incl. border)",
  heroImage: `${R2D_HERO}.webp`,
  overviewTitle: "Direct Overland Transfer from Riyadh to Dubai",
  overviewParagraphs: [
    "A private car with driver from any Riyadh address to Dubai, about 1,000 km via Route 10, the Al Batha / Ghuwaifat border and the E11 through Abu Dhabi.",
  ],
  borderProcessTitle: "Crossing at Al Batha / Ghuwaifat",
  borderProcessParagraphs: [
    "Saudi exit at Al Batha, UAE entry at Al Ghuwaifat, in the same car.",
  ],
  documents: [
    "Passport valid for 6+ months",
    "UAE visa or visa on arrival, if your nationality allows it",
    "GCC national ID for GCC citizens",
    "Iqama and exit and re-entry visa for Saudi residents",
  ],
  pickupPoints: ["Olaya", "KAFD", "Diplomatic Quarter", "King Khalid International Airport (RUH)"],
  dropoffInfo: "Anywhere in Dubai: Downtown, Dubai Marina, Business Bay, Palm Jumeirah, or Dubai International (DXB) and Al Maktoum (DWC) airports.",
  vehicleOptions: [
    { name: "GMC Yukon", capacity: "1–6 passengers · 6 bags", note: "Starting from 3,000 SAR per car, one way." },
    { name: "Chevrolet Tahoe", capacity: "1–5 passengers · 4 bags", note: "Starting from 3,000 SAR per car, one way." },
  ],
  // One-line answers (owner brief): the key fact in bold. FAQPage schema
  // carries the same text without the markup.
  faqs: [
    { q: "How much is a taxi from Riyadh to Dubai?", a: "**Starting from 3,000 SAR** per car, one way, in a GMC Yukon or Chevrolet Tahoe." },
    { q: "Is the price per person or per car?", a: "**Per car.** One fare covers the whole vehicle, however many seats you fill." },
    { q: "What does the price include?", a: "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included." },
    { q: "How far is Riyadh to Dubai by road?", a: "About **1,000 km**, via Route 10, the Al Batha border and the E11 through Abu Dhabi." },
    { q: "How long is the drive from Riyadh to Dubai?", a: "**11–12.5 hours** door to door, including the border and rest stops." },
    { q: "Which border do you cross?", a: "**Al Batha** (Saudi exit) and **Al Ghuwaifat** (UAE entry), in the same car." },
    { q: "What documents do I need?", a: "A passport valid **6+ months**, plus a UAE visa if your nationality needs one. GCC citizens use their ID." },
    { q: "Can you go from Riyadh airport (RUH) to Dubai airport (DXB)?", a: "**Yes.** Pickup at RUH arrivals, drop-off at DXB, DWC, Sharjah or Abu Dhabi airport." },
    { q: "How many people fit in a GMC Yukon or Tahoe?", a: "GMC Yukon: **up to 6** with 6 bags. Chevrolet Tahoe: **up to 5** with 4 bags." },
    { q: "How can I pay?", a: "**Cash to the driver or bank transfer** at the quoted price, or a **card / payment link** with a 15% card / payment link fee added on top, confirmed when you book." },
    { q: "Do I get an invoice?", a: "**Yes.** An invoice is issued for every booking." },
    { q: "Can I book the return trip?", a: "**Yes.** Book both legs together, or see our [Dubai to Riyadh taxi](/dubai-to-riyadh-taxi-service)." },
    { q: "Car with driver or self-drive?", a: "A **car with driver** spares you 1,000 km at the wheel and the car's border paperwork." },
    { q: "Should I fly or take a taxi to Dubai?", a: "Fly alone with light luggage. A **private taxi** suits families, groups and heavy luggage." },
  ],
  relatedRoutes: [
    { href: "/distance/riyadh-to-dubai", label: "Riyadh to Dubai Distance & Travel Time Guide" },
    { href: "/dubai-to-riyadh-taxi-service", label: "Dubai to Riyadh Taxi" },
    { href: "/dammam-to-dubai-taxi-service", label: "Dammam to Dubai Taxi" },
    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE Taxi" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Dubai Transfer",
  lastReviewed: "28 November 2026",
  stops: [
    { name: "Rest and prayer stops", note: "At least two breaks on the drive to the Al Batha border and beyond." },
  ],
  practicalInfo: [
    { title: "A full day on the road", note: "About 1,000 km and 11–12.5 hours with the border." },
  ],
  reviews: [],
  landing: {
    airportsServed: [
      { name: "King Khalid International Airport", iataCode: "RUH" },
      { name: "Dubai International Airport", iataCode: "DXB" },
      { name: "Al Maktoum International Airport", iataCode: "DWC" },
      { name: "Sharjah International Airport", iataCode: "SHJ" },
      { name: "Zayed International Airport", iataCode: "AUH" },
    ],
    hero: {
      subheading: "One private GMC Yukon or Chevrolet Tahoe with a licensed driver, from your door in Riyadh to your address in Dubai, via the Al Batha border.",
      chips: [
        { icon: "tag", label: "Per car, not per person" },
        { icon: "clock", label: "24/7" },
        { icon: "languages", label: "English & Arabic drivers" },
        { icon: "receipt", label: "Invoice issued" },
      ],
      priceBadge: "Starting from 3,000 SAR",
      bookOnlineHref: "/book-online?mode=transfers&from=Riyadh&to=Dubai",
      image: {
        src: `${R2D_HERO}.webp`,
        srcSet: [
          { src: `${R2D_HERO}-400.webp`, width: 400 },
          { src: `${R2D_HERO}.webp`, width: 800 },
        ],
        width: 800,
        height: 640,
        alt: "Private SUV in Dubai with the Burj Khalifa skyline, end of the Riyadh to Dubai drive",
        title: "Riyadh to Dubai Taxi – GMC Yukon – Gulf Trip Service",
      },
    },
    form: {
      heading: "Online Booking for Riyadh to Dubai Taxi",
      headingStyle: "banner",
      subheading: "Car with driver · RUH to DXB · GMC Yukon & Chevrolet Tahoe",
      maxPassengers: 6,
      footerNote: "Prices may vary by date, vehicle and availability. Final fare confirmed before booking.",
    },
    highlights: {
      heading: "Riyadh to Dubai Route at a Glance",
      intro: "A private, door-to-door taxi from any Riyadh address to Dubai: about **1,000 km by road**, **11–12.5 hours** with the Al Batha border, **starting from 3,000 SAR** per car.",
      items: [
        { icon: "route", label: "Distance", value: "~1,000 km by road" },
        { icon: "clock", label: "Journey", value: "11–12.5 hrs incl. border", emphasis: true },
        { icon: "flag", label: "Border", value: "Al Batha / Ghuwaifat" },
        { icon: "car", label: "Transfer", value: "Private, door to door" },
        { icon: "tag", label: "Fare", value: "Starting from 3,000 SAR", emphasis: true },
        { icon: "plane", label: "Airports", value: "RUH to DXB, DWC, SHJ or AUH" },
      ],
      note: "About 10–11 hours of driving; border time varies with the day and hour.",
      link: { href: "/distance/riyadh-to-dubai", label: "Riyadh to Dubai distance by road" },
    },
    prices: {
      heading: "Riyadh to Dubai Taxi Fare: GMC Yukon & Chevrolet Tahoe",
      intro: "Two premium SUVs, one price per car: **starting from 3,000 SAR** one way, whichever you choose.",
      currency: "SAR",
      basis: "starting",
      confirmedOn: "28 November 2026",
      groups: [
        {
          heading: "Premium SUV · from 3,000 SAR",
          vehicles: [
            r2bVehicle("gmc-yukon", "GMC Yukon", "Premium SUV", "1–6", "6", 3000, "GMC Yukon, car with driver from Riyadh to Dubai"),
            r2bVehicle("chevrolet-tahoe", "Chevrolet Tahoe", "Premium SUV", "1–5", "4", 3000, "Chevrolet Tahoe for a Riyadh to Dubai taxi, RUH to DXB"),
          ],
        },
      ],
      privateVsShared: {
        title: "Per car, not per person",
        body: "Six travellers in a GMC Yukon pay the same fare as one. Shared-seat services charge each passenger.",
      },
      note: "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included. Prices may vary by date, vehicle and availability. Your final fare is confirmed before you book. For larger groups, two cars travel together.",
    },
    timeline: {
      heading: "Your Journey from Riyadh to Dubai",
      intro: "One car and one driver for a full day on the road, from your door in Riyadh to your address in Dubai.",
      steps: [
        { icon: "mapPin", title: "Pickup in Riyadh", body: "From your home, hotel or office in Olaya, KAFD or the Diplomatic Quarter, or at King Khalid Airport (RUH)." },
        { icon: "route", title: "Route 10 via Haradh", body: "About 440 km south-east across the desert to the UAE border." },
        { icon: "coffee", title: "Rest and prayer stops", body: "At least two breaks on the way, at times that suit you." },
        { icon: "flag", title: "Al Batha: Saudi exit", body: "Passport and vehicle checks on the Saudi side. You stay in the same car." },
        { icon: "fileCheck", title: "Al Ghuwaifat: UAE entry", body: "UAE immigration and customs, then onto the E11 highway." },
        { icon: "building", title: "Along the E11 past Abu Dhabi", body: "About 450 km up the coast from the border to Dubai." },
        { icon: "home", title: "Drop-off in Dubai", body: "Downtown, Dubai Marina, Business Bay, Palm Jumeirah, or DXB and DWC airports." },
      ],
      image: {
        src: `${R2D_IMG}/riyadh-to-dubai-highway.webp`,
        srcSet: [
          { src: `${R2D_IMG}/riyadh-to-dubai-highway-800.webp`, width: 800 },
          { src: `${R2D_IMG}/riyadh-to-dubai-highway.webp`, width: 1600 },
        ],
        alt: "Private car on the highway into Dubai at sunset, towards the Burj Khalifa",
        width: 1600,
        height: 900,
      },
    },
    crossing: {
      heading: "Crossing the Al Batha / Ghuwaifat Border",
      intro: "The main road border between Saudi Arabia and the UAE, about 440 km from Riyadh. You stay in the same car through both posts.",
      driverHeading: "What your driver handles",
      driver: [
        "The car's registration, insurance and border papers",
        "The right lanes at Al Batha and Al Ghuwaifat",
        "Keeping you and your luggage in one car, door to door",
      ],
      passengerHeading: "What you need",
      passenger: [
        "A passport valid for at least 6 months",
        "A UAE visa, or visa on arrival if your nationality qualifies",
        "GCC citizens: your national ID card",
        "Saudi residents: a valid Iqama and an exit and re-entry visa",
      ],
      callout: "Entry rules change and depend on your nationality. Please verify with official sources before you travel.",
      outro: "See every Saudi land border we cross on our [border crossings](/border-crossing) page.",
      links: [
        { href: "/border-crossing#al-batha-ghuwaifat", label: "Al Batha border details" },
        { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE taxi" },
      ],
    },
    included: {
      heading: "Included in Every Riyadh to Dubai Taxi",
      items: [
        { icon: "car", title: "Private vehicle", body: "A GMC Yukon or Chevrolet Tahoe, only for you." },
        { icon: "shieldCheck", title: "Licensed driver", body: "Experienced on the long road to the UAE." },
        { icon: "home", title: "Door to door", body: "From your address in Riyadh to your address in Dubai." },
        { icon: "luggage", title: "Help with luggage", body: "Your driver loads and unloads your bags." },
        { icon: "coffee", title: "Rest stops", body: "Breaks for food and prayer on the way." },
        { icon: "headset", title: "24/7 WhatsApp support", body: "Message us any time, before or during the trip." },
        { icon: "creditCard", title: "Flexible payment", body: "Cash or bank transfer at the quoted price; card or payment link +15% card / payment link fee." },
        { icon: "receipt", title: "Invoice issued", body: "For every booking, personal or business." },
      ],
    },
    hotelTabs: {
      eyebrow: "Where to stay",
      heading: "Top Hotels in Dubai, Sharjah and Abu Dhabi",
      intro: "Going straight to your hotel? Tap a hotel to send its name on WhatsApp with your booking.",
      tabs: [
        {
          id: "dubai", label: "Top Hotels in Dubai", city: "Dubai",
          hotels: [
            { name: "Atlantis The Palm", area: "Palm Jumeirah", type: "Family resort", image: hotelSlot("Atlantis The Palm", "Palm Jumeirah", "Dubai") },
            { name: "Atlantis The Royal", area: "Palm Jumeirah", type: "Luxury", image: hotelPhoto("hotel-atlantis-the-royal", "Atlantis The Royal", "Palm Jumeirah", "Dubai") },
            { name: "Address Downtown", area: "Downtown Dubai", type: "Luxury", image: hotelSlot("Address Downtown", "Downtown Dubai", "Dubai") },
            { name: "JW Marriott Marquis Dubai", area: "Business Bay", type: "Business", image: hotelSlot("JW Marriott Marquis Dubai", "Business Bay", "Dubai") },
            { name: "Jumeirah Beach Hotel", area: "Umm Suqeim", type: "Family beach", image: hotelSlot("Jumeirah Beach Hotel", "Umm Suqeim", "Dubai") },
            { name: "Rove Downtown", area: "Downtown Dubai", type: "Value", image: hotelSlot("Rove Downtown", "Downtown Dubai", "Dubai") },
          ],
        },
        {
          id: "sharjah", label: "Top Hotels in Sharjah", city: "Sharjah",
          hotels: [
            { name: "Sheraton Sharjah Beach Resort", area: "Al Muntazah", type: "Beach resort", image: hotelSlot("Sheraton Sharjah Beach Resort", "Al Muntazah", "Sharjah") },
            { name: "Al Bait Sharjah", area: "Heart of Sharjah", type: "Heritage luxury", image: hotelSlot("Al Bait Sharjah", "Heart of Sharjah", "Sharjah") },
            { name: "Hilton Sharjah", area: "Khalid Lagoon", type: "Business", image: hotelSlot("Hilton Sharjah", "Khalid Lagoon", "Sharjah") },
            { name: "Centro Sharjah", area: "Near Sharjah Airport", type: "Value", image: hotelSlot("Centro Sharjah", "Near Sharjah Airport", "Sharjah") },
            { name: "Radisson Blu Resort Sharjah", area: "Corniche", type: "Beach resort", image: hotelSlot("Radisson Blu Resort Sharjah", "Corniche", "Sharjah") },
          ],
        },
        {
          id: "abu-dhabi", label: "Top Hotels in Abu Dhabi", city: "Abu Dhabi",
          hotels: [
            { name: "Emirates Palace Mandarin Oriental", area: "Corniche West", type: "Luxury", image: hotelPhoto("hotel-emirates-palace", "Emirates Palace Mandarin Oriental", "Corniche West", "Abu Dhabi") },
            { name: "Jumeirah at Etihad Towers", area: "Corniche", type: "Luxury", image: hotelSlot("Jumeirah at Etihad Towers", "Corniche", "Abu Dhabi") },
            { name: "Shangri-La Qaryat Al Beri", area: "Khor Al Maqta", type: "Resort", image: hotelSlot("Shangri-La Qaryat Al Beri", "Khor Al Maqta", "Abu Dhabi") },
            { name: "W Abu Dhabi Yas Island", area: "Yas Island", type: "Lifestyle", image: hotelSlot("W Abu Dhabi Yas Island", "Yas Island", "Abu Dhabi") },
            { name: "Rosewood Abu Dhabi", area: "Al Maryah Island", type: "Luxury", image: hotelSlot("Rosewood Abu Dhabi", "Al Maryah Island", "Abu Dhabi") },
          ],
        },
      ],
      note: "Hotel names are for directions only; we have no partnership with these hotels. Hotels sometimes close for renovation, so check yours is open for your dates.",
    },
    malls: {
      heading: "Shop on Arrival: Drop-off at Top Malls",
      intro: "Head straight to the shops after the drive. Tap a mall to book with that drop-off.",
      cta: "route",
      items: [
        { icon: "shoppingBag", name: "The Dubai Mall", area: "Downtown Dubai", city: "Dubai", blurb: "Beside the Burj Khalifa and the Dubai Fountain." },
        { icon: "shoppingBag", name: "Mall of the Emirates", area: "Al Barsha", city: "Dubai", blurb: "On Sheikh Zayed Road, home of Ski Dubai." },
        { icon: "shoppingBag", name: "Dubai Festival City Mall", area: "Dubai Festival City", city: "Dubai", blurb: "On Dubai Creek, close to Dubai International Airport." },
        { icon: "shoppingBag", name: "Ibn Battuta Mall", area: "Jebel Ali", city: "Dubai", blurb: "Themed courts, on the way into Dubai from Abu Dhabi." },
        { icon: "shoppingBag", name: "City Centre Deira", area: "Deira", city: "Dubai", blurb: "A long-standing mall in the older heart of Dubai." },
        { icon: "shoppingBag", name: "Yas Mall", area: "Yas Island", city: "Abu Dhabi", blurb: "Next to the Yas Island theme parks." },
        { icon: "shoppingBag", name: "The Galleria Al Maryah Island", area: "Al Maryah Island", city: "Abu Dhabi", blurb: "Waterfront shopping in the financial district." },
        { icon: "shoppingBag", name: "City Centre Sharjah", area: "Al Wahda Street", city: "Sharjah", blurb: "Sharjah's large family mall." },
        { icon: "shoppingBag", name: "Sahara Centre", area: "Al Nahda", city: "Sharjah", blurb: "On the Dubai–Sharjah border." },
      ],
    },
    dining: {
      heading: "Where to Eat: Dining Areas in the UAE",
      intro: "Restaurants change often, so here are the areas to head for. Tap one to be dropped there.",
      cta: "dropOff",
      items: [
        { icon: "waves", name: "Dubai Marina Walk", area: "Dubai Marina", city: "Dubai", blurb: "Cafés and restaurants along the marina promenade." },
        { icon: "waves", name: "JBR The Walk", area: "Jumeirah Beach Residence", city: "Dubai", blurb: "Beachfront dining and evening strolls." },
        { icon: "utensils", name: "Downtown Dubai", area: "Burj Khalifa and the Dubai Fountain", city: "Dubai", blurb: "Restaurants with views of the fountain shows." },
        { icon: "utensils", name: "City Walk", area: "Al Wasl", city: "Dubai", blurb: "Open-air streets of cafés and restaurants." },
        { icon: "waves", name: "La Mer", area: "Jumeirah 1", city: "Dubai", blurb: "Relaxed beachside dining for families." },
        { icon: "utensils", name: "Al Seef", area: "Dubai Creek, Bur Dubai", city: "Dubai", blurb: "Emirati food in restored creekside buildings." },
        { icon: "waves", name: "Bluewaters", area: "Bluewaters Island", city: "Dubai", blurb: "An island promenade facing JBR." },
        { icon: "waves", name: "Abu Dhabi Corniche", area: "Corniche", city: "Abu Dhabi", blurb: "Seafront cafés and family spots." },
        { icon: "utensils", name: "Al Qasba", area: "Al Qasba canal", city: "Sharjah", blurb: "Canal-side restaurants and evening walks." },
      ],
    },
    cities: {
      heading: "UAE Cities We Cover from Riyadh",
      intro: "Dubai is the most booked, but the same car can take you anywhere in the UAE.",
      items: [
        { name: "Dubai", blurb: "Downtown, Marina, Palm Jumeirah and both Dubai airports.", href: "/destinations/dubai", linkLabel: "Dubai private transfers" },
        { name: "Abu Dhabi", blurb: "The capital, on the E11 before Dubai.", href: "/destinations/abu-dhabi", linkLabel: "Abu Dhabi transfers" },
        { name: "Sharjah", blurb: "Next to Dubai, with its own airport (SHJ).", href: "/destinations/sharjah", linkLabel: "Sharjah transfers" },
        { name: "Ras Al Khaimah", blurb: "Mountains and beaches in the far north.", href: "/destinations/ras-al-khaimah", linkLabel: "Ras Al Khaimah transfers" },
        { name: "Ajman", blurb: "A beach town between Sharjah and Umm Al Quwain." },
        { name: "Al Ain", blurb: "The garden city, inland from Abu Dhabi." },
      ],
    },
    airport: {
      heading: "Riyadh Airport (RUH) to Dubai, Sharjah or Abu Dhabi Airport",
      intro: "Landing in Riyadh, or catching a flight in the UAE? We plan the drive around your flight.",
      items: [
        { icon: "plane", title: "Pickup at RUH", body: "Meet and greet at your terminal's arrivals exit, with your flight tracked." },
        { icon: "plane", title: "Drop-off at DXB or DWC", body: "Dubai International or Al Maktoum. Arrive at least 3 hours before an international flight." },
        { icon: "plane", title: "Sharjah (SHJ) or Abu Dhabi (AUH)", body: "Same car, another drop-off. Abu Dhabi airport is on the way, so the trip is shorter." },
        { icon: "clock", title: "Plan the timing", body: "For an evening flight, leave Riyadh at dawn. For a morning flight, travel the day before." },
      ],
      links: "Arriving by air? See our [Riyadh Airport taxi](/riyadh-airport-taxi-service). Coming back? Book a [taxi from Dubai to Riyadh](/dubai-to-riyadh-taxi-service).",
      whatsappMessage: "Hi, I want to book Riyadh airport (RUH) to Dubai. Flight number:",
      ctaLabel: "Book RUH to DXB on WhatsApp",
    },
    howToBook: {
      heading: "Booking Your Riyadh to Dubai Transfer",
      intro: "Five steps from your first message to your Dubai drop-off.",
      animated: true,
      steps: [
        { icon: "messageCircle", title: "Send your route", body: "On WhatsApp or the form: pickup, drop-off, date and passengers." },
        { icon: "tag", title: "Get your fare", body: "We confirm the price per car before anything is booked." },
        { icon: "badgeCheck", title: "Confirm and get driver details", body: "Your driver's name and contact arrive before the trip." },
        { icon: "car", title: "Pickup in Riyadh", body: "Your driver meets you at your door or at RUH arrivals." },
        { icon: "home", title: "Arrive in Dubai", body: "Drop-off at your hotel, home or airport in the UAE." },
      ],
    },
    returnTrip: { text: "Travelling the other way? We drive Dubai to Riyadh too.", href: "/dubai-to-riyadh-taxi-service", label: "Dubai to Riyadh taxi" },
    order: [
      "highlights", "prices", "timeline", "crossing", "included", "hotelTabs", "malls", "dining",
      "cities", "airport", "howToBook", "faq", "returnRoutes", "finalCta",
    ],
    finalCta: {
      heading: "Book Your Riyadh to Dubai Taxi",
      body: "Starting from 3,000 SAR per car, door to door via the Al Batha border. Message us on WhatsApp or book online, 24/7.",
    },
    popularRoutes: {
      heading: "More Routes Between Saudi Arabia and the Gulf",
      items: [
        { href: "/dubai-to-riyadh-taxi-service", from: "Dubai", to: "Riyadh", tag: "Return trip" },
        { href: "/dammam-to-dubai-taxi-service", from: "Dammam", to: "Dubai", tag: "UAE" },
        { href: "/dammam-to-abu-dhabi-taxi-service", from: "Dammam", to: "Abu Dhabi", tag: "UAE" },
        { href: "/saudi-arabia-to-uae-taxi-service", from: "Saudi Arabia", to: "UAE", tag: "UAE" },
        { href: "/riyadh-to-bahrain-taxi-service", from: "Riyadh", to: "Bahrain", tag: "Bahrain" },
        { href: "/riyadh-to-qatar-taxi-service", from: "Riyadh", to: "Doha", tag: "Qatar" },
        { href: "/riyadh-to-kuwait-taxi-service", from: "Riyadh", to: "Kuwait", tag: "Kuwait" },
      ],
      servicesHeading: "Also useful",
      services: [
        { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi" },
        { href: "/border-crossing", label: "All Border Crossings" },
        { href: "/services/riyadh", label: "Riyadh Taxi Service" },
      ],
    },
  },
};

/* ── 18. Dubai → Riyadh ─────────────────────────────────────── */
export const dubaiToRiyadh: RouteData = {
  slug: "dubai-to-riyadh-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "riyadh-to-dubai-taxi-service",
  toSlug: "riyadh",
  origin: "Dubai",
  destination: "Riyadh",
  isCrossBorder: true,
  borderCrossingName: "Al Batha / Ghuwaifat Border",
  eyebrow: "Long-Distance Border Transfer",
  h1: "Dubai to Riyadh — Private Car & Chauffeur Transfer",
  intro: "Private long-distance overland transfer from Dubai to Riyadh via the Al Batha (Ghuwaifat) border crossing into Saudi Arabia. A single executive vehicle for the full journey — a private, direct alternative to flying for groups and travelers with luggage.",
  breadcrumbLabel: "Dubai → Riyadh",
  // Map routing (OSRM), Nov 2026: 996 km, about 10.4 h driving via Route 10 and Al Batha. Was ~1,000 km.
  distance: "~1,000 km",
  travelTime: "11 – 12.5 hours (incl. border)",
  heroImage: "/images/routes/uae/dubai-to-riyadh-hero.webp",
  heroImageAlt: "Private SUV by the Burj Al Arab in Dubai, start of the Dubai to Riyadh trip",
  overviewTitle: "Direct Overland Transfer from Dubai to Riyadh",
  overviewParagraphs: [
    "This is a genuine long-haul overland journey — about 1,000 km — and is best suited to travelers who specifically want a private, direct drive rather than flying: groups moving together, those with significant luggage, or travelers who prefer to avoid airport-to-airport connections on both ends.",
    "The route runs west from Dubai across Abu Dhabi emirate toward the Al Batha / Ghuwaifat border crossing into Saudi Arabia, then continues across the Eastern Province and Najd plateau to Riyadh.",
    "Given the distance, we schedule one or more rest stops along the way and use executive-grade vehicles built for long-distance comfort.",
  ],
  borderProcessTitle: "Crossing at Al Batha / Ghuwaifat",
  borderProcessParagraphs: [
    "The drive from Dubai to the Ghuwaifat border post takes several hours via Abu Dhabi and the E11 highway.",
    "GCC nationals cross with their national ID; other nationalities need a valid Saudi visa or Iqama if returning as a resident. Vehicle customs checks apply on both sides.",
    "After clearing into Saudi Arabia, the remaining drive continues via the Eastern Province and the eastern highway network into Riyadh.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi entry visa, Iqama (residency permit), or GCC national ID",
    "UAE exit clearance (standard for residents/visitors)",
    "Riyadh drop-off address or hotel confirmation",
  ],
  pickupPoints: ["Dubai hotels (Downtown, Marina)", "Dubai International Airport", "Business Bay", "Jumeirah"],
  dropoffInfo: "Direct drop-off anywhere in Riyadh — KAFD, Olaya, Diriyah, government ministries, or King Khalid International Airport for onward connections.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats and extra comfort for the multi-hour drive." },
    { name: "Luxury SUV", capacity: "1–5 passengers", note: "Recommended for this distance — extra legroom, comfort, and luggage space." },
    { name: "Van", capacity: "6–10 passengers", note: "For families or groups traveling together on the long-haul route." },
  ],
  faqs: [
    { q: "Is this really a private taxi drive the whole way?", a: "Yes — one vehicle and driver cover the entire ~1,000 km route from Dubai through the Ghuwaifat border to Riyadh. Given the distance, we recommend this option mainly for groups, those with heavy luggage, or travelers who specifically prefer a private overland journey; flying remains the faster option for solo travelers in a hurry." },
    { q: "How long does the full journey take?", a: "Typically 11–12.5 hours including the border crossing and scheduled rest stops, depending on traffic and border processing times." },
    { q: "Do I need a Saudi visa for this route?", a: "Non-GCC nationals need a valid Saudi entry visa. GCC nationals can cross with just their national ID." },
    { q: "Can this be booked for a group or delegation?", a: "Yes, we arrange multi-vehicle convoys for delegations, corporate groups, and families making this trip together." },
    { q: "Do you recommend flying instead for this distance?", a: "For a single traveler in a hurry, flying is usually faster and more practical. This overland option suits groups, those with excess luggage, or travelers who value a private, uninterrupted journey over airport processes on both ends." },
    { q: "Can I book a car with driver rather than self-driving this route?", a: "Yes — this is exactly what this service is: a private car with a professional driver for the full Dubai-to-Riyadh journey, so you're not navigating an 11-12.5 hour cross-border drive yourself." },
  ],
  relatedRoutes: [
    { href: "/distance/riyadh-to-dubai", label: "Riyadh–Dubai Distance & Travel Time Guide" },
    { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai Taxi" },
    { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam to Abu Dhabi Taxi" },
    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE Taxi" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Riyadh Transfer",
  lastReviewed: "August 2026",
  reviews: [],
};

/* ── 19. Jeddah → Makkah ────────────────────────────────────── */
// Migrated from the bespoke src/app/jeddah-to-makkah-taxi-service/page.tsx
// onto RoutePage (Execution Brief v3 W3 / docs/page-inventory.md D1). Real
// facts (distance, duration, FAQs) carried forward; the old page's "Check
// Rates" pricing-table concept has no equivalent here by design (ground
// rule 9) — vehicleOptions below has no price field, same as every other
// RoutePage entry.
export const jeddahToMakkah: RouteData = {
  slug: "jeddah-to-makkah-taxi-service",
  tags: ["umrah"],
  priority: 1,
  reverseSlug: "makkah-to-jeddah-taxi-service",
  fromSlug: "jeddah",
  toSlug: "makkah",
  origin: "Jeddah",
  destination: "Makkah",
  isCrossBorder: false,
  eyebrow: "Intercity Umrah Transfer",
  h1: "Jeddah to Makkah — Private Taxi & Intercity Transfer",
  intro: "Direct, comfortable transfers from Jeddah Airport or Jeddah city to Makkah. Meet-and-greet pickup, Ihram-friendly vehicles, and drivers experienced with the region's busiest Umrah corridor — available 24/7.",
  breadcrumbLabel: "Jeddah → Makkah",
  distance: "~80 km",
  travelTime: "1 – 1.5 hours",
  heroImage: "/images/airport-terminal.jpg",
  overviewTitle: "Your Direct Route from Jeddah to Makkah",
  overviewParagraphs: [
    "The journey from Jeddah to Makkah covers approximately 80 kilometers and takes around 1 to 1.5 hours depending on traffic — longer during Ramadan evenings and the weeks around Hajj, when this is the busiest corridor in the Kingdom.",
    "Whether you're arriving at King Abdulaziz International Airport (KAIA) or traveling from anywhere in Jeddah city, we provide door-to-door pickup and drop-off directly to your hotel near the Haram, with drivers who understand Miqat and Ihram timing for Umrah arrivals.",
    "Most travelers on this route are arriving from a long-haul flight and heading straight into Ihram — we plan the pickup around that, not around a generic airport-to-hotel run.",
  ],
  documents: [
    "Valid passport and Umrah/entry visa",
    "Confirmed flight number for airport pickups",
    "Makkah hotel name or address",
  ],
  pickupPoints: ["Jeddah Airport (KAIA), all terminals", "Jeddah city hotels", "Jeddah Corniche", "Al-Balad district"],
  dropoffInfo: "Direct drop-off at your Makkah hotel — the Abraj Al-Bait / Clock Tower district, Ajyad, Aziziyah, Al Kakiyyah and the other hotel areas — as close to the Haram as your accommodation allows.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Air-conditioned, ideal for solo travelers or couples with standard luggage." },
    { name: "Premium Sedan", capacity: "1–3 passengers", note: "Extra legroom and priority service for a more comfortable ride." },
    { name: "Van / SUV", capacity: "Up to 6 passengers", note: "Spacious interior with room for extra luggage — ideal for families and Umrah groups." },
  ],
  faqs: [
    { q: "How long does it take from Jeddah Airport to Makkah?", a: "The journey typically takes 1 to 1.5 hours depending on traffic. During Ramadan and Hajj season it can take noticeably longer, so we build in extra buffer time on those dates." },
    { q: "Can I book a return trip from Makkah to Jeddah?", a: "Yes — many travelers book both their arrival and departure transfers together for convenience. WhatsApp us with both dates and we'll confirm one driver for the round trip where possible." },
    { q: "What if my flight is delayed?", a: "We track all incoming flights, so if yours is delayed your driver's pickup time adjusts automatically at no extra charge." },
    { q: "Do you provide child seats?", a: "Yes, child and booster seats are available on request — just mention your child's age when booking so the right seat is ready." },
    // From the Jeddah to Makkah guide, merged here with a 301 on 23 Dec 2026.
    { q: "Which Makkah hotels do you drop off at?", a: "Any hotel in Makkah: the Clock Tower (Abraj Al Bait) hotels such as Fairmont Makkah Clock Royal Tower, Raffles Makkah Palace and Swissôtel Al Maqam, and hotels in Ajyad, Aziziyah and Al Kakiyyah." },
    { q: "Are the cars Ihram-friendly?", a: "Yes: no music, a clean and modest interior, and room to sit comfortably in Ihram. Tell us if you are bringing Zamzam water home later in the trip." },
    { q: "Is the Jeddah to Makkah taxi available 24/7?", a: "Yes, day and night, including early-morning and late-night flights. Send your flight number on WhatsApp when you book." },
    { q: "Can we stop on the way?", a: "Yes. The drive is short, so most people go straight through, but a prayer or rest stop is fine: just tell your driver." },
  ],
  relatedRoutes: [
    { href: "/distance/jeddah-to-makkah", label: "Jeddah to Makkah Distance & Travel Time Guide" },
    { href: "/jeddah-airport-taxi-service", label: "Jeddah Airport (KAIA) Taxi" },
    { href: "/makkah-to-jeddah-taxi-service", label: "Makkah to Jeddah Taxi (Return Trip)" },
    { href: "/services/jeddah", label: "Jeddah Taxi Services Overview" },
    { href: "/services/makkah", label: "Makkah Taxi Service" },
    { href: "/jeddah-city-tour-services-in-saudi-arabia", label: "Jeddah City Tours" },
  ],
  ctaText: "Book Your Jeddah to Makkah Transfer",
  practicalInfo: [
    { title: "Ihram timing", note: "If you're beginning Ihram at the Jeddah airport Miqat, let your driver know before you land so pickup is planned around it rather than after." },
    { title: "Ramadan and Hajj season", note: "This is the busiest corridor in the Kingdom during Ramadan evenings and the weeks around Hajj — build in extra time on those dates." },
    { title: "Best times to travel", note: "Early morning and late evening are usually the quickest. Friday midday (Jumu'ah), weekday rush hours, Ramadan evenings and the Hajj season are slower." },
    { title: "Makkah checkpoint", note: "Every vehicle passes a checkpoint before Makkah. Keep your passport and visa to hand. Only Muslims may enter the city of Makkah." },
  ],
  reviews: [],
};

/* ── 20. Makkah → Madinah ───────────────────────────────────── */
// Migrated from the bespoke src/app/makkah-to-madinah-taxi-service/page.tsx
// onto RoutePage (Execution Brief v3 W3 / docs/page-inventory.md D1).
export const makkahToMadinah: RouteData = {
  slug: "makkah-to-madinah-taxi-service",
  tags: ["umrah"],
  priority: 1,
  reverseSlug: "madinah-to-makkah-taxi-service",
  fromSlug: "makkah",
  toSlug: "madinah",
  origin: "Makkah",
  destination: "Madinah",
  isCrossBorder: false,
  eyebrow: "Intercity Umrah Transfer",
  h1: "Makkah to Madinah — Chauffeur & Intercity Car Service",
  intro: "Premium intercity transfers between the Holy Cities — door-to-door from your Makkah hotel directly to Madinah, with a driver and vehicle for the whole journey. Safe, comfortable, and paced around pilgrims' schedules, not a generic timetable.",
  breadcrumbLabel: "Makkah → Madinah",
  distance: "~450 km",
  travelTime: "4 – 5 hours",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Pilgrim-Focused Intercity Transfers",
  overviewParagraphs: [
    "The journey from Makkah to Madinah is one of the most-traveled routes for Umrah and Hajj pilgrims. We run it via the Haramain Expressway for the fastest journey, or the historical route on request for travelers who want to see more of the landscape between the two Holy Cities.",
    "On request, we can build in an optional stop at the historic Badr battlefield en route — a detail most generic intercity transfers don't offer, since it only makes sense for a private, driver-paced journey rather than a fixed-schedule service.",
    "Vehicles are air-conditioned Sedans, SUVs, or Vans depending on your group size, and drivers are experienced with pilgrim schedules — including timing the arrival around prayer times where requested.",
  ],
  documents: [
    "Valid passport and Umrah/entry visa",
    "Makkah hotel checkout confirmation",
    "Madinah hotel name or address",
  ],
  pickupPoints: ["Abraj Al-Bait / Clock Tower hotels", "Ajyad area hotels", "Aziziyah district", "Makkah city hotels"],
  dropoffInfo: "Direct drop-off at your Madinah hotel, most commonly in the hotel district around Al-Masjid an-Nabawi.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 4–5 hour highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra luggage space, popular for family Umrah trips." },
    { name: "Van", capacity: "Up to 7 passengers", note: "Conference-style seating for larger groups traveling together." },
  ],
  faqs: [
    { q: "How long does the drive from Makkah to Madinah take?", a: "Typically 4 to 5 hours via the Haramain Expressway, depending on traffic and any requested stops along the way." },
    { q: "Can we stop at the Badr battlefield on the way?", a: "Yes — this is a popular optional stop for pilgrims wanting to visit the historic site of the Battle of Badr. Mention it when booking so we can plan the extra time into your journey." },
    { q: "What vehicles are available for this route?", a: "Air-conditioned Sedans, SUVs, and Vans — Toyota Camry, GMC Yukon, and Toyota HiAce class vehicles, chosen based on your group size and luggage." },
    { q: "Do you offer corporate or group accounts for this route?", a: "Yes — WhatsApp us about your travel pattern and we'll set up an account with consolidated billing for regular group bookings." },
    // From the Makkah to Madinah guide, merged here with a 301 on 23 Dec 2026.
    { q: "Can we stop at Masjid Quba on the way?", a: "Yes. Quba is on the southern side of Madinah, so it fits on the way in. Tell us when you book and we plan the extra time." },
    { q: "When is the best time to leave Makkah?", a: "Early morning is the usual choice, so you arrive with the day ahead. In summer, avoid driving in the hottest hours of the afternoon." },
    { q: "Are the cars Ihram-friendly?", a: "Yes: no music, a clean and modest interior, room to sit comfortably, and stops for prayer when you ask." },
  ],
  relatedRoutes: [
    { href: "/distance/makkah-to-madinah", label: "Makkah to Madinah Distance & Travel Time Guide" },
    { href: "/madina-airport-taxi-service", label: "Madinah Airport (MED) Taxi" },
    { href: "/services/makkah", label: "Makkah Taxi Service" },
    { href: "/services/madinah", label: "Madinah Taxi Service" },
    { href: "/umrah-taxi-services", label: "Umrah Taxi Services" },
  ],
  ctaText: "Book Your Makkah to Madinah Transfer",
  stops: [
    { name: "Badr Battlefield (optional)", note: "A popular optional stop at the historic site of the Battle of Badr, mentioned when booking so we can plan the extra time in." },
    { name: "Masjid Quba (optional)", note: "On the southern side of Madinah, on the way in: many pilgrims stop to pray here before checking in. Mention it when booking." },
  ],
  practicalInfo: [
    { title: "Best time to leave", note: "Early morning is the usual choice: you arrive with the day ahead. In summer, avoid the hottest hours of the afternoon." },
  ],
  reviews: [],
};

/* ── 21. Riyadh → Dammam ────────────────────────────────────── */
// Migrated from the legacy content/riyadh-to-dammam-taxi.html (rendered via
// dangerouslySetInnerHTML at /riyadh-to-dammam-guide) onto RoutePage
// (docs/page-inventory.md D2 — this one is NOT a duplicate, it was the only
// content for this corridor, so it's a straight migration with no 301: the
// slug stays "/riyadh-to-dammam-guide"). Pricing figures from the original
// ("SAR 400-700", "save up to 20%", "10-15% round-trip discount") dropped
// entirely per ground rule 9 — every pricing question below routes to
// WhatsApp/quote instead.
export const riyadhToDammam: RouteData = {
  slug: "riyadh-to-dammam-guide",
  tags: ["business"],
  priority: 1,
  reverseSlug: "dammam-to-riyadh-taxi-service",
  fromSlug: "riyadh",
  toSlug: "dammam",
  origin: "Riyadh",
  destination: "Dammam",
  isCrossBorder: false,
  eyebrow: "Riyadh → Eastern Province",
  h1: "Riyadh to Dammam Taxi: Private Car to Dammam, Khobar & Dhahran",
  intro: "Professional executive taxi service from Riyadh to Dammam via Highway 40 — Saudi Arabia's busiest business corridor. Comfortable vehicles, onboard WiFi, and productive travel time, with corporate accounts available for regular travelers.",
  breadcrumbLabel: "Riyadh → Dammam",
  distance: "~400 km",
  travelTime: "~4 hours",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Saudi Arabia's Premier Business Corridor",
  overviewParagraphs: [
    "The Riyadh–Dammam route connects the political capital with the economic heart of the Eastern Province — Dammam, Al Khobar, and Dhahran — and carries thousands of business travelers along Highway 40 every week.",
    "The 4-hour drive is a genuinely productive stretch for business travelers: executive vehicles come with onboard WiFi and charging points, so calls, emails, and presentation prep don't have to wait until you land.",
    "Weekday mornings (6:00–7:00 AM) are the best time to travel if you want to arrive fresh for meetings. Thursday evenings see the heaviest weekend traffic and are worth avoiding if your schedule allows.",
  ],
  documents: [
    "Valid ID or passport",
    "Destination address or hotel name in Dammam, Khobar, or Dhahran",
    "Company details for corporate account bookings",
  ],
  pickupPoints: ["Riyadh hotels and business districts", "King Khalid International Airport", "Olaya / KAFD", "Diplomatic Quarter"],
  dropoffInfo: "Door-to-door service across the Eastern Province business region — Dammam's business district and Corniche, Al Khobar's financial district, Dhahran (including the Saudi Aramco and KFUPM area), and Jubail Industrial City on request.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Mercedes E-Class / BMW 5 Series class — leather interior, WiFi hotspot, rear AC controls." },
    { name: "Business SUV", capacity: "1–6 passengers", note: "GMC Yukon Denali / Lexus LX class — executive seating, WiFi and charging ports, privacy glass." },
    { name: "Luxury Van", capacity: "1–7 passengers", note: "Mercedes V-Class / GMC Yukon XL class — conference-style seating and individual climate control." },
  ],
  faqs: [
    { q: "How long does it take to drive from Riyadh to Dammam?", a: "Approximately 4 hours covering 400 km via Highway 40, door-to-door including city traffic at both ends." },
    { q: "Is there WiFi in the vehicles?", a: "Yes, in all Executive Sedan, Business SUV, and Luxury Van bookings. Standard vehicles may not have WiFi, but phone tethering works fine on this route." },
    { q: "Can I work during the journey?", a: "Yes — the 4-hour drive is designed around this. Executive vehicles have laptop-friendly seating, charging points, and stable WiFi for calls." },
    { q: "Do you offer corporate accounts?", a: "Yes — consolidated monthly billing, a dedicated account contact, and priority booking for companies with regular Riyadh–Eastern Province travel. WhatsApp us to set one up." },
    { q: "What's the best time to travel?", a: "Early morning (6:00–7:00 AM) if you want to arrive fresh for meetings. Avoid Thursday evenings, which see the heaviest weekend traffic." },
    { q: "Do you serve all areas of Dammam and Khobar?", a: "Yes — business districts, residential areas, industrial zones, and the airport are all covered door-to-door." },
  ],
  relatedRoutes: [
    { href: "/distance/riyadh-to-dammam", label: "Riyadh to Dammam Distance & Travel Time Guide" },
    { href: "/dammam-to-riyadh-taxi-service", label: "Dammam to Riyadh Taxi (Return Trip)" },
    { href: "/dammam-airport-to-riyadh-taxi-service", label: "Dammam Airport → Riyadh" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/corporate-transportation-services", label: "Corporate Transportation" },
    { href: "/dammam-airport-taxi-service", label: "Dammam Airport Taxi Service" },
  ],
  ctaText: "Book Your Riyadh to Dammam Transfer",
  practicalInfo: [
    { title: "Best departure window", note: "Weekday mornings (6:00–7:00 AM) arrive fresh for meetings; Thursday evenings see the heaviest weekend traffic." },
    { title: "Onboard connectivity", note: "Executive Sedan, Business SUV and Luxury Van bookings include WiFi — standard vehicles work fine with phone tethering." },
  ],
  reviews: [],
};

/* ── 22. Makkah → Jeddah (W7 P1 reciprocal) ─────────────────── */
export const makkahToJeddah: RouteData = {
  slug: "makkah-to-jeddah-taxi-service",
  tags: ["umrah"],
  priority: 1,
  reviewed: false,
  reverseSlug: "jeddah-to-makkah-taxi-service",
  fromSlug: "makkah",
  toSlug: "jeddah",
  origin: "Makkah",
  destination: "Jeddah",
  isCrossBorder: false,
  eyebrow: "Intercity Departure Transfer",
  h1: "Makkah to Jeddah — Private Taxi & Airport Departure Transfer",
  intro: "Comfortable transfers from your Makkah hotel to Jeddah city or King Abdulaziz International Airport (KAIA) for your departure flight. Timed around Tawaf al-Wada and your check-in window, not a fixed pickup slot.",
  breadcrumbLabel: "Makkah → Jeddah",
  distance: "~80 km",
  travelTime: "1 – 1.5 hours",
  heroImage: "/images/airport-terminal.jpg",
  overviewTitle: "Your Direct Route from Makkah to Jeddah",
  overviewParagraphs: [
    "The journey from Makkah to Jeddah covers roughly 80 kilometers and takes 1 to 1.5 hours outside of Ramadan evenings and Hajj weeks, when this corridor gets noticeably busier in both directions.",
    "Most travelers on this leg are heading to KAIA for a departure flight rather than arriving — we build the pickup time around your flight's check-in window, not a generic city transfer schedule, and can time it to follow Tawaf al-Wada (the farewell circumambulation) if that's the last thing on your itinerary before leaving Makkah.",
    "We also run this route for travelers heading into Jeddah city itself — for a stopover, a flight the next day, or to explore Al-Balad before departing.",
  ],
  documents: [
    "Valid passport and exit visa/permit as applicable",
    "Confirmed departure flight number and time",
    "Jeddah hotel address, if not going directly to the airport",
  ],
  pickupPoints: ["Abraj Al-Bait / Clock Tower hotels", "Ajyad area hotels", "Aziziyah district", "Makkah city hotels"],
  dropoffInfo: "Direct drop-off at the right KAIA departures terminal for your airline, or anywhere in Jeddah city — hotels, the Corniche, or Al-Balad.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Air-conditioned, ideal for solo travelers or couples with standard luggage." },
    { name: "Premium Sedan", capacity: "1–3 passengers", note: "Extra legroom and priority service for a more comfortable ride." },
    { name: "Van / SUV", capacity: "Up to 6 passengers", note: "Spacious interior with room for extra luggage — ideal for families and Umrah groups." },
  ],
  faqs: [
    { q: "How much buffer time should I leave before my flight?", a: "We recommend leaving Makkah at least 3.5 hours before an international departure from KAIA, factoring in the 1–1.5 hour drive plus check-in and security. We'll confirm an exact pickup time once you share your flight details." },
    { q: "Can the driver wait while I finish Tawaf al-Wada?", a: "Yes — let us know when booking and we'll build reasonable waiting time into the pickup plan so your farewell Tawaf isn't rushed." },
    { q: "Do you drop off directly at the departures terminal?", a: "Yes, straight to the right KAIA departures terminal for your airline." },
    { q: "Can I book this alongside my original Jeddah-to-Makkah arrival transfer?", a: "Yes — many travelers book both legs together at the start of their trip so the return pickup is already arranged before they even land." },
  ],
  relatedRoutes: [
    { href: "/distance/jeddah-to-makkah", label: "Jeddah–Makkah Distance & Travel Time Guide" },
    { href: "/jeddah-airport-taxi-service", label: "Jeddah Airport (KAIA) Taxi" },
    { href: "/jeddah-to-makkah-taxi-service", label: "Jeddah to Makkah Taxi" },
    { href: "/services/makkah", label: "Makkah Taxi Service" },
    { href: "/services/jeddah", label: "Jeddah Taxi Services Overview" },
    { href: "/umrah-transport-package", label: "Umrah Transport Package" },
  ],
  ctaText: "Book Your Makkah to Jeddah Transfer",
  practicalInfo: [
    { title: "Departure buffer", note: "Leave Makkah at least 3.5 hours before an international KAIA departure to cover the drive plus check-in and security." },
    { title: "Tawaf al-Wada timing", note: "Tell us if you need the driver to wait while you complete your farewell Tawaf — we build reasonable waiting time into the plan." },
  ],
  reviews: [],
};

/* ── 23. Madinah → Makkah (W7 P1 reciprocal) ────────────────── */
export const madinahToMakkah: RouteData = {
  slug: "madinah-to-makkah-taxi-service",
  tags: ["umrah"],
  priority: 1,
  reviewed: false,
  reverseSlug: "makkah-to-madinah-taxi-service",
  fromSlug: "madinah",
  toSlug: "makkah",
  origin: "Madinah",
  destination: "Makkah",
  isCrossBorder: false,
  eyebrow: "Intercity Umrah Transfer",
  h1: "Madinah to Makkah — Chauffeur & Intercity Car Service",
  intro: "Door-to-door transfers from your Madinah hotel to Makkah via the Haramain Expressway, with a stop at the Miqat for pilgrims beginning their Umrah from Madinah. Paced around your schedule, not a fixed timetable.",
  breadcrumbLabel: "Madinah → Makkah",
  distance: "~450 km",
  travelTime: "4 – 5 hours",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Pilgrim-Focused Transfers from Madinah to Makkah",
  overviewParagraphs: [
    "Many pilgrims visit Madinah first and begin their Umrah on the way to Makkah — which means this direction has a step the reverse journey doesn't: a stop at Dhul Hulaifah (Abyar Ali), the Miqat for travelers departing Madinah, where you enter the state of Ihram before continuing.",
    "We build this stop into the journey as standard, with enough time to change into Ihram, perform the intention (niyyah), and pray two rak'ahs before getting back on the road — no separate transport needed for the Miqat.",
    "From there we continue via the Haramain Expressway for the fastest route, with drivers experienced in Ihram etiquette for the rest of the journey into Makkah.",
  ],
  documents: [
    "Valid passport and Umrah/entry visa",
    "Madinah hotel checkout confirmation",
    "Makkah hotel name or address",
  ],
  pickupPoints: ["Madinah hotel district (near Al-Masjid an-Nabawi)", "Madinah city hotels", "Dhul Hulaifah / Abyar Ali Miqat (built into the route)"],
  dropoffInfo: "Direct drop-off at your Makkah hotel — including the Abraj Al-Bait / Clock Tower district, Ajyad, and Aziziyah.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 4–5 hour highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra luggage space, popular for family Umrah trips." },
    { name: "Van", capacity: "Up to 7 passengers", note: "Conference-style seating for larger groups traveling together." },
  ],
  faqs: [
    { q: "Do we stop at the Miqat on this route?", a: "Yes — Dhul Hulaifah (Abyar Ali) is the Miqat for travelers departing Madinah, and it's built into every booking on this route as standard, with time to change into Ihram and pray before continuing." },
    { q: "How long does the drive from Madinah to Makkah take?", a: "Typically 4 to 5 hours via the Haramain Expressway, plus the Miqat stop, depending on traffic." },
    { q: "What vehicles are available for this route?", a: "Air-conditioned Sedans, SUVs, and Vans, chosen based on your group size and luggage — all with enough space to travel comfortably in Ihram." },
    { q: "Can we request a female driver or family vehicle?", a: "Yes — mention this when booking and we'll arrange accordingly, subject to availability." },
  ],
  relatedRoutes: [
    { href: "/distance/makkah-to-madinah", label: "Makkah–Madinah Distance & Travel Time Guide" },
    { href: "/madina-airport-taxi-service", label: "Madinah Airport (MED) Taxi" },
    { href: "/makkah-to-madinah-taxi-service", label: "Makkah to Madinah Taxi" },
    { href: "/services/madinah", label: "Madinah Taxi Service" },
    { href: "/services/makkah", label: "Makkah Taxi Service" },
    { href: "/umrah-taxi-services", label: "Umrah Taxi Services" },
  ],
  ctaText: "Book Your Madinah to Makkah Transfer",
  stops: [
    { name: "Dhul Hulaifah / Abyar Ali (Miqat)", note: "The mandatory Miqat for pilgrims departing Madinah — built into every booking, with time to change into Ihram and pray before continuing." },
  ],
  reviews: [],
};

/* ── 24. Dammam → Riyadh (W7 P1 reciprocal, general city-to-city) ── */
export const dammamToRiyadh: RouteData = {
  slug: "dammam-to-riyadh-taxi-service",
  tags: ["business"],
  priority: 1,
  reviewed: false,
  reverseSlug: "riyadh-to-dammam-guide",
  fromSlug: "dammam",
  toSlug: "riyadh",
  origin: "Dammam",
  destination: "Riyadh",
  isCrossBorder: false,
  eyebrow: "Executive Business Transfer",
  h1: "Taxi from Dammam to Riyadh — Executive Car Transfer Service",
  intro: "Professional executive taxi service from Dammam to Riyadh via Highway 40. Comfortable vehicles, onboard WiFi, and productive travel time for the Eastern Province's busiest connection to the capital.",
  breadcrumbLabel: "Dammam → Riyadh",
  distance: "~400 km",
  travelTime: "~4 hours",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "From the Eastern Province to the Capital",
  overviewParagraphs: [
    "The Dammam–Riyadh corridor carries thousands of business travelers weekly — Aramco and industrial-sector staff heading to head office meetings, government appointments, and Eastern Province residents connecting through Riyadh.",
    "Executive vehicles come with onboard WiFi and charging points for the 4-hour drive, so the trip itself can double as productive time rather than dead travel hours.",
    "Sunday mornings see the heaviest traffic out of Dammam as the work week begins; a slightly earlier departure avoids the worst of it and gets you into Riyadh with time to spare before meetings.",
  ],
  documents: [
    "Valid ID or passport",
    "Destination address or hotel name in Riyadh",
    "Company details for corporate account bookings",
  ],
  pickupPoints: ["Dammam city hotels and Corniche", "Al Khobar business district", "Dhahran (Aramco / KFUPM area)", "King Fahd International Airport"],
  dropoffInfo: "Door-to-door service anywhere in Riyadh — KAFD, Olaya, Diriyah, government ministries, or King Khalid International Airport for onward connections.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Mercedes E-Class / BMW 5 Series class — leather interior, WiFi hotspot, rear AC controls." },
    { name: "Business SUV", capacity: "1–6 passengers", note: "GMC Yukon Denali / Lexus LX class — executive seating, WiFi and charging ports, privacy glass." },
    { name: "Luxury Van", capacity: "1–7 passengers", note: "Mercedes V-Class / GMC Yukon XL class — conference-style seating and individual climate control." },
  ],
  faqs: [
    { q: "How long does it take to drive from Dammam to Riyadh?", a: "Approximately 4 hours covering 400 km via Highway 40, door-to-door including city traffic at both ends." },
    { q: "Is there WiFi in the vehicles?", a: "Yes, in all Executive Sedan, Business SUV, and Luxury Van bookings." },
    { q: "Do you offer corporate accounts?", a: "Yes — consolidated monthly billing and priority booking for companies with regular Eastern Province–Riyadh travel. WhatsApp us to set one up." },
    { q: "What's the best time to travel to avoid traffic?", a: "Sunday mornings see the heaviest traffic as the work week starts — an earlier departure or a Saturday travel day avoids most of it." },
    { q: "Can you pick me up directly from Dammam Airport?", a: "Yes — see our dedicated Dammam Airport to Riyadh page if you're arriving by air rather than starting from a Dammam city address." },
  ],
  relatedRoutes: [
    { href: "/distance/riyadh-to-dammam", label: "Riyadh–Dammam Distance & Travel Time Guide" },
    { href: "/riyadh-to-dammam-guide", label: "Riyadh to Dammam Travel Guide" },
    { href: "/dammam-airport-to-riyadh-taxi-service", label: "Dammam Airport → Riyadh" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/corporate-transportation-services", label: "Corporate Transportation" },
  ],
  ctaText: "Book Your Dammam to Riyadh Transfer",
  practicalInfo: [
    { title: "Sunday traffic", note: "Sunday mornings see the heaviest traffic out of Dammam as the work week starts — an earlier departure or Saturday travel avoids most of it." },
    { title: "Onboard connectivity", note: "Executive Sedan, Business SUV and Luxury Van bookings include WiFi and charging points for the 4-hour drive." },
  ],
  reviews: [],
};

/* ── 25. Riyadh → Dammam Airport (W7 P1 reciprocal) ─────────── */
export const riyadhToDammamAirport: RouteData = {
  slug: "riyadh-to-dammam-airport-taxi-service",
  tags: ["business", "airport"],
  priority: 1,
  reviewed: false,
  reverseSlug: "dammam-airport-to-riyadh-taxi-service",
  fromSlug: "riyadh",
  toSlug: "dammam",
  origin: "Riyadh",
  destination: "Dammam Airport",
  isCrossBorder: false,
  eyebrow: "Intercity Airport Transfer",
  h1: "Riyadh to Dammam Airport — Executive Car Transfer Service",
  intro: "Private intercity transfer from your Riyadh hotel or office straight to King Fahd International Airport (DMM) — for onward flights, Eastern Province business trips ending at the airport, or GCC connections DMM serves.",
  breadcrumbLabel: "Riyadh → Dammam Airport",
  distance: "~400 km",
  travelTime: "3.5 – 4.5 hours",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Direct Highway Transfer from Riyadh to Dammam Airport",
  overviewParagraphs: [
    "Travelers based in Riyadh sometimes need King Fahd International specifically — for a GCC connection DMM serves better than Riyadh's own airport, or as the final leg of an Eastern Province business trip before flying out. This route gets you there door-to-door in one vehicle.",
    "The drive follows Highway 40, the same well-lit dual carriageway used by the reverse direction, with a rest-stop option roughly at the midpoint near Al-Ahsa/Hofuf for the full 3.5–4.5 hour journey.",
    "We plan the pickup time around your flight's check-in window rather than a fixed slot, factoring in the drive plus a buffer for the airport.",
  ],
  documents: [
    "Valid ID or passport",
    "Confirmed departure flight number and time",
    "Riyadh pickup address or hotel confirmation",
  ],
  pickupPoints: ["Riyadh hotels (Olaya, KAFD)", "King Khalid International Airport", "Diriyah", "Riyadh corporate offices"],
  dropoffInfo: "Direct drop-off at King Fahd International Airport (DMM) departures, Terminal 1.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Ideal for solo executive travel between the two cities." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular for families and business teams with extra luggage." },
    { name: "Van", capacity: "6–10 passengers", note: "Best for corporate groups traveling together." },
  ],
  faqs: [
    { q: "How much time should I leave before my DMM flight?", a: "We recommend leaving Riyadh at least 7 hours before an international departure, covering the 3.5–4.5 hour drive plus check-in and security buffer. We'll confirm an exact pickup time once you share your flight details." },
    { q: "Can you arrange a corporate account for regular trips?", a: "Yes, we offer monthly invoiced corporate accounts for businesses that regularly move staff between Riyadh and the Eastern Province." },
    { q: "Do you offer a rest stop on the way?", a: "Yes, drivers can stop near the Al-Ahsa/Hofuf area roughly midway if requested, or continue non-stop if your flight timing is tight." },
    { q: "Can I book a late-night departure to catch an early DMM flight?", a: "Yes, we run 24/7 — a late-night or overnight departure from Riyadh also means lighter traffic on Highway 40." },
  ],
  relatedRoutes: [
    { href: "/dammam-airport-to-riyadh-taxi-service", label: "Dammam Airport → Riyadh" },
    { href: "/dammam-airport-taxi-service", label: "Dammam Airport Taxi Service" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi Service" },
    { href: "/corporate-transportation-services", label: "Corporate Transportation" },
  ],
  ctaText: "Book Your Dammam Airport Transfer",
  stops: [
    { name: "Al-Ahsa / Hofuf", note: "Optional midway rest stop if requested, or continue non-stop if your flight timing is tight." },
  ],
  reviews: [],
};

/* ── 26. Jeddah Airport → Madinah (W7 P1, new — Madinah-first Umrah itinerary) ── */
export const jeddahAirportToMadinah: RouteData = {
  slug: "jeddah-airport-to-madinah-taxi-service",
  tags: ["umrah", "airport"],
  priority: 1,
  reviewed: false,
  reverseSlug: "madinah-to-jeddah-airport-taxi-service",
  fromSlug: "jeddah",
  toSlug: "madinah",
  origin: "Jeddah Airport",
  destination: "Madinah",
  isCrossBorder: false,
  eyebrow: "Airport to City Umrah Transfer",
  h1: "Jeddah Airport to Madinah — Private Taxi & Umrah Transfer",
  intro: "Direct transfer from King Abdulaziz International Airport (KAIA) straight to Madinah — for pilgrims following a Madinah-first Umrah itinerary. Meet-and-greet pickup and a comfortable highway drive, no Ihram required for this leg.",
  breadcrumbLabel: "Jeddah Airport → Madinah",
  distance: "~420 km",
  travelTime: "~4.5 hours",
  heroImage: "/images/airport-terminal.jpg",
  overviewTitle: "For Pilgrims Starting Their Umrah in Madinah",
  overviewParagraphs: [
    "Many pilgrims choose to visit Madinah first and pray at Al-Masjid an-Nabawi before continuing on to Makkah for Umrah — a common alternative to the more typical Makkah-first route. This transfer covers that first leg: KAIA arrivals straight through to Madinah.",
    "Because you haven't yet reached your Miqat on this itinerary, there's no need to enter Ihram for this drive — it's a comfortable, ordinary highway transfer along the coastal route north from Jeddah.",
    "Once your Madinah visit is complete, our companion Madinah to Makkah service picks up the journey from there, including the mandatory Miqat stop at Dhul Hulaifah before continuing to Makkah.",
  ],
  documents: [
    "Valid passport and Umrah/entry visa",
    "Confirmed flight number for airport pickup",
    "Madinah hotel name or address",
  ],
  pickupPoints: ["Jeddah Airport (KAIA), all terminals"],
  dropoffInfo: "Direct drop-off at your Madinah hotel, most commonly in the hotel district around Al-Masjid an-Nabawi.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 4.5-hour highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra luggage space, popular for family Umrah trips." },
    { name: "Van", capacity: "Up to 7 passengers", note: "For larger Umrah groups traveling together." },
  ],
  faqs: [
    { q: "Do I need to be in Ihram for this leg of the trip?", a: "No — if you're following a Madinah-first itinerary, your Miqat comes later, on the drive from Madinah to Makkah. This leg from the airport is an ordinary transfer." },
    { q: "Is Madinah-first a common way to perform Umrah?", a: "Yes, many pilgrims prefer to visit the Prophet's Mosque first, then continue to Makkah afterward — this route serves exactly that itinerary." },
    { q: "How long is the drive from Jeddah Airport to Madinah?", a: "Around 4.5 hours covering roughly 420 km, longer during Ramadan and Hajj season when the route is busier." },
    { q: "Can you also book the onward Madinah to Makkah leg?", a: "Yes — WhatsApp us your full itinerary and we can arrange both legs, including the Miqat stop, in one coordinated booking." },
  ],
  relatedRoutes: [
    { href: "/distance/jeddah-to-madinah", label: "Jeddah to Madinah Distance & Travel Time Guide" },
    { href: "/madinah-to-jeddah-airport-taxi-service", label: "Madinah to Jeddah Airport Taxi (Return Trip)" },
    { href: "/madina-airport-taxi-service", label: "Madinah Airport (MED) Taxi" },
    { href: "/madinah-to-makkah-taxi-service", label: "Madinah to Makkah Taxi" },
    { href: "/jeddah-airport-taxi-service", label: "Jeddah Airport (KAIA) Taxi" },
    { href: "/services/madinah", label: "Madinah Taxi Service" },
    { href: "/umrah-transport-package", label: "Umrah Transport Package" },
  ],
  ctaText: "Book Your Jeddah Airport to Madinah Transfer",
  practicalInfo: [
    { title: "No Ihram needed yet", note: "Your Miqat comes later on the Madinah-to-Makkah leg — this transfer is an ordinary highway drive, no special preparation required." },
    { title: "Ramadan and Hajj season", note: "The coastal route gets busier during Ramadan and the weeks around Hajj — build in extra time on those dates." },
  ],
  reviews: [],
};

/* ── 27. Riyadh → Makkah (W7 P1, new — long-distance Umrah) ── */
export const riyadhToMakkah: RouteData = {
  slug: "riyadh-to-makkah-taxi-service",
  tags: ["umrah"],
  priority: 1,
  reviewed: false,
  reverseSlug: "makkah-to-riyadh-taxi-service",
  fromSlug: "riyadh",
  toSlug: "makkah",
  origin: "Riyadh",
  destination: "Makkah",
  isCrossBorder: false,
  eyebrow: "Long-Distance Umrah Transfer",
  h1: "Riyadh to Makkah — Private Taxi & Umrah Transfer Service",
  intro: "Long-distance door-to-door transfer from Riyadh to Makkah, including a stop at the correct Miqat for travelers from the Najd direction. A private alternative to flying for groups, families, and those who prefer to drive.",
  breadcrumbLabel: "Riyadh → Makkah",
  distance: "~870 km",
  travelTime: "9 – 10 hours",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "A Long Drive, Done Properly — Including the Miqat",
  overviewParagraphs: [
    "This is a genuine long-haul journey — well over 800 km — and one detail matters more here than on any other Umrah corridor: travelers from Riyadh and the wider Najd region enter Ihram at Qarn al-Manazil (As-Sail al-Kabir), not at any of the Jeddah- or Madinah-side Miqats. We build this stop into the route as standard.",
    "Given the distance, most solo travelers in a hurry are better served by flying into Jeddah or Madinah and taking a shorter connecting transfer — this service is aimed at groups, families, and travelers who specifically want a private, uninterrupted overland journey.",
    "We schedule rest stops along the way and use SUV or Van-class vehicles by default for the extra comfort this distance calls for.",
  ],
  documents: [
    "Valid passport and Umrah/entry visa",
    "Confirmed Riyadh pickup address or hotel",
    "Makkah hotel name or address",
  ],
  pickupPoints: ["Riyadh hotels (Olaya, KAFD)", "King Khalid International Airport", "Qarn al-Manazil / As-Sail al-Kabir Miqat (built into the route)"],
  dropoffInfo: "Direct drop-off at your Makkah hotel — including the Abraj Al-Bait / Clock Tower district, Ajyad, and Aziziyah.",
  vehicleOptions: [
    { name: "SUV", capacity: "1–5 passengers", note: "Recommended default for this distance — extra legroom and comfort." },
    { name: "Van", capacity: "Up to 7 passengers", note: "Conference-style seating, popular for family Umrah groups making the full drive together." },
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats for travelers who prefer a sedan despite the distance." },
  ],
  faqs: [
    { q: "Where do I enter Ihram on this route?", a: "At Qarn al-Manazil (As-Sail al-Kabir) — the correct Miqat for pilgrims traveling from Riyadh and the Najd region. It's built into every booking on this route as standard." },
    { q: "Is it better to fly instead of driving this route?", a: "For a solo traveler in a hurry, yes — flying into Jeddah or Madinah and taking a shorter connecting transfer is usually faster. This service suits groups, families, and travelers who specifically want a private overland journey." },
    { q: "How long does the full drive take?", a: "Typically 9–10 hours including the Miqat stop and rest breaks, depending on traffic." },
    { q: "Can this be booked for a large family group?", a: "Yes — Van-class vehicles with conference-style seating are popular for exactly this trip." },
  ],
  relatedRoutes: [
    { href: "/distance/riyadh-to-makkah", label: "Riyadh to Makkah Distance & Travel Time Guide" },
    { href: "/makkah-to-riyadh-taxi-service", label: "Makkah to Riyadh Taxi (Return Trip)" },
    { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi Service" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/services/makkah", label: "Makkah Taxi Service" },
    { href: "/umrah-taxi-services", label: "Umrah Taxi Services" },
  ],
  ctaText: "Book Your Riyadh to Makkah Transfer",
  stops: [
    { name: "Qarn al-Manazil / As-Sail al-Kabir (Miqat)", note: "The correct Miqat for travelers from Riyadh and the Najd region — built into every booking as standard." },
  ],
  practicalInfo: [
    { title: "Consider flying for a quick trip", note: "At ~870 km, solo travelers in a hurry are usually better served flying into Jeddah or Madinah and taking a shorter connecting transfer." },
  ],
  reviews: [],
};

/* ── 28. Riyadh → Qatar (W7 P1 reciprocal — the "Riyadh↔Doha" gap) ── */
export const riyadhToQatar: RouteData = {
  slug: "riyadh-to-qatar-taxi-service",
  tags: ["gcc"],
  priority: 1,
  reviewed: false,
  reverseSlug: "qatar-to-riyadh-taxi-service",
  fromSlug: "riyadh",
  origin: "Riyadh",
  destination: "Qatar",
  isCrossBorder: true,
  borderCrossingName: "Salwa / Abu Samra Border",
  eyebrow: "Long-Distance Border Transfer",
  // H1, title and prices from the owner's Riyadh to Doha redesign brief
  // (4 Dec 2026). The page renders RiyadhDohaPage; this entry still feeds
  // the hubs, cards, sitemap and routeFare().
  h1: "Riyadh to Doha Taxi: Private Car with Driver, Door to Door 24/7",
  intro: "Our Riyadh to Doha taxi is a private car that takes you from your door in Riyadh to your address in Doha in one vehicle, with the same driver all the way. The road distance is about 580 km and the trip takes 6.5–7.5 hours, including the Salwa (Saudi) and Abu Samra (Qatar) border posts and a rest stop near Al-Ahsa. Fares are per car, not per person: starting from 1,500 SAR one way in a Suzuki Ertiga or Toyota Veloz, 2,500 SAR in a Chevrolet Tahoe or GMC Yukon, and 4,500 SAR in a Force Urbania van for groups.",
  breadcrumbLabel: "Riyadh → Qatar",
  distance: "~580 km",
  travelTime: "6.5 – 7.5 hours (incl. border)",
  // Route-specific hero: the destination skyline rather than the generic
  // chauffeur stock photo the other routes share. 3:2, shown whole via
  // heroImageAspect — see the field's note in RoutePage.tsx.
  heroImage: "/routes/riyadh-to-qatar-taxi-doha-skyline.webp",
  heroImageAlt:
    "Black GMC Yukon Denali taxi on the Doha waterfront at sunset, with the crescent-shaped Katara Towers and the West Bay skyline behind — private Riyadh to Doha taxi from Saudi Arabia to Qatar.",
  heroImageAspect: "3 / 2",
  overviewTitle: "Non-Stop Land Transfer from Riyadh to Doha",
  overviewParagraphs: [
    "For business travellers, delegations and families who prefer a private overland journey to flying, the Riyadh–Doha route runs east across the central desert plateau and the Eastern Province to the Salwa border, then on into Qatar. It is especially popular around GCC summits and major events in Doha.",
    "The journey leaves Riyadh, crosses the Eastern Province via Al-Ahsa, enters Qatar at Salwa/Abu Samra, then continues to Doha: one continuous route, one vehicle and one driver throughout.",
    "Given the distance, we build in a rest stop roughly halfway near Al-Ahsa, and every vehicle on this route has the legroom for a multi-hour drive.",
  ],
  borderProcessTitle: "Salwa – Abu Samra Border Crossing",
  borderProcessParagraphs: [
    "From Riyadh, the drive to the Salwa border takes about 5 hours on the main eastern highway through Al-Ahsa. You complete Saudi exit formalities at Salwa, then drive a short distance to the Qatari entry post at Abu Samra.",
    "The two posts together usually take 30–60 minutes outside peak times; weekends, public holidays and big events in Doha can be slower. GCC nationals cross on their national ID. Other nationalities need a Qatar visa or entry permission that matches their nationality. Entry rules change, so check the official Saudi and Qatari government sources before you travel.",
    "After Abu Samra it is about an hour to central Doha. Starting somewhere else in the Kingdom? See our [Saudi Arabia to Qatar taxi](/saudi-arabia-to-qatar-taxi-service) page, or browse [all our GCC border crossing routes](/border-crossing).",
  ],
  borderRoles: {
    driverHeading: "What the driver handles",
    driver: [
      "The vehicle's registration, insurance and customs papers on both sides of the border",
      "Border fees and road tolls for the vehicle",
      "Choosing the right lanes at Salwa and Abu Samra, and telling you what to expect at each step",
    ],
    passengerHeading: "What you need to handle",
    passenger: [
      "Your own passport and Qatar visa or entry permission. Immigration is done in person and cannot be done on your behalf.",
      "If you live in Saudi Arabia: your Iqama and a valid exit/re-entry visa",
      "Giving us every traveller's name and nationality when you book, so nothing surprises anyone at the border",
    ],
  },
  documentsHeading: "Documents Needed for Riyadh to Doha by Road",
  documents: [
    "Passport valid for at least 6 months",
    "Qatar visa or entry permission, depending on your nationality",
    "GCC national ID, for citizens of GCC countries",
    "Iqama and a valid exit/re-entry visa, for Saudi residents",
    "Your Doha address or hotel booking",
  ],
  pickupPoints: ["Riyadh hotels (Olaya, KAFD)", "King Khalid International Airport (RUH)", "Diriyah", "Riyadh homes and corporate offices"],
  dropoffInfo: "Drop-off anywhere in Doha: West Bay, The Pearl, Lusail, Al Wakrah, hotels, residential towers, offices, or Hamad International Airport (DOH) for onward flights.",
  // Fares: RIYADH_DOHA_FARE_ROWS (owner, 4 Dec 2026). The page itself is
  // RiyadhDohaPage; this entry still feeds the hubs, cards and sitemap.
  fareTable: {
    heading: "Riyadh to Doha Taxi Price",
    intro: "One fixed fare per vehicle, whether you travel alone or fill every seat. Choose the vehicle that fits your group and your luggage.",
    currency: "SAR",
    direction: "one-way",
    confirmedOn: "10 November 2026",
    rows: RIYADH_DOHA_FARE_ROWS,
    notes: [
      "Prices are per vehicle, not per person.",
      "The fare covers fuel, tolls, your driver for the whole journey, and the vehicle's border fees and insurance for the crossing.",
      "Visas, meals, extra stops and extra waiting time are not included. Prices may vary by date and availability. The Chery Tiggo and round trips are quoted on WhatsApp, and we confirm the final fare there before you book.",
    ],
    includedHeading: "What's Included in Your Riyadh to Doha Fare",
    includes: CROSS_BORDER_INCLUSIONS,
    excludes: CROSS_BORDER_EXCLUSIONS,
  },
  contentSections: [
    {
      id: "distance-time",
      placement: "afterOverview",
      subtle: true,
      heading: "Riyadh to Doha Distance and Travel Time",
      paragraphs: [
        "Riyadh is about 580 km from Doha by road. Most of the drive is Saudi highway; the border and the final run into Doha take roughly two hours between them.",
      ],
      table: {
        head: ["Part of the journey", "Typical time"],
        rows: [
          ["Riyadh to the Salwa border, via Al-Ahsa", "About 5 hours, including a rest stop"],
          ["Salwa and Abu Samra border posts", "30–60 minutes outside peak times"],
          ["Abu Samra to central Doha", "About 1 hour"],
          ["Whole trip, door to door (about 580 km)", "6.5–7.5 hours"],
        ],
      },
      outro: [
        "For the full breakdown and the best times to set off, see our [Riyadh–Doha distance & travel time guide](/distance/doha-to-riyadh).",
      ],
    },
    {
      id: "driving-route",
      placement: "afterOverview",
      heading: "Riyadh to Doha Driving Route, Step by Step",
      numbered: true,
      items: [
        { title: "Pickup in Riyadh", body: "Your driver collects you from your home, hotel or office in Olaya, KAFD, Diriyah or anywhere else in the city, or from King Khalid International Airport (RUH). Need rides around the capital before you leave? Our [Riyadh taxi service](/services/riyadh) covers those too." },
        { title: "East towards Al-Ahsa", body: "The route leaves Riyadh on the main eastern highway and crosses the central desert plateau. The road is long, straight and well maintained, and this is where most of the driving time goes." },
        { title: "Rest stop near Al-Ahsa", body: "We plan a break roughly halfway, around [Al-Ahsa](/services/al-ahsa) and Hofuf, for prayer, food and fuel. If you need more stops, tell us when you book and we will plan them in." },
        { title: "Salwa: leaving Saudi Arabia", body: "At Salwa you complete Saudi exit formalities. Passengers show their passports or GCC ID; the driver deals with the vehicle's papers." },
        { title: "Abu Samra: entering Qatar", body: "A short drive later you reach the Qatari post at Abu Samra for passport control and the vehicle's customs check." },
        { title: "Drop-off in Doha", body: "About an hour after the border you arrive in Doha. We drop off anywhere in the city: West Bay, [The Pearl](/destinations/the-pearl-qatar), [Lusail](/destinations/lusail), hotels and offices, or Hamad International Airport (DOH)." },
      ],
    },
    {
      id: "taxi-vs-flight",
      placement: "afterBorder",
      heading: "Riyadh to Doha Taxi vs Flight",
      paragraphs: [
        "Flying is quicker for a solo traveller with light bags. Driving usually wins for families, groups and anyone with a lot of luggage, because one fare covers the whole car and the trip runs door to door.",
      ],
      table: {
        head: ["", "Private taxi", "Flight"],
        rows: [
          ["Door-to-door time", "6.5–7.5 hours", "Under 2 hours in the air, plus getting to RUH, check-in, security and the transfer from DOH"],
          ["Airport check-in", "None: the trip starts at your door", "Arrive well before departure"],
          ["Luggage", "Set by the vehicle, up to 6 large bags in a GMC Yukon", "Set by your airline fare; extra bags cost more"],
          ["Privacy", "Your group only", "Shared cabin and terminals"],
          ["Cost for a group", "One fare for the whole vehicle", "One ticket per person"],
          ["Departure time", "Whenever you choose, day or night", "Fixed by the airline schedule"],
        ],
      },
    },
    {
      id: "who-books",
      placement: "afterVehicles",
      heading: "Who Books This Route?",
      items: [
        { title: "Families", body: "Children, parents and luggage travel together in one vehicle, with stops when you need them." },
        { title: "Business travellers and delegations", body: "Arrive at the meeting address rather than an airport, and work or rest on the way. We can arrange several vehicles for one group." },
        { title: "GCC nationals and residents", body: "Citizens who cross on their national ID, and residents visiting family or friends, who would rather drive than fly." },
        { title: "Groups and event travellers", body: "Conference, sports and concert groups heading to Doha, where one van replaces a stack of air tickets." },
        { title: "Travellers with heavy luggage", body: "Students, long stays and house moves, where airline baggage fees would quickly add up." },
      ],
    },
    {
      id: "airport-transfers",
      placement: "afterVehicles",
      subtle: true,
      heading: "Riyadh Airport to Doha and Hamad Airport Drop-off",
      paragraphs: [
        "Landing at King Khalid International Airport (RUH) and going straight on to Qatar? We meet you at arrivals and track your flight, so a delay does not mean a missed pickup. For trips within the city, see our [Riyadh airport taxi](/riyadh-airport-taxi-service) page.",
        "We also drop off at Hamad International Airport (DOH). If you are catching a flight there, leave Riyadh at least 10 hours before departure to allow for the drive, the border and check-in. Weighing up where to fly from instead? Compare the [alternative airports near Riyadh](/riyadh-alternative-airports).",
      ],
    },
    {
      id: "return-trip",
      placement: "afterVehicles",
      heading: "Doha to Riyadh Taxi (Return Trip)",
      paragraphs: [
        "Coming back the other way? We run the same journey in reverse, from any Doha address or Hamad International Airport to your door in Riyadh, through Abu Samra and Salwa. You can book a [taxi from Doha to Riyadh](/qatar-to-riyadh-taxi-service) on its own, or arrange both legs together as a round trip.",
        "For a round trip, send us both dates on WhatsApp and we will quote the two legs together before you book. If you live in Saudi Arabia, check that your exit/re-entry visa covers your return date.",
      ],
    },
  ],
  vehicleOptions: RIYADH_DOHA_VEHICLE_OPTIONS,
  faqs: [
    { q: "How much is a taxi from Riyadh to Doha?", a: "A private taxi from Riyadh to Doha starts from 1,500 SAR one way in a Suzuki Ertiga or Toyota Veloz, 2,500 SAR in a Chevrolet Tahoe or GMC Yukon, and 4,500 SAR in a Force Urbania van. The fare is per vehicle and covers fuel, tolls, the driver and the vehicle's border fees." },
    { q: "How far is Riyadh from Doha by road?", a: "Riyadh is about 580 km from Doha by road. The route runs east through Al-Ahsa to the Salwa border, enters Qatar at Abu Samra, and finishes with roughly an hour's drive into Doha. Most of the distance is on Saudi highway." },
    { q: "How long does Riyadh to Doha take by car?", a: "Expect 6.5–7.5 hours door to door. That is about 5 hours to the Salwa border including a rest stop, 30–60 minutes at the two border posts outside peak times, and about an hour from Abu Samra into Doha. Weekends, holidays and big events in Doha can add time at the border." },
    { q: "Is the price per person or per car?", a: "Per car. One fare covers the whole vehicle, so six people in a GMC Yukon pay the same fare as one traveller would. The only extras are things you choose to add, such as extra stops or extra waiting time, and we confirm those before you book." },
    { q: "Is a single driver used for the entire Riyadh to Doha trip?", a: "Yes. One vehicle and one driver take you all the way from your pickup in Riyadh, through Salwa and Abu Samra, to your drop-off in Doha. You never change cars at the border, and your luggage stays in the same vehicle the whole way." },
    { q: "What documents do I need to cross from Saudi Arabia to Qatar by road?", a: "You need a passport valid for at least six months and a Qatar visa or entry permission that matches your nationality; GCC nationals can use their national ID. Saudi residents also need their Iqama and a valid exit/re-entry visa. Rules change, so check official Saudi and Qatari sources before you travel." },
    { q: "Do I need a Hayya Card for this route?", a: "Not a separate card. Hayya is Qatar's official online platform for visas and entry permits, and many visitors apply for their entry permission through it before travelling. GCC nationals usually cross on their national ID. Your driver cannot arrange visas, so make sure yours is in place before the day." },
    { q: "Can I book a round trip Riyadh–Doha–Riyadh?", a: "Yes. Send us both travel dates on WhatsApp and we will quote the outbound and return legs together before you book. The return runs through Abu Samra and Salwa in the opposite direction. If you live in Saudi Arabia, check that your exit/re-entry visa covers the return date." },
    { q: "Can I be picked up at Riyadh airport and dropped at Hamad Airport?", a: "Yes. We meet you at King Khalid International Airport (RUH) arrivals, track your flight, and drive you to Hamad International Airport (DOH) or anywhere else in Doha. If you are catching a flight from DOH, leave Riyadh at least 10 hours before departure to allow for the drive, the border and check-in." },
    { q: "How many suitcases fit in the GMC?", a: "A GMC Yukon takes up to six passengers and six large suitcases, plus hand luggage. If your group has more bags than that, tell us when you book and we will suggest a van instead. Mention bulky items such as pushchairs or sports equipment in advance so the right vehicle is sent." },
    { q: "Can this trip be booked for a delegation?", a: "Yes. We regularly arrange several vehicles travelling together for delegations, corporate groups and event attendees going from Riyadh to Doha. Tell us how many people are travelling, their nationalities and how much luggage they have, and we will suggest the right mix of sedans, GMCs and vans." },
  ],
  relatedRoutes: [
    { href: "/qatar-to-riyadh-taxi-service", label: "Qatar to Riyadh Taxi" },
    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Taxi from Saudi Arabia to Qatar" },
    { href: "/dammam-airport-to-qatar-taxi-service", label: "Dammam Airport to Qatar Taxi" },
    { href: "/riyadh-to-bahrain-taxi-service", label: "Riyadh to Bahrain Taxi" },
    { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai Taxi" },
    { href: "/destinations/doha", label: "Doha Chauffeur Service" },
    { href: "/services/riyadh", label: "Taxi Service in Riyadh" },
    { href: "/distance/doha-to-riyadh", label: "Doha to Riyadh Distance Guide" },
  ],
  ctaText: "Book Your Riyadh to Doha Taxi Today",
  lastReviewed: "November 2026",
  stops: [
    { name: "Al-Ahsa area", note: "A rest stop roughly halfway through Saudi Arabia, before the Salwa border crossing." },
  ],
  reviews: [],
};

/* ── 29. Khafji → Dammam Airport (W7 P1.5 reciprocal) ───────── */
export const khafjiToDammamAirport: RouteData = {
  slug: "khafji-to-dammam-airport-taxi-service",
  tags: ["business", "airport"],
  priority: 2,
  reviewed: false,
  reverseSlug: "dammam-airport-to-khafji-taxi-service",
  toSlug: "dammam",
  origin: "Khafji",
  destination: "Dammam Airport",
  isCrossBorder: false,
  eyebrow: "Border Town to Airport Transfer",
  h1: "Khafji to Dammam Airport — Private Taxi & Intercity Transfer",
  intro: "Direct highway transfer from Al Khafji to King Fahd International Airport (DMM) — for KJO staff, residents, and travelers connecting to a flight after crossing in from Kuwait.",
  breadcrumbLabel: "Khafji → Dammam Airport",
  // Map routing (OSRM), Nov 2026: 283 km, about 3.1 hours. Was "~180 km,
  // 2 – 2.5 hours", which was wrong.
  distance: "~280 km",
  travelTime: "about 3 hours",
  heroImage: "/images/fleet-suv.jpg",
  overviewTitle: "Direct Transfer from Khafji to King Fahd International Airport",
  overviewParagraphs: [
    "For Khafji Joint Operations staff, residents, and travelers who've just crossed in from Kuwait, King Fahd International (DMM) is the nearest major airport for onward domestic or international flights.",
    "The drive follows Highway 95 south along the Gulf coast through Ras Tanura and Jubail before reaching DMM — the same well-maintained route used by the companion Dammam Airport to Khafji service, just in reverse.",
    "As a domestic transfer entirely within Saudi Arabia, there are no border formalities on this leg — just a straightforward coastal highway drive timed around your flight.",
  ],
  documents: [
    "Valid ID or passport (for identification purposes only)",
    "Confirmed departure flight number and time",
    "Khafji pickup address",
  ],
  pickupPoints: ["Al Khafji city center", "Khafji Joint Operations (KJO) compound", "Khafji hotels"],
  dropoffInfo: "Direct drop-off at King Fahd International Airport (DMM) departures.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 2-hour coastal highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular with KJO business travelers needing extra space." },
    { name: "Van", capacity: "6–10 passengers", note: "For crews or families traveling together to the airport." },
  ],
  faqs: [
    { q: "How much time should I leave before my DMM flight?", a: "We recommend leaving Khafji at least 4.5 hours before an international departure, covering the 2–2.5 hour drive plus check-in and security buffer." },
    { q: "Do you serve KJO staff regularly on this route?", a: "Yes, this is a regular transfer for Khafji Joint Operations staff and contractors flying out through Dammam." },
    { q: "Can I stop in Jubail on the way to the airport?", a: "Yes, a short stop can be arranged along the route — just mention it when booking." },
    { q: "Can you combine this with a Kuwait border crossing?", a: "Yes — book our Kuwait to Khafji service first, then continue with this leg to the airport, or ask us to arrange the combined itinerary in one booking." },
  ],
  relatedRoutes: [
    { href: "/dammam-airport-to-khafji-taxi-service", label: "Dammam Airport to Khafji Taxi" },
    { href: "/kuwait-to-khafji-taxi-service", label: "Kuwait to Khafji Taxi" },
    { href: "/dammam-airport-taxi-service", label: "Dammam Airport Taxi Service" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Dammam Airport Transfer",
  reviews: [],
};

/* ── 30. Kuwait → Khafji (W7 P1.5 reciprocal) ───────────────── */
export const kuwaitToKhafji: RouteData = {
  slug: "kuwait-to-khafji-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reviewed: false,
  reverseSlug: "khafji-to-kuwait-taxi-service",
  origin: "Kuwait",
  destination: "Khafji",
  isCrossBorder: true,
  borderCrossingName: "Al Nuwaiseeb / Al Khafji Border",
  eyebrow: "Border Crossing Transfer",
  h1: "Kuwait to Khafji Private Taxi & Border Transfer — 24/7",
  intro: "Direct taxi transfer from Kuwait City across the Al Nuwaiseeb border crossing into Al Khafji, Saudi Arabia. The shortest and most direct land route between the two countries.",
  breadcrumbLabel: "Kuwait → Khafji",
  // Map routing (OSRM), 12 Dec 2026: 124.5 km, 85 min of driving; 106 km
  // and about 1 h 10 min to the border. The page itself is the bespoke
  // KuwaitKhafjiPage (lib/kuwaitKhafji.ts); this entry feeds the hubs,
  // sitemap and routeFare(), so its figures must match that page.
  distance: "~125 km to Khafji",
  travelTime: "~1 h 25 min driving, 2 – 3 hours with the border",
  // Starting from the lowest confirmed KK_VEHICLES fare, in SAR (owner,
  // 12 Dec 2026: Kia K5 450 SAR). Never converted from another currency.
  pricing: {
    currency: KK_CURRENCY,
    amount: KK_FROM,
    basis: "starting",
    direction: "one-way",
    vehicleSlugs: KK_VEHICLES.filter((v) => v.amount != null).map((v) => v.slug),
    includes: CROSS_BORDER_INCLUSIONS,
    excludes: CROSS_BORDER_EXCLUSIONS,
    confirmedOn: "12 December 2026",
  },
  vehicleSlugs: KUWAIT_VEHICLE_SLUGS,
  checklist: KSA_KUWAIT_CHECKLIST,
  heroImage: "/images/fleet-suv.jpg",
  overviewTitle: "Shortest Land Route from Kuwait into Saudi Arabia",
  overviewParagraphs: [
    "Al Nuwaiseeb is the primary land gateway between Kuwait and Saudi Arabia, and Al Khafji — Saudi Arabia's northernmost Gulf coast city — sits just a short drive from the crossing on the Saudi side.",
    "Our drivers collect you in Kuwait City, guide you through the Kuwaiti exit and Saudi entry formalities at the border, and continue the short final leg into Khafji — including the Khafji Joint Operations compound and surrounding accommodation.",
    "This route is especially popular with GCC nationals, cross-border commuters working in the joint Neutral Zone oil fields, and families with connections on both sides of the border.",
  ],
  borderProcessTitle: "Al Nuwaiseeb Border Crossing Process",
  borderProcessParagraphs: [
    "From central Kuwait City, the drive to the border post takes about 1 hour 10 minutes (around 106 km). Passengers present passports and vehicle documents at the Kuwaiti exit post.",
    "GCC nationals cross with their national ID card — no passport stamp required in most cases. Non-GCC nationals need a valid Saudi entry visa or Iqama if returning as a resident.",
    "The crossing is open 24 hours. Processing typically takes 30–90 minutes outside peak periods, but can extend on Thursday/Friday evenings and public holidays — we plan pickup times around known busy windows where possible.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi entry visa or Iqama (for expatriates returning as residents)",
    "GCC national ID (for Saudi/Kuwaiti/GCC citizens)",
    "Khafji drop-off address confirmation",
  ],
  pickupPoints: ["Kuwait City hotels", "Kuwait International Airport", "Salmiya", "Kuwait corporate offices"],
  dropoffInfo: "Direct drop-off in Al Khafji city center, the Khafji Joint Operations (KJO) compound, or local hotels.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Quick and efficient for the border crossing route." },
    { name: "SUV", capacity: "1–5 passengers", note: "Popular with oil and gas industry commuters." },
    { name: "Van", capacity: "6–10 passengers", note: "For crews and families crossing together." },
  ],
  faqs: [
    { q: "Do GCC nationals need a visa for this crossing?", a: "No, GCC nationals can cross with just their national ID card in most cases." },
    { q: "How long can the border crossing take?", a: "The Al Nuwaiseeb crossing runs 24 hours and is usually 30–90 minutes for passenger vehicles, but Thursday/Friday evenings and public holidays can see longer waits." },
    { q: "Do you serve workers commuting to the Neutral Zone oil fields?", a: "Yes, this route is regularly used by workers and contractors in the shared Saudi-Kuwait Neutral Zone oil operations." },
    { q: "Can I continue on to Dammam Airport after crossing?", a: "Yes — book our Khafji to Dammam Airport service to continue, or ask us to arrange the combined itinerary in one booking." },
  ],
  relatedRoutes: [
    { href: "/distance/khafji-to-kuwait", label: "Khafji–Kuwait Distance & Border Crossing Time" },
    { href: "/khafji-to-kuwait-taxi-service", label: "Khafji to Kuwait Taxi" },
    { href: "/khafji-to-dammam-airport-taxi-service", label: "Khafji to Dammam Airport Taxi" },
    { href: "/kuwait-to-dammam-taxi-service", label: "Kuwait to Dammam Taxi" },
    { href: "/kuwait-to-riyadh-taxi-service", label: "Kuwait to Riyadh Taxi" },
    { href: "/guides/saudi-arabia-to-kuwait-by-road", label: "Saudi Arabia to Kuwait by road guide" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Khafji Border Crossing",
  lastReviewed: "19 November 2026",
};

/* ── 31. Riyadh → Kuwait (W7 P1.5 reciprocal) ───────────────── */
export const riyadhToKuwait: RouteData = {
  slug: "riyadh-to-kuwait-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reviewed: false,
  reverseSlug: "kuwait-to-riyadh-taxi-service",
  fromSlug: "riyadh",
  origin: "Riyadh",
  destination: "Kuwait",
  isCrossBorder: true,
  borderCrossingName: "Al Khafji / Al Nuwaiseeb Border",
  eyebrow: "Private Cross-Border Taxi",
  h1: "Riyadh to Kuwait Taxi by Road: Private Car Door to Door",
  intro: "Private Riyadh to Kuwait taxi by road: one car and one licensed driver from your door in Riyadh to your address in Kuwait City, Salmiya or Kuwait Airport. About 648 km via the Al Khafji–Al Nuwaiseeb border, roughly 7 hours 40 minutes of driving, starting from 3,000 SAR per car.",
  breadcrumbLabel: "Riyadh → Kuwait",
  // Route and figures confirmed by the owner, 19 Nov 2026: the coastal
  // Al Khafji / Al Nuwaiseeb crossing, Routes 65, 550 and 95 in Saudi
  // Arabia, then Route 40 in Kuwait. Driving time excludes the border.
  distance: "~648 km by road",
  travelTime: "~7 h 40 min driving, plus the border",
  durationHours: "About 7 hours 40 minutes driving",
  pricing: RIYADH_KUWAIT_PRICING,
  vehicleSlugs: KUWAIT_VEHICLE_SLUGS,
  checklist: KSA_KUWAIT_CHECKLIST,
  heroImage: `${R2K_IMAGES}/riyadh-to-kuwait-taxi-by-road.webp`,
  overviewTitle: "Direct Overland Transfer from Riyadh to Kuwait",
  overviewParagraphs: [
    "For business travelers, GCC nationals and families who prefer a private overland journey to flying, the Riyadh to Kuwait route runs north-east to the Gulf coast and crosses into Kuwait at Al Khafji / Al Nuwaiseeb.",
    "The drive is about 648 km on Routes 65, 550 and 95 in Saudi Arabia, then Route 40 in Kuwait, roughly 7 hours 40 minutes at the wheel before border time. The coastal road has more towns and services than the inland alternative.",
    "We build in a rest stop along the way, and the car and driver stay with you from Riyadh to your door in Kuwait.",
  ],
  borderProcessTitle: "Crossing at Al Khafji and Al Nuwaiseeb",
  borderProcessParagraphs: [
    "Passengers present passports (or GCC ID) at the Saudi exit post at Al Khafji, then at the Kuwaiti entry post at Al Nuwaiseeb, without changing cars.",
    "GCC nationals cross with their national ID; other nationalities need a valid Kuwait visa or eVisa. Vehicle checks apply on both sides.",
    "After clearing into Kuwait, the journey continues north on Route 40 to Kuwait City and your drop-off.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Kuwait visa or eVisa, or GCC national ID",
    "Iqama and exit/re-entry visa for Saudi residents",
    "Kuwait drop-off address or hotel confirmation",
  ],
  pickupPoints: ["Riyadh hotels (Olaya, KAFD)", "King Khalid International Airport", "Diriyah", "Riyadh corporate offices"],
  originAreas: ["Olaya", "KAFD", "Diplomatic Quarter", "Diriyah", "King Khalid International Airport"],
  destinationAreas: ["Kuwait City", "Salmiya", "Hawally", "Al Rai", "Farwaniya", "Kuwait International Airport"],
  dropoffInfo: "Direct drop-off anywhere in Kuwait City, Salmiya or at Kuwait International Airport for onward connections.",
  vehicleOptions: [
    { name: "Toyota Land Cruiser Prado", capacity: "1–6 passengers", note: "Quote on WhatsApp." },
    { name: "GMC Yukon", capacity: "1–6 passengers", note: "Quote on WhatsApp; more room for bags." },
  ],
  // Short answers (25 words or fewer) to the searches this page is shown
  // for. FAQPage schema reads the same text.
  faqs: [
    { q: "How far is Riyadh to Kuwait by road?", a: "About **648 km** via the Al Khafji–Al Nuwaiseeb border, roughly **7 hours 40 minutes** of driving plus time at the border." },
    { q: "How long does the drive from Riyadh to Kuwait take?", a: "Roughly **7 hours 40 minutes** of driving. Add a rest stop and the border, where waiting time **varies** with the day and hour." },
    { q: "How much is a taxi from Riyadh to Kuwait?", a: "**Starting from 3,000 SAR** one way for the whole car, not per seat. Prices may vary depending on date and availability." },
    { q: "Is it better to travel from Riyadh to Kuwait by car or by plane?", a: "Flying is quicker alone. By car you go **door to door** with all your luggage and no airport transfers at either end." },
    { q: "Which border crossing does the Riyadh to Kuwait taxi use?", a: "The coastal **Al Khafji (Saudi) / Al Nuwaiseeb (Kuwait)** crossing, via Routes 65, 550 and 95, then Route 40 into Kuwait." },
    { q: "What happens at the Khafji border?", a: "You stay in the car. Your driver handles the **vehicle papers**; each passenger shows their **own passport and visa** at both posts." },
    { q: "What documents do I need for Saudi to Kuwait by road?", a: "A **passport valid 6+ months**, a Kuwait visa or eVisa if required, or a GCC ID. Saudi residents also need an **exit and re-entry visa**." },
    { q: "Can you take me to Kuwait Airport?", a: "**Yes.** We drop off at **Kuwait International Airport (KWI)** and meet arrivals there, with flight tracking and one hour of free waiting." },
    { q: "How do I pay for the Riyadh to Kuwait taxi?", a: "**Cash** to the driver after drop-off, **bank transfer** after pickup, or **card or payment link** (a 15% card / payment link fee is added on top of the fare)." },
    { q: "Do I get an invoice?", a: "**Yes.** An invoice is issued for every booking, for company expenses or your own records." },
    { q: "Can I book a return taxi from Kuwait to Riyadh?", a: "**Yes.** Book both legs together, or see our [taxi from Kuwait to Riyadh](/kuwait-to-riyadh-taxi-service)." },
    { q: "Is the car shared with other passengers?", a: "**No.** The car and driver are yours alone, from your door in Riyadh to your address in Kuwait." },
  ],
  relatedRoutes: [
    { href: "/distance/riyadh-to-kuwait", label: "Riyadh to Kuwait Distance & Travel Time Guide" },
    { href: "/kuwait-to-riyadh-taxi-service", label: "Kuwait to Riyadh Taxi" },
    { href: "/kuwait-to-dammam-taxi-service", label: "Kuwait to Dammam Taxi" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Kuwait Transfer",
  lastReviewed: "19 November 2026",
  stops: [
    { name: "Rest stop on the coast road", note: "A planned break on the way north; the coastal route has more towns and services than the inland one." },
  ],
  landing: {
    airportsServed: [
      { name: "King Khalid International Airport", iataCode: "RUH" },
      { name: "Kuwait International Airport", iataCode: "KWI" },
    ],
    order: [
      "highlights", "prices", "switchCar", "bookingMethods", "payment", "included", "timeline", "crossing",
      "documents", "airport", "destinations", "hotels", "nearby", "returnRoutes", "faq", "finalCta",
    ],
    hero: {
      subheading: "One private car and one licensed driver from your door in Riyadh to your address in Kuwait City, Salmiya or Kuwait Airport, across the Al Khafji–Al Nuwaiseeb border.",
      chips: [
        { icon: "clock", label: "24/7" },
        { icon: "plane", label: "Flight tracking" },
        { icon: "languages", label: "English & Arabic drivers" },
        { icon: "receipt", label: "Invoice issued" },
      ],
      priceBadge: "Starting from 3,000 SAR",
      priceTag: "Prices may vary depending on date & availability",
      bookOnlineHref: "/book-online?from=Riyadh&to=Kuwait&mode=transfers",
      image: {
        src: `${R2K_IMAGES}/riyadh-to-kuwait-taxi-by-road.webp`,
        srcSet: [
          { src: `${R2K_IMAGES}/riyadh-to-kuwait-taxi-by-road-768.webp`, width: 768 },
          { src: `${R2K_IMAGES}/riyadh-to-kuwait-taxi-by-road-1280.webp`, width: 1280 },
          { src: `${R2K_IMAGES}/riyadh-to-kuwait-taxi-by-road.webp`, width: 1672 },
        ],
        width: 1672,
        height: 941,
        alt: "Private taxi from Riyadh to Kuwait by road, SUV on desert highway toward Kuwait City",
        title: "Riyadh to Kuwait Taxi by Road – Gulf Trip Service",
      },
    },
    form: {
      heading: "Online Booking for Riyadh to Kuwait Taxi",
      headingStyle: "banner",
      subheading: "Private car, door to door. Pick a date and a car, and confirm everything on the next step.",
      maxPassengers: 6,
      footerNote: "Prices may vary by date, vehicle and availability. Your final fare is confirmed before booking.",
    },
    highlights: {
      heading: "Riyadh to Kuwait Route at a Glance",
      intro: "Private, door-to-door taxi from any Riyadh address to Kuwait City, Salmiya or Kuwait Airport: about **648 km by road**, roughly **7 h 40 min** of driving, across the **Al Khafji–Al Nuwaiseeb** border, **starting from 3,000 SAR**.",
      items: [
        { icon: "navigation", label: "Route", value: "Riyadh → Kuwait" },
        { icon: "mapPin", label: "Distance", value: "~648 km by road" },
        { icon: "clock", label: "Driving time", value: "~7 h 40 min + border", emphasis: true },
        { icon: "landmark", label: "Border crossing", value: "Al Khafji / Al Nuwaiseeb" },
        { icon: "car", label: "Transfer type", value: "Private, door to door" },
        { icon: "tag", label: "Fare", value: "Starting from 3,000 SAR", emphasis: true },
      ],
      note: "Driving time is an estimate. Border queues, traffic and rest stops add to it.",
      link: { href: "/distance/riyadh-to-kuwait", label: "Riyadh to Kuwait distance by road" },
    },
    schemaOffers: [
      { name: "Riyadh to Kuwait private taxi, one-way", price: RIYADH_KUWAIT_FARE.amount },
      { name: "Riyadh to Kuwait with a car switch at the border, one-way", price: SWITCH_CAR_FARE.amount },
    ],
    switchCar: SWITCH_CAR.riyadhKuwait,
    prices: {
      heading: "Riyadh to Kuwait Taxi Fare 2026",
      intro: "**Starting from 3,000 SAR per car**, not per seat. One price covers the car, the driver, fuel, tolls and the vehicle's border fees; ask on WhatsApp for the fare in your car.",
      currency: "SAR",
      basis: "starting",
      confirmedOn: "12 December 2026",
      // Owner, 12 Dec 2026: the route starts from 3,000 SAR; the cars carry
      // no figure each. Offers: the starting fare and the switch-car fare.
      unpricedLabel: "Quote on WhatsApp",
      groups: [
        {
          heading: "SUV · quote on WhatsApp",
          vehicles: [
            r2bVehicle("toyota-land-cruiser-prado", "Toyota Land Cruiser Prado", "SUV", "1–6", undefined, null, "Toyota Land Cruiser Prado for a private Riyadh to Kuwait taxi"),
            r2bVehicle("gmc-yukon", "GMC Yukon", "SUV", "1–6", "6", null, "GMC Yukon for a private Riyadh to Kuwait taxi"),
          ],
        },
      ],
      privateVsShared: {
        title: "Priced per car, not per seat",
        body: "The fare is for the whole vehicle.",
      },
      fareFactors: {
        heading: "What affects the fare",
        items: [
          { icon: "calendarCheck", label: "Travel date and availability" },
          { icon: "car", label: "Vehicle type" },
          { icon: "mapPin", label: "Pickup outside Riyadh city, or extra stops" },
          { icon: "clock", label: "Airport waiting after the first free hour" },
        ],
      },
      note: "Per vehicle, one way. Prices may vary depending on date and availability; your final fare is confirmed on WhatsApp before you book. Visas and extra waiting time are not included. Compare every model in [our fleet](/fleet).",
    },
    bookingMethods: {
      heading: "Three Ways to Book Your Riyadh to Kuwait Taxi",
      intro: "Pick whichever is easiest. Every booking gets the same private car and driver.",
      items: [
        { kind: "whatsapp", icon: "messageCircle", title: "WhatsApp", body: "Send your date, pickup and number of passengers. We reply with your fare and confirm the car.", cta: "Book on WhatsApp" },
        { kind: "form", icon: "calendarCheck", title: "Online form", body: "Use the booking form above: choose the date, time and car, then confirm on the next step.", cta: "Go to the booking form" },
        { kind: "email", icon: "mail", title: "Email", body: "Write to info@gulftripservice.com with your travel details and we reply with a quote.", cta: "Email us" },
      ],
    },
    payment: {
      heading: "Payment and Invoice",
      intro: "Pay the way that suits you. Cash and bank transfer need no advance payment.",
      items: [
        { icon: "banknote", title: "Cash to the driver", body: "Pay your driver in cash after drop-off." },
        { icon: "building", title: "Bank transfer", body: "Transfer after pickup, with no advance payment needed." },
        { icon: "creditCard", title: "Card or payment link", body: "We send a secure payment link. A 15% card / payment link fee is added on top of the quoted fare for card and payment-link payments." },
      ],
      note: "An invoice is issued for every booking.",
    },
    included: {
      eyebrow: "Why book with us",
      heading: "Why Book Your Riyadh to Kuwait Taxi with Us",
      items: [
        { icon: "clock", title: "24/7 service", body: "Day or night departures, and a team on WhatsApp around the clock." },
        { icon: "plane", title: "Flight tracking", body: "Airport pickups follow your flight, so a delay doesn't cost you the ride." },
        { icon: "briefcase", title: "Chauffeur service", body: "Licensed, professional drivers who know the Kuwait road." },
        { icon: "languages", title: "English & Arabic speaking", body: "Drivers who speak English and Arabic, at home and at the border." },
        { icon: "landmark", title: "Smooth border crossing", body: "Your driver handles the vehicle papers; passengers handle their own visas." },
        { icon: "shieldCheck", title: "Private, never shared", body: "The car is reserved for your party alone." },
        { icon: "home", title: "Door to door", body: "Pickup and drop-off at the exact addresses you give us." },
        { icon: "fuel", title: "Fuel, tolls and border fees", body: "Part of the fare, with nothing extra to pay at the border." },
      ],
    },
    timeline: {
      heading: "Your Journey from Riyadh to Kuwait",
      intro: "Riyadh to Kuwait by car, with one driver for the whole trip. This is how the day runs.",
      steps: [
        { icon: "home", title: "Pickup in Riyadh", body: "From your home, hotel or office in Olaya or KAFD, or from arrivals at King Khalid International Airport." },
        { icon: "route", title: "North-east on Routes 65 and 550", body: "The long desert stretch out of Riyadh towards the Gulf coast." },
        { icon: "coffee", title: "Rest stop", body: "A planned break for prayer, coffee or a stretch. The coast road has more towns and services." },
        { icon: "navigation", title: "Route 95 to Al Khafji", body: "Up the coast to Al Khafji, the last Saudi town before Kuwait." },
        { icon: "landmark", title: "Saudi exit and Kuwait entry", body: "Through the Al Khafji and Al Nuwaiseeb posts without changing cars." },
        { icon: "mapPin", title: "Drop-off in Kuwait", body: "Route 40 north to Kuwait City, Salmiya, your hotel or Kuwait International Airport." },
      ],
    },
    crossing: {
      heading: "Crossing at Al Khafji and Al Nuwaiseeb",
      intro: "The coastal border on Route 95: Al Khafji on the Saudi side, Al Nuwaiseeb on the Kuwaiti side. You pass both posts in the same car.",
      image: {
        src: `${R2K_IMAGES}/al-khafji-nuwaiseeb-border-crossing.webp`,
        srcSet: [
          { src: `${R2K_IMAGES}/al-khafji-nuwaiseeb-border-crossing-768.webp`, width: 768 },
          { src: `${R2K_IMAGES}/al-khafji-nuwaiseeb-border-crossing.webp`, width: 1200 },
        ],
        width: 1200,
        height: 900,
        alt: "Al Khafji Nuwaiseeb border crossing between Saudi Arabia and Kuwait",
      },
      options: [
        { tag: "Our usual route", title: "Coastal: Al Khafji / Al Nuwaiseeb", body: "About **648 km** from Riyadh on Routes 65, 550 and 95, then Route 40 in Kuwait, with more towns and services along the Gulf coast." },
        { tag: "Alternative", title: "Inland: Al Ruqi'i / Al Salmi", body: "The inland crossing near Hafar Al Batin. We use it only when it suits your pickup or conditions on the day, and tell you before departure." },
        { tag: "Waiting time", title: "How long the border takes", body: "It **varies** with the day and hour. Weekends and holidays are busier, so we plan your departure around the queues." },
      ],
      driverHeading: "What your driver handles",
      driver: [
        "The vehicle's registration, insurance and border paperwork",
        "The vehicle's border fees and tolls, already in your fare",
        "Choosing the right lanes at the Saudi exit and the Kuwait entry",
        "Keeping you and your luggage in one car from door to door",
      ],
      passengerHeading: "What you need",
      passenger: [
        "A passport valid for at least 6 months",
        "A Kuwait visa or eVisa if your nationality needs one, or your GCC ID",
        "Your Iqama plus a valid exit and re-entry visa if you live in Saudi Arabia",
        "The full address of your drop-off in Kuwait",
      ],
      callout: "Entry rules change. Please verify with official authorities before travel.",
      links: [
        { href: "/khafji-to-kuwait-taxi-service", label: "Khafji to Kuwait taxi" },
        { href: "/kuwait-to-khafji-taxi-service", label: "Kuwait to Khafji taxi" },
        { href: "/dammam-airport-to-khafji-taxi-service", label: "Dammam Airport to Khafji" },
        { href: "/khafji-to-dammam-airport-taxi-service", label: "Khafji to Dammam Airport" },
        { href: "/border-crossing", label: "All border crossings" },
      ],
      outro: "Planning the whole trip? Read our [Saudi Arabia to Kuwait by road guide](/guides/saudi-arabia-to-kuwait-by-road).",
    },
    documents: {
      heading: "Documents Checklist: Saudi Arabia to Kuwait by Road",
      intro: "What each passenger should carry. Your driver carries the vehicle's papers.",
      items: [
        { title: "Passport valid for 6+ months", detail: "Checked on both sides of the border." },
        { title: "Kuwait visa or eVisa", detail: "Needed by most non-GCC nationals. Check whether your nationality can get an eVisa or a visa on arrival." },
        { title: "GCC national ID", detail: "GCC citizens generally cross on their national ID card." },
        { title: "Iqama and exit/re-entry visa", detail: "Saudi residents need a valid Iqama and an exit and re-entry visa to come back." },
        { title: "Every passenger named at booking", detail: "Border records are per person, so tell us everyone travelling." },
        { title: "Your Kuwait address", detail: "A hotel booking or the full address of your drop-off." },
      ],
      callout: "Rules change. Verify with official sources, such as the Kuwaiti and Saudi embassies, before you travel.",
    },
    airport: {
      heading: "Kuwait Airport (KWI) Pickups and Drop-offs",
      intro: "Flying in or out of Kuwait International Airport? We drop off at departures and meet arrivals at whichever terminal your airline uses.",
      items: [
        { icon: "plane", title: "Drop-off for your flight", body: "Leave Riyadh at least 11 hours before an international departure: the drive, the border, a rest stop and check-in." },
        { icon: "users", title: "Meet and greet on arrival", body: "Your driver waits at arrivals with a name board, then drives you to Riyadh or anywhere in Kuwait." },
        { icon: "clock", title: "Flight tracking", body: "We follow your flight, so a delay doesn't cost you the pickup. The first hour of waiting is free." },
      ],
      links: "Staying in Kuwait? See our [chauffeur service in Kuwait](/destinations/kuwait-city). Starting at the airport in Riyadh? We pick up at [King Khalid Airport](/riyadh-airport-taxi-service) too.",
      whatsappMessage: "Hi, I want to book Riyadh to Kuwait Airport",
      ctaLabel: "Book a Kuwait Airport transfer",
    },
    destinations: {
      heading: "Top Destinations in Kuwait",
      intro: "Where our passengers head once they arrive. We drop off at any of them.",
      items: [
        { name: "Kuwait Towers", blurb: "Three towers on the Gulf Road, Kuwait's best-known landmark." },
        { name: "The Avenues Mall", blurb: "One of the region's largest malls, in Al Rai." },
        { name: "Souq Al-Mubarakiya", blurb: "The old market in the city centre: spices, dates and street food." },
        { name: "Salmiya & Marina Mall", blurb: "The seafront district, with the corniche, Marina Mall and cafés.", href: "/destinations/salmiya" },
        { name: "Grand Mosque", blurb: "Kuwait's largest mosque, in the heart of the city." },
        { name: "Al Hamra Tower", blurb: "Kuwait's tallest building, with shops and dining at its base." },
        { name: "Sheikh Jaber Al-Ahmad Cultural Centre", blurb: "Kuwait's opera house and cultural centre on the Gulf Road." },
        { name: "Al Shaheed Park", blurb: "A large city park with gardens, lakes and museums.", href: "/destinations/al-shaheed-park" },
        { name: "Failaka Island", blurb: "Island with ancient ruins, reached by ferry from Salmiya.", href: "/destinations/failaka-island" },
      ],
      link: { href: "/destinations/kuwait-city", label: "Explore Kuwait City" },
    },
    hotels: {
      heading: "Top Hotels in Kuwait",
      intro: "Popular hotels our passengers travel to. We drop you at the door; we are not affiliated with any hotel.",
      items: KUWAIT_HOTELS,
      note: "Times from Kuwait International Airport are estimates and vary with traffic. Staying somewhere else? We drop off at any address in Kuwait.",
    },
    nearby: {
      heading: "Explore Nearby Destinations from Kuwait",
      intro: "Other private, door-to-door trips we run from Kuwait.",
      items: [
        { href: "/kuwait-to-khafji-taxi-service", name: "Al Khafji", blurb: "The first Saudi town after the border, about 125 km from Kuwait City.", image: { src: `${R2K_IMAGES}/al-khafji-nuwaiseeb-border-crossing-768.webp`, alt: "Al Khafji Nuwaiseeb border crossing between Saudi Arabia and Kuwait", width: 768, height: 576 } },
        { href: "/kuwait-to-dammam-taxi-service", name: "Dammam & Al Khobar", blurb: "The Eastern Province, about 410 km down the coast road.", image: { src: "/destinations/dammam-eastern-province-skyline.webp", alt: "Dammam skyline in the Eastern Province of Saudi Arabia", width: 1672, height: 941 } },
        { href: "/services/jubail", name: "Jubail", blurb: "The industrial city on the Gulf coast, on the way to Dammam.", image: { src: "/images/distance/jubail.webp", alt: "Jubail's coastal promenade with the city's water tower and industrial skyline", width: 1536, height: 1024 } },
        { href: "/destinations/manama", name: "Bahrain", blurb: "Manama, across the King Fahd Causeway from Al Khobar.", image: { src: "/destinations/manama-skyline-world-trade-center.webp", alt: "Manama skyline with the Bahrain World Trade Center", width: 1600, height: 900 } },
      ],
    },
    returnTrip: { text: "Travelling back?", href: "/kuwait-to-riyadh-taxi-service", label: "Taxi from Kuwait to Riyadh" },
    popularRoutes: {
      heading: "Other Popular Routes",
      items: [
        { href: "/dammam-to-kuwait-taxi-service", from: "Dammam", to: "Kuwait", tag: "Cross-border" },
        { href: "/kuwait-to-dammam-taxi-service", from: "Kuwait", to: "Dammam", tag: "Cross-border" },
        { href: "/khafji-to-kuwait-taxi-service", from: "Khafji", to: "Kuwait", tag: "Cross-border" },
        { href: "/riyadh-to-bahrain-taxi-service", from: "Riyadh", to: "Bahrain", tag: "Cross-border" },
        { href: "/riyadh-to-qatar-taxi-service", from: "Riyadh", to: "Doha", tag: "Cross-border" },
        { href: "/riyadh-to-dubai-taxi-service", from: "Riyadh", to: "Dubai", tag: "Cross-border" },
        { href: "/riyadh-to-dammam-airport-taxi-service", from: "Riyadh", to: "Dammam Airport", tag: "Airport" },
        { href: "/riyadh-to-makkah-taxi-service", from: "Riyadh", to: "Makkah", tag: "Intercity" },
        { href: "/kuwait-to-khafji-taxi-service", from: "Kuwait", to: "Khafji", tag: "Cross-border" },
      ],
      servicesHeading: "Related services",
      services: [
        { href: "/riyadh-airport-taxi-service", label: "Riyadh airport taxi" },
        { href: "/private-taxi", label: "Private taxi service" },
      ],
    },
    finalCta: {
      heading: "Book Your Riyadh to Kuwait Taxi Today",
      body: "Starting from 3,000 SAR per car, private and door to door. Message us on WhatsApp or book online, 24/7.",
    },
  },
};

/* ── 32. Abu Dhabi → Dammam (W7 P1.5 reciprocal) ────────────── */
export const abuDhabiToDammam: RouteData = {
  slug: "abu-dhabi-to-dammam-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reviewed: false,
  reverseSlug: "dammam-to-abu-dhabi-taxi-service",
  toSlug: "dammam",
  origin: "Abu Dhabi",
  destination: "Dammam",
  isCrossBorder: true,
  borderCrossingName: "Al Batha / Ghuwaifat Border",
  eyebrow: "Long-Distance Border Transfer",
  h1: "Abu Dhabi to Dammam — Executive Car Transfer Service",
  intro: "Private long-distance overland transfer from Abu Dhabi to Dammam via the Al Batha (Ghuwaifat) border crossing into Saudi Arabia. A single executive vehicle for the full journey.",
  breadcrumbLabel: "Abu Dhabi → Dammam",
  // Map routing (OSRM), Nov 2026: 706 km, about 6.9 h driving via Al Batha. Was ~700 km.
  distance: "~700 km",
  travelTime: "8 – 9.5 hours (incl. border)",
  heroImage: "/images/routes/uae/abu-dhabi-to-dammam-hero.webp",
  heroImageAlt: "Private car at Ferrari World on Yas Island, Abu Dhabi, start of the Abu Dhabi to Dammam trip",
  overviewTitle: "Direct Overland Transfer from Abu Dhabi to Dammam",
  overviewParagraphs: [
    "This is a genuine long-haul overland journey — about 700 km — best suited to travelers who specifically want a private, direct drive rather than flying: groups moving together, those with significant luggage, or travelers avoiding airport-to-airport connections on both ends.",
    "The route runs north-west from Abu Dhabi along the Gulf coast to the Ghuwaifat / Al Batha border crossing into Saudi Arabia, then continues through the Eastern Province to Dammam.",
    "Given the distance, we schedule one or more rest stops along the way and use executive-grade vehicles built for long-distance comfort.",
  ],
  borderProcessTitle: "Crossing at Al Batha / Ghuwaifat",
  borderProcessParagraphs: [
    "The drive from Abu Dhabi to the Ghuwaifat border post takes several hours along the Gulf coastal highway.",
    "GCC nationals cross with their national ID; other nationalities should confirm current Saudi visa requirements before travel. Vehicle customs checks apply on both sides.",
    "After clearing into Saudi Arabia, the remaining drive continues along the coastal highway into Dammam, Al Khobar, or Dhahran.",
  ],
  documents: [
    "Valid passport (6+ months validity)",
    "Saudi entry visa or GCC national ID",
    "UAE exit clearance (standard for residents/visitors)",
    "Dammam/Khobar/Dhahran drop-off address",
  ],
  pickupPoints: ["Abu Dhabi hotels", "Saadiyat Island", "Zayed International Airport", "Abu Dhabi corporate offices"],
  dropoffInfo: "Direct drop-off anywhere in Dammam, Al Khobar, or Dhahran — hotels, residential compounds, or King Fahd International Airport for onward flights.",
  vehicleOptions: [
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats and extra comfort for the multi-hour drive." },
    { name: "Luxury SUV", capacity: "1–5 passengers", note: "Recommended for this distance — extra legroom, comfort, and luggage space." },
    { name: "Van", capacity: "6–10 passengers", note: "For families or groups traveling together on the long-haul route." },
  ],
  faqs: [
    { q: "Is this really a private taxi drive the whole way?", a: "Yes — one vehicle and driver cover the entire ~700 km route from Abu Dhabi through the Ghuwaifat border to Dammam. We recommend this mainly for groups, those with heavy luggage, or travelers who specifically prefer a private overland journey; flying remains faster for solo travelers in a hurry." },
    { q: "How long does the full journey take?", a: "Typically 8–9.5 hours including the border crossing and scheduled rest stops, depending on traffic and border processing times." },
    { q: "Do I need a Saudi visa for this route?", a: "GCC nationals cross with just their national ID. Other nationalities should confirm current Saudi visa requirements before travel." },
    { q: "Can this be booked for a group or delegation?", a: "Yes, we arrange multi-vehicle convoys for delegations, corporate groups, and families making this trip together." },
  ],
  relatedRoutes: [
    { href: "/distance/dammam-to-abu-dhabi", label: "Dammam–Abu Dhabi Distance & Travel Time Guide" },
    { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam to Abu Dhabi Taxi" },
    { href: "/dubai-to-dammam-taxi-service", label: "Dubai to Dammam Taxi" },
    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE Taxi" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Dammam Transfer",
  lastReviewed: "August 2026",
  stops: [
    { name: "Scheduled rest stop", note: "One or more breaks are built into this ~700 km drive along the Gulf coastal highway toward the Eastern Province." },
  ],
  reviews: [],
};

/* ── 33. Madinah → Jeddah Airport (closes the Jeddah Airport↔Madinah pair) ── */
export const madinahToJeddahAirport: RouteData = {
  slug: "madinah-to-jeddah-airport-taxi-service",
  tags: ["umrah", "airport"],
  priority: 2,
  reviewed: false,
  reverseSlug: "jeddah-airport-to-madinah-taxi-service",
  fromSlug: "madinah",
  origin: "Madinah",
  destination: "Jeddah Airport",
  isCrossBorder: false,
  eyebrow: "City to Airport Departure Transfer",
  h1: "Madinah to Jeddah Airport — Private Taxi & Departure Transfer",
  intro: "Direct transfer from your Madinah hotel to King Abdulaziz International Airport (KAIA) for your departure flight — for pilgrims who flew into Jeddah but are completing their trip in Madinah, or anyone flying out via KAIA.",
  breadcrumbLabel: "Madinah → Jeddah Airport",
  distance: "~420 km",
  travelTime: "~4.5 hours",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "Direct Transfer to Your Departure Flight",
  overviewParagraphs: [
    "Many pilgrims end their trip in Madinah after visiting Makkah, then need to reach KAIA in Jeddah for their international departure — the coastal highway route runs the same distance as the inbound leg, just in reverse.",
    "We plan the pickup time around your flight's check-in window, factoring in the 4.5-hour drive plus airport buffer, rather than a generic hotel checkout time.",
    "No Miqat or Ihram considerations apply on this leg — it's simply the final, ordinary transfer of the trip.",
  ],
  documents: [
    "Valid passport and exit visa/permit as applicable",
    "Confirmed departure flight number and time",
    "Madinah hotel pickup address",
  ],
  pickupPoints: ["Madinah hotel district (near Al-Masjid an-Nabawi)", "Madinah city hotels"],
  dropoffInfo: "Direct drop-off at the right KAIA departures terminal for your airline.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–3 passengers", note: "Comfortable for the 4.5-hour highway drive." },
    { name: "SUV", capacity: "1–5 passengers", note: "Extra luggage space, popular for family Umrah trips." },
    { name: "Van", capacity: "Up to 7 passengers", note: "For larger Umrah groups traveling together." },
  ],
  faqs: [
    { q: "How much buffer time should I leave before my flight?", a: "We recommend leaving Madinah at least 8 hours before an international departure from KAIA, covering the 4.5-hour drive plus check-in and security. We'll confirm an exact pickup time once you share your flight details." },
    { q: "Do you drop off directly at the departures terminal?", a: "Yes, straight to the right KAIA departures terminal for your airline." },
    { q: "Can I book this alongside my original arrival transfer?", a: "Yes — many travelers book both legs of their trip together at the start, so the return pickup is already arranged before they even land." },
  ],
  relatedRoutes: [
    { href: "/distance/jeddah-to-madinah", label: "Jeddah–Madinah Distance & Travel Time Guide" },
    { href: "/jeddah-airport-to-madinah-taxi-service", label: "Jeddah Airport to Madinah Taxi" },
    { href: "/madina-airport-taxi-service", label: "Madinah Airport (MED) Taxi" },
    { href: "/jeddah-airport-taxi-service", label: "Jeddah Airport (KAIA) Taxi" },
    { href: "/services/madinah", label: "Madinah Taxi Service" },
    { href: "/umrah-transport-package", label: "Umrah Transport Package" },
  ],
  ctaText: "Book Your Jeddah Airport Departure Transfer",
  practicalInfo: [
    { title: "Departure buffer", note: "Leave Madinah at least 8 hours before an international KAIA departure to cover the 4.5-hour drive plus check-in and security." },
  ],
  reviews: [],
};

/* ── 34. Makkah → Riyadh (closes the Riyadh↔Makkah pair) ────── */
export const makkahToRiyadh: RouteData = {
  slug: "makkah-to-riyadh-taxi-service",
  tags: ["umrah"],
  priority: 2,
  reviewed: false,
  reverseSlug: "riyadh-to-makkah-taxi-service",
  fromSlug: "makkah",
  toSlug: "riyadh",
  origin: "Makkah",
  destination: "Riyadh",
  isCrossBorder: false,
  eyebrow: "Long-Distance Departure Transfer",
  h1: "Makkah to Riyadh — Private Taxi & Executive Transfer Service",
  intro: "Long-distance door-to-door transfer from your Makkah hotel to Riyadh — for Riyadh residents completing Umrah, or travelers connecting onward through King Khalid International Airport.",
  breadcrumbLabel: "Makkah → Riyadh",
  distance: "~870 km",
  travelTime: "9 – 10 hours",
  heroImage: "/images/chauffeur.jpg",
  overviewTitle: "The Return Leg of a Riyadh-Based Umrah Trip",
  overviewParagraphs: [
    "This is the same long-haul distance as the outbound Riyadh to Makkah journey, just in reverse — since Ihram is no longer required on the way home, there's no Miqat stop built into this direction.",
    "Most solo travelers in a hurry are better served flying out of Jeddah or Madinah; this service is aimed at groups, families, and travelers who made the outbound drive and want the same private, uninterrupted return.",
    "We schedule rest stops along the way and default to SUV or Van-class vehicles for the extra comfort this distance calls for.",
  ],
  documents: [
    "Valid passport and Umrah/entry visa",
    "Makkah hotel checkout confirmation",
    "Riyadh drop-off address or hotel confirmation",
  ],
  pickupPoints: ["Abraj Al-Bait / Clock Tower hotels", "Ajyad area hotels", "Aziziyah district", "Makkah city hotels"],
  dropoffInfo: "Direct drop-off anywhere in Riyadh — KAFD, Olaya, Diriyah, or King Khalid International Airport for onward connections.",
  vehicleOptions: [
    { name: "SUV", capacity: "1–5 passengers", note: "Recommended default for this distance — extra legroom and comfort." },
    { name: "Van", capacity: "Up to 7 passengers", note: "Conference-style seating, popular for family Umrah groups making the full drive together." },
    { name: "Executive Sedan", capacity: "1–3 passengers", note: "Reclining seats for travelers who prefer a sedan despite the distance." },
  ],
  faqs: [
    { q: "Is Ihram required for this leg?", a: "No — this is the return journey after completing Umrah, so there's no Miqat or Ihram requirement on the drive back to Riyadh." },
    { q: "Is it better to fly instead of driving this route?", a: "For a solo traveler in a hurry, yes — flying out of Jeddah or Madinah is usually faster. This service suits groups, families, and travelers who specifically want a private overland journey." },
    { q: "Can you drop me directly at King Khalid International Airport?", a: "Yes, if you have an onward flight from Riyadh, we can route your drop-off directly to RUH instead of a city address." },
    { q: "How long does the full drive take?", a: "Typically 9–10 hours including rest breaks, depending on traffic." },
  ],
  relatedRoutes: [
    { href: "/distance/riyadh-to-makkah", label: "Riyadh–Makkah Distance & Travel Time Guide" },
    { href: "/riyadh-to-makkah-taxi-service", label: "Riyadh to Makkah Taxi" },
    { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport Taxi Service" },
    { href: "/services/riyadh", label: "Riyadh Taxi Service" },
    { href: "/services/makkah", label: "Makkah Taxi Service" },
    { href: "/umrah-taxi-services", label: "Umrah Taxi Services" },
  ],
  ctaText: "Book Your Makkah to Riyadh Transfer",
  practicalInfo: [
    { title: "Consider flying for a quick trip", note: "At ~870 km, solo travelers in a hurry are usually better served flying out of Jeddah or Madinah." },
  ],
  reviews: [],
};

/* ── Phase A route pages (docs/seo/routes/new-routes-plan.md) ─────
   Two new cross-border pages, each with its own structure:
   - Jubail → Bahrain: leaving Jubail (pickup zones, weekend timing,
     exit/re-entry), the reverse of bahrainToJubail's arrival angle.
   - Dammam → Bahrain: the short causeway ride from the city, priced
     (sedan from 500 SAR, toll included; Dammam Airport pickups 550 SAR on their own page;
     owner, 20 Nov 2026). Khobar and Dhahran pickups carry no price.
   Distances: OSRM road routing, 20 Nov 2026. Door-to-door times add the
   45–75 min causeway crossing (owner-approved ranges, 20 Nov 2026). */
const J2B_IMAGES = "/images/routes/jubail-to-bahrain";
const D2B_IMAGES = "/images/routes/dammam-to-bahrain";

export const jubailToBahrain: RouteData = {
  slug: "jubail-to-bahrain-taxi-service",
  tags: ["gcc", "business"],
  priority: 2,
  reverseSlug: "bahrain-to-jubail-taxi-service",
  fromSlug: "jubail",
  origin: "Jubail",
  destination: "Bahrain",
  isCrossBorder: true,
  borderCrossingName: "King Fahd Causeway",
  eyebrow: "Jubail to Bahrain by Road",
  h1: "Jubail to Bahrain Taxi: From Jubail Industrial City to Manama",
  intro: "Private taxi from Jubail to Bahrain: one car and one driver from your door in Jubail Industrial City, Al Fanateer or the old town, down the Dhahran–Jubail highway and across the King Fahd Causeway to Manama, Seef, Amwaj or Bahrain Airport. About 160 km, 2.5–3 hours door to door.",
  breadcrumbLabel: "Jubail → Bahrain",
  distance: "~160 km",
  travelTime: "2.5 – 3 hours (incl. causeway)",
  durationHours: "About 2 hours driving, 2.5–3 hours door to door",
  heroImage: `${J2B_IMAGES}/jubail-to-bahrain-taxi.webp`,
  heroImageAlt: "Private taxi from Jubail to Bahrain on a coastal highway",
  overviewTitle: "Leaving Jubail for Bahrain",
  overviewParagraphs: [
    "Most of the trip is Saudi highway: Route 613 from Jubail down to Al Khobar, then the 25 km causeway into Bahrain.",
  ],
  documents: [
    "Passport valid for 6+ months",
    "Iqama and a valid exit/re-entry visa for Saudi residents",
    "Bahrain eVisa or visa on arrival, if your nationality needs one",
    "GCC national ID for GCC citizens",
  ],
  pickupPoints: ["Jubail Industrial City", "Al Fanateer", "Jubail old city", "Camp and plant gates"],
  originAreas: ["Jubail Industrial City", "Al Fanateer", "Jubail old city"],
  destinationAreas: ["Manama", "Seef", "Juffair", "Amwaj Islands", "Bahrain International Airport"],
  dropoffInfo: "Any address in Bahrain: Manama, Seef, Juffair, Amwaj Islands or Bahrain International Airport.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–4 passengers", note: "For one or two travellers with weekend bags." },
    { name: "SUV", capacity: "1–6 passengers", note: "For families, or more luggage." },
    { name: "Van", capacity: "6–10 passengers", note: "For groups travelling together." },
  ],
  // 25 words or fewer, from the searches for this pair (GSC, 19 Nov 2026).
  faqs: [
    { q: "How far is Jubail from Bahrain by road?", a: "About **160 km** to Manama: **157 km** from Jubail city and **168 km** from Jubail Industrial City." },
    { q: "How far is Jubail from Bahrain Airport?", a: "About **163 km** from Jubail city to Bahrain International Airport on Muharraq." },
    { q: "How long does Jubail to Bahrain take?", a: "About **2 hours** of driving plus the causeway crossing, so plan **2.5–3 hours** door to door." },
    { q: "How much is a taxi from Jubail to Bahrain?", a: "It depends on the car and the date. **Get your fare on WhatsApp**; it is confirmed before you book." },
    { q: "What do Saudi residents need to leave for Bahrain?", a: "A valid **Iqama** with an **exit/re-entry visa**, your passport, and a Bahrain eVisa or visa on arrival if your nationality needs one." },
    { q: "Do I stay in the same car across the causeway?", a: "**Yes.** One car and driver from Jubail to your door in Bahrain. You show your own documents at both posts." },
    { q: "Can you collect me from a camp or plant gate?", a: "**Yes.** Tell us the gate name and any pass details when you book, and the driver meets you there." },
    { q: "When is the causeway quietest?", a: "**Weekday mornings** and late at night. **Thursday evening** going out and **Saturday evening** coming back are the busiest." },
    { q: "كم تبعد الجبيل عن البحرين؟", a: "نحو **160 كم** براً، أي **ساعتين ونصف إلى ثلاث ساعات** من الباب إلى الباب شاملة عبور جسر الملك فهد." },
  ],
  relatedRoutes: [
    { href: "/bahrain-to-jubail-taxi-service", label: "Bahrain to Jubail Taxi" },
    { href: "/distance/bahrain-to-jubail", label: "Jubail to Bahrain distance by road" },
    { href: "/dammam-to-bahrain-taxi-service", label: "Dammam to Bahrain Taxi" },
    { href: "/services/jubail", label: "Jubail Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Jubail to Bahrain Taxi",
  lastReviewed: "20 November 2026",
  landing: {
    airportsServed: [{ name: "Bahrain International Airport", iataCode: "BAH" }],
    order: [
      "highlights", "pickupAreas", "timeline", "timingGuide", "destinations", "documents",
      "crossLinks", "faq", "returnRoutes", "finalCta",
    ],
    hero: {
      subheading: "Weekend in Manama, a flight from Bahrain Airport or a family visit: one private car from your Jubail door to your Bahrain address, across the King Fahd Causeway.",
      chips: [
        { icon: "clock", label: "24/7" },
        { icon: "plane", label: "Flight tracking" },
        { icon: "languages", label: "English & Arabic drivers" },
        { icon: "banknote", label: "Cash, bank transfer or payment link" },
        { icon: "receipt", label: "Invoice issued" },
      ],
      priceBadge: "Fare confirmed before booking",
      facts: "~160 km · 2.5–3 h door to door · King Fahd Causeway",
      bookOnlineHref: "/book-online?from=Jubail&to=Bahrain&mode=transfers",
      image: {
        src: `${J2B_IMAGES}/jubail-to-bahrain-taxi.webp`,
        srcSet: [
          { src: `${J2B_IMAGES}/jubail-to-bahrain-taxi-768.webp`, width: 768 },
          { src: `${J2B_IMAGES}/jubail-to-bahrain-taxi-1280.webp`, width: 1280 },
          { src: `${J2B_IMAGES}/jubail-to-bahrain-taxi.webp`, width: 1600 },
        ],
        width: 1600,
        height: 900,
        alt: "Private taxi from Jubail to Bahrain on a coastal highway",
        title: "Jubail to Bahrain Taxi – Gulf Trip Service",
      },
    },
    form: {
      heading: "Online Booking for Jubail to Bahrain Taxi",
      headingStyle: "banner",
      subheading: "Tell us your Jubail pickup and your Bahrain drop-off. Your fare is confirmed on the next step, before you book.",
      maxPassengers: 10,
      footerNote: "Get your fare on WhatsApp or by email. Nothing is charged until you confirm.",
    },
    highlights: {
      heading: "Jubail to Bahrain Route at a Glance",
      intro: "From Jubail to Bahrain is about **160 km** by road: roughly **2 hours** at the wheel and **45–75 minutes** for the causeway, so **2.5–3 hours** door to door.",
      items: [
        { icon: "mapPin", label: "Distance", value: "~160 km by road" },
        { icon: "clock", label: "Driving time", value: "~2 hours" },
        { icon: "landmark", label: "Causeway crossing", value: "Usually 45–75 min" },
        { icon: "calendarCheck", label: "Door to door", value: "2.5–3 hours", emphasis: true },
        { icon: "car", label: "Transfer type", value: "Private, one car" },
        { icon: "messageCircle", label: "Fare", value: "Get your fare on WhatsApp", emphasis: true },
      ],
      note: "Times are estimates. Weekend queues at the causeway can add to them.",
      link: { href: "/distance/bahrain-to-jubail", label: "Jubail to Bahrain distance by road" },
    },
    prices: {
      heading: "Jubail to Bahrain Taxi Fare",
      intro: "Fares depend on the car and the date and are confirmed on WhatsApp before you book.",
      currency: "SAR",
      confirmedOn: "20 November 2026",
      groups: [
        {
          heading: "Cars for this route",
          vehicles: [
            r2bVehicle("toyota-camry", "Toyota Camry", "Sedan", "1–4", "3", null),
            r2bVehicle("gmc-yukon", "GMC Yukon", "SUV", "1–6", "6", null),
            r2bVehicle("toyota-hiace", "Toyota Hiace", "Van", "6–10", "8+", null),
          ],
        },
      ],
      note: "Fare confirmed on WhatsApp before booking.",
    },
    pickupAreas: {
      heading: "Where We Pick You Up in Jubail",
      intro: "Jubail is spread out, and the Industrial City alone is bigger than many towns. Your pickup point changes the distance by about 15 km.",
      layout: "cards",
      items: [
        { name: "Jubail Industrial City", detail: "Royal Commission residential districts, offices and hotels. Give us the district and street when you book.", figures: ["~168 km to Manama", "~2 h driving"] },
        { name: "Al Fanateer", detail: "The beachfront district in the north of the Industrial City, with its compounds and the corniche.", figures: ["~171 km to Manama", "~2 h driving"] },
        { name: "Jubail old city", detail: "Jubail Al Balad on the coast: homes, the souq area and the hotels near the old corniche.", figures: ["~157 km to Manama", "~1 h 50 min driving"] },
        { name: "Camps and plant gates", detail: "Contractor camps and plant entrances. Share the gate name and any pass rules so the driver can wait in the right place.", figures: ["Distance depends on the site"] },
      ],
      note: "Distances are by road to central Manama (OSRM routing, November 2026). Driving time excludes the causeway crossing.",
    },
    timeline: {
      heading: "The Road from Jubail to Manama",
      intro: "Most of the trip is Saudi highway; the border is the last hour, not the first.",
      steps: [
        { icon: "home", title: "Pickup in Jubail", body: "Your driver collects you at your door, compound gate or hotel lobby, with bags loaded before you set off." },
        { icon: "route", title: "Route 613 south", body: "The Dhahran–Jubail highway runs about 100 km down the coast, past the Qatif, Dammam and Dhahran exits." },
        { icon: "navigation", title: "Al Khobar and the causeway toll", body: "At Al Khobar the road joins the King Fahd Causeway approach, where the toll is paid before the bridge." },
        { icon: "landmark", title: "Passport posts on the island", body: "Saudi exit, then Bahrain entry, halfway across the 25 km causeway. You stay in the car for both." },
        { icon: "mapPin", title: "Into Bahrain", body: "Off the causeway and east into Manama, Seef or Juffair, or on to Muharraq for the airport." },
      ],
      image: {
        src: `${J2B_IMAGES}/jubail-to-bahrain-taxi-1280.webp`,
        srcSet: [
          { src: `${J2B_IMAGES}/jubail-to-bahrain-taxi-768.webp`, width: 768 },
          { src: `${J2B_IMAGES}/jubail-to-bahrain-taxi-1280.webp`, width: 1280 },
        ],
        width: 1280,
        height: 720,
        alt: "Private taxi from Jubail to Bahrain on a coastal highway",
      },
    },
    timingGuide: {
      heading: "When to Leave Jubail for a Bahrain Weekend",
      intro: "The drive itself barely changes; the causeway does. Saudi Arabia and Bahrain share a Friday–Saturday weekend, so the queues follow it.",
      head: ["When", "Causeway", "Our advice"],
      rows: [
        { when: "Sunday to Wednesday, morning", level: "quiet", levelLabel: "Usually quiet", advice: "The easiest time to cross. Good for flights from Bahrain Airport." },
        { when: "Thursday afternoon and evening", level: "busiest", levelLabel: "Busiest outbound", advice: "Weekend traffic into Bahrain. Leave Jubail before about 2 pm, or after the evening rush." },
        { when: "Friday", level: "busy", levelLabel: "Busy", advice: "Steady traffic both ways. Allow the full 3 hours." },
        { when: "Saturday evening", level: "busiest", levelLabel: "Busiest return", advice: "Everyone heads back to Saudi Arabia. Book the return for the morning if you can." },
        { when: "Late night", level: "quiet", levelLabel: "Usually quiet", advice: "Quick crossings, and a calm highway out of Jubail." },
        { when: "Holidays and race weekends", level: "busiest", levelLabel: "Very busy", advice: "Eid, national days and the Bahrain Grand Prix weekend bring the longest queues. Book early." },
      ],
      note: "These are patterns, not timetables. On the Jubail highway, plant shift changes also slow the early morning and late afternoon.",
    },
    destinations: {
      heading: "Where We Drop Off in Bahrain",
      intro: "Any address in Bahrain. These are the drop-offs our Jubail passengers ask for most.",
      items: [
        { name: "Manama", blurb: "Hotels, the Diplomatic Area and Bab Al Bahrain, about 157 km from Jubail city.", href: "/destinations/manama" },
        { name: "Seef", blurb: "The mall district on the west side of Manama, about 162 km from the Industrial City." },
        { name: "Juffair", blurb: "Apartments, hotels and restaurants south-east of Manama, about 156 km from Jubail city." },
        { name: "Amwaj Islands", blurb: "Lagoon homes and beach hotels off Muharraq, about 169 km from Jubail.", href: "/destinations/amwaj-islands" },
        { name: "Bahrain International Airport", blurb: "Departures at Muharraq, about 163 km from Jubail city. We track your flight time." },
      ],
      link: { href: "/destinations", label: "More Gulf destinations" },
    },
    documents: {
      heading: "Before You Leave Saudi Arabia",
      intro: "The Saudi exit post checks residents more closely than visitors. Check these the day before, not at the gate.",
      items: [
        { title: "Exit/re-entry visa", detail: "Iqama holders need a valid exit/re-entry visa to leave and come back. Check it hasn't expired." },
        { title: "Iqama and passport", detail: "Both in date. Bring the passport even if you usually travel on your Iqama." },
        { title: "Bahrain entry", detail: "Many nationalities can get a Bahrain eVisa online or a visa on arrival. Check yours before you go." },
        { title: "GCC citizens", detail: "Cross with your national ID card." },
        { title: "Children travelling", detail: "Each child needs their own passport, and their own exit/re-entry visa if they are Saudi residents." },
        { title: "Every passenger named", detail: "Tell us everyone travelling when you book, so the car and the timing fit your group." },
      ],
      callout: "Entry rules change. Please verify with official authorities before travel.",
    },
    crossLinks: {
      heading: "Not Starting in Jubail?",
      items: [
        { icon: "navigation", title: "Coming back", body: "The return run from Bahrain, with drop-off at your gate or address in Jubail.", href: "/bahrain-to-jubail-taxi-service", label: "Bahrain to Jubail taxi" },
        { icon: "home", title: "Leaving from Dammam or Al Khobar", body: "Closer to the causeway: about 65 km and 1–2 hours to Manama.", href: "/dammam-to-bahrain-taxi-service", label: "Dammam to Bahrain taxi" },
        { icon: "plane", title: "Landing at Dammam Airport", body: "Straight from King Fahd International Airport to Bahrain, about 105 km.", href: "/dammam-airport-to-bahrain-taxi-service", label: "Dammam Airport to Bahrain taxi" },
      ],
    },
    faqHeading: "Jubail to Bahrain Taxi: Your Questions Answered",
    returnTrip: { text: "Coming back to Jubail?", href: "/bahrain-to-jubail-taxi-service", label: "Taxi from Bahrain to Jubail" },
    popularRoutes: {
      heading: "Other Popular Routes",
      items: [
        { href: "/dammam-to-bahrain-taxi-service", from: "Dammam", to: "Bahrain", tag: "Cross-border" },
        { href: "/riyadh-to-bahrain-taxi-service", from: "Riyadh", to: "Bahrain", tag: "Cross-border" },
        { href: "/dammam-to-kuwait-taxi-service", from: "Dammam", to: "Kuwait", tag: "Cross-border" },
        { href: "/dammam-airport-to-bahrain-taxi-service", from: "Dammam Airport", to: "Bahrain", tag: "Airport" },
        { href: "/saudi-arabia-to-bahrain-taxi-service", from: "Saudi Arabia", to: "Bahrain", tag: "Cross-border" },
        { href: "/dammam-to-riyadh-taxi-service", from: "Dammam", to: "Riyadh", tag: "Intercity" },
      ],
      servicesHeading: "Related services",
      services: [
        { href: "/services/jubail", label: "Taxi service in Jubail" },
        { href: "/khobar-to-bahrain-taxi-service", label: "Khobar to Bahrain taxi" },
        { href: "/border-crossing", label: "Saudi border crossings" },
      ],
    },
    finalCta: {
      heading: "Book Your Jubail to Bahrain Taxi",
      body: "Send your pickup point, date and number of passengers. We reply with your fare before you book.",
    },
  },
};

export const dammamToBahrain: RouteData = {
  slug: "dammam-to-bahrain-taxi-service",
  tags: ["gcc"],
  priority: 1,
  reverseSlug: "bahrain-to-dammam-taxi-service",
  fromSlug: "dammam",
  origin: "Dammam",
  destination: "Bahrain",
  isCrossBorder: true,
  borderCrossingName: "King Fahd Causeway",
  eyebrow: "The Quickest Cross-Border Ride",
  h1: "Dammam to Bahrain Taxi: Private Car Across the Causeway",
  intro: "Private taxi from Dammam to Bahrain across the King Fahd Causeway: about 65 km and 1–2 hours door to door, with pickups across Dammam, Al Khobar and Dhahran. A sedan from Dammam is starting from 500 SAR, toll included.",
  breadcrumbLabel: "Dammam → Bahrain",
  distance: "~65 km",
  travelTime: "1 – 2 hours (incl. causeway)",
  durationHours: "About 1 hour driving, 1–2 hours door to door",
  heroImage: `${D2B_IMAGES}/dammam-to-bahrain-taxi-king-fahd-causeway.webp`,
  heroImageAlt: "Dammam to Bahrain taxi on the King Fahd Causeway",
  overviewTitle: "Dammam to Bahrain by Road",
  overviewParagraphs: [
    "The shortest cross-border ride from the Eastern Province: city streets, the causeway toll, both passport posts on the island, then Manama.",
  ],
  documents: [
    "Passport valid for 6+ months",
    "Iqama and a valid exit/re-entry visa for Saudi residents",
    "Bahrain eVisa or visa on arrival, if your nationality needs one",
    "GCC national ID for GCC citizens",
  ],
  pickupPoints: ["Dammam", "Al Khobar", "Dhahran", "King Fahd International Airport"],
  originAreas: ["Dammam", "Al Khobar", "Dhahran"],
  destinationAreas: ["Manama", "Seef", "Juffair", "Bahrain International Circuit", "Amwaj Islands", "Bahrain International Airport"],
  dropoffInfo: "Any address in Bahrain, including Bahrain International Airport.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–4 passengers", note: "Starting from 500 SAR from Dammam." },
    { name: "SUV", capacity: "1–6 passengers", note: "Fare on WhatsApp." },
    { name: "Van", capacity: "6–10 passengers", note: "Fare on WhatsApp." },
  ],
  faqs: [
    { q: "How far is Dammam from Bahrain?", a: "About **65 km** on average: **52 km** from Al Khobar and **75 km** from central Dammam to Manama." },
    { q: "How long is Dammam to Bahrain by road?", a: "About **1 hour** of driving plus the causeway, usually **1–2 hours** door to door." },
    { q: "How much is a taxi from Dammam to Bahrain?", a: "A sedan from Dammam is **starting from 500 SAR**, per car, one way, toll included. From Dammam Airport it starts from **550 SAR**." },
    { q: "How far is Khobar from Bahrain Airport?", a: "About **58 km**, roughly **50 minutes** of driving plus the causeway crossing." },
    { q: "Is the causeway toll included in the fare?", a: "**Yes.** The toll is part of your fare; your driver pays it at the plaza." },
    { q: "Do I need a visa for Bahrain?", a: "GCC citizens cross on their **ID**. Others need a **Bahrain eVisa** or visa on arrival, by nationality. Saudi residents also need an **exit/re-entry visa**." },
    { q: "Can you pick me up in Al Khobar or Dhahran?", a: "**Yes**, from homes, hotels, compounds and offices across Dammam, Al Khobar and Dhahran. Your fare is confirmed on WhatsApp. See also our [Khobar to Bahrain taxi](/khobar-to-bahrain-taxi-service)." },
    { q: "Is the King Fahd Causeway open 24 hours?", a: "**Yes.** We drive day and night, and late-night crossings are usually the quickest." },
    { q: "Can I book the way back from Bahrain?", a: "**Yes.** See our [Bahrain to Dammam taxi](/bahrain-to-dammam-taxi-service), or book both legs together on WhatsApp." },
  ],
  relatedRoutes: [
    { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain to Dammam Taxi" },
    { href: "/dammam-airport-to-bahrain-taxi-service", label: "Dammam Airport to Bahrain Taxi" },
    { href: "/distance/bahrain-to-dammam", label: "Dammam to Bahrain distance by road" },
    { href: "/services/dammam", label: "Dammam Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Dammam to Bahrain Taxi",
  lastReviewed: "20 November 2026",
  landing: {
    airportsServed: [{ name: "Bahrain International Airport", iataCode: "BAH" }],
    order: [
      "highlights", "fares", "pickupAreas", "compare", "checklist", "ideas", "included",
      "crossLinks", "faq", "returnRoutes", "finalCta",
    ],
    schemaOffers: [
      { name: "Sedan, Dammam to Bahrain, one-way", price: 500 },
    ],
    hero: {
      subheading: "Shopping in Seef, dinner in Manama, race day at Sakhir or a flight from Bahrain Airport: one private car from your door in Dammam, Al Khobar or Dhahran.",
      chips: [
        { icon: "clock", label: "24/7" },
        { icon: "plane", label: "Flight tracking" },
        { icon: "languages", label: "English & Arabic drivers" },
        { icon: "banknote", label: "Cash, bank transfer or payment link" },
        { icon: "receipt", label: "Invoice issued" },
      ],
      priceBadge: "Starting from 500 SAR",
      priceTag: "Per vehicle, one way. Prices may vary by date, vehicle and availability.",
      facts: "Sedan from Dammam · toll included · ~65 km · 1–2 h door to door",
      bookOnlineHref: "/book-online?from=Dammam&to=Bahrain&mode=transfers",
      image: {
        src: `${D2B_IMAGES}/dammam-to-bahrain-taxi-king-fahd-causeway.webp`,
        srcSet: [
          { src: `${D2B_IMAGES}/dammam-to-bahrain-taxi-king-fahd-causeway-768.webp`, width: 768 },
          { src: `${D2B_IMAGES}/dammam-to-bahrain-taxi-king-fahd-causeway-1280.webp`, width: 1280 },
          { src: `${D2B_IMAGES}/dammam-to-bahrain-taxi-king-fahd-causeway.webp`, width: 1600 },
        ],
        width: 1600,
        height: 900,
        alt: "Dammam to Bahrain taxi on the King Fahd Causeway",
        title: "Dammam to Bahrain Taxi – Gulf Trip Service",
      },
    },
    form: {
      heading: "Online Booking for Dammam to Bahrain Taxi",
      headingStyle: "banner",
      subheading: "Choose your date, pickup and car. A sedan from Dammam is starting from 500 SAR; your final fare is confirmed on the next step.",
      maxPassengers: 10,
      footerNote: "Per vehicle, one way. Prices may vary by date, vehicle and availability.",
    },
    highlights: {
      heading: "Dammam to Bahrain Route at a Glance",
      intro: "Dammam to Bahrain is about **65 km**, around **1 hour** of driving, and **1–2 hours** door to door once the causeway is included. A sedan from Dammam is **starting from 500 SAR**.",
      items: [
        { icon: "mapPin", label: "Distance", value: "~65 km (52–75 km)" },
        { icon: "clock", label: "Driving time", value: "~1 hour" },
        { icon: "landmark", label: "Causeway crossing", value: "Usually 45–75 min" },
        { icon: "calendarCheck", label: "Door to door", value: "1–2 hours", emphasis: true },
        { icon: "shieldCheck", label: "Causeway toll", value: "Included" },
        { icon: "tag", label: "Sedan from Dammam", value: "Starting from 500 SAR", emphasis: true },
      ],
      note: "The crossing is the part that varies: quick late at night, slow on weekend evenings.",
      link: { href: "/distance/bahrain-to-dammam", label: "Dammam to Bahrain distance by road" },
    },
    prices: {
      heading: "Dammam to Bahrain Taxi Fare",
      intro: "Per car, one way, toll included.",
      currency: "SAR",
      basis: "starting",
      confirmedOn: "20 November 2026",
      groups: [
        {
          heading: "Cars for this route",
          vehicles: [
            r2bVehicle("toyota-camry", "Toyota Camry", "Sedan", "1–4", "3", 500),
            r2bVehicle("gmc-yukon", "GMC Yukon", "SUV", "1–6", "6", null),
            r2bVehicle("toyota-hiace", "Toyota Hiace", "Van", "6–10", "8+", null),
          ],
        },
      ],
      note: "Per vehicle, one way. Prices may vary by date, vehicle and availability.",
    },
    fares: {
      heading: "Dammam to Bahrain Taxi Fare",
      intro: "The fare is **per car**, not per seat, and the **causeway toll is included**. Where you're dropped off sets the price.",
      head: ["Trip", "Car", "Fare"],
      rows: [
        { trip: "Dammam city to Manama, Seef, Juffair or any Bahrain address", vehicle: "Sedan (up to 4)", fare: "Starting from 500 SAR" },
        { trip: "Dammam Airport (DMM) to Bahrain", vehicle: "Sedan (up to 4)", fare: "Starting from 550 SAR" },
        { trip: "SUV or van, or more than four passengers", vehicle: "SUV / van", fare: "Get your fare on WhatsApp" },
      ],
      note: "Per vehicle, one way. Prices may vary by date, vehicle and availability. Your final fare is confirmed before booking. Landing at DMM? See our [Dammam Airport to Bahrain taxi](/dammam-airport-to-bahrain-taxi-service). Picking up in Al Khobar or Dhahran? See our [taxi from Khobar to Bahrain](/khobar-to-bahrain-taxi-service), or send us the address and we confirm the fare on WhatsApp.",
      confirmedOn: "20 November 2026",
    },
    pickupAreas: {
      eyebrow: "How far from your door",
      heading: "Dammam, Al Khobar or Dhahran: How Far to Bahrain?",
      intro: "\"About 65 km\" is the middle of the range. The closer you live to the causeway, the shorter the drive: Al Khobar is right next to it.",
      layout: "table",
      head: ["Pickup area", "To Manama", "Driving", "To Bahrain Airport"],
      items: [
        { name: "Al Khobar", detail: "Corniche, Al Rakah, Thuqbah", figures: ["~52 km", "~45 min", "~58 km"] },
        { name: "Dhahran", detail: "Compounds, KFUPM, Doha district", figures: ["~65 km", "~55 min", "~71 km"] },
        { name: "Dammam", detail: "City centre, Al Faisaliyah, the Corniche", figures: ["~75 km", "~1 h", "~81 km"] },
      ],
      note: "Road distances to central Manama and to Bahrain International Airport (OSRM routing, November 2026). Driving time excludes the causeway crossing, which usually takes 45–75 minutes.",
      image: {
        src: `${D2B_IMAGES}/dammam-khobar-pickup-taxi.webp`,
        srcSet: [
          { src: `${D2B_IMAGES}/dammam-khobar-pickup-taxi-768.webp`, width: 768 },
          { src: `${D2B_IMAGES}/dammam-khobar-pickup-taxi.webp`, width: 1200 },
        ],
        width: 1200,
        height: 900,
        alt: "Private taxi pickup on Al Khobar Corniche",
      },
    },
    compare: {
      heading: "City Pickup or Dammam Airport Pickup?",
      intro: "Two different trips. This page is the city one; flying in to Dammam has its own page.",
      head: ["Pickup", "Distance to Manama", "Door to door", "Sedan fare", "Best for"],
      rows: [
        { cells: ["Dammam, Al Khobar or Dhahran", "52–75 km", "1–2 hours", "From Dammam: starting from 500 SAR", "Residents, hotels, offices and day trips"], ours: true },
        { cells: ["King Fahd International Airport (DMM)", "~105 km", "1.5–2.5 hours", "Starting from 550 SAR", "Arriving flights: see our [Dammam Airport to Bahrain taxi](/dammam-airport-to-bahrain-taxi-service)"] },
      ],
      note: "Going the other way? Our [Bahrain to Dammam taxi](/bahrain-to-dammam-taxi-service) covers pickups in Manama, Seef and Bahrain Airport.",
    },
    checklist: {
      heading: "Crossing the King Fahd Causeway, Step by Step",
      intro: "From your door to Manama, in the order it happens. You stay in the same car the whole way.",
      steps: [
        { title: "Pickup and a document check", body: "Your driver collects you and confirms everyone has their passport, Iqama or GCC ID in the car, not in a suitcase." },
        { title: "The toll plaza", body: "Just past Al Khobar. Your driver pays the causeway toll, which is **included in your fare**." },
        { title: "Saudi exit", body: "Passport control on the middle island. Saudi residents need a valid **exit/re-entry visa**." },
        { title: "Bahrain entry", body: "Bahraini passport control: GCC ID, a Bahrain eVisa, or a visa on arrival if your nationality allows it." },
        { title: "Customs", body: "A quick vehicle check. Your driver handles the car's papers." },
        { title: "Into Manama", body: "Off the causeway and on to your hotel, Seef, Juffair or Bahrain International Airport." },
      ],
      callout: "Entry rules change. Please verify with official authorities before travel.",
    },
    ideas: {
      eyebrow: "Day trips",
      heading: "Popular Day Trips from Dammam to Bahrain",
      intro: "Close enough for a day out. These are the trips our Eastern Province passengers book most.",
      items: [
        { icon: "building", tag: "Shopping", title: "Seef malls", body: "Seef's shopping district on the west side of Manama, about 70 km from Dammam." },
        { icon: "landmark", tag: "Old Manama", title: "Bab Al Bahrain and the souq", body: "The old gateway and the market lanes behind it, for gold, spices and lunch.", href: "/destinations/manama" },
        { icon: "flag", tag: "Race weekends", title: "Bahrain International Circuit", body: "Sakhir is about 58 km from Al Khobar. On race weekends, leave early and book the return in advance." },
        { icon: "anchor", tag: "By the sea", title: "Amwaj Islands", body: "Beach clubs and lagoon cafés off Muharraq, close to Bahrain Airport.", href: "/destinations/amwaj-islands" },
      ],
    },
    included: {
      eyebrow: "Beat the queue",
      heading: "Tips for a Quicker Crossing",
      items: [
        { icon: "clock", title: "Weekday mornings", body: "Sunday to Wednesday before about 10 am is usually the fastest time to cross." },
        { icon: "calendarCheck", title: "Thursday evenings", body: "The busiest time into Bahrain. Leave before the afternoon rush or late in the evening." },
        { icon: "navigation", title: "Saturday evenings", body: "The rush back into Saudi Arabia. Book your return for the morning if you can." },
        { icon: "fileCheck", title: "Documents in hand", body: "Passports and IDs in the car, not the boot: every passenger is checked at both posts." },
      ],
    },
    crossLinks: {
      heading: "Other Ways to Bahrain",
      items: [
        { icon: "plane", title: "Arriving by air?", body: "Landing at King Fahd International Airport? Go straight from arrivals to Bahrain, starting from 550 SAR.", href: "/dammam-airport-to-bahrain-taxi-service", label: "Dammam Airport to Bahrain taxi" },
        { icon: "navigation", title: "The way back", body: "Pickups in Manama, Seef, Juffair or Bahrain Airport, to your door in the Eastern Province.", href: "/bahrain-to-dammam-taxi-service", label: "Bahrain to Dammam taxi" },
        { icon: "route", title: "Further up the coast?", body: "Living in Jubail? The same causeway, about 160 km from your door.", href: "/jubail-to-bahrain-taxi-service", label: "Jubail to Bahrain taxi" },
      ],
    },
    faqHeading: "Dammam to Bahrain Taxi: Your Questions Answered",
    returnTrip: { text: "Coming back to the Eastern Province?", href: "/bahrain-to-dammam-taxi-service", label: "Taxi from Bahrain to Dammam" },
    popularRoutes: {
      heading: "Other Popular Routes",
      items: [
        { href: "/jubail-to-bahrain-taxi-service", from: "Jubail", to: "Bahrain", tag: "Cross-border" },
        { href: "/riyadh-to-bahrain-taxi-service", from: "Riyadh", to: "Bahrain", tag: "Cross-border" },
        { href: "/dammam-to-kuwait-taxi-service", from: "Dammam", to: "Kuwait", tag: "Cross-border" },
        { href: "/dammam-airport-to-qatar-taxi-service", from: "Dammam Airport", to: "Qatar", tag: "Cross-border" },
        { href: "/dammam-to-riyadh-taxi-service", from: "Dammam", to: "Riyadh", tag: "Intercity" },
        { href: "/saudi-arabia-to-bahrain-taxi-service", from: "Saudi Arabia", to: "Bahrain", tag: "Cross-border" },
      ],
      servicesHeading: "Related services",
      services: [
        { href: "/services/dammam", label: "Taxi in Dammam" },
        { href: "/services/khobar", label: "Al Khobar taxi service" },
        { href: "/khobar-to-bahrain-taxi-service", label: "Khobar to Bahrain and BAH airport" },
        { href: "/border-crossing", label: "All border crossings" },
        { href: "/blog/bahrain-to-dammam-travel-options", label: "Every way to cross the causeway, compared" },
      ],
    },
    finalCta: {
      heading: "Book Your Dammam to Bahrain Taxi",
      body: "A sedan from Dammam is starting from 500 SAR, toll included. Send your pickup and time and we confirm the car.",
    },
  },
};

/**
 * Khobar to Bahrain (Dec 2026 GSC recovery brief, Phase 4B). Searches:
 * "khobar to bahrain taxi", "taxi from khobar to bahrain airport". Its own
 * angle, not a copy of Dammam to Bahrain: Khobar and Dhahran pickups, the
 * causeway on the doorstep, and drop-off timing for Bahrain Airport.
 * Figures are the Khobar and Dhahran rows already verified for the Dammam
 * page (OSRM routing, Nov 2026). No fare: Khobar pickups are quoted on
 * WhatsApp (see the Dammam page's fare note), so every price is on request.
 */
export const khobarToBahrain: RouteData = {
  slug: "khobar-to-bahrain-taxi-service",
  tags: ["gcc"],
  priority: 2,
  reverseSlug: "bahrain-to-dammam-taxi-service",
  fromSlug: "khobar",
  origin: "Khobar",
  destination: "Bahrain",
  isCrossBorder: true,
  borderCrossingName: "King Fahd Causeway",
  eyebrow: "The Closest City to the Causeway",
  h1: "Khobar to Bahrain Taxi: Private Car to Manama and Bahrain Airport",
  intro: "Private taxi from Al Khobar to Bahrain: your own car and driver from the Corniche, Al Rakah, Thuqbah or Dhahran, over the King Fahd Causeway to Manama, Seef, Juffair or Bahrain International Airport. About 52 km to Manama.",
  breadcrumbLabel: "Khobar → Bahrain",
  distance: "~52 km",
  travelTime: "1.5 – 2 hours (incl. causeway)",
  durationHours: "About 45 minutes driving, plus the causeway crossing",
  heroImage: `${D2B_IMAGES}/dammam-khobar-pickup-taxi.webp`,
  heroImageAlt: "Private taxi pickup on Al Khobar Corniche",
  overviewTitle: "Al Khobar to Bahrain by Road",
  overviewParagraphs: [
    "Al Khobar is the Saudi city nearest the causeway: the toll plaza is minutes from the Corniche, so most of the trip is the bridge and the two passport posts.",
  ],
  documents: [
    "Passport valid for 6+ months",
    "Iqama and a valid exit/re-entry visa for Saudi residents",
    "Bahrain eVisa or visa on arrival, if your nationality needs one",
    "GCC national ID for GCC citizens",
  ],
  pickupPoints: ["Al Khobar Corniche", "Al Rakah", "Thuqbah", "Dhahran", "Aramco and Dhahran compounds"],
  originAreas: ["Al Khobar", "Dhahran"],
  destinationAreas: ["Manama", "Seef", "Juffair", "Muharraq", "Bahrain International Circuit", "Bahrain International Airport"],
  dropoffInfo: "Any address in Bahrain, including Bahrain International Airport (BAH) in Muharraq.",
  vehicleOptions: [
    { name: "Sedan", capacity: "1–4 passengers", note: "Fare on WhatsApp." },
    { name: "SUV", capacity: "1–6 passengers", note: "Fare on WhatsApp." },
    { name: "Van", capacity: "6–10 passengers", note: "Fare on WhatsApp." },
  ],
  // 25 words or fewer each.
  faqs: [
    { q: "How far is Khobar from Bahrain?", a: "About **52 km** from Al Khobar to central Manama, roughly **45 minutes** of driving plus the causeway crossing." },
    { q: "How far is Khobar from Bahrain Airport?", a: "About **58 km** to Bahrain International Airport (BAH) in Muharraq: roughly **50 minutes** of driving plus the causeway." },
    { q: "How early should I leave Khobar for a flight from Bahrain?", a: "Allow about **2 hours** to the terminal on a quiet day, then add your airline's check-in time. Leave earlier on Thursday evenings." },
    { q: "How much is a taxi from Khobar to Bahrain?", a: "It depends on the car, your pickup and the date. **Get your fare on WhatsApp**; it is confirmed before you book." },
    { q: "Is the causeway toll included?", a: "**Yes.** Tolls, fuel and the car's border fees and insurance are part of the fare. Your driver pays at the plaza." },
    { q: "Can you collect me from an Aramco compound?", a: "**Yes**, at the gate. If your host has arranged a pass for the car, send the details and we drive to your door." },
    { q: "Do I need a visa for Bahrain?", a: "GCC citizens cross on their **ID**. Others need a **Bahrain eVisa** or visa on arrival, by nationality. Saudi residents also need an **exit/re-entry visa**." },
    { q: "Do I stay in the same car at the border?", a: "**Yes.** One car and driver from Khobar to your Bahrain address. You show your own documents at both passport posts." },
    { q: "Can I book the way back to Khobar?", a: "**Yes.** Our [Bahrain to Dammam taxi](/bahrain-to-dammam-taxi-service) drops off in Al Khobar too, or book both legs on WhatsApp." },
  ],
  relatedRoutes: [
    { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain to Khobar and Dammam Taxi" },
    { href: "/dammam-to-bahrain-taxi-service", label: "Dammam to Bahrain Taxi" },
    { href: "/dammam-airport-to-bahrain-taxi-service", label: "Dammam Airport to Bahrain Taxi" },
    { href: "/services/khobar", label: "Khobar Taxi Service" },
    { href: "/border-crossing", label: "All Border Crossing Routes" },
  ],
  ctaText: "Book Your Khobar to Bahrain Taxi",
  lastReviewed: "4 December 2026",
  landing: {
    airportsServed: [{ name: "Bahrain International Airport", iataCode: "BAH" }],
    order: [
      "highlights", "pickupAreas", "airport", "timingGuide", "destinations", "documents",
      "crossLinks", "faq", "returnRoutes", "finalCta",
    ],
    hero: {
      subheading: "A flight from Bahrain Airport, dinner in Manama or a weekend in Juffair: one private car from your Khobar or Dhahran door, with the causeway just down the road.",
      chips: [
        { icon: "clock", label: "24/7" },
        { icon: "plane", label: "Bahrain Airport drop-offs" },
        { icon: "languages", label: "English & Arabic drivers" },
        { icon: "banknote", label: "Cash, bank transfer or payment link" },
        { icon: "receipt", label: "Invoice issued" },
      ],
      priceBadge: "Fare confirmed before booking",
      facts: "~52 km to Manama · ~58 km to BAH · King Fahd Causeway",
      bookOnlineHref: "/book-online?from=Khobar&to=Bahrain&mode=transfers",
      image: {
        src: `${D2B_IMAGES}/dammam-khobar-pickup-taxi.webp`,
        srcSet: [
          { src: `${D2B_IMAGES}/dammam-khobar-pickup-taxi-768.webp`, width: 768 },
          { src: `${D2B_IMAGES}/dammam-khobar-pickup-taxi.webp`, width: 1200 },
        ],
        width: 1200,
        height: 900,
        alt: "Private taxi pickup on Al Khobar Corniche",
        title: "Khobar to Bahrain Taxi – Gulf Trip Service",
      },
    },
    form: {
      heading: "Online Booking for Khobar to Bahrain Taxi",
      headingStyle: "banner",
      subheading: "Your Khobar or Dhahran pickup, your Bahrain drop-off, and a flight time if you are flying. Your fare is confirmed on the next step.",
      maxPassengers: 10,
      footerNote: "Get your fare on WhatsApp or by email. Nothing is charged until you confirm.",
    },
    highlights: {
      heading: "Khobar to Bahrain Route at a Glance",
      intro: "From Al Khobar it is about **52 km** to Manama and **58 km** to Bahrain Airport. Driving takes **45–50 minutes**; the causeway crossing usually adds **45–75 minutes**.",
      items: [
        { icon: "mapPin", label: "To Manama", value: "~52 km" },
        { icon: "plane", label: "To Bahrain Airport", value: "~58 km", emphasis: true },
        { icon: "clock", label: "Driving time", value: "~45–50 min" },
        { icon: "landmark", label: "Causeway crossing", value: "Usually 45–75 min" },
        { icon: "shieldCheck", label: "Causeway toll", value: "Included" },
        { icon: "messageCircle", label: "Fare", value: "Get your fare on WhatsApp", emphasis: true },
      ],
      note: "Distances by road (OSRM routing, November 2026). The crossing is quick late at night and slow on weekend evenings.",
      link: { href: "/distance/bahrain-to-dammam", label: "Bahrain to Dammam and Khobar distance" },
    },
    prices: {
      heading: "Khobar to Bahrain Taxi Fare",
      intro: "Fares depend on the car, the pickup and the date and are confirmed on WhatsApp before you book.",
      currency: "SAR",
      confirmedOn: "4 December 2026",
      groups: [
        {
          heading: "Cars for this route",
          vehicles: [
            r2bVehicle("toyota-camry", "Toyota Camry", "Sedan", "1–4", "3", null),
            r2bVehicle("gmc-yukon", "GMC Yukon", "SUV", "1–6", "6", null),
            r2bVehicle("toyota-hiace", "Toyota Hiace", "Van", "6–10", "8+", null),
          ],
        },
      ],
      note: "Fare confirmed on WhatsApp before booking.",
    },
    pickupAreas: {
      eyebrow: "Your pickup",
      heading: "Where We Collect You in Al Khobar and Dhahran",
      intro: "Every Khobar district is close to the causeway; Dhahran adds about 13 km. Give us the street, compound or hotel when you book.",
      layout: "cards",
      items: [
        { name: "Al Khobar Corniche", detail: "Hotels, apartments and the waterfront along the Corniche and Prince Turki Street.", figures: ["~52 km to Manama", "~45 min driving"] },
        { name: "Al Rakah and Thuqbah", detail: "Homes, malls and offices in central and south Khobar, near the causeway approach.", figures: ["~52 km to Manama", "~45 min driving"] },
        { name: "Dhahran", detail: "KFUPM, the Doha district and the residential compounds north of Khobar.", figures: ["~65 km to Manama", "~55 min driving"] },
        { name: "Aramco and Dhahran compounds", detail: "Gated: the driver meets you at the gate unless your host has arranged a pass for the car.", figures: ["Pickup at the gate", "Send the gate name"] },
      ],
      note: "Distances by road to central Manama (OSRM routing, November 2026). Driving time excludes the causeway crossing.",
    },
    airport: {
      heading: "Khobar to Bahrain International Airport (BAH)",
      intro: "Bahrain Airport is in Muharraq, about 58 km from Al Khobar. The drive is short; the causeway is the part to plan for.",
      items: [
        { icon: "clock", title: "Plan about 2 hours", body: "Roughly 50 minutes of driving plus 45–75 minutes at the causeway on a normal day. Add your airline's check-in time on top." },
        { icon: "calendarCheck", title: "Thursday evenings", body: "The busiest time into Bahrain. For a flight that evening, leave Khobar well before the afternoon rush." },
        { icon: "plane", title: "Send your flight number", body: "We time the pickup from your departure, not a guess, and drop you at departures." },
        { icon: "luggage", title: "Bags and the right car", body: "A sedan takes about three cases, a GMC Yukon about six. Tell us your bags and we send the right car." },
      ],
      links: "Arriving at Dammam instead? See our [Dammam Airport to Bahrain taxi](/dammam-airport-to-bahrain-taxi-service). Landing in Bahrain? Our [Bahrain to Dammam taxi](/bahrain-to-dammam-taxi-service) collects you at BAH arrivals.",
      whatsappMessage: "Hi, I need a taxi from Khobar to Bahrain Airport (BAH).",
      ctaLabel: "Book a Khobar to Bahrain Airport taxi",
    },
    timingGuide: {
      eyebrow: "When to go",
      heading: "When to Leave Khobar for Bahrain",
      intro: "From Khobar the drive barely changes; the causeway queue does. Saudi Arabia and Bahrain share a Friday–Saturday weekend, so the queues follow it.",
      head: ["When", "Causeway", "Our advice"],
      rows: [
        { when: "Sunday to Wednesday, morning", level: "quiet", levelLabel: "Usually quiet", advice: "The easiest time to cross, and the safest for a morning flight from BAH." },
        { when: "Thursday afternoon and evening", level: "busiest", levelLabel: "Busiest outbound", advice: "Weekend traffic into Bahrain. Leave early in the afternoon or late in the evening." },
        { when: "Friday", level: "busy", levelLabel: "Busy", advice: "Steady both ways. Leave extra time if you have a flight." },
        { when: "Saturday evening", level: "busiest", levelLabel: "Busiest return", advice: "Everyone heads back to Saudi Arabia. Book your return for the morning if you can." },
        { when: "Late night", level: "quiet", levelLabel: "Usually quiet", advice: "Often the quickest crossing of the day; good for early flights." },
        { when: "Holidays and race weekends", level: "busiest", levelLabel: "Very busy", advice: "Eid, national days and the Bahrain Grand Prix weekend bring the longest queues. Book early." },
      ],
      note: "These are patterns, not timetables.",
    },
    destinations: {
      heading: "Where We Drop Off in Bahrain",
      intro: "Any address in Bahrain. These are the drop-offs Khobar passengers ask for most.",
      items: [
        { name: "Bahrain International Airport", blurb: "Departures in Muharraq, about 58 km from Al Khobar." },
        { name: "Manama", blurb: "Hotels, the Diplomatic Area and Bab Al Bahrain, about 52 km from Khobar.", href: "/destinations/manama" },
        { name: "Seef", blurb: "The mall district on the west side of Manama." },
        { name: "Juffair", blurb: "Apartments, hotels and restaurants south-east of Manama." },
        { name: "Bahrain International Circuit", blurb: "Sakhir, about 58 km from Al Khobar. On race weekends, leave early and book the return." },
        { name: "Amwaj Islands", blurb: "Beach clubs and lagoon cafés off Muharraq, near the airport.", href: "/destinations/amwaj-islands" },
      ],
      link: { href: "/destinations", label: "More Gulf destinations" },
    },
    documents: {
      heading: "Documents for the Causeway",
      intro: "Every passenger is checked at both posts. Keep these in the car, not in a suitcase.",
      items: [
        { title: "Exit/re-entry visa", detail: "Iqama holders need a valid exit/re-entry visa to leave Saudi Arabia and come back." },
        { title: "Passport and Iqama", detail: "Both in date. Bring the passport even if you usually travel on your Iqama." },
        { title: "Bahrain entry", detail: "Many nationalities can get a Bahrain eVisa online or a visa on arrival. Check yours before you go." },
        { title: "GCC citizens", detail: "Cross with your national ID card." },
      ],
      callout: "Entry rules change. Please verify with official authorities before travel.",
    },
    crossLinks: {
      heading: "Not Leaving from Khobar?",
      items: [
        { icon: "home", title: "From Dammam", body: "Central Dammam is about 75 km from Manama; sedans from Dammam start from 500 SAR.", href: "/dammam-to-bahrain-taxi-service", label: "Dammam to Bahrain taxi" },
        { icon: "plane", title: "Landing at Dammam Airport", body: "Straight from King Fahd International Airport to Bahrain, about 105 km.", href: "/dammam-airport-to-bahrain-taxi-service", label: "Dammam Airport to Bahrain taxi" },
        { icon: "route", title: "Further up the coast", body: "From Jubail it is about 160 km to Manama over the same causeway.", href: "/jubail-to-bahrain-taxi-service", label: "Jubail to Bahrain taxi" },
      ],
    },
    faqHeading: "Khobar to Bahrain Taxi: Your Questions Answered",
    returnTrip: { text: "Coming back to Khobar?", href: "/bahrain-to-dammam-taxi-service", label: "Taxi from Bahrain to Khobar and Dammam" },
    popularRoutes: {
      heading: "Other Popular Routes",
      items: [
        { href: "/dammam-to-bahrain-taxi-service", from: "Dammam", to: "Bahrain", tag: "Cross-border" },
        { href: "/riyadh-to-bahrain-taxi-service", from: "Riyadh", to: "Bahrain", tag: "Cross-border" },
        { href: "/dammam-airport-to-qatar-taxi-service", from: "Dammam Airport", to: "Qatar", tag: "Cross-border" },
        { href: "/dammam-to-kuwait-taxi-service", from: "Dammam", to: "Kuwait", tag: "Cross-border" },
        { href: "/saudi-arabia-to-bahrain-taxi-service", from: "Saudi Arabia", to: "Bahrain", tag: "Cross-border" },
        { href: "/dammam-to-riyadh-taxi-service", from: "Dammam", to: "Riyadh", tag: "Intercity" },
      ],
      servicesHeading: "Related services",
      services: [
        { href: "/services/khobar", label: "Taxi service in Al Khobar" },
        { href: "/car-with-driver-saudi-arabia", label: "Car with driver by the hour" },
        { href: "/blog/bahrain-weekend-trip-from-saudi-arabia", label: "A Bahrain weekend from Saudi Arabia" },
        { href: "/border-crossing", label: "All border crossings" },
      ],
    },
    finalCta: {
      heading: "Book Your Khobar to Bahrain Taxi",
      body: "Send your pickup, your Bahrain drop-off and any flight time. We reply with your fare before you book.",
    },
  },
};

/* ── UAE routes added Dec 2026 (pages: lib/uae/pagesB.ts) ───── */
export const riyadhToAbuDhabi = uaeRouteData(RIYADH_ABU_DHABI, { reverseSlug: "abu-dhabi-to-riyadh-taxi-service", fromSlug: "riyadh" });
export const abuDhabiToRiyadh = uaeRouteData(ABU_DHABI_RIYADH, { reverseSlug: "riyadh-to-abu-dhabi-taxi-service", toSlug: "riyadh" });
export const alAhsaToAbuDhabi = uaeRouteData(AL_AHSA_ABU_DHABI, { reverseSlug: "abu-dhabi-to-dammam-taxi-service", fromSlug: "al-ahsa" });
export const dohaToDubai = uaeRouteData(DOHA_DUBAI, { reverseSlug: "dubai-to-dammam-taxi-service" });
export const dohaToAbuDhabi = uaeRouteData(DOHA_ABU_DHABI, { reverseSlug: "abu-dhabi-to-dammam-taxi-service" });

export const allRoutes: RouteData[] = [
  dammamAirportToBahrain,
  dammamAirportToKhafji,
  dammamAirportToQatar,
  dammamAirportToRiyadh,
  bahrainToDammam,
  qatarToRiyadh,
  khafjiToKuwait,
  riyadhToBahrain,
  dammamToKuwait,
  kuwaitToDammam,
  kuwaitToRiyadh,
  qatarToDammam,
  dammamToAbuDhabi,
  dammamToDubai,
  dubaiToDammam,
  bahrainToRiyadh,
  riyadhToDubai,
  dubaiToRiyadh,
  jeddahToMakkah,
  makkahToMadinah,
  riyadhToDammam,
  // W7 P1 (docs/page-gap-analysis.md — reciprocals + new corridors)
  makkahToJeddah,
  madinahToMakkah,
  dammamToRiyadh,
  riyadhToDammamAirport,
  jeddahAirportToMadinah,
  riyadhToMakkah,
  riyadhToQatar,
  // W7 P1.5 (secondary GCC reciprocals)
  khafjiToDammamAirport,
  kuwaitToKhafji,
  riyadhToKuwait,
  abuDhabiToDammam,
  madinahToJeddahAirport,
  makkahToRiyadh,
  // Search Query Content Map, §D — the one new route page the query audit justified
  bahrainToJubail,
  // Phase A route pages (docs/seo/routes/new-routes-plan.md)
  jubailToBahrain,
  dammamToBahrain,
  // Dec 2026 GSC recovery, Phase 4B
  khobarToBahrain,
  // UAE brief, Dec 2026 (5 new pages)
  riyadhToAbuDhabi,
  abuDhabiToRiyadh,
  alAhsaToAbuDhabi,
  dohaToDubai,
  dohaToAbuDhabi,
];
