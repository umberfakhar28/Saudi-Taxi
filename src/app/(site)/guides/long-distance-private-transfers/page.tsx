import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Long-Distance Private Transfers Guide",
  description: "How a long-distance private transfer works — door-to-door intercity and cross-border journeys, when a car with a driver beats flying, planning the day, and choosing the right vehicle.",
  path: "/guides/long-distance-private-transfers",
});

/*
 * Blog wave 2 (23 Dec 2026): moved from GuidePage onto ArticlePage. Content
 * kept; figures as on the route and distance pages (Dammam → Abu Dhabi now
 * "7–8 hours plus the border", as on /dammam-to-abu-dhabi-taxi-service).
 * No fares: each journey is quoted on WhatsApp or on its route page.
 */

const data: ArticleData = {
  path: "/guides/long-distance-private-transfers",
  kind: "guide",
  topic: "driver",
  h1: "Long-Distance Private Transfers: How Door-to-Door Intercity Travel Works",
  lead: "**A long-distance private transfer is one car and one driver from your door in one city to your address in another, or across a GCC border.** It makes most sense for families and groups, heavy luggage, trips with stops, and places without a convenient flight. Treat anything over five hours as a full travel day, with a rest stop every two to three hours.",
  description: "Door-to-door intercity and cross-border journeys by private car: when it beats flying, planning the day and choosing the vehicle.",
  published: "2026-09-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "route", label: "One booking", value: "Door to door" },
      { icon: "users", label: "Best for", value: "Families, groups, luggage" },
      { icon: "clock", label: "Rest stops", value: "Every 2–3 hours" },
      { icon: "flag", label: "Borders", value: "Same car and driver" },
    ],
    points: [
      "One booking for the whole journey, instead of a taxi, a flight and another taxi.",
      "**Families and groups** pay for one car, while every flight seat is paid separately.",
      "Plan journeys of **five hours or more** as a full travel day.",
      "On cross-border trips, have **passports, visas or GCC IDs** ready; the driver handles the car's side.",
    ],
  },
  cta: {
    heading: "Plan your door-to-door journey",
    body: "Share your pickup, destination and group size: the route, the vehicle and the stops are planned before you set off.",
    waMessage: "Hi, I'd like a quote for a long-distance transfer. From:  To:  Date and time:  Passengers:  Suitcases:  Stops:",
    bookHref: "/book-online",
    route: "Long-distance",
  },
  sections: [
    {
      id: "what",
      heading: "What a long-distance private transfer is",
      toc: "What it is",
      blocks: [
        { type: "p", text: "A single, pre-arranged road journey between cities: Riyadh to Dammam, Jeddah to Madinah, Bahrain to Riyadh, Riyadh to Dubai. A driver collects you from your hotel, home, office or airport arrivals hall and drives you to the address you are travelling to. The route, timing and stops are agreed before you set off, and the vehicle is chosen for your group and luggage." },
        { type: "list", items: [
          "Door to door: pickup and drop-off at the addresses you choose",
          "One booking for the whole journey",
          "A driver who knows the long intercity roads and plans the rest stops",
          "Departure at a time that suits you, not a timetable",
        ] },
      ],
    },
    {
      id: "vs-flying",
      heading: "When a car with a driver makes more sense than flying",
      toc: "Car or plane",
      blocks: [
        { type: "p", text: "For a solo traveller on a tight schedule, flying between the major cities is usually quicker. The balance changes as soon as the trip gets more complicated, because a flight still needs a journey to the airport, check-in time and another transfer at the other end." },
        { type: "list", items: [
          "**Families and groups:** one vehicle carries everyone, while every flight seat is paid for separately",
          "**Heavy luggage:** no airline baggage limits, useful for moving, long stays or pilgrimage trips",
          "**Stops along the way:** a private journey can pause at another city, a viewpoint or a relative's home",
          "Destinations without a convenient airport, or with no direct flight",
          "Travellers who would rather avoid airports altogether",
        ] },
      ],
    },
    {
      id: "journeys",
      heading: "Common long-distance journeys",
      toc: "Common journeys",
      blocks: [
        { type: "p", text: "Some of the intercity and cross-border journeys booked most often. Times are for the drive itself, plus border processing where one applies; add rest stops on top." },
        { type: "table", head: ["Journey", "Road distance", "Typical time"], rows: [
          ["[Riyadh → Dammam](/riyadh-to-dammam-guide)", "~400 km", "~4 hours"],
          ["Jeddah → Madinah", "~420 km", "~4.5 hours"],
          ["[Makkah → Madinah](/makkah-to-madinah-taxi-service)", "~450 km", "4–5 hours"],
          ["[Doha → Dammam](/qatar-to-dammam-taxi-service)", "~330 km", "4.5–5.5 hours incl. border"],
          ["[Bahrain → Riyadh](/bahrain-to-riyadh-taxi-service)", "~470 km incl. causeway", "4.5–5.5 hours incl. border"],
          ["Dammam → Kuwait", "~410 km", "5–6 hours incl. border"],
          ["[Doha → Riyadh](/qatar-to-riyadh-taxi-service)", "~580 km", "6.5–7.5 hours incl. border"],
          ["[Riyadh → Kuwait](/riyadh-to-kuwait-taxi-service)", "~648 km", "~7 h 40 min plus border"],
          ["Riyadh → Makkah", "~870 km", "9–10 hours"],
          ["[Riyadh → Jeddah](/blog/riyadh-to-jeddah-travel)", "~950 km", "10–11 hours"],
          ["[Dammam → Abu Dhabi](/dammam-to-abu-dhabi-taxi-service)", "~700 km", "7–8 hours plus the border"],
          ["[Riyadh → Dubai](/riyadh-to-dubai-taxi-service)", "~1,000 km", "11–12.5 hours incl. border"],
        ] },
        { type: "cta" },
      ],
    },
    {
      id: "planning",
      heading: "Planning the day",
      toc: "Planning the day",
      blocks: [
        { type: "p", text: "Anything over about five hours is best treated as a full travel day rather than something squeezed around other plans." },
        { type: "list", items: [
          "Leave early, especially in summer, when midday temperatures across the interior are extreme",
          "Plan a rest stop every two to three hours, more often with children or older passengers",
          "Agree meal and prayer stops with your driver before you set off",
          "On cross-border journeys, aim to reach the border in daylight and avoid Thursday and Friday evening peaks where you can",
          "Share the exact drop-off address in advance, so the final stretch is planned too",
        ] },
      ],
    },
    {
      id: "vehicle",
      heading: "Choosing the right vehicle",
      toc: "The vehicle",
      blocks: [
        { type: "p", text: "Comfort matters far more on a ten-hour journey than on a twenty-minute airport run. Choose the vehicle for your group and your luggage, not just the number of seats." },
        { type: "table", head: ["Vehicle", "Suits"], rows: [
          ["Executive sedan", "One to three travellers with standard luggage: business trips and couples"],
          ["SUV", "Families of up to five, or smaller groups with more luggage"],
          ["Van", "Larger families and groups travelling together"],
          ["Minibus or coach", "Delegations, tour groups and pilgrimage groups"],
        ] },
        { type: "p", text: "Seats and luggage space for each car: [our vehicles](/fleet)." },
      ],
    },
    {
      id: "border",
      heading: "Crossing a border on the way",
      toc: "Border crossings",
      blocks: [
        { type: "p", text: "Many long journeys in the Gulf cross an international border: into Bahrain over the King Fahd Causeway, or into Qatar, Kuwait, the UAE or [Jordan](/saudi-arabia-to-jordan-land-transfer) by land. Border processing adds time, and each crossing has its own rhythm. Your driver stays with you through it: the vehicle, its documents and the queueing are handled for you, and the journey continues to your address on the other side." },
        { type: "list", items: [
          "Passports valid for at least six months are the usual requirement: confirm yours before travel",
          "GCC nationals generally cross with a national ID; other nationalities need the correct visa, eVisa or Iqama",
          "Keep documents within reach rather than packed in the luggage",
          "Entry rules vary by nationality and change: check official sources before you travel",
        ] },
        { type: "p", text: "Each crossing explained: [Saudi Arabia border crossings](/border-crossing)." },
      ],
    },
    {
      id: "bring",
      heading: "What to bring, and how to ask for a quote",
      toc: "Bring and quote",
      blocks: [
        { type: "checklist", items: [
          "Water and light snacks, even with planned meal stops",
          "Phone charger and any medication you need during the day",
          "Something warm: the air-conditioning can feel cold over several hours",
          "Entertainment for children, and a small bag of essentials inside the cabin",
        ] },
        { type: "p", text: "For a quote, send: pickup and destination addresses, date and departure time, number of passengers (and any child seats), number and size of suitcases, and any stops you would like." },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "Can I hire a car with a driver for a journey to another city or country?", a: "Yes. Private transfers run between Saudi cities and to Bahrain, Qatar, Kuwait, the UAE and Jordan, door to door, with the route and stops planned in advance." },
    { q: "Is a long-distance private transfer cheaper than flying?", a: "For one traveller, flying is often cheaper and faster. For families and groups the comparison changes: each flight seat is paid for separately, plus airport transfers at both ends, while one vehicle carries the whole group." },
    { q: "Can we stop along the way?", a: "Yes. Rest, meal and prayer stops are part of the plan, and a stop at another city or a relative's home can be built in when you book." },
    { q: "How long can a single journey be?", a: "Some of the longest common journeys, such as Riyadh to Dubai, take around 11–12.5 hours including border processing. Plan them as a full day with regular breaks." },
    { q: "Do I need special documents for a cross-border journey?", a: "A valid passport and whatever entry permission your nationality requires: a visa, eVisa, Iqama or GCC ID. Requirements vary and change, so confirm yours through official sources." },
    { q: "Which vehicle is best for a long journey with luggage?", a: "An SUV suits most families; a van suits larger groups or anyone carrying a lot of luggage. Send your passenger and suitcase numbers and the vehicle is matched to them." },
  ],
  routes: [
    { href: "/distance", title: "Distance guides", body: "Distance, drive time and route for each corridor.", icon: "route" },
    { href: "/routes", title: "All routes", body: "Intercity, airport and cross-border.", icon: "map" },
    { href: "/border-crossing", title: "Border crossings", body: "How each GCC and Jordan land border works.", icon: "flag" },
    { href: "/fleet", title: "Our vehicles", body: "Seats and luggage space compared.", icon: "users" },
  ],
  related: ["/blog/riyadh-to-jeddah-travel", "/guides/rent-a-car-vs-private-driver", "/blog/fly-or-drive-saudi-to-uae"],
};

export default function LongDistancePrivateTransfersGuide() {
  return <ArticlePage data={data} />;
}
