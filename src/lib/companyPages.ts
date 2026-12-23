import type { Crumb } from "@/components/Breadcrumbs";

/**
 * Copy for the Company pages (About, Testimonials, Gallery, Contact), Dec
 * 2026. English here, Arabic in lib/ar/companyPagesAr.ts with the same
 * shape. Owner rules (15 Dec 2026): the story starts in Riyadh and Riyadh
 * is the hub; no street address; nothing that presents the company as
 * licensed; no invented dates, numbers or claims.
 *
 * Links are written as English paths; the components send Arabic readers
 * to the /ar twin where one exists (localizedPath in lib/bilingualPages).
 */

export type Lang = "en" | "ar";
type Meta = { title: string; description: string };
type Card = { title: string; text: string; href?: string };

export interface AboutContent {
  meta: Meta & { ogAlt: string };
  path: string;
  crumbs: Crumb[];
  hero: {
    badge: string; h1: [string, string, string]; sub: string; stats: [string, string, string, string];
    alt: string; caption: string; wa: string; journey: string;
  };
  waText: string;
  note: {
    kicker: string; title: string; lead: string; paras: string[]; name: string; role: string;
    photoAlt: string; linkedin: string; newTab: string;
  };
  journey: {
    kicker: string; title: string; lede: string; mapLabel: string; step: string; hub: string;
    steps: { tag: string; title: string; text: string; link: { href: string; label: string } }[];
    now: { tag: string; title: string; text: string; links: { href: string; label: string }[] };
    note: string;
  };
  today: { kicker: string; title: string; lede: string; more: string; services: (Card & { href: string; img: string })[] };
  promise: { kicker: string; title: string; items: Card[] };
  final: { title: string; text: string; wa: string; fleet: string };
}

export interface TestimonialsContent {
  meta: Meta & { ogAlt: string };
  path: string;
  crumbs: Crumb[];
  hero: { badge: string; h1: [string, string, string]; sub: string; stats: [string, string, string]; alt: string; read: string; leave: string };
  featuredAria: string;
  all: { kicker: string; title: string; lede: string };
  source: string;
  view: string;
  viewLabel: (name: string) => string;
  rated: (n: number) => string;
  newTab: string;
  countries: Record<"QA" | "SA" | "DK" | "GB" | "SE", string>;
  months: string[];
  dateFmt: (d: number, month: string, y: number) => string;
  routes: Record<"riyadh-doha" | "doha-riyadh" | "cross-border", { text: string; href?: string }>;
  rules: { kicker: string; title: string; items: string[] };
  leave: { aria: string; kicker: string; title: string; text: string; tp: [string, string]; wa: [string, string] };
  final: { title: string; text: string; wa: string; fleet: string };
  waFeedback: string;
  waBook: string;
}

export interface GalleryContent {
  meta: Meta & { ogAlt: string };
  path: string;
  crumbs: Crumb[];
  hero: { badge: string; h1: [string, string, string]; sub: string; stats: [string, string, string]; alt: string; caption: string; browse: string; ask: string };
  waText: string;
  albums: { kicker: string; title: string; nav: string };
  photos: (n: number) => string;
  albumOf: (i: number, n: number) => string;
  more: { kicker: string; title: string; cards: Card[] };
  final: { title: string; text: string; wa: string; fleet: string };
  grid: { open: string; real: string; close: string; prev: string; next: string; dialog: (album: string) => string };
}

export interface ContactContent {
  meta: Meta;
  path: string;
  crumbs: Crumb[];
  hero: { badge: string; h1: [string, string]; sub: string; stats: [string, string, string]; alt: string; chat: string; send: string };
  waText: string;
  channelsAria: string;
  wa: { live: string; title: string; text: string; btn: string };
  email: { title: string; text: string; btn: string };
  where: { title: string; text: string; countries: string[]; instagram: string; facebook: string };
  guide: { kicker: string; title: string; text: string; items: [string, string][]; hours: [string, string]; langs: [string, string] };
  quick: { kicker: string; title: string; cards: Card[] };
  final: { title: string; text: string; book: string; bookWa: string; pay: string };
}


