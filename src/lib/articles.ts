/**
 * Blog posts and travel guides: the shared types for ArticlePage, plus one
 * registry of every live post. The registry feeds the /blog and /guides
 * indexes, the "Related guides" cards at the end of each post, and the
 * related-reading list on posts still rendered by BlogPost.
 *
 * Plan and query map: docs/seo/content/content-audit.md (20 Nov 2026).
 */

/* ───────────────────────── Topics ───────────────────────── */

export type ArticleTopic = "bahrain" | "family" | "airports" | "umrah" | "driver" | "destinations" | "events";

export type ArticleIcon =
  | "car" | "users" | "plane" | "flag" | "map" | "clock" | "route" | "shield" | "sun"
  | "mountain" | "waves" | "moon" | "luggage" | "baby" | "briefcase" | "train" | "bus"
  | "star" | "check" | "calendar" | "info" | "building" | "wallet" | "hotel"
  // Travel guides (blog batch 1, Nov 2026)
  | "landmark" | "pin" | "shirt" | "footprints" | "phone" | "shopping" | "utensils" | "camera"
  // Event guides (blog batch 2, Dec 2026)
  | "ticket" | "trophy" | "laptop" | "tent" | "traffic" | "document" | "party";

export const TOPICS: Record<ArticleTopic, { label: string; blurb: string; icon: ArticleIcon }> = {
  bahrain: { label: "Bahrain & cross-border", blurb: "The King Fahd Causeway, commuting, and the land borders to Kuwait, Qatar and the UAE.", icon: "flag" },
  family: { label: "Family trips", blurb: "Where to go with children and grandparents, and how to move between cities.", icon: "users" },
  airports: { label: "Airports", blurb: "Terminals, pickup points and late arrivals at Riyadh, Jeddah and regional airports.", icon: "plane" },
  umrah: { label: "Umrah & Hajj", blurb: "Planning the trip and moving between Jeddah, Makkah and Madinah.", icon: "moon" },
  driver: { label: "Car with driver", blurb: "Rental, taxi or a car with a driver, business travel and long road trips.", icon: "car" },
  destinations: { label: "Riyadh, Jeddah & beyond", blurb: "City guides, the Red Sea coast and AlUla.", icon: "map" },
  events: { label: "Events", blurb: "What's on in Saudi Arabia and the UAE this season, and how to get there by road.", icon: "calendar" },
};

export const TOPIC_ORDER: ArticleTopic[] = ["events", "bahrain", "family", "airports", "umrah", "driver", "destinations"];

/* ───────────────────────── Registry ───────────────────────── */

export interface ArticleImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Pre-sized WebP files (blog batch 2): rendered as a plain <img> with
   * this srcset instead of next/image, e.g. "/a-600.webp 600w, /a.webp 1200w". */
  srcSet?: string;
  sizes?: string;
}

export interface ArticleSummary {
  path: string;
  kind: "blog" | "guide";
  topic: ArticleTopic;
  /** Card title: short, matches the H1's meaning. */
  title: string;
  excerpt: string;
  /** ISO date of the last real content update. */
  updated?: string;
  cover?: ArticleImage;
  /** Shown first on its index. */
  featured?: boolean;
  /** Short category pill on cards, e.g. "Madinah Guide". */
  tag?: string;
  /** Reading time in minutes, when known. */
  minutes?: number;
}

const CAUSEWAY_D2B: ArticleImage = {
  src: "/images/routes/dammam-to-bahrain/dammam-to-bahrain-taxi-king-fahd-causeway-1280.webp",
  alt: "Private car on the King Fahd Causeway between Saudi Arabia and Bahrain",
  width: 1280,
  height: 720,
};
const CAUSEWAY_BORDER: ArticleImage = {
  src: "/images/king-fahd-causeway-saudi-bahrain-border-crossing.webp",
  alt: "The King Fahd Causeway border crossing between Bahrain and Saudi Arabia",
  width: 1000,
  height: 713,
};
const CHAUFFEUR_LUGGAGE: ArticleImage = {
  src: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp",
  alt: "Driver loading luggage into a private car in Saudi Arabia",
  width: 1600,
  height: 900,
};
const KUWAIT_ROAD: ArticleImage = {
  src: "/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-1280.webp",
  alt: "Private car on the road from Saudi Arabia to Kuwait",
  width: 1280,
  height: 720,
};

