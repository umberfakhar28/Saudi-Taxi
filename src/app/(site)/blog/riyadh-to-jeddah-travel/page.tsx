import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Riyadh to Jeddah by Road: 950 km, Time, Stops & Options",
  brandSuffix: false,
  description: "Riyadh to Jeddah is about 950 km by road, 10–11 hours on Highway 40 via Taif. Flight, car with driver, self-drive and coach compared; no direct train yet.",
  path: "/blog/riyadh-to-jeddah-travel",
});

/*
 * Blog wave 2 (23 Dec 2026): moved from BlogPost onto ArticlePage. The
 * site's best-ranking blog post (524 impressions, position 9 in the 28 days
 * to 23 Dec), so the title, meta, H1 and every fact are unchanged from the
 * September 2026 rewrite: 950–1,000 km and 10–11 hours (as on
 * /distance/riyadh-to-jeddah), SAPTCO for the coach, no direct train, no
 * fares. The Riyadh–Jeddah route page (Phase B) is not live yet, so no
 * transfer price is quoted here.
 *
 * Dec 2026 GSC review (498 impressions in December, 0 clicks): owner's
 * brief asks for numbers in the title and meta. Distance is the distance
 * page's 950 km (OSRM 955 km on Highway 40). Added: road timeline via
 * Taif, the official rail links, and two booking links (WhatsApp quote:
 * no Riyadh–Jeddah route page or fare exists).
 */

