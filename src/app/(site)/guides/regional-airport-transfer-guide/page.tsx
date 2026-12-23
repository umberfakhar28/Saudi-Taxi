import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Private Transfers at Saudi Regional Airports",
  brandSuffix: false,
  description: "What to expect booking a private airport transfer at Saudi Arabia's smaller regional airports — Abha, Taif, Tabuk and Yanbu — versus a standard airport taxi.",
  path: "/guides/regional-airport-transfer-guide",
  keywords: ["regional airport transfer Saudi Arabia", "Abha airport transportation", "Tabuk airport taxi", "Taif airport transfer", "Yanbu airport transfer", "airport transfer vs airport taxi"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from GuidePage onto ArticlePage.
 * Distances aligned with the airport pages (airportRoutesData.ts): Abha
 * ~20 km (was 22), Taif ~34 km (the old links said 30), Tabuk ~8 km, Yanbu
 * ~18 km (was 15 in the table and 10 in the links). The Abha link now goes
 * to the Abha airport page.
 */

const data: ArticleData = {
  path: "/guides/regional-airport-transfer-guide",
  kind: "guide",
  topic: "airports",
  h1: "Private Transfers at Saudi Arabia's Regional Airports",
  lead: "**Abha, Taif, Tabuk and Yanbu airports are small and close to their cities, so transfers are short, but there are fewer taxis waiting.** A pre-booked transfer means a driver at arrivals with your name and a car sized for your group, even when several flights land together. Book at least 24 hours ahead, and earlier in each city's peak season.",
  description: "Booking a private transfer at Abha, Taif, Tabuk and Yanbu airports, and how it differs from a taxi rank or a major hub.",
  published: "2026-09-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "plane", label: "Airports", value: "Abha, Taif, Tabuk, Yanbu" },
      { icon: "clock", label: "To the city", value: "About 10–45 minutes" },
      { icon: "calendar", label: "Book", value: "24 hours ahead or more" },
      { icon: "users", label: "Car size", value: "Confirmed before you fly" },
    ],
    points: [
      "Regional airports are **closer to their cities** than Jeddah or Riyadh airport.",
      "The **taxi rank may have only a few cars** when flights arrive together.",
      "Send your **flight number** so the driver follows a delayed landing.",
      "Each airport has its own page with exact drive times: see the links below.",
    ],
  },
  cta: {
    heading: "Book a regional airport transfer",
    body: "A driver at arrivals at Abha, Taif, Tabuk or Yanbu, and onward to the city or another city.",
    waMessage: "Hi, I need an airport transfer. Airport:  Flight number:  Date:  Passengers and bags:  Drop-off:",
    bookHref: "/airport-transfers",
    route: "Regional-airports",
  },
  sections: [
    {
      id: "differ",
      heading: "How regional airports differ from the major hubs",
      toc: "Regional vs hub",
      blocks: [
        { type: "p", text: "Jeddah's King Abdulaziz and Riyadh's King Khalid airports handle most international arrivals and have large transfer areas. The regional airports are much smaller, mostly serving domestic routes and a few regional international flights. Fewer arrivals means fewer taxis waiting outside, and a smaller terminal makes a pre-arranged pickup easy: there is simply less space to search for your driver in." },
        { type: "table", head: ["Airport", "Code", "To the city centre", "Airport page"], rows: [
          ["Abha International Airport", "AHB", "~20 km", "[Abha airport taxi](/abha-airport-taxi-service)"],
          ["Taif Airport", "TIF", "~34 km", "[Taif airport taxi](/taif-airport-taxi-service)"],
          ["Tabuk Airport", "TUU", "~8 km", "[Tabuk airport taxi](/tabuk-airport-taxi-service)"],
          ["Yanbu Airport", "YNB", "~18 km", "[Yanbu airport taxi](/yanbu-airport-taxi-service)"],
        ] },
      ],
    },
    {
      id: "taxi-vs-transfer",
      heading: "Airport taxi vs private transfer: what changes",
      toc: "Taxi vs transfer",
      blocks: [
        { type: "list", items: [
          "A regional taxi rank may have only a few cars: when several flights land together, that can mean a real wait.",
          "A private transfer is arranged before you land, so the car size and driver are confirmed however many flights arrive.",
          "Smaller airports have fewer information desks if a taxi doesn't turn up; a pre-booked, tracked transfer removes that worry.",
        ] },
      ],
    },
    {
      id: "landing",
      heading: "What to expect when you land",
      toc: "When you land",
      blocks: [
        { type: "p", text: "The process is the same at every regional airport: your driver follows your flight, waits in the arrivals area (or just outside, depending on the layout) with a name sign, and helps with your luggage to the car. At a small terminal this is often quicker than at a hub, because the walk from the gate to the exit is short." },
        { type: "cta" },
      ],
    },
    {
      id: "lead-time",
      heading: "How early to book",
      toc: "How early to book",
      blocks: [
        { type: "p", text: "Regional routes have fewer daily flights, so drivers plan their day around fewer confirmed pickups. Book at least 24 hours ahead. For early-morning or late-night arrivals, or in a city's peak season (Taif's rose harvest, Abha's summer months), book a few days ahead." },
      ],
    },
    {
      id: "families",
      heading: "Travelling with family or extra luggage",
      toc: "Families and luggage",
      blocks: [
        { type: "p", text: "This is where pre-booking matters most at a small airport. The taxi rank can't promise a larger car for a family with child seats or a group with extra bags; a private transfer confirms the sedan, SUV or van before you board." },
      ],
    },
  ],
  faqs: [
    { q: "Is a private transfer available at every Saudi regional airport?", a: "We cover Abha, Taif, Tabuk and Yanbu, as well as the major airports in Jeddah, Riyadh, Madinah and Dammam. Each airport's page has the details." },
    { q: "How much earlier should I book at a smaller airport?", a: "The usual advice is 24 hours ahead, and it matters more at a regional airport, where fewer flights mean fewer cars if you book at the last minute." },
    { q: "Do regional airport transfers follow flight delays?", a: "Yes. Send your flight number and the driver follows your landing time." },
    { q: "Are regional airport transfers more expensive than at the major hubs?", a: "The price depends on the route and distance, not the size of the airport. Check the airport's page or ask on WhatsApp." },
    { q: "Can I ask for a specific car size?", a: "Yes. Tell us your group size and luggage when you book, and the right sedan, SUV or van is arranged in advance." },
  ],
  routes: [
    { href: "/abha-airport-taxi-service", title: "Abha airport taxi", body: "To Abha, Khamis Mushait and the Asir mountains.", icon: "mountain" },
    { href: "/taif-airport-taxi-service", title: "Taif airport taxi", body: "To Taif, Al Hada, Al Shafa and Makkah.", icon: "plane" },
    { href: "/tabuk-airport-taxi-service", title: "Tabuk airport taxi", body: "The shortest transfer, about 8 km.", icon: "plane" },
    { href: "/yanbu-airport-taxi-service", title: "Yanbu airport taxi", body: "Red Sea coast arrivals.", icon: "waves" },
    { href: "/airport-transfers", title: "All airport transfers", body: "Every airport we cover.", icon: "map" },
  ],
  related: ["/blog/airport-transfer-tips", "/guides/king-abdulaziz-airport", "/guides/king-khalid-airport"],
};

export default function RegionalAirportTransferGuide() {
  return <ArticlePage data={data} />;
}