export const COVERS = { CAUSEWAY_D2B, CAUSEWAY_BORDER, CHAUFFEUR_LUGGAGE, KUWAIT_ROAD };

export const ARTICLES: ArticleSummary[] = [
  // Events (blog batch 2, Dec 2026): evergreen URLs, refreshed each season.
  { path: "/blog/upcoming-events-in-uae", kind: "blog", topic: "events", featured: true, updated: "2026-12-21", tag: "Events Guide", minutes: 6,
    title: "UAE events in December 2026 & January 2027",
    excerpt: "The Abu Dhabi Grand Prix, GITEX Global, the Al Dhafra Festival and more, with dates, venues and the drive from Riyadh or Dammam." },
  { path: "/blog/upcoming-events-in-saudi-arabia", kind: "blog", topic: "events", featured: true, updated: "2026-12-29", tag: "Events Guide", minutes: 6,
    title: "Saudi Arabia events, January to March 2027",
    excerpt: "The Saudi Cup, the AlUla Arts Festival, Khobar Season and a Riyadh expo, with the drive in from Bahrain, Qatar and Kuwait." },

  // Bahrain & cross-border
  { path: "/blog/bahrain-weekend-trip-from-saudi-arabia", kind: "blog", topic: "bahrain", featured: true, updated: "2026-11-30", tag: "Bahrain Guide", minutes: 4,
    title: "Bahrain weekend trip from Saudi Arabia",
    excerpt: "Bab Al Bahrain, Bahrain Fort, the National Museum, Al Fateh Mosque and Sakhir, with causeway tips and a 2-day plan." },
  { path: "/blog/doha-travel-guide-from-riyadh", kind: "blog", topic: "bahrain", featured: true, updated: "2026-11-30", tag: "Qatar Guide", minutes: 4,
    title: "Doha travel guide from Riyadh",
    excerpt: "Souq Waqif, the museums, the Corniche, Katara, The Pearl and Lusail, with Salwa–Abu Samra border tips and a 3-day plan." },
  { path: "/blog/bahrain-to-dammam-travel-options", kind: "blog", topic: "bahrain", featured: true, updated: "2026-12-29", cover: CAUSEWAY_D2B,
    title: "Bahrain to Dammam by road: Uber, bus or private car?",
    excerpt: "Which ways of travelling actually cross the causeway end to end, from the Dammam train station to Janabiya, and what each one suits." },
  { path: "/blog/dammam-railway-station-to-bahrain", kind: "blog", topic: "bahrain", updated: "2026-12-29", cover: CAUSEWAY_D2B,
    title: "Dammam railway station to Bahrain",
    excerpt: "About 55 km to Janabiya and 68 km to Manama: what crosses the causeway, times to each district, documents and booking." },
  { path: "/guides/bahrain-saudi-commuter-guide", kind: "guide", topic: "bahrain", featured: true, updated: "2026-12-29", cover: CAUSEWAY_BORDER,
    title: "Commuting between Bahrain and Saudi Arabia",
    excerpt: "Crossing the causeway every week: the quiet and busy hours, documents, the Riyadh bus, and standing arrangements." },
  { path: "/guides/saudi-arabia-to-kuwait-by-road", kind: "guide", topic: "bahrain", updated: "2026-11-19", cover: KUWAIT_ROAD,
    title: "Saudi Arabia to Kuwait by road",
    excerpt: "Routes from Riyadh, Dammam and Khafji, the Al Khafji–Al Nuwaiseeb border, documents and travel time." },

  // Family trips
  { path: "/blog/family-saudi-destinations", kind: "blog", topic: "family", featured: true, updated: "2026-12-29",
    title: "Best Saudi destinations for a first family trip",
    excerpt: "Where to go first, 3, 5 and 7-day plans, Makkah and Madinah with the family, and tips for trips with grandparents." },
  { path: "/blog/abha-vs-taif-summer-family-trip", kind: "blog", topic: "family", featured: true, updated: "2026-11-20",
    title: "Abha vs Taif for a summer family trip",
    excerpt: "Two cool mountain cities compared for families, with a 3-day Abha plan and a 2-day Taif plan." },
  { path: "/blog/abha-family-itinerary", kind: "blog", topic: "family", updated: "2026-12-29",
    title: "Abha itinerary for families with kids",
    excerpt: "A 3 or 5-day plan: Green Mountain, Al Soudah, Habala, Rijal Almaa and Al Muftaha, with weather by season." },

  // Airports
  { path: "/guides/king-khalid-airport", kind: "guide", topic: "airports", featured: true, updated: "2026-12-29",
    title: "Riyadh airport (RUH): terminals and pickups",
    excerpt: "Terminal 3 and 4 pickups for domestic flights, T1, T2 and T5 for international, late arrivals and getting into Riyadh." },
  { path: "/guides/king-abdulaziz-airport", kind: "guide", topic: "airports", featured: true, updated: "2026-12-29",
    title: "Jeddah airport (JED): terminals and the Hajj Terminal",
    excerpt: "Terminal 1, the new Terminal 4 and the Hajj and Umrah halls, and the drive to Makkah and Madinah." },
  { path: "/guides/regional-airport-transfer-guide", kind: "guide", topic: "airports", updated: "2026-12-23",
    title: "Regional airport transfers in Saudi Arabia",
    excerpt: "Smaller airports such as Abha, Taif, Tabuk and Yanbu, and getting on from each." },
  { path: "/blog/airport-transfer-tips", kind: "blog", topic: "airports", updated: "2026-12-23",
    title: "Airport transfer tips for Saudi Arabia",
    excerpt: "Small things that make a Saudi airport arrival go smoothly." },

  // Umrah & Hajj
  { path: "/blog/historic-ziyarat-places-in-makkah", kind: "blog", topic: "umrah", featured: true, updated: "2026-11-30", tag: "Makkah Guide", minutes: 5,
    title: "Historic Ziyarat sites in Makkah",
    excerpt: "Jabal al-Nour and the Cave of Hira, Jabal Thawr, Mina, Muzdalifah, Arafat and Masjid Aisha, with a half-day route." },
  { path: "/blog/hotels-near-masjid-al-haram", kind: "blog", topic: "umrah", featured: true, updated: "2026-12-29", tag: "Makkah Hotels", minutes: 4,
    title: "Hotels near Masjid al-Haram for easy transfers",
    excerpt: "Clock Tower, Jabal Omar, Ajyad and the shuttle areas compared by walking time, with drop-off tips for your transfer." },
  { path: "/blog/places-to-visit-in-madinah", kind: "blog", topic: "umrah", featured: true, updated: "2026-11-30", tag: "Madinah Guide", minutes: 5,
    title: "Best places to visit in Madinah: Ziyarat guide",
    excerpt: "Masjid an-Nabawi and the Rawdah, Quba, Qiblatayn, Uhud, Jannat al-Baqi and the Seven Mosques, with a half-day route by car." },
  { path: "/guides/umrah-transportation", kind: "guide", topic: "umrah", updated: "2026-12-23",
    title: "Umrah transportation guide",
    excerpt: "Moving between Jeddah, Makkah and Madinah: roads, the train and private transfers." },
  { path: "/blog/umrah-travel-planning", kind: "blog", topic: "umrah", updated: "2026-12-23",
    title: "Umrah travel planning checklist",
    excerpt: "Visas, hotels, transport and packing, step by step." },
  { path: "/guides/hajj-transportation", kind: "guide", topic: "umrah", updated: "2026-12-23",
    title: "Hajj transportation guide",
    excerpt: "How transport works around the Hajj days, and what pilgrims arrange themselves." },

  // Car with driver
  { path: "/blog/getting-around-riyadh", kind: "blog", topic: "driver", featured: true, updated: "2026-12-03", tag: "Riyadh Guide", minutes: 4,
    title: "Getting around Riyadh: metro, apps or a driver?",
    excerpt: "Metro, buses, ride-hailing, taxis, rental and a car with a driver compared, with drive times and rush hours." },
  { path: "/guides/rent-a-car-vs-private-driver", kind: "guide", topic: "driver", featured: true, updated: "2026-12-29", cover: CHAUFFEUR_LUGGAGE,
    title: "Rent a car with driver, self-drive or a taxi app?",
    excerpt: "What renting a car with driver means in Saudi Arabia, hourly, daily and intercity options, and how it compares with self-drive." },
  { path: "/guides/business-travel", kind: "guide", topic: "driver", updated: "2026-12-23",
    title: "Business travel transport in Saudi Arabia",
    excerpt: "Meetings, airport days and corporate accounts in Riyadh, Jeddah and the Eastern Province." },
  { path: "/guides/long-distance-private-transfers", kind: "guide", topic: "driver", updated: "2026-12-23",
    title: "Long-distance private transfers",
    excerpt: "What a multi-hour road trip between Saudi cities involves." },
  // Saudi/Qatar to UAE road guides (21 Dec 2026)
  { path: "/blog/riyadh-to-abu-dhabi-by-road", kind: "blog", topic: "bahrain", featured: true, updated: "2026-12-21", tag: "Road Guide", minutes: 6,
    title: "Riyadh to Abu Dhabi by road: the Al Batha–Al Ghuwaifat border",
    excerpt: "About 960 km in one day: the Saudi stretch, the two border posts, documents, and the last 360 km into Abu Dhabi." },
  { path: "/blog/doha-to-dubai-abu-dhabi-by-road", kind: "blog", topic: "bahrain", updated: "2026-12-21", tag: "Road Guide", minutes: 6,
    title: "Doha to Dubai and Abu Dhabi by road through Saudi Arabia",
    excerpt: "Four border posts, about 600–700 km, and why every passenger must be able to enter or transit Saudi Arabia." },
  { path: "/blog/fly-or-drive-saudi-to-uae", kind: "blog", topic: "driver", featured: true, updated: "2026-12-21", tag: "Road Guide", minutes: 6,
    title: "Fly or drive? Riyadh, Dammam and Al-Ahsa to the UAE",
    excerpt: "Door-to-door time, per-seat airfares against one fare per car, luggage and families: when the road wins." },
  { path: "/blog/safe-travel-tips-saudi", kind: "blog", topic: "driver", updated: "2026-12-29",
    title: "Saudi Arabia travel tips for 2027",
    excerpt: "The eVisa, what to wear, prayer times, cards and cash, a local SIM, getting around, and tips for families and women." },

  // Riyadh, Jeddah & beyond
  // Riyadh blogs (3 Dec 2026)
  { path: "/blog/riyadh-metro-guide", kind: "blog", topic: "destinations", featured: true, updated: "2026-12-29", tag: "Riyadh Guide", minutes: 4,
    title: "Riyadh Metro guide 2027: lines, tickets and hours",
    excerpt: "The 6 lines, the 4 SAR two-hour ticket and Darb card, the Yellow Line to the airport, and where a car is easier." },
  { path: "/blog/where-to-stay-in-riyadh", kind: "blog", topic: "destinations", featured: true, updated: "2026-12-29", tag: "Riyadh Guide", minutes: 4,
    title: "Where to stay in Riyadh: best areas and hotels",
    excerpt: "Olaya, KAFD, Diriyah, Al Malqa and the airport area, example hotels in each, and drive times to the airport." },
  { path: "/blog/best-time-to-visit-riyadh", kind: "blog", topic: "destinations", updated: "2026-12-29", tag: "Riyadh Guide", minutes: 4,
    title: "Best time to visit Riyadh in 2027",
    excerpt: "Weather month by month, the Saudi Cup, Ramadan and holidays, and what to pack." },
  { path: "/guides/red-sea-coast-travel", kind: "guide", topic: "destinations", featured: true, updated: "2026-12-29",
    title: "Travelling Saudi Arabia's Red Sea coast",
    excerpt: "Yanbu, Umluj, Al Wajh and the Red Sea Project: airports, the coast road, and luxury trips via AlUla." },
  { path: "/blog/riyadh-to-jeddah-travel", kind: "blog", topic: "destinations", updated: "2026-12-29",
    title: "Riyadh to Jeddah by road: 950 km and every option",
    excerpt: "Highway 40 via Taif, stop by stop, compared with flying, the coach and a car with driver; no direct train yet." },
  { path: "/blog/top-attractions-riyadh", kind: "blog", topic: "destinations", updated: "2026-12-23",
    title: "Top attractions in Riyadh",
    excerpt: "Diriyah, Boulevard and the city's best sights." },
  { path: "/blog/jeddah-hidden-gems", kind: "blog", topic: "destinations", updated: "2026-12-23",
    title: "Hidden gems in Jeddah",
    excerpt: "Al-Balad, the Corniche and the places most visitors miss." },
  { path: "/blog/alula-complete-guide", kind: "blog", topic: "destinations",
    title: "AlUla travel guide",
    excerpt: "Hegra, Elephant Rock and planning a trip to AlUla." },
];

