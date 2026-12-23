/**
 * Part B of the UAE brief (Dec 2026): five new route pages.
 *
 * Fares (owner brief, per car, one way):
 *   Riyadh → Abu Dhabi   Ertiga from 2,500 SAR · Yukon / Suburban from 3,700 SAR
 *   Abu Dhabi → Riyadh   same figures (owner confirmed, 21 Dec 2026)
 *   Al-Ahsa → Abu Dhabi  Ertiga 2,000 SAR · SUVs quote
 *   Doha → Dubai         Ertiga 2,200 SAR (owner, 21 Dec 2026; the brief's
 *                        table said 2,000) · SUVs quote
 *   Doha → Abu Dhabi     Ertiga 1,800 SAR · SUVs quote
 *
 * Distances: OSRM, city centre to city centre, 21 Dec 2026:
 *   Riyadh → Abu Dhabi 958 km (9.5 h), Abu Dhabi → Riyadh 954 km;
 *   Hofuf → Abu Dhabi 639 km (6.1 h); Doha → Dubai 695 km (6.6 h);
 *   Doha → Abu Dhabi 599 km (5.7 h); Doha → Abu Samra 95 km (the Qatar →
 *   Dammam page uses ~103 km to the posts, so "about 100 km" here);
 *   Salwa → Al Batha 136 km; Riyadh → Al Batha 602 km; Hofuf → Al Batha
 *   283 km; Al Ghuwaifat → Abu Dhabi 361 km, → Dubai 458 km.
 * Driving ranges are the router's time plus 5–15%, as on the existing
 * route pages; border time is never added as a figure.
 */

import { ABU_DHABI, DUBAI, PICKUPS, RIYADH } from "./places";
import type { UaePage } from "./types";

const OSRM = "OpenStreetMap routing (OSRM), city centre to city centre, 21 Dec 2026";

/* ── B1 Riyadh → Abu Dhabi ───────────────────────────────── */

