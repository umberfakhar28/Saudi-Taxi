import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Umrah Transportation Guide: Jeddah, Makkah & Madinah",
  brandSuffix: false,
  description: "Umrah transport guide: Jeddah Airport to Makkah, Makkah to Madinah distances and times, the Haramain train, Ziyarat, families and how to book.",
  path: "/guides/umrah-transportation",
  keywords: ["Umrah transportation guide", "Umrah transport", "Umrah transfers", "Umrah taxi guide", "Makkah Madinah transfer Umrah", "Jeddah airport to Makkah"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from GuidePage onto ArticlePage. Kept:
 * the three legs, distances and times (as on the route pages), the Makkah
 * checkpoint rule, families and booking tips. Removed as unconfirmed:
 * "daily hotel-to-Haram shuttle service", "drivers permitted inside the
 * restricted zone in Madinah", "prayer time alerts" and "all prices locked
 * with no surcharges" (card and payment-link payments add a 15% fee).
 * KAIA terminals as on /guides/king-abdulaziz-airport.
 */

const data: ArticleData = {
  path: "/guides/umrah-transportation",
  kind: "guide",
  topic: "umrah",
  h1: "Complete Umrah Transportation Guide",
  lead: "**Most Umrah trips are three journeys: airport to Makkah, Makkah to Madinah, and Madinah back to an airport.** Jeddah Airport to Makkah is about 80 km (1 to 1.5 hours); Makkah to Madinah is about 450 km (4 to 5 hours by car). Book every leg before you fly: availability tightens sharply in Ramadan, Shawwal and Dhul Qa'dah.",
  description: "Getting around for Umrah: Jeddah Airport to Makkah, Makkah to Madinah, the Haramain train, Ziyarat and booking tips.",
  published: "2026-09-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "plane", label: "KAIA → Makkah", value: "~80 km, 1–1.5 h" },
      { icon: "route", label: "Makkah → Madinah", value: "~450 km, 4–5 h" },
      { icon: "train", label: "Train", value: "Haramain line" },
      { icon: "calendar", label: "Peak months", value: "Ramadan, Shawwal, Dhul Qa'dah" },
    ],
    points: [
      "Three main legs: **airport → Makkah**, **Makkah → Madinah**, **Madinah → airport**.",
      "**Only Muslims** may pass the checkpoints into Makkah; drivers on Makkah routes are Muslim.",
      "The **Haramain train** links Jeddah, Makkah and Madinah stations; a car goes hotel to hotel.",
      "Book **before you fly**, with hotel names and flight numbers.",
    ],
  },
  cta: {
    heading: "Book your Umrah transport",
    body: "Airport arrival, the Makkah to Madinah drive and the trip back, planned together, or booked one leg at a time.",
    waMessage: "Hi, I need Umrah transport. Arrival airport and date:  Makkah hotel:  Madinah hotel:  Departure:  Passengers and bags:",
    bookHref: "/umrah-transport-package",
    route: "Umrah",
  },
  sections: [
    {
      id: "legs",
      heading: "The main journeys at a glance",
      toc: "The journeys",
      blocks: [
        { type: "table", head: ["Journey", "Distance", "Typical time", "Book"], rows: [
          ["Jeddah Airport (KAIA) → Makkah", "~80 km", "1–1.5 hours (longer in peak season)", "[Jeddah to Makkah taxi](/jeddah-to-makkah-taxi-service)"],
          ["Makkah → Madinah", "~450 km", "4–5 hours", "[Makkah to Madinah taxi](/makkah-to-madinah-taxi-service)"],
          ["Jeddah Airport (KAIA) → Madinah", "~420 km", "~4.5 hours", "[Jeddah Airport to Madinah](/jeddah-airport-to-madinah-taxi-service)"],
          ["Madinah Airport → Madinah hotels", "Short city transfer", "", "[Madinah airport taxi](/madina-airport-taxi-service)"],
        ] },
        { type: "p", text: "Most pilgrims spend several days to two weeks split between the two cities." },
      ],
    },
    {
      id: "jeddah-makkah",
      heading: "Step 1: Jeddah Airport to Makkah",
      toc: "Airport to Makkah",
      blocks: [
        { type: "p", text: "Most Umrah journeys begin at King Abdulaziz International Airport. Makkah is about 80 km away, 1 to 1.5 hours by car. Non-Muslims may not pass the checkpoints into Makkah, so drivers on Makkah routes are Muslim. Book the airport-to-Makkah transfer before you leave home." },
        { type: "list", items: [
          "Send your flight number: pilgrim flights often land overnight, and the driver follows the landing time.",
          "KAIA has Terminal 1, Terminal 4 and the Hajj and Umrah Terminal: confirm which one your flight uses. See the [Jeddah airport guide](/guides/king-abdulaziz-airport).",
          "If you will be in Ihram, mention it so the car and timing suit.",
        ] },
      ],
    },
    {
      id: "makkah",
      heading: "Step 2: Getting around Makkah",
      toc: "In Makkah",
      blocks: [
        { type: "p", text: "Makkah's roads around the Haram are busy and change with closures, especially in peak season. A driver who knows the hotel districts (the Clock Tower, Ajyad, Aziziyah) gets you to the closest drop-off point your hotel allows. For hotel areas and walking times, see [hotels near Masjid al-Haram](/blog/hotels-near-masjid-al-haram)." },
      ],
    },
    {
      id: "makkah-madinah",
      heading: "Step 3: Makkah to Madinah",
      toc: "Makkah to Madinah",
      blocks: [
        { type: "p", text: "After Umrah in Makkah, most pilgrims travel on to Madinah to visit the Prophet's Mosque. By car it is about 450 km and 4 to 5 hours; the Haramain high-speed train is the other option, station to station." },
        { type: "list", items: [
          "An early departure after Fajr is the most common choice and avoids arriving in the afternoon heat.",
          "Going Madinah → Makkah instead? Plan a stop at the Miqat to enter Ihram on the way.",
          "One rest stop is normal on a 4–5 hour drive; ask for it in advance with children or older travellers.",
          "Quba Mosque is on the southern side of Madinah, so a stop to pray there fits on the way in.",
        ] },
      ],
    },
    {
      id: "madinah",
      heading: "Step 4: Getting around Madinah",
      toc: "In Madinah",
      blocks: [
        { type: "p", text: "Most hotels are around the Prophet's Mosque, and much of the central area is easy on foot. A car helps for the airport, for Ziyarat and for older pilgrims. Our [Madinah places guide](/blog/places-to-visit-in-madinah) covers Quba, Qiblatayn, Uhud and the Seven Mosques." },
      ],
    },
    {
      id: "ziyarat",
      heading: "Ziyarat in Makkah and Madinah",
      toc: "Ziyarat",
      blocks: [
        { type: "p", text: "In Makkah, Ziyarat usually covers Jabal al-Nour, Jabal Thawr, Mina, Muzdalifah and Arafat. In Madinah: Quba, Masjid al-Qiblatayn, Uhud and Jannat al-Baqi. Book a car with driver for half a day on our [Ziyarat services](/ziyarat-services-in-saudi-arabia) page, or read the [Makkah Ziyarat guide](/blog/historic-ziyarat-places-in-makkah)." },
      ],
    },
    {
      id: "families",
      heading: "Travelling as a family or group",
      toc: "Families and groups",
      blocks: [
        { type: "p", text: "Umrah is often a family journey, and car size is the detail most often underestimated, especially on the way home, when the luggage includes gifts and Zamzam water. Choose a sedan, SUV or van for your group; larger parties can have several cars as one booking." },
        { type: "list", items: [
          "Mention older travellers when you book, so the car is easy to get in and out of.",
          "Child seats on request: give the children's ages.",
          "Allow for extra luggage on the departure legs, not just on arrival.",
        ] },
      ],
    },
    {
      id: "private",
      heading: "Door-to-door private Umrah transport",
      toc: "Door to door",
      blocks: [
        { type: "p", text: "A private car turns an Umrah itinerary into a few direct journeys instead of a chain of connections: no bus station to reach, no taxi to find with luggage, no waiting for other passengers." },
        { type: "list", items: [
          "**Arrival:** airport arrivals hall to your Makkah hotel, with your flight followed",
          "**Between the holy cities:** Makkah hotel to Madinah hotel, with a rest stop if you want one",
          "**Departure:** your hotel to the airport, timed around check-in",
        ] },
        { type: "callout", tone: "tip", title: "Booking tips", text: "Book every transfer before you fly, with hotel names and full flight details. Save your driver's WhatsApp number before you land, and confirm each pickup time the evening before." },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "How much does a Jeddah to Makkah transfer cost?", a: "It depends on the car and the season. Ask on WhatsApp for a fixed price before you book. Cash and bank transfer pay that price; card or payment link adds a 15% card / payment link fee." },
    { q: "Can I book all my Umrah transfers as a single package?", a: "Yes. The [Umrah transport package](/umrah-transport-package) plans the airport arrival, hotel transfers, the Makkah to Madinah drive, Ziyarat days and the return to the airport together." },
    { q: "What if I want to stay longer in Makkah or Madinah?", a: "Message us on WhatsApp to change the transfer date. Changes are subject to availability." },
    { q: "How long does the Makkah to Madinah journey take?", a: "About 4–5 hours for the roughly 450 km by car, plus any rest stop. Traffic increases in Ramadan and around Hajj." },
    { q: "Should I fly into Jeddah or Madinah for Umrah?", a: "Both work. Jeddah is the main gateway, about 80 km from Makkah; Madinah's airport is closer if you want to visit the Prophet's Mosque first and travel on to Makkah afterwards." },
    { q: "Can non-Muslim family members travel with us to Makkah?", a: "No. Non-Muslims may not pass the checkpoints into Makkah. Mixed groups need to plan for non-Muslim travellers to stay in Jeddah or another city." },
    { q: "Is a private car worth it for Umrah?", a: "For families, groups, older pilgrims and anyone with a lot of luggage, usually yes: door to door, on your schedule, without finding transport while tired or in Ihram." },
    { q: "When should I book Umrah transport?", a: "Before you leave home. Availability tightens sharply in Ramadan, Shawwal and Dhul Qa'dah." },
  ],
  routes: [
    { href: "/umrah-transport-package", title: "Umrah transport package", body: "Every ride of your trip in one plan.", icon: "moon" },
    { href: "/umrah-taxi-services", title: "Umrah taxi", body: "Single rides in Makkah and Madinah.", icon: "car" },
    { href: "/jeddah-airport-taxi-service", title: "Jeddah airport taxi", body: "The first leg of most Umrah trips.", icon: "plane" },
    { href: "/makkah-to-madinah-taxi-service", title: "Makkah to Madinah taxi", body: "Hotel to hotel, 4–5 hours.", icon: "route" },
    { href: "/ziyarat-services-in-saudi-arabia", title: "Ziyarat tours", body: "Makkah and Madinah sites with a driver.", icon: "landmark" },
  ],
  related: ["/blog/umrah-travel-planning", "/guides/hajj-transportation", "/blog/hotels-near-masjid-al-haram"],
};

export default function UmrahTransportationGuide() {
  return <ArticlePage data={data} />;
}