export const articleByPath = (path: string) => ARTICLES.find((a) => a.path === path);

/**
 * Which travel guides show in the "Travel guides for this trip" band
 * (TravelGuidesBlock) on route, airport, service and destination pages.
 * Each post lists the pages it was written for; those pages link back.
 */
export const GUIDE_BACKLINKS: Record<string, string[]> = {
  "/blog/places-to-visit-in-madinah": [
    "/makkah-to-madinah-taxi-service", "/jeddah-airport-to-madinah-taxi-service", "/madinah-to-jeddah-airport-taxi-service",
    "/madina-airport-taxi-service", "/ziyarat-services-in-saudi-arabia",
  ],
  "/blog/historic-ziyarat-places-in-makkah": [
    "/jeddah-to-makkah-taxi-service", "/umrah-taxi-services", "/umrah-transport-package",
    "/taif-ziyarat-taxi-service", "/ziyarat-services-in-saudi-arabia",
  ],
  // Dec 2026 (brief C3): shown as a guide on the Dammam–Bahrain route pages.
  "/blog/abha-family-itinerary": ["/abha-airport-taxi-service", "/services/abha", "/services/khamis-mushait"],
  "/blog/dammam-railway-station-to-bahrain": [
    "/dammam-to-bahrain-taxi-service", "/bahrain-to-dammam-taxi-service", "/dammam-airport-to-bahrain-taxi-service",
  ],
  "/blog/hotels-near-masjid-al-haram": [
    "/jeddah-to-makkah-taxi-service", "/jeddah-airport-taxi-service", "/hotel-transfers", "/makkah-to-madinah-taxi-service",
  ],
  "/blog/bahrain-weekend-trip-from-saudi-arabia": [
    "/riyadh-to-bahrain-taxi-service", "/dammam-to-bahrain-taxi-service", "/dammam-airport-to-bahrain-taxi-service",
    "/bahrain-to-dammam-taxi-service", "/bahrain-to-riyadh-taxi-service",
  ],
  "/blog/doha-travel-guide-from-riyadh": [
    "/riyadh-to-qatar-taxi-service", "/qatar-to-riyadh-taxi-service", "/dammam-airport-to-qatar-taxi-service",
    "/qatar-to-dammam-taxi-service", "/destinations/doha",
  ],
  // Event guides (blog batch 2): shown as "Upcoming events" on these pages.
  "/blog/upcoming-events-in-uae": [
    "/riyadh-to-dubai-taxi-service", "/dammam-to-abu-dhabi-taxi-service", "/dammam-to-dubai-taxi-service",
    "/riyadh-to-abu-dhabi-taxi-service", "/al-ahsa-to-abu-dhabi-taxi-service", "/doha-to-dubai-taxi-service",
    "/doha-to-abu-dhabi-taxi-service",
  ],
  // Saudi/Qatar to UAE road guides (21 Dec 2026)
  "/blog/riyadh-to-abu-dhabi-by-road": [
    "/riyadh-to-abu-dhabi-taxi-service", "/abu-dhabi-to-riyadh-taxi-service", "/dammam-to-abu-dhabi-taxi-service",
    "/abu-dhabi-to-dammam-taxi-service",
  ],
  "/blog/doha-to-dubai-abu-dhabi-by-road": [
    "/doha-to-dubai-taxi-service", "/doha-to-abu-dhabi-taxi-service", "/qatar-to-dammam-taxi-service",
  ],
  "/blog/fly-or-drive-saudi-to-uae": [
    "/dubai-to-riyadh-taxi-service", "/riyadh-to-abu-dhabi-taxi-service", "/al-ahsa-to-abu-dhabi-taxi-service",
    "/dammam-to-dubai-taxi-service", "/dubai-to-dammam-taxi-service",
  ],
  "/blog/upcoming-events-in-saudi-arabia": [
    "/services/riyadh", "/services/khobar", "/bahrain-to-riyadh-taxi-service",
  ],
  // Riyadh blogs (3 Dec 2026)
  "/blog/riyadh-metro-guide": [
    "/riyadh-airport-taxi-service", "/services/riyadh",
  ],
  "/blog/getting-around-riyadh": [
    "/services/riyadh", "/private-taxi", "/riyadh-airport-taxi-service",
  ],
  "/blog/where-to-stay-in-riyadh": [
    "/hotel-transfers", "/riyadh-airport-taxi-service", "/services/riyadh",
  ],
  "/blog/best-time-to-visit-riyadh": [
    "/services/riyadh",
  ],
};