export const RIYADH_ABU_DHABI: UaePage = {
  slug: "riyadh-to-abu-dhabi-taxi-service",
  path: "/riyadh-to-abu-dhabi-taxi-service",
  origin: "Riyadh",
  destination: "Abu Dhabi",
  route: "Riyadh to Abu Dhabi",
  title: "Riyadh to Abu Dhabi Taxi from 2,500 SAR | Car with Driver",
  meta: "Riyadh to Abu Dhabi by road, about 960 km via Al Batha–Al Ghuwaifat. Car with driver door to door: Ertiga from 2,500 SAR, Yukon or Suburban from 3,700 SAR.",
  h1: "Riyadh to Abu Dhabi Taxi & Car with Driver",
  keywords: ["riyadh to abu dhabi taxi", "car with driver from riyadh to abu dhabi", "riyadh to abu dhabi by road", "riyadh to abu dhabi distance", "rent a car with driver", "private transfer", "door to door"],
  ogImage: "/images/distance/abu-dhabi.webp",
  ogAlt: "Sheikh Zayed Grand Mosque in Abu Dhabi, the end of the drive from Riyadh",
  crumb: "Riyadh → Abu Dhabi",
  hero: {
    kind: "premiumDark",
    eyebrow: "Riyadh → Abu Dhabi · private transfer",
    sub: "Door-to-door private transfer from Riyadh to Abu Dhabi: one car and one driver for about 960 km.",
    images: [
      { src: "/images/distance/abu-dhabi.webp", set: [{ src: "/images/distance/abu-dhabi-800.webp", w: 800 }, { src: "/images/distance/abu-dhabi.webp", w: 1536 }], w: 1536, h: 1024, alt: "Sheikh Zayed Grand Mosque in Abu Dhabi reflected in its pools", pos: "50% 45%" },
    ],
    stats: [
      { label: "Distance", value: "~960 km" },
      { label: "Driving", value: "9.5–10.5 h + border" },
    ],
  },
  fares: { ertiga: { amount: 2500, from: true }, yukon: { amount: 3700, from: true }, suburban: { amount: 3700, from: true } },
  facts: {
    km: "~960 km",
    drive: "9.5–10.5 hours",
    plusBorder: "+ time at Al Batha and Al Ghuwaifat",
    checkpoints: [
      { name: "Riyadh", role: "Pickup", kind: "city" },
      { name: "Al Batha", role: "Saudi exit", kind: "border", leg: "~600 km" },
      { name: "Al Ghuwaifat", role: "UAE entry", kind: "border" },
      { name: "Abu Dhabi", role: "Drop-off", kind: "city", leg: "~360 km" },
    ],
    source: `${OSRM}: 958 km, 9.5 h`,
  },
  distanceTitle: "Riyadh to Abu Dhabi distance",
  distanceLead: "The longest part is the Saudi desert road to the border; the UAE side is about 360 km of motorway.",
  pickupKey: "riyadh",
  pickups: PICKUPS.riyadh,
  pickupNote: "Pickup at any Riyadh address, compound or hotel, or at arrivals at King Khalid International.",
  dest: ABU_DHABI,
  destVariant: "tabs",
  destTitle: "Abu Dhabi, sorted for your arrival",
  destLead: "Switch between the airport, sights and hotels. Tap a name to set it as your drop-off.",
  intro: {
    kicker: "Car with driver from Riyadh",
    title: "Rent a car with driver from Riyadh to Abu Dhabi",
    paras: [
      "This is a full day on the road, so the car matters. The **Suzuki Ertiga** is the budget choice **from 2,500 SAR per car**; the **GMC Yukon** and **Chevrolet Suburban** are the premium choice **from 3,700 SAR per car**, with more legroom and luggage space. Either way, it is one car and one driver from your door in Riyadh to your address in Abu Dhabi.",
      "The road runs south-east from the capital to the border at **Al Batha**, where the UAE post is **Al Ghuwaifat**, then along the E11 to the city. Landing at King Khalid International first? We collect you at arrivals; see our [Riyadh airport taxi](/riyadh-airport-taxi-service). For Dubai, book the [Riyadh to Dubai taxi](/riyadh-to-dubai-taxi-service), and come back with [Dubai to Riyadh](/dubai-to-riyadh-taxi-service).",
      "The return trip is our [Abu Dhabi to Riyadh](/abu-dhabi-to-riyadh-taxi-service) service. Compare the Dubai road on the [Riyadh to Dubai distance guide](/distance/riyadh-to-dubai), see every UAE route on [Saudi Arabia to UAE taxi](/saudi-arabia-to-uae-taxi-service), and plan the city with [Abu Dhabi transfers](/destinations/abu-dhabi).",
    ],
  },
  borderKind: "toUae",
  borderTitle: "Crossing at Al Batha and Al Ghuwaifat",
  borderLead: "Saudi exit at Al Batha, UAE entry at Al Ghuwaifat. Your driver stays with you through both. See also [border crossings](/border-crossing).",
  vehiclesTitle: "Budget friendly or premium service",
  vehiclesLead: "Starting fares per car, one way. The final fare is confirmed on WhatsApp before you travel.",
  faqTitle: "Riyadh to Abu Dhabi: short answers",
  faqs: [
    { q: "How much is a taxi from Riyadh to Abu Dhabi?", a: "From **2,500 SAR per car** in a Suzuki Ertiga, or from **3,700 SAR** in a GMC Yukon or Chevrolet Suburban." },
    { q: "How far is Riyadh to Abu Dhabi by road?", a: "About **960 km** via the Al Batha–Al Ghuwaifat border." },
    { q: "How long does the drive take?", a: "About **9.5–10.5 hours** of driving, plus border time." },
    { q: "Is the price per person?", a: "**No**, it is per car, one way." },
    { q: "Which border is used?", a: "**Al Batha** on the Saudi side and **Al Ghuwaifat** on the UAE side." },
    { q: "Can I go straight to Zayed International Airport?", a: "Yes, or to any hotel or address in Abu Dhabi." },
    { q: "Should I fly or drive from Riyadh to Abu Dhabi?", a: "Fly alone with light bags; **drive** as a family or group, or with lots of luggage." },
  ],
  related: [
    { href: "/abu-dhabi-to-riyadh-taxi-service", label: "Abu Dhabi to Riyadh", line: "The return trip" },
    { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai", line: "From 3,000 SAR per car" },
    { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam to Abu Dhabi", line: "Ertiga 2,200 SAR per car" },
    { href: "/al-ahsa-to-abu-dhabi-taxi-service", label: "Al-Ahsa to Abu Dhabi", line: "Ertiga 2,000 SAR per car" },
  ],
  final: { title: "Riyadh to Abu Dhabi from 2,500 SAR", text: "Budget Ertiga or premium Yukon / Suburban, one price per car. Send the date and addresses on WhatsApp." },
  order: [
    { k: "vehicles", v: "compare" },
    { k: "distance", v: "table" },
    { k: "intro" },
    { k: "destination" },
    { k: "border", v: "navy" },
    { k: "routeMap", v: "horizontal" },
    { k: "included", v: "split" },
    { k: "how", v: "vertical" },
    { k: "faq", v: "cards" },
    { k: "related" },
    { k: "guides" },
    { k: "final", v: "light" },
  ],
  schema: {
    name: "Riyadh to Abu Dhabi taxi",
    areaServed: ["Riyadh", "Abu Dhabi"],
    airports: [{ name: "King Khalid International Airport", iataCode: "RUH" }, { name: "Zayed International Airport", iataCode: "AUH" }],
  },
  updated: "21 December 2026",
};

/* ── B2 Abu Dhabi → Riyadh ───────────────────────────────── */

export const ABU_DHABI_RIYADH: UaePage = {
  slug: "abu-dhabi-to-riyadh-taxi-service",
  path: "/abu-dhabi-to-riyadh-taxi-service",
  origin: "Abu Dhabi",
  destination: "Riyadh",
  route: "Abu Dhabi to Riyadh",
  title: "Abu Dhabi to Riyadh Taxi from 2,500 SAR | Car with Driver",
  meta: "Abu Dhabi to Riyadh by road, about 960 km via Al Ghuwaifat–Al Batha. Car with driver door to door: Ertiga from 2,500 SAR, Yukon or Suburban from 3,700 SAR.",
  h1: "Abu Dhabi to Riyadh Taxi by Road",
  keywords: ["abu dhabi to riyadh taxi", "car with driver from abu dhabi to riyadh", "abu dhabi to riyadh by road", "abu dhabi to riyadh distance", "private transfer", "door to door"],
  ogImage: "/images/doha-to-riyadh/kingdom-centre-riyadh.webp",
  ogAlt: "Riyadh at dusk with the Kingdom Centre, the end of the drive from Abu Dhabi",
  crumb: "Abu Dhabi → Riyadh",
  hero: {
    kind: "sunrise",
    eyebrow: "Abu Dhabi → Riyadh",
    sub: "An early start, one private car and one driver, all the way to your door in Riyadh: about 960 km.",
    images: [
      { src: "/images/routes/uae/desert-sunrise-highway.webp", set: [{ src: "/images/routes/uae/desert-sunrise-highway-800.webp", w: 800 }, { src: "/images/routes/uae/desert-sunrise-highway.webp", w: 1600 }], w: 1600, h: 900, alt: "Sunrise over sand dunes with an empty desert highway, the road from Saudi Arabia to the UAE", pos: "50% 62%" },
    ],
    stats: [
      { label: "Distance", value: "~960 km" },
      { label: "Driving", value: "9.5–10.5 h + border" },
      { label: "Border", value: "Al Ghuwaifat → Al Batha" },
    ],
  },
  fares: { ertiga: { amount: 2500, from: true }, yukon: { amount: 3700, from: true }, suburban: { amount: 3700, from: true } },
  facts: {
    km: "~960 km",
    drive: "9.5–10.5 hours",
    plusBorder: "+ time at Al Ghuwaifat and Al Batha",
    checkpoints: [
      { name: "Abu Dhabi", role: "Pickup", kind: "city" },
      { name: "Al Ghuwaifat", role: "UAE exit", kind: "border", leg: "~360 km" },
      { name: "Al Batha", role: "Saudi entry", kind: "border" },
      { name: "Riyadh", role: "Drop-off", kind: "city", leg: "~600 km" },
    ],
    source: `${OSRM}: 954 km, 9.6 h`,
  },
  distanceTitle: "Abu Dhabi to Riyadh in numbers",
  distanceLead: "About 360 km of UAE motorway to the border, then roughly 600 km inland to the capital.",
  pickupKey: "abu-dhabi",
  pickups: PICKUPS["abu-dhabi"],
  pickupNote: "Pickup anywhere in Abu Dhabi, from Saadiyat and Yas to Khalifa City, or at Zayed International (AUH).",
  dest: RIYADH,
  destVariant: "timeline",
  destTitle: "Your first days in Riyadh",
  destLead: "From the airport to the sights and the hotels: tap any name to set it as your drop-off.",
  intro: {
    kicker: "From Abu Dhabi to Riyadh by road",
    title: "Abu Dhabi to Riyadh, door to door",
    paras: [
      "Going **from Abu Dhabi to Riyadh by road** is a long day, and it is easiest when someone else drives. Your driver collects you from home, a hotel on the Corniche or Yas, or **Zayed International (AUH)**, follows the E11 west through Al Dhafra to **Al Ghuwaifat**, enters Saudi Arabia at **Al Batha**, and continues inland to the capital.",
      "An early start puts the border in daylight. The **Suzuki Ertiga** is **from 2,500 SAR per car**, and the **GMC Yukon** or **Chevrolet Suburban** is **from 3,700 SAR per car**, one way. The outbound trip is our [Riyadh to Abu Dhabi taxi](/riyadh-to-abu-dhabi-taxi-service); from Dubai, the same idea is [Dubai to Riyadh](/dubai-to-riyadh-taxi-service), and its outbound twin is the [Riyadh to Dubai taxi](/riyadh-to-dubai-taxi-service).",
      "Catching a flight on arrival? We drop at any terminal of King Khalid International; for later airport runs see our [Riyadh airport taxi](/riyadh-airport-taxi-service). The Eastern Province is closer: [Abu Dhabi to Dammam](/abu-dhabi-to-dammam-taxi-service). All routes are on [Saudi Arabia to UAE taxi](/saudi-arabia-to-uae-taxi-service).",
    ],
  },
  borderKind: "toSaudi",
  borderTitle: "Out at Al Ghuwaifat, in at Al Batha",
  borderLead: "Both posts in one stop, in the same car. Our guide to every crossing: [border crossings](/border-crossing).",
  vehiclesTitle: "Cars for Abu Dhabi to Riyadh",
  vehiclesLead: "Starting fares per car, one way. The final fare is confirmed on WhatsApp before you travel.",
  faqTitle: "Abu Dhabi to Riyadh: FAQs",
  faqs: [
    { q: "How far is Abu Dhabi from Riyadh by road?", a: "About **960 km** via Al Ghuwaifat and Al Batha." },
    { q: "How long does it take?", a: "About **9.5–10.5 hours** of driving, plus border time." },
    { q: "How much is a taxi from Abu Dhabi to Riyadh?", a: "From **2,500 SAR per car** in a Suzuki Ertiga, or from **3,700 SAR** in a GMC Yukon or Chevrolet Suburban." },
    { q: "Do I need a Saudi visa?", a: "Yes, unless you are a GCC national or hold an Iqama; check the current rules." },
    { q: "Can I book a car with driver for a family?", a: "Yes; the Yukon and Suburban seat six, with room for luggage." },
    { q: "Where in Riyadh can you drop me?", a: "Any address, any hotel, or King Khalid International Airport." },
    { q: "Can we stop on the way?", a: "Yes; rest stops are planned, and extra stops can be agreed when you book." },
  ],
  related: [
    { href: "/riyadh-to-abu-dhabi-taxi-service", label: "Riyadh to Abu Dhabi", line: "From 2,500 SAR per car" },
    { href: "/dubai-to-riyadh-taxi-service", label: "Dubai to Riyadh", line: "From Dubai, about 1,000 km" },
    { href: "/abu-dhabi-to-dammam-taxi-service", label: "Abu Dhabi to Dammam", line: "To the Eastern Province" },
    { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai", line: "From 3,000 SAR per car" },
  ],
  final: { title: "Abu Dhabi to Riyadh from 2,500 SAR", text: "Budget Ertiga or premium Yukon / Suburban, one price per car. Send the pickup, the date and the car you want on WhatsApp." },
  order: [
    { k: "intro" },
    { k: "distance", v: "strip" },
    { k: "destination" },
    { k: "vehicles", v: "cards" },
    { k: "border", v: "steps" },
    { k: "routeMap", v: "vertical" },
    { k: "how", v: "row" },
    { k: "included", v: "ticks" },
    { k: "faq", v: "list" },
    { k: "related" },
    { k: "guides" },
    { k: "final", v: "navy" },
  ],
  schema: {
    name: "Abu Dhabi to Riyadh car with driver",
    areaServed: ["Abu Dhabi", "Riyadh"],
    airports: [{ name: "Zayed International Airport", iataCode: "AUH" }, { name: "King Khalid International Airport", iataCode: "RUH" }],
  },
  updated: "21 December 2026",
};

/* ── B3 Al-Ahsa → Abu Dhabi ──────────────────────────────── */

export const AL_AHSA_ABU_DHABI: UaePage = {
  slug: "al-ahsa-to-abu-dhabi-taxi-service",
  path: "/al-ahsa-to-abu-dhabi-taxi-service",
  origin: "Al-Ahsa",
  destination: "Abu Dhabi",
  route: "Al-Ahsa to Abu Dhabi",
  title: "Al-Ahsa to Abu Dhabi Taxi 2,000 SAR | Car with Driver",
  meta: "Al-Ahsa to Abu Dhabi by road: about 640 km from Hofuf via Al Batha and Al Ghuwaifat. Private car with driver door to door, Suzuki Ertiga 2,000 SAR per car.",
  h1: "Al-Ahsa to Abu Dhabi Taxi & Car with Driver",
  keywords: ["al-ahsa to abu dhabi taxi", "hofuf to abu dhabi", "car with driver from al-ahsa to abu dhabi", "al-ahsa to abu dhabi by road", "al-ahsa to abu dhabi distance", "private transfer", "door to door"],
  ogImage: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour.webp",
  ogAlt: "Private SUV among the palms of Al-Ahsa before the drive to Abu Dhabi",
  crumb: "Al-Ahsa → Abu Dhabi",
  hero: {
    kind: "oasisSplit",
    eyebrow: "Hofuf · Mubarraz → Abu Dhabi",
    sub: "From the oasis to the UAE capital: one private car from Hofuf or Mubarraz to your Abu Dhabi address, about 640 km.",
    images: [
      { src: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour.webp", set: [{ src: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour-480.webp", w: 480 }, { src: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour-800.webp", w: 800 }, { src: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour.webp", w: 861 }], w: 861, h: 941, alt: "Black SUV among date palms and mud-brick walls in Al-Ahsa at golden hour", pos: "50% 60%" },
      { src: "/images/routes/uae/abu-dhabi-corniche-dusk.webp", set: [{ src: "/images/routes/uae/abu-dhabi-corniche-dusk-800.webp", w: 800 }, { src: "/images/routes/uae/abu-dhabi-corniche-dusk.webp", w: 1600 }], w: 1600, h: 900, alt: "Abu Dhabi Corniche at dusk with palm trees and the city skyline across the water", pos: "70% 50%" },
    ],
    stats: [
      { label: "Distance", value: "~640 km" },
      { label: "Driving", value: "6.5–7.5 h + border" },
      { label: "Ertiga", value: "2,000 SAR" },
    ],
  },
  fares: { ertiga: { amount: 2000 }, yukon: null, suburban: null },
  facts: {
    km: "~640 km",
    drive: "6.5–7.5 hours",
    plusBorder: "+ time at Al Batha and Al Ghuwaifat",
    checkpoints: [
      { name: "Hofuf", role: "Pickup", kind: "city" },
      { name: "Al Batha", role: "Saudi exit", kind: "border", leg: "~285 km" },
      { name: "Al Ghuwaifat", role: "UAE entry", kind: "border" },
      { name: "Abu Dhabi", role: "Drop-off", kind: "city", leg: "~360 km" },
    ],
    source: `${OSRM}: Hofuf → Abu Dhabi 639 km, 6.1 h`,
  },
  distanceTitle: "Al-Ahsa to Abu Dhabi distance",
  distanceLead: "The shortest of our Saudi–UAE routes: Hofuf is under 300 km from the border.",
  pickupKey: "al-ahsa",
  pickups: PICKUPS["al-ahsa"],
  pickupNote: "Pickup in Hofuf, Mubarraz, the oasis villages or your hotel. Hotel names are for pickup reference only; we are not affiliated with them.",
  dest: ABU_DHABI,
  destVariant: "ledger",
  destTitle: "Abu Dhabi: airport, sights, hotels",
  destLead: "A quick reference for your arrival. Tap a name to make it your drop-off.",
  intro: {
    kicker: "Al-Ahsa to Abu Dhabi by road",
    title: "Car with driver from Al-Ahsa to Abu Dhabi",
    paras: [
      "Al-Ahsa sits closer to the UAE than Dammam or Riyadh, so the **Al-Ahsa to Abu Dhabi** drive is the shortest of our Saudi–UAE routes: about 640 km from Hofuf. Your driver collects you in Hofuf, Mubarraz or at your hotel, heads south-east to **Al Batha**, crosses at **Al Ghuwaifat**, and follows the E11 into Abu Dhabi.",
      "The **Suzuki Ertiga** is **2,000 SAR per car**, one way; ask on WhatsApp for the GMC Yukon or Chevrolet Suburban. Seeing the oasis before you leave? Our [Al-Ahsa taxi page](/services/al-ahsa) covers the sights and local trips.",
      "Coming from Qatar? The [Qatar to Dammam taxi](/qatar-to-dammam-taxi-service) can stop in Al-Ahsa on the way. Other routes into Abu Dhabi are [Dammam to Abu Dhabi](/dammam-to-abu-dhabi-taxi-service) and [Riyadh to Abu Dhabi](/riyadh-to-abu-dhabi-taxi-service); every Saudi–UAE route is on [Saudi Arabia to UAE taxi](/saudi-arabia-to-uae-taxi-service), and the city guide is [Abu Dhabi transfers](/destinations/abu-dhabi).",
    ],
  },
  borderKind: "toUae",
  borderTitle: "From Hofuf to the Al Batha border",
  borderLead: "Under 300 km to the Saudi post at Al Batha, then UAE entry at Al Ghuwaifat. More: [border crossings](/border-crossing).",
  vehiclesTitle: "Al-Ahsa to Abu Dhabi: the cars",
  vehiclesLead: "The Ertiga has a fixed fare per car; the SUVs are quoted on WhatsApp.",
  faqTitle: "Al-Ahsa to Abu Dhabi: FAQs",
  faqs: [
    { q: "How much is a taxi from Al-Ahsa to Abu Dhabi?", a: "**2,000 SAR per car** in a Suzuki Ertiga, one way; SUVs on request." },
    { q: "How far is Al-Ahsa from Abu Dhabi by road?", a: "About **640 km** from Hofuf via Al Batha and Al Ghuwaifat." },
    { q: "How long does the drive take?", a: "About **6.5–7.5 hours** of driving, plus border time." },
    { q: "Can you pick up in Mubarraz?", a: "Yes, anywhere in Hofuf, Mubarraz or the Al-Ahsa villages." },
    { q: "Do I need a UAE visa?", a: "Check whether each passenger gets a visa on arrival or needs one first." },
    { q: "Can you drop at Zayed International Airport?", a: "Yes, or at any hotel or home in Abu Dhabi." },
    { q: "Is this a shared ride?", a: "**No**; the car is private to your group." },
  ],
  related: [
    { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam to Abu Dhabi", line: "Ertiga 2,200 SAR per car" },
    { href: "/riyadh-to-abu-dhabi-taxi-service", label: "Riyadh to Abu Dhabi", line: "From 2,500 SAR per car" },
    { href: "/doha-to-abu-dhabi-taxi-service", label: "Doha to Abu Dhabi", line: "Ertiga 1,800 SAR per car" },
    { href: "/abu-dhabi-to-dammam-taxi-service", label: "Abu Dhabi to Dammam", line: "Back to the Eastern Province" },
  ],
  final: { title: "Al-Ahsa to Abu Dhabi for 2,000 SAR", text: "One Suzuki Ertiga with driver, one price for the car. Send your Hofuf or Mubarraz pickup and the date." },
  order: [
    { k: "pickups" },
    { k: "vehicles", v: "cards" },
    { k: "distance", v: "block" },
    { k: "destination" },
    { k: "intro" },
    { k: "border", v: "navy" },
    { k: "how", v: "vertical" },
    { k: "included", v: "split" },
    { k: "faq", v: "split" },
    { k: "related" },
    { k: "guides" },
    { k: "final", v: "gold" },
  ],
  schema: {
    name: "Al-Ahsa to Abu Dhabi taxi",
    areaServed: ["Al-Ahsa", "Hofuf", "Mubarraz", "Abu Dhabi"],
    airports: [{ name: "Zayed International Airport", iataCode: "AUH" }],
  },
  updated: "21 December 2026",
};

/* ── B4 Doha → Dubai ─────────────────────────────────────── */

const QATAR_UAE_NOTE = "Passengers need to be eligible to enter/transit Saudi Arabia. Check current visa rules before booking.";

export const DOHA_DUBAI: UaePage = {
  slug: "doha-to-dubai-taxi-service",
  path: "/doha-to-dubai-taxi-service",
  origin: "Doha",
  destination: "Dubai",
  route: "Doha to Dubai",
  title: "Doha to Dubai Taxi by Road 2,200 SAR | Car with Driver",
  meta: "Doha to Dubai by road through Saudi Arabia: about 700 km via Abu Samra, Salwa, Al Batha and Al Ghuwaifat. Car with driver, Ertiga 2,200 SAR per car.",
  h1: "Doha to Dubai Taxi by Road",
  keywords: ["doha to dubai taxi", "car with driver from doha to dubai", "doha to dubai by road", "doha to dubai distance", "qatar to dubai by road", "private transfer", "door to door"],
  ogImage: "/images/routes/uae/dammam-to-dubai-hero.webp",
  ogAlt: "Private SUV in Downtown Dubai, the end of the drive from Doha",
  crumb: "Doha → Dubai",
  hero: {
    kind: "journeyTimeline",
    eyebrow: "Qatar → Saudi Arabia → UAE",
    sub: "One private car from Doha to Dubai through four border posts, the same driver all the way.",
    images: [
      { src: "/images/routes/uae/doha-route-highway.webp", set: [{ src: "/images/routes/uae/doha-route-highway-800.webp", w: 800 }, { src: "/images/routes/uae/doha-route-highway.webp", w: 1600 }], w: 1600, h: 900, alt: "Highway leaving Doha toward the Saudi border, with West Bay towers in the distance", pos: "50% 50%" },
    ],
    stats: [
      { label: "Distance", value: "~700 km" },
      { label: "Driving", value: "7–8 h + borders" },
      { label: "Ertiga", value: "2,200 SAR" },
    ],
  },
  fares: { ertiga: { amount: 2200 }, yukon: null, suburban: null },
  facts: {
    km: "~700 km",
    drive: "7–8 hours",
    plusBorder: "+ time at two land borders (four posts)",
    checkpoints: [
      { name: "Doha", role: "Pickup", kind: "city" },
      { name: "Abu Samra", role: "Qatar exit", kind: "border", leg: "~100 km" },
      { name: "Salwa", role: "Saudi entry", kind: "border" },
      { name: "Al Batha", role: "Saudi exit", kind: "border", leg: "~135 km" },
      { name: "Al Ghuwaifat", role: "UAE entry", kind: "border" },
      { name: "Dubai", role: "Drop-off", kind: "city", leg: "~460 km" },
    ],
    source: `${OSRM}: 695 km, 6.6 h`,
  },
  distanceTitle: "Doha to Dubai distance by road",
  distanceLead: "About 700 km, of which only about 135 km is in Saudi Arabia, between Salwa and Al Batha.",
  pickupKey: "doha",
  pickups: PICKUPS.doha,
  pickupNote: "Pickup anywhere in Doha, The Pearl, Lusail or Al Wakrah, or at Hamad International (DOH).",
  dest: DUBAI,
  destVariant: "pins",
  destTitle: "Dubai, pinned",
  destLead: "Numbered on the map, listed beside it. Tap a name to make it your drop-off.",
  intro: {
    kicker: "Doha to Dubai by road",
    title: "Car with driver from Doha to Dubai",
    paras: [
      "There is no road from Qatar to the UAE that avoids Saudi Arabia: the **Doha to Dubai** drive leaves Qatar at **Abu Samra**, enters Saudi Arabia at **Salwa**, follows about 135 km of Saudi coast road to **Al Batha**, and enters the UAE at **Al Ghuwaifat**. With a private car you make all four stops in the same vehicle, with the same driver.",
      "The **Suzuki Ertiga** is **2,200 SAR per car**, one way; the GMC Yukon and Chevrolet Suburban are quoted on WhatsApp. Because the road transits Saudi Arabia, **every passenger needs to be eligible to enter or transit Saudi Arabia**: check the current visa rules before you book.",
      "Going to Abu Dhabi instead? The [Doha to Abu Dhabi taxi](/doha-to-abu-dhabi-taxi-service) is about 100 km shorter. Our routes from Qatar into Saudi Arabia are [Qatar to Riyadh](/qatar-to-riyadh-taxi-service) and [Qatar to Dammam](/qatar-to-dammam-taxi-service); for Qatar itself see [Doha transfers](/destinations/doha) and the [Doha travel guide](/blog/doha-travel-guide-from-riyadh). Dubai on arrival: [Dubai transfers](/destinations/dubai).",
    ],
  },
  borderKind: "qatarToUae",
  borderTitle: "Four posts between Doha and Dubai",
  borderLead: `${QATAR_UAE_NOTE} Our guide to every crossing: [border crossings](/border-crossing).`,
  vehiclesTitle: "Doha to Dubai cars and fares",
  vehiclesLead: "Per car, one way. The Ertiga has a fixed fare; SUVs are quoted on WhatsApp.",
  faqTitle: "Doha to Dubai by road: answers",
  faqs: [
    { q: "Can you drive from Doha to Dubai?", a: "**Yes**, through Saudi Arabia: Abu Samra, Salwa, Al Batha and Al Ghuwaifat." },
    { q: "How much is a taxi from Doha to Dubai?", a: "**2,200 SAR per car** in a Suzuki Ertiga, one way; SUVs are quoted on WhatsApp." },
    { q: "How far is Doha to Dubai by road?", a: "About **700 km**, of which about 135 km is in Saudi Arabia." },
    { q: "How long does it take?", a: "About **7–8 hours** of driving, plus time at two land borders." },
    { q: "Do I need a Saudi visa to drive from Doha to Dubai?", a: "Every passenger must be eligible to enter or transit Saudi Arabia; check the current rules before booking." },
    { q: "Do I change cars at the borders?", a: "**No**, one car and driver from Doha to Dubai." },
    { q: "Can you pick up at Hamad International Airport?", a: "Yes; send your flight number and we time the pickup." },
  ],
  related: [
    { href: "/doha-to-abu-dhabi-taxi-service", label: "Doha to Abu Dhabi", line: "Ertiga 1,800 SAR per car" },
    { href: "/qatar-to-riyadh-taxi-service", label: "Doha to Riyadh", line: "From 1,500 SAR per car" },
    { href: "/qatar-to-dammam-taxi-service", label: "Doha to Dammam", line: "Via Salwa, about 340 km" },
    { href: "/dammam-to-dubai-taxi-service", label: "Dammam to Dubai", line: "Saudi Arabia to Dubai, about 800 km" },
  ],
  final: { title: "Doha to Dubai for 2,200 SAR per car", text: "Send the pickup in Qatar, your Dubai address and the date. Check that every passenger can enter or transit Saudi Arabia first." },
  order: [
    { k: "border", v: "checkpoints" },
    { k: "intro" },
    { k: "vehicles", v: "rows" },
    { k: "destination" },
    { k: "distance", v: "table" },
    { k: "pickups" },
    { k: "how", v: "row" },
    { k: "included", v: "ticks" },
    { k: "faq", v: "cards" },
    { k: "related" },
    { k: "guides" },
    { k: "final", v: "navy" },
  ],
  schema: {
    name: "Doha to Dubai taxi by road",
    areaServed: ["Doha", "Dubai"],
    airports: [{ name: "Hamad International Airport", iataCode: "DOH" }, { name: "Dubai International Airport", iataCode: "DXB" }],
  },
  updated: "21 December 2026",
};

/* ── B5 Doha → Abu Dhabi ─────────────────────────────────── */

export const DOHA_ABU_DHABI: UaePage = {
  slug: "doha-to-abu-dhabi-taxi-service",
  path: "/doha-to-abu-dhabi-taxi-service",
  origin: "Doha",
  destination: "Abu Dhabi",
  route: "Doha to Abu Dhabi",
  title: "Doha to Abu Dhabi Taxi 1,800 SAR | Private Car by Road",
  meta: "Doha to Abu Dhabi by road through Saudi Arabia: about 600 km via Salwa and Al Batha–Al Ghuwaifat. Suzuki Ertiga with driver, 1,800 SAR per car.",
  h1: "Doha to Abu Dhabi Taxi",
  keywords: ["doha to abu dhabi taxi", "car with driver from doha to abu dhabi", "doha to abu dhabi by road", "doha to abu dhabi distance", "qatar to abu dhabi by road", "private transfer", "door to door"],
  ogImage: "/images/riyadh-to-doha/suzuki-ertiga-riyadh-to-doha.webp",
  ogAlt: "Suzuki Ertiga with driver for the Doha to Abu Dhabi trip",
  crumb: "Doha → Abu Dhabi",
  hero: {
    kind: "bigNumber",
    eyebrow: "Private car · door to door",
    sub: "1,800 SAR per car, not per person, from your Doha address to your Abu Dhabi address in a Suzuki Ertiga with driver.",
    images: [
      { src: "/images/routes/uae/suzuki-ertiga-cutout.webp", set: [{ src: "/images/routes/uae/suzuki-ertiga-cutout-240.webp", w: 240 }, { src: "/images/routes/uae/suzuki-ertiga-cutout.webp", w: 480 }], w: 480, h: 229, alt: "Suzuki Ertiga MPV, our budget-friendly car for family transfers", fit: "contain" },
    ],
    stats: [
      { label: "Distance", value: "~600 km" },
      { label: "Driving", value: "6–7 h + borders" },
      { label: "Seats", value: "Up to 6" },
    ],
  },
  fares: { ertiga: { amount: 1800 }, yukon: null, suburban: null },
  facts: {
    km: "~600 km",
    drive: "6–7 hours",
    plusBorder: "+ time at two land borders (four posts)",
    checkpoints: [
      { name: "Doha", role: "Pickup", kind: "city" },
      { name: "Abu Samra", role: "Qatar exit", kind: "border", leg: "~100 km" },
      { name: "Salwa", role: "Saudi entry", kind: "border" },
      { name: "Al Batha", role: "Saudi exit", kind: "border", leg: "~135 km" },
      { name: "Al Ghuwaifat", role: "UAE entry", kind: "border" },
      { name: "Abu Dhabi", role: "Drop-off", kind: "city", leg: "~360 km" },
    ],
    source: `${OSRM}: 599 km, 5.7 h`,
  },
  distanceTitle: "How far is Doha from Abu Dhabi?",
  distanceLead: "About 600 km by road. The UAE stretch, from Al Ghuwaifat to the city, is the longest part.",
  pickupKey: "doha",
  pickups: PICKUPS.doha,
  pickupNote: "Pickup anywhere in Doha, The Pearl, Lusail or Al Wakrah, or at Hamad International (DOH).",
  dest: ABU_DHABI,
  destVariant: "cards",
  destTitle: "What's waiting in Abu Dhabi",
  destLead: "The airport, the big sights and the hotels. Tap one to make it your drop-off.",
  intro: {
    kicker: "Doha to Abu Dhabi by road",
    title: "Two borders, one car, 1,800 SAR",
    paras: [
      "The **Doha to Abu Dhabi** drive is about 600 km and crosses two land borders. From Doha the car heads south to **Abu Samra**, enters Saudi Arabia at **Salwa**, follows the coast to **Al Batha**, and enters the UAE at **Al Ghuwaifat** for the last 360 km into Abu Dhabi.",
      "One fare covers the whole car: **1,800 SAR** in a **Suzuki Ertiga**, one way, whether two or six of you travel. For a premium SUV, ask on WhatsApp for a GMC Yukon or Chevrolet Suburban quote. **Passengers need to be eligible to enter or transit Saudi Arabia**: check the current visa rules before booking.",
      "Going to Dubai instead? See [Doha to Dubai](/doha-to-dubai-taxi-service). To Saudi cities: [Qatar to Riyadh](/qatar-to-riyadh-taxi-service) and [Qatar to Dammam](/qatar-to-dammam-taxi-service). Plan Qatar with the [Doha travel guide](/blog/doha-travel-guide-from-riyadh) and [Doha transfers](/destinations/doha), and Abu Dhabi with [Abu Dhabi transfers](/destinations/abu-dhabi).",
    ],
  },
  borderKind: "qatarToUae",
  borderTitle: "Abu Samra, Salwa, Al Batha, Al Ghuwaifat",
  borderLead: `${QATAR_UAE_NOTE} All our crossings: [border crossings](/border-crossing).`,
  vehiclesTitle: "1,800 SAR in the Ertiga, or go premium",
  vehiclesLead: "Per car, one way. Yukon and Suburban fares are quoted on WhatsApp.",
  faqTitle: "Doha to Abu Dhabi: FAQs",
  faqs: [
    { q: "How much is a taxi from Doha to Abu Dhabi?", a: "**1,800 SAR per car** in a Suzuki Ertiga, one way; SUVs on request." },
    { q: "How far is Doha from Abu Dhabi by road?", a: "About **600 km** via Salwa and the Al Batha–Al Ghuwaifat border." },
    { q: "How long does the drive take?", a: "About **6–7 hours** of driving, plus time at two land borders." },
    { q: "Which borders do we cross?", a: "**Abu Samra** and **Salwa** (Qatar–Saudi), then **Al Batha** and **Al Ghuwaifat** (Saudi–UAE)." },
    { q: "Do I need a Saudi visa to drive from Doha to Abu Dhabi?", a: "Passengers must be eligible to enter or transit Saudi Arabia; check the current rules." },
    { q: "Is 1,800 SAR per person?", a: "**No**, it is the price for the whole car." },
    { q: "Can you drop at Zayed International Airport?", a: "Yes, or at any hotel or home in Abu Dhabi." },
  ],
  related: [
    { href: "/doha-to-dubai-taxi-service", label: "Doha to Dubai", line: "Ertiga 2,200 SAR per car" },
    { href: "/qatar-to-riyadh-taxi-service", label: "Doha to Riyadh", line: "From 1,500 SAR per car" },
    { href: "/qatar-to-dammam-taxi-service", label: "Doha to Dammam", line: "Via Salwa" },
    { href: "/al-ahsa-to-abu-dhabi-taxi-service", label: "Al-Ahsa to Abu Dhabi", line: "Ertiga 2,000 SAR per car" },
  ],
  final: { title: "Doha to Abu Dhabi: 1,800 SAR per car", text: "Book the Ertiga with driver on WhatsApp. Check each passenger can enter or transit Saudi Arabia before you travel." },
  order: [
    { k: "vehicles", v: "compare" },
    { k: "intro" },
    { k: "border", v: "checkpoints" },
    { k: "distance", v: "strip" },
    { k: "destination" },
    { k: "routeMap", v: "horizontal" },
    { k: "how", v: "vertical" },
    { k: "included", v: "split" },
    { k: "faq", v: "list" },
    { k: "pickups" },
    { k: "related" },
    { k: "guides" },
    { k: "final", v: "light" },
  ],
  schema: {
    name: "Doha to Abu Dhabi taxi by road",
    areaServed: ["Doha", "Abu Dhabi"],
    airports: [{ name: "Hamad International Airport", iataCode: "DOH" }, { name: "Zayed International Airport", iataCode: "AUH" }],
  },
  updated: "21 December 2026",
};

export { QATAR_UAE_NOTE };