const data: ArticleData = {
  path: "/blog/riyadh-to-jeddah-travel",
  kind: "blog",
  topic: "destinations",
  h1: "Riyadh to Jeddah: 950 km by Road, Flights and Every Option Compared",
  lead: "**Most people fly: the flight is about an hour and a half, against 10–11 hours of continuous driving.** Driving yourself or taking a private transfer makes sense when you need a vehicle at the other end, are travelling as a group, or are carrying more than an airline allows. The intercity coach is the cheapest option and also the slowest. There is currently no direct passenger train between the two cities.",
  description: "Riyadh to Jeddah is about 950 km by road, 10–11 hours on Highway 40 via Taif. Flight, car with driver, self-drive and coach compared; no direct train yet.",
  published: "2025-06-01",
  updated: "2026-12-29",
  quickAnswer: {
    stats: [
      { icon: "plane", label: "Flight", value: "About 1.5 h in the air" },
      { icon: "car", label: "By road", value: "10–11 h of driving" },
      { icon: "route", label: "Distance", value: "About 950 km (Highway 40)" },
      { icon: "train", label: "Train", value: "No direct line" },
    ],
    points: [
      "**Fly** if you travel alone or on a tight schedule: 4–5 hours door to door.",
      "**Drive or take a private transfer** for groups, heavy luggage, or a stop in Taif.",
      "The **SAPTCO coach** is the cheapest, at 12 hours or more.",
      "The **Haramain railway** links Jeddah with Makkah and Madinah, but not Riyadh.",
      "**Going by road with family or luggage?** Book a [car with driver](/car-with-driver-saudi-arabia) from Riyadh to Jeddah: one car door to door, priced on WhatsApp.",
    ],
  },
  cta: {
    heading: "Plan your Riyadh to Jeddah trip",
    body: "Airport transfers at both ends if you fly, or one car door to door if you go by road. Tell us your dates and group.",
    waMessage: "Hi, I'm travelling from Riyadh to Jeddah. Date:  Passengers and bags:  Flying or by road:",
    bookHref: "/book-online",
    route: "Riyadh-Jeddah",
  },
  sections: [
    {
      id: "fly",
      heading: "Option 1: Fly (about 1.5 hours in the air)",
      toc: "Fly",
      blocks: [
        { type: "p", text: "Saudia, flynas and flyadeal all fly between Riyadh and Jeddah, with frequent departures through the day. Once you add getting to the airport, checking in and reaching your hotel at the other end, the door-to-door time is typically 4–5 hours. Fares vary by date and carrier, and booking early is usually the cheapest way to fly." },
        { type: "p", text: "Best for business travellers, solo travellers and anyone on a tight schedule, with airport transfers at both ends: [Riyadh airport (RUH)](/riyadh-airport-taxi-service) and [Jeddah airport (KAIA)](/jeddah-airport-taxi-service)." },
      ],
    },
    {
      id: "drive",
      heading: "Option 2: Drive yourself (10–11 hours)",
      toc: "Drive yourself",
      blocks: [
        { type: "p", text: "The road route runs about 950 km west across the country on Highway 40 via Taif, crossing from the central Najd plateau to the Hejaz coast. Allow 10–11 hours of continuous driving, and more in practice once you stop for rest, meals and fuel. Driver fatigue is the real consideration on a trip this long, so many people break it with an overnight stop." },
        { type: "p", text: "Best for travellers who need their own car in Jeddah, road-trip enthusiasts, or anyone moving belongings. Route details: [Riyadh to Jeddah distance and drive time](/distance/riyadh-to-jeddah)." },
      ],
    },
    {
      id: "road-timeline",
      heading: "Riyadh to Jeddah by road, stop by stop",
      toc: "Road timeline",
      blocks: [
        { type: "p", text: "About 950 km and 10–11 hours of driving; with rest stops most travellers spend 11–12 hours on the road. Leave early to reach the mountains around Taif in daylight." },
        {
          type: "timeline",
          items: [
            { when: "Start · Riyadh", title: "Early-morning pickup", body: "From your home or hotel, west out of the city on Highway 40." },
            { when: "About 750 km", title: "Across the Najd to Taif", body: "The long straight part of the trip, with two planned rest stops for prayer, food and fuel." },
            { when: "Taif", title: "The natural break", body: "A mountain city about 2 hours from Jeddah: the place for a long lunch or an overnight stop." },
            { when: "Down to the coast", title: "Taif to Jeddah", body: "The descent to the Red Sea. Non-Muslims follow the signed road that bypasses Makkah; your driver knows it." },
            { when: "Arrive · Jeddah", title: "Drop-off at your door", body: "Hotel, home or King Abdulaziz International Airport." },
          ],
        },
        { type: "callout", tone: "tip", title: "Make a two-day trip of it", text: "Stopping overnight in Taif turns a long day into two easy ones, and the mountain air is a bonus in summer. More detail: [Riyadh to Jeddah distance by road](/distance/riyadh-to-jeddah)." },
        { type: "cta", heading: "Riyadh to Jeddah by car with driver", body: "One car from your door in Riyadh to your address in Jeddah, with rest stops and an optional night in Taif. Send your date and group on WhatsApp for a price." },
      ],
    },
    {
      id: "private",
      heading: "Option 3: Private intercity transfer",
      toc: "Private transfer",
      blocks: [
        { type: "p", text: "A private transfer takes you from your Riyadh address to your Jeddah hotel in one vehicle, with no airport queues, no airline baggage allowances and a departure time you choose. The road time is the same as driving yourself, but the driver handles the navigation and the long day at the wheel." },
        { type: "p", text: "Best for families, groups and executives who value door-to-door travel, or anyone with more luggage than a flight allows." },
      ],
    },
    {
      id: "coach",
      heading: "Option 4: Intercity coach (12+ hours)",
      toc: "Coach",
      blocks: [
        { type: "p", text: "SAPTCO, the Saudi Public Transport Company, runs intercity coach services on this route from its bus stations. With stops, the journey takes 12 hours or more. It's the most affordable way to travel, but also the most time-consuming, and it runs to fixed departure times." },
      ],
    },
    {
      id: "train",
      heading: "Is there a train from Riyadh to Jeddah?",
      toc: "Train",
      blocks: [
        { type: "p", text: "Not directly. The [Haramain high-speed railway](https://hhr.sa) links Jeddah with Makkah and Madinah, but it doesn't reach Riyadh, and the passenger lines of [Saudi Arabia Railways (SAR)](https://www.sar.com.sa) run from Riyadh east to Dammam and north toward Qassim rather than west to the Red Sea coast. For now, a Riyadh–Jeddah journey means flying, driving or taking the coach." },
        { type: "callout", tone: "info", title: "A Riyadh–Jeddah railway is planned", text: "The Saudi Landbridge line between Riyadh and Jeddah is planned, and Saudi Railways has said it will be delivered in phases by 2034. Until then, there is no passenger train on this route." },
      ],
    },
    {
      id: "compared",
      heading: "The options side by side",
      toc: "Comparison table",
      blocks: [
        { type: "table", head: ["Option", "Time", "Best for", "Trade-off"], rows: [
          ["Flight", "About 1.5 hours in the air; 4–5 hours door to door", "Solo and business travellers, tight schedules", "Airport time at both ends; baggage allowances"],
          ["Drive yourself", "10–11 hours of driving, more with stops", "Travellers who need their own car in Jeddah", "A very long day at the wheel"],
          ["Private transfer", "Same road time, door to door", "Families, groups, heavy luggage", "A long journey — plan rest stops"],
          ["Coach (SAPTCO)", "12+ hours including stops", "The tightest budgets", "The slowest option; fixed departure times"],
        ] },
      ],
    },
    {
      id: "when-private",
      heading: "When a private transfer beats flying",
      toc: "When the road wins",
      blocks: [
        { type: "p", text: "Flying wins for most single travellers. The balance shifts when the group gets bigger or the luggage gets heavier, because each flight seat is paid for individually while a private vehicle carries the whole group for one booking." },
        { type: "list", items: [
          "Groups of four or more, where several flight tickets plus two sets of airport transfers add up",
          "Travellers moving belongings, equipment or more luggage than an airline allows",
          "Anyone who would rather avoid airports entirely, or who doesn't fly",
          "Trips with a stop along the way — a private transfer can pause in Taif, a flight can't",
        ] },
      ],
    },
    {
      id: "recommendation",
      heading: "Our recommendation",
      toc: "Recommendation",
      blocks: [
        { type: "p", text: "For most travellers, flying is the best option: book early for the best fares and pair the flight with airport transfers at both ends. For families or groups of four or more, a private intercity transfer becomes cost-competitive and is far more comfortable than the coach." },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "How far is Riyadh to Jeddah by road?", a: "About 950 km on Highway 40 via Taif, 10–11 hours of driving plus rest stops." },
    { q: "Is there a train from Riyadh to Jeddah?", a: "Not directly. The Haramain high-speed railway connects Jeddah with Makkah and Madinah but doesn’t reach Riyadh, so the practical options are flying, driving or taking the coach." },
    { q: "Is it cheaper to fly or drive for a family?", a: "It depends on the size of the group. Each flight seat is paid for individually, while a private vehicle carries the whole group for one booking — so for four or more travellers a private transfer often compares well, especially once airport transfers at both ends are counted." },
    { q: "Can I break the drive with an overnight stop?", a: "Yes, and on a 10–11 hour drive many people do. The route passes Taif, which is a natural place to break the journey. A private transfer can be arranged with a stop built in." },
    { q: "How far are the airports from the city centres?", a: "King Khalid International is about 35 km north of central Riyadh, and King Abdulaziz International is about 19 km north of central Jeddah — worth allowing for when you compare door-to-door times." },
    { q: "Which bus company runs Riyadh to Jeddah?", a: "SAPTCO, the Saudi Public Transport Company, operates intercity coach services on this route. The journey takes 12 hours or more with stops." },
  ],
  routes: [
    { href: "/distance/riyadh-to-jeddah", title: "Riyadh to Jeddah distance", body: "Road distance, drive time and the route.", icon: "route" },
    { href: "/riyadh-airport-taxi-service", title: "Riyadh airport taxi", body: "To King Khalid International, about 35 km.", icon: "plane" },
    { href: "/jeddah-airport-taxi-service", title: "Jeddah airport taxi", body: "From KAIA into Jeddah, about 19 km.", icon: "plane" },
    { href: "/services/jeddah", title: "Jeddah with a driver", body: "Getting around once you arrive.", icon: "car" },
    { href: "/fleet", title: "Our vehicles", body: "Sedans to vans for a long journey.", icon: "users" },
  ],
  related: ["/guides/long-distance-private-transfers", "/blog/getting-around-riyadh", "/guides/king-abdulaziz-airport"],
  sourcesNote: "Road distance: our [distance page](/distance/riyadh-to-jeddah) (OSRM road routing, 955 km on Highway 40, checked 20 November 2026). Rail: [Haramain High Speed Railway](https://hhr.sa) and [Saudi Arabia Railways](https://www.sar.com.sa); Landbridge timing as reported by Saudi Railways (Saudi Gazette, 2025). Coach: [SAPTCO](https://www.saptco.com.sa).",
};

export default function Post() {
  return <ArticlePage data={data} />;
}