/** The guides written for a page, newest first. */
export function guidesForPage(path: string): ArticleSummary[] {
  return Object.entries(GUIDE_BACKLINKS)
    .filter(([, pages]) => pages.includes(path))
    .map(([post]) => articleByPath(post))
    .filter((a): a is ArticleSummary => !!a);
}

/* ───────────────────────── Page data ───────────────────────── */

/** Inline text: **bold**, [anchor](/path) and [source](https://…) are supported. */
export type RichText = string;

export type ArticleBlock =
  | { type: "p"; text: RichText }
  | { type: "list"; items: RichText[]; ordered?: boolean }
  | { type: "table"; head: string[]; rows: RichText[][]; caption?: string; highlightRow?: number; note?: RichText }
  | { type: "timeline"; items: { when: string; title: string; body: RichText }[] }
  | { type: "cards"; items: { icon?: ArticleIcon; tag?: string; title: string; body: RichText; href?: string; linkLabel?: string }[] }
  | { type: "callout"; tone: "tip" | "warn" | "info"; title?: string; text: RichText }
  | { type: "cta"; heading?: string; body?: string; image?: ArticleImage }
  | { type: "image"; image: ArticleImage; caption?: string }
  | { type: "subhead"; text: string; id?: string }
  /** Travel guides: one card per place, with an image slot and a ride CTA. */
  | { type: "places"; items: PlaceCard[] }
  /** Travel guides: a grid of short tips, each with an icon. */
  | { type: "tips"; items: { icon: ArticleIcon; text: RichText }[] }
  /** Travel guides: a ✓ checklist (etiquette, what to bring). */
  | { type: "checklist"; items: RichText[] }
  /** Event guides: the month toggle (filters the table and cards below). */
  | { type: "monthFilter" }
  /** Event guides: summary table built from travel.events. */
  | { type: "eventTable"; caption?: string }
  /** Event guides: the event cards of one city group (travel.events[].group). */
  | { type: "events"; group: string };