export const COMPANY_NEW_TAB = { en: "(opens in a new tab)", ar: "(تفتح في نافذة جديدة)" } as const;

/* ─────────────────────────────── About ─────────────────────────────── */

export const ABOUT_EN: AboutContent = {
  meta: {
    title: "About Us | From Riyadh Across the GCC",
    description: "Gulf Trip Service started in Riyadh, then opened routes to Doha, Kuwait and Dubai. Today: private cars with drivers across the GCC and Saudi intercity.",
    ogAlt: "Kingdom Centre in Riyadh, our hub",
  },
  path: "/about-us",
  crumbs: [{ name: "Home", path: "/" }, { name: "About Us", path: "/about-us" }],
  hero: {
    badge: "Riyadh hub · Across the GCC",
    h1: ["From Riyadh to the ", "whole Gulf", ", one trip at a time"],
    sub: "We are Gulf Trip Service: private cars with drivers across Saudi Arabia and the GCC. Riyadh is our hub, and every route we added came from travellers asking us to take them a little further.",
    stats: ["Years on the road", "GCC countries", "Cities served", "On WhatsApp"],
    alt: "Kingdom Centre tower on the Riyadh skyline at dusk",
    caption: "Riyadh: our hub",
    wa: "Talk to us on WhatsApp",
    journey: "See how we grew",
  },
  waText: "Hi Gulf Trip Service, I read your About page and would like to plan a trip.",
  note: {
    kicker: "A note from our CEO",
    title: "Travel should feel easy, even across borders",
    lead: "When we started in Riyadh, the idea was simple: before your trip begins, you should know who is driving, which car is coming and what it will cost.",
    paras: [
      "Then our passengers started asking for more. Could we drive them to Doha? To Kuwait? To Dubai? We said yes, one route at a time, and today we cover the whole GCC and the long roads between Saudi cities.",
      "We have grown, but the way we work has not changed: one car, one driver, a price agreed first, and a real person answering your WhatsApp. If something on your trip isn't right, tell us. We read every message.",
    ],
    name: "Umber Fakhar",
    role: "CEO, Gulf Trip Service",
    photoAlt: "Umber Fakhar, CEO of Gulf Trip Service",
    linkedin: "LinkedIn",
    newTab: COMPANY_NEW_TAB.en,
  },
  journey: {
    kicker: "How we grew",
    title: "From one city to the whole GCC",
    lede: "Every new route started with a traveller asking “can you take us there?” Here is the road so far.",
    mapLabel: "Map of how Gulf Trip Service grew: 1 Riyadh, 2 Riyadh to Doha, 3 Riyadh to Kuwait, 4 Riyadh to Dubai, 5 the rest of the GCC and Saudi intercity routes. The same steps are listed beside the map.",
    step: "Step",
    hub: "RIYADH",
    steps: [
      { tag: "Where it started", title: "Riyadh", text: "Gulf Trip Service began in Riyadh: private rides with a driver you could rely on, booked with one message. Riyadh is still our hub.", link: { href: "/services/riyadh", label: "Car with driver in Riyadh" } },
      { tag: "First border", title: "Riyadh → Doha, Qatar", text: "Our first cross-border route. Travellers wanted to stay in one car from their door in Riyadh to their hotel in Doha, so we started doing exactly that.", link: { href: "/riyadh-to-qatar-taxi-service", label: "Riyadh to Doha" } },
      { tag: "Then north", title: "Riyadh → Kuwait", text: "Next came Kuwait: the long drive north along the coast and through Al Khafji, door to door.", link: { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait" } },
      { tag: "Then east", title: "Riyadh → Dubai", text: "Then the UAE: Abu Dhabi and Dubai, through the Al Batha crossing.", link: { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai" } },
    ],
    now: {
      tag: "Today",
      title: "All over the GCC, and city to city in Saudi Arabia",
      text: "Bahrain, Qatar, the UAE and Kuwait from Riyadh, Dammam and Al Khobar, plus the long intercity roads: Riyadh, Dammam, Jeddah, Makkah, Madinah and more.",
      links: [
        { href: "/riyadh-to-bahrain-taxi-service", label: "Riyadh → Bahrain" },
        { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain → Dammam" },
        { href: "/dammam-to-dubai-taxi-service", label: "Dammam → Dubai" },
        { href: "/kuwait-to-dammam-taxi-service", label: "Kuwait → Dammam" },
        { href: "/riyadh-to-makkah-taxi-service", label: "Riyadh → Makkah" },
        { href: "/makkah-to-madinah-taxi-service", label: "Makkah → Madinah" },
        { href: "/dammam-to-riyadh-taxi-service", label: "Dammam → Riyadh" },
      ],
    },
    note: "Distances and times are approximate and depend on traffic and border queues.",
  },
  today: {
    kicker: "What we do today",
    title: "Private cars with drivers, wherever you are going",
    lede: "From a short airport run to a two-country road trip.",
    more: "Learn more",
    services: [
      { href: "/border-crossing", img: "/hero-slider/gulf-cross-border-chauffeur-service.webp", title: "Cross-border trips", text: "Saudi Arabia to Bahrain, Qatar, the UAE and Kuwait, and back. One car and one driver for the whole trip." },
      { href: "/routes", img: "/images/home/routes/riyadh-to-kuwait-route-600.webp", title: "City to city in Saudi Arabia", text: "Riyadh, Dammam, Jeddah, Makkah, Madinah and more, door to door." },
      { href: "/airport-transfers", img: "/images/home/routes/riyadh-airport-taxi-600.webp", title: "Airport transfers", text: "Pickups and drop-offs at Riyadh, Dammam, Jeddah, Madinah and other airports." },
      { href: "/umrah-taxi-services", img: "/images/home/routes/makkah-to-madinah-route-600.webp", title: "Umrah and Ziyarat", text: "Makkah, Madinah, Jeddah and Taif for pilgrims and families." },
      { href: "/our-services", img: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp", title: "Car with driver by the hour or day", text: "Meetings, shopping, sightseeing or family visits, in your city." },
      { href: "/corporate-transportation-services", img: "/images/fleet/chevrolet-tahoe-gmc-yukon-lineup-800.webp", title: "Business and groups", text: "Company travel, events and groups, from sedans to vans and buses." },
    ],
  },
  promise: {
    kicker: "How every trip works",
    title: "What you can count on",
    items: [
      { title: "Price agreed first", text: "You know the fare before the trip starts. No meter, no surprises at the end." },
      { title: "Door to door", text: "One car and one driver from your pickup to your drop-off, across the border too." },
      { title: "A real person on WhatsApp", text: "Book, change or ask anything by message. Any time, day or night." },
      { title: "The right car", text: "Sedans, family cars, SUVs, vans and buses, matched to your group and luggage." },
      { title: "We know the crossings", text: "King Fahd Causeway, Salwa, Al Batha and Al Khafji: we plan the trip around them." },
      { title: "Your language", text: "Arabic, English, Urdu and Hindi." },
    ],
  },
  final: {
    title: "Where would you like to go?",
    text: "Tell us your route, date and number of passengers. We'll reply on WhatsApp with the car and the price.",
    wa: "Plan my trip on WhatsApp",
    fleet: "See our fleet",
  },
};

/* ──────────────────────────── Testimonials ─────────────────────────── */

export const TESTIMONIALS_EN: TestimonialsContent = {
  meta: {
    title: "Customer Reviews from Trustpilot",
    description: "Read real reviews from travellers who booked Gulf Trip Service for Riyadh–Doha and other GCC trips, copied word for word from Trustpilot. Leave yours too.",
    ogAlt: "A Gulf Trip Service driver helping a passenger with luggage",
  },
  path: "/testimonials",
  crumbs: [{ name: "Home", path: "/" }, { name: "Testimonials", path: "/testimonials" }],
  hero: {
    badge: "Real reviews · Trustpilot",
    h1: ["What our ", "travellers", " say"],
    sub: "Every review here was written by a customer on Trustpilot and is copied word for word. We don't pick, edit or translate them.",
    stats: ["Trustpilot reviews", "Every review so far", "Countries"],
    alt: "A driver in a suit loading a passenger's suitcase into a black SUV at a hotel entrance",
    read: "Read them on Trustpilot",
    leave: "Leave a review",
  },
  featuredAria: "Featured review",
  all: { kicker: "All reviews", title: "In their own words", lede: "Newest first. Each one links to the original on Trustpilot." },
  source: "Unprompted review · Trustpilot",
  view: "View on Trustpilot",
  viewLabel: (name) => `View on Trustpilot: review by ${name} (opens in a new tab)`,
  rated: (n) => `Rated ${n} out of 5`,
  newTab: COMPANY_NEW_TAB.en,
  countries: { QA: "Qatar", SA: "Saudi Arabia", DK: "Denmark", GB: "United Kingdom", SE: "Sweden" },
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  dateFmt: (d, m, y) => `${m} ${d}, ${y}`,
  routes: {
    "riyadh-doha": { text: "Riyadh → Doha", href: "/riyadh-to-qatar-taxi-service" },
    "doha-riyadh": { text: "Doha → Riyadh", href: "/qatar-to-riyadh-taxi-service" },
    "cross-border": { text: "Cross-border trip" },
  },
  rules: {
    kicker: "Our review rules",
    title: "How we show reviews",
    items: [
      "Only reviews customers posted publicly on Trustpilot.",
      "Copied exactly as written, spelling included. Nothing shortened or reworded.",
      "Every review is shown, and new ones are added, good or bad.",
      "Each card links to the original, so you can check it yourself.",
    ],
  },
  leave: {
    aria: "Reviews: how we show them and how to leave one",
    kicker: "Travelled with us?",
    title: "Tell other travellers how it went",
    text: "A few lines help someone else plan their trip, and they help us get better.",
    tp: ["Write a review on Trustpilot", "Public, and shown on this page"],
    wa: ["Send us private feedback", "On WhatsApp, straight to our team"],
  },
  final: {
    title: "Plan your trip with us",
    text: "Tell us your route, date and number of passengers. We'll reply on WhatsApp with the car and the price.",
    wa: "Book on WhatsApp",
    fleet: "See our fleet",
  },
  waFeedback: "Hi, I travelled with Gulf Trip Service and would like to share some feedback.",
  waBook: "Hi Gulf Trip Service, I'd like to book a trip.",
};

/* ────────────────────────────── Gallery ────────────────────────────── */

export const GALLERY_EN: GalleryContent = {
  meta: {
    title: "Gallery: Our Cars, Routes and Cities",
    description: "Photos of our cars, the GCC border crossings and the cities we drive to: Riyadh, Doha, Dubai, Kuwait, Bahrain, Makkah, Madinah and more.",
    ogAlt: "Chevrolet Tahoe and GMC Yukon SUVs from the Gulf Trip Service fleet",
  },
  path: "/our-gallery",
  crumbs: [{ name: "Home", path: "/" }, { name: "Gallery", path: "/our-gallery" }],
  hero: {
    badge: "Gallery",
    h1: ["Our cars, our roads, ", "your destinations", ""],
    sub: "A look at the cars we drive and the places we take people: across the GCC borders, between Saudi cities and to Makkah and Madinah. Tap any photo to see it bigger.",
    stats: ["Photos", "Real photos of our cars", "Albums"],
    alt: "Chevrolet Tahoe and GMC Yukon SUVs from our fleet parked in a row",
    caption: "Real photo · Our SUVs",
    browse: "Browse the albums",
    ask: "Ask for car photos",
  },
  waText: "Hi, could you send me photos of the car for my trip?",
  albums: { kicker: "Albums", title: "Pick an album", nav: "Gallery albums" },
  photos: (n) => `${n} photos`,
  albumOf: (i, n) => `Album ${i} of ${n}`,
  more: {
    kicker: "Keep exploring",
    title: "More to see",
    cards: [
      { href: "/fleet", title: "The full fleet", text: "Every car class with seats, luggage and photos." },
      { href: "/routes", title: "All routes", text: "Cross-border and city-to-city trips with distances and times." },
      { href: "/blog", title: "Travel blog", text: "Guides to the cities and borders in these photos." },
    ],
  },
  final: {
    title: "Want to see your car before you book?",
    text: "Message us your route and date. We'll send you photos of the car and the price on WhatsApp.",
    wa: "Ask on WhatsApp",
    fleet: "See the fleet",
  },
  grid: {
    open: "Open larger photo:",
    real: "Real photo",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    dialog: (album) => `${album} photos`,
  },
};

/* ────────────────────────────── Contact ────────────────────────────── */

export const CONTACT_EN: ContactContent = {
  meta: {
    title: "Contact Us on WhatsApp or Email",
    description: "Message Gulf Trip Service on WhatsApp 24/7, or use email or the form. Send your route, date and passengers and we'll reply with the car and price.",
  },
  path: "/contact-us",
  crumbs: [{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact-us" }],
  hero: {
    badge: "Contact",
    h1: ["Talk to us. ", "We're on WhatsApp."],
    sub: "Ask about a route, get a price or change a booking. Send us a message any time; a real person reads it and replies.",
    stats: ["On WhatsApp", "Languages", "GCC countries"],
    alt: "A black Gulf Trip Service sedan parked on a waterfront with a city skyline behind it",
    chat: "Chat on WhatsApp",
    send: "Send a message",
  },
  waText: "Hi Gulf Trip Service, I'd like to ask about a trip.",
  channelsAria: "Ways to reach us",
  wa: {
    live: "Fastest reply",
    title: "WhatsApp",
    text: "Bookings, prices, changes and questions. Messages only, 24/7. Send your route and date and we'll reply with the car and price.",
    btn: "Start a chat",
  },
  email: { title: "Email", text: "For company bookings, invoices and longer requests.", btn: "Send an email" },
  where: {
    title: "Where we drive",
    text: "Riyadh is our hub. From here we drive across Saudi Arabia and the GCC.",
    countries: ["Saudi Arabia", "Bahrain", "Qatar", "UAE", "Kuwait"],
    instagram: "Instagram",
    facebook: "Facebook",
  },
  guide: {
    kicker: "Get the right answer first time",
    title: "What to tell us",
    text: "Include these and we can usually reply with the car and the price straight away.",
    items: [
      ["From and to", "Hotel, address or airport, for both ends."],
      ["Date and time", "And your flight number for an airport pickup."],
      ["Passengers and bags", "How many people, suitcases and child seats."],
      ["One way or return", "And any stops on the way."],
    ],
    hours: ["Hours", "24/7, every day"],
    langs: ["Languages", "Arabic, English, Urdu, Hindi"],
  },
  quick: {
    kicker: "Quick answers",
    title: "You might find it here first",
    cards: [
      { href: "/prices", title: "Prices", text: "Fares for our main routes." },
      { href: "/book-online", title: "Book online", text: "Send a booking request in a few steps." },
      { href: "/fleet", title: "Our fleet", text: "Which car fits your group and luggage." },
      { href: "/faqs", title: "FAQs", text: "Borders, payment, waiting time and more." },
    ],
  },
  final: {
    title: "Already know your trip?",
    text: "Send the route and date on WhatsApp, or pay for a confirmed booking online.",
    book: "Book on WhatsApp",
    bookWa: "Hi Gulf Trip Service, I'd like to book a trip.",
    pay: "Pay online",
  },
};