/**
 * One event in an event guide (blog batch 2). Facts only from the official
 * page in `source`; no prices, attendance or opening hours of our own.
 */
export interface EventItem {
  id: string;
  name: string;
  /** City group the card sits under, e.g. "Abu Dhabi". */
  group: string;
  /** City for the summary table and the WhatsApp message. */
  city: string;
  /** "Sport", "Culture", "Tech expo", "Business", "Festival", "Season". */
  category: string;
  /** Date badge: big line ("3–6") and small line ("Dec"). */
  badge: { big: string; small: string };
  /** Shown on the card and in the table, e.g. "3–6 December 2026". */
  dates: string;
  /** Which month tabs the event belongs to: "m1" (first month), "m2" (second). */
  months: ("m1" | "m2" | "m3")[];
  venue: string;
  body: RichText;
  source: { href: string; label: string };
  /** Card photo (4:3, pre-sized WebP with srcSet). */
  image?: ArticleImage;
  /** "Getting there" chips: only pages that exist. */
  getThere: { from: string; time: string; href: string }[];
  /** "Hi, I want a ride to {event} at {place} on {date}"; label = button text after "Book a ride to". */
  ride: { event: string; place: string; date: string; label: string; message?: string };
  /** The summary table's "Get there" link. */
  tableLink: { href: string; label: string };
}

export interface PlaceCard {
  /** Becomes the card's H3 and its #anchor. */
  name: string;
  id: string;
  /** Small pill on the image, e.g. "Mosque", "History". */
  tag: string;
  body: RichText;
  area: string;
  time: string;
  /** "Best time to go"; hotel cards use goodFor instead. */
  best?: string;
  /** Hotel cards: "Families", "Luxury", "Budget". */
  goodFor?: string;
  note?: RichText;
  /** Button label; default "Get a ride here". */
  cta?: string;
  image?: ArticleImage;
  /** For the WhatsApp message: "Hi, I want a ride to {ridePlace}". */
  ridePlace: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  /** Shorter label for the table of contents. */
  toc?: string;
  blocks: ArticleBlock[];
}

export interface ArticleData {
  path: string;
  kind: "blog" | "guide";
  topic: ArticleTopic;
  h1: string;
  /** Answer-first opening paragraph under the H1. */
  lead: RichText;
  /** Plain description for schema (usually the meta description). */
  description: string;
  published: string;
  updated: string;
  cover?: ArticleImage;
  /** 1200×630 image for schema and social cards. */
  ogImage?: string;
  quickAnswer: {
    stats: { icon: ArticleIcon; label: string; value: string }[];
    points: RichText[];
  };
  cta: {
    /** e.g. "Book a private car from Dammam to Bahrain" */
    heading: string;
    body: string;
    waMessage: string;
    bookHref: string;
    /** Sent with click events, e.g. "Dammam-Bahrain". */
    route?: string;
  };
  sections: ArticleSection[];
  faqs: { q: string; a: string }[];
  routes: { href: string; title: string; body: string; icon?: ArticleIcon }[];
  /** Paths of related posts from the registry. */
  related: string[];
  /** Short note on where figures come from, shown under the article. */
  sourcesNote?: RichText;
  /** Byline and schema author; defaults to "Gulf Trip Service Team". */
  author?: string;
  /** Travel-guide layout (TravelGuidePage): sidebar and city CTA. */
  travel?: TravelExtras;
  /** "ar" for an Arabic post under /ar (ArticlePage only): Arabic labels,
   *  dates, breadcrumbs and inLanguage. The page sits in the (ar) layout,
   *  which sets dir="rtl". Default English. */
  lang?: "ar";
  /** Hero eyebrow in place of the topic label (Arabic posts). */
  eyebrow?: string;
}

export interface TravelExtras {
  /** Category pill and breadcrumb label, e.g. "Madinah Guide". */
  tag: string;
  /** "Need a reliable ride in {city}?" */
  city: string;
  sidebar: {
    title: string;
    body: string;
    /** Default "Popular routes for this trip". */
    routesHeading?: string;
    routes: { href: string; title: string; line: string; icon?: ArticleIcon }[];
  };
  /** Former topic-level breadcrumb label. Unused since Dec 2026: the topic
   *  (/blog?topic=…) is a filter, not a page, so it is no longer a crumb. */
  crumb?: string;
  /** Key-facts box title; default "Key facts". */
  factsTitle?: string;
  /** Event guides (blog batch 2): the events and the month tabs. */
  events?: EventItem[];
  /** Tab labels for "m1" and "m2", e.g. "December 2026", "January 2027". */
  months?: { id: "m1" | "m2" | "m3"; label: string }[];
  /** Short vertical video after the intro (muted, controls, preload none). */
  video?: { src: string; poster: string; label: string; width: number; height: number };
}
