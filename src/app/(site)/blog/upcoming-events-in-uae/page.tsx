import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "UAE Events Dec 2026–Jan 2027: Dates, Venues & Travel",
  brandSuffix: false,
  description: "UAE events in December 2026 and January 2027: Abu Dhabi Grand Prix, GITEX Global, Al Dhafra Festival and more, with dates, venues and the drive from Saudi.",
  path: "/blog/upcoming-events-in-uae",
  ogImage: "/images/blog/events/uae-events-cover-og.webp",
  ogImageAlt: "UAE events in December 2026 and January 2027, by Gulf Trip Service",
});

/*
 * Blog batch 2 (Dec 2026): event guide, evergreen URL (no year in the slug).
 * Refresh each season: change the events, months, title/H1/meta and dates
 * here, keep the URL. See docs/seo/content/event-guides.md.
 *
 * Intent (Search Console, Nov 2026): riyadh to dubai taxi, car with driver
 * from riyadh to dubai, riyadh to dubai by road, dammam to abu dhabi taxi /
 * by road, dammam to dubai taxi, saudi to uae taxi, al batha border
 * crossing, riyadh to abu dhabi. This post is the "why travel" layer; the
 * route and distance pages own the booking and distance queries.
 *
 * Facts checked on 1 Dec 2026 against each event's official page (linked as
 * "Source" on each card). Dropped as unverifiable: Arabian Days Festival
 * (no 2026 dates; venue unclear), Dubai Latin Festival (official site under
 * construction), 5th Urdu Festival (no listing found). UAE National Day is
 * a date note, not a card. No prices, attendance, hours or quotes.
 *
 * Road figures: route pages (Riyadh–Dubai ~1,000 km, 11–12.5 hrs incl.
 * border; Dammam–Abu Dhabi ~700 km, 8–9.5 hrs; Dammam–Dubai ~800 km,
 * 9–10.5 hrs). Riyadh–Yas Island ~900 km and Dammam–Madinat Zayed ~640 km
 * from OSRM (1 Dec 2026), times scaled the same way as the route pages.
 */
const data: ArticleData = {
  path: "/blog/upcoming-events-in-uae",
  kind: "blog",
  topic: "events",
  h1: "UAE Events in December 2026 & January 2027: Dates, Venues & How to Get There",
  lead: "December is the UAE's busiest event month: the **Formula 1 Abu Dhabi Grand Prix** (3–6 Dec), **GITEX Global** in Dubai (7–11 Dec) and the **Al Dhafra Festival** in Madinat Zayed, with business summits later in the month. In January the Al Dhafra Festival closes with its final rounds. From Saudi Arabia, every venue is one drive across the **Al Batha** border.",
  description: "UAE events in December 2026 and January 2027: Abu Dhabi Grand Prix, GITEX Global, Al Dhafra Festival and more, with dates, venues and the drive from Saudi.",
  published: "2026-12-01",
  updated: "2026-12-21",
  ogImage: "/images/blog/events/uae-events-cover-og.webp",
  cover: { src: "/images/blog/events/uae-events-cover.webp", srcSet: "/images/blog/events/uae-events-cover-800.webp 800w, /images/blog/events/uae-events-cover.webp 1600w", sizes: "(max-width: 700px) calc(100vw - 32px), 760px", alt: "UAE events in December and January, city skyline at night with festive lights", width: 1600, height: 900 },
  quickAnswer: {
    stats: [
      { icon: "ticket", label: "Events covered", value: "5 events" },
      { icon: "pin", label: "Cities", value: "Abu Dhabi, Dubai, Al Dhafra" },
      { icon: "calendar", label: "Months", value: "December 2026 – January 2027" },
      { icon: "info", label: "Before you go", value: "Check the official site" },
    ],
    points: [
      "**2 December is UAE National Day** (Eid Al Etihad): it's a public holiday, so roads and the border can be busier around it.",
      "Driving from Saudi Arabia, all routes cross at **Al Batha (KSA) / Ghuwaifat (UAE)**. Madinat Zayed is the closest venue to the border.",
      "Each event below links to its **official source**. Dates and venues can change, so check before you travel.",
    ],
  },
  cta: {
    heading: "Book a private car to UAE events",
    body: "Door to door from Riyadh or Dammam to your venue or hotel, with one driver across the Al Batha border.",
    waMessage: "Hi, I'd like a private car from Saudi Arabia to an event in the UAE.",
    bookHref: "/book-online?service=private-taxi&from=Riyadh&to=Dubai",
    route: "Saudi-UAE events",
  },
  travel: {
    tag: "Events Guide",
    crumb: "Events",
    city: "the UAE",
    factsTitle: "At a glance",
    video: { src: "/videos/blog/uae-events-video.mp4", poster: "/images/blog/events/uae-events-video-poster.webp", label: "Video: private car ride to UAE events", width: 720, height: 1280 },
    months: [
      { id: "m1", label: "December 2026" },
      { id: "m2", label: "January 2027" },
    ],
    sidebar: {
      title: "Plan your event ride",
      body: "A private car from Riyadh or Dammam to your UAE venue, and back after the event.",
      routesHeading: "Popular routes for these events",
      routes: [
        { href: "/riyadh-to-dubai-taxi-service", title: "Riyadh → Dubai", line: "~1,000 km · 11–12.5 hrs", icon: "car" },
        { href: "/dammam-to-abu-dhabi-taxi-service", title: "Dammam → Abu Dhabi", line: "~700 km · 8–9.5 hrs", icon: "car" },
        { href: "/dammam-to-dubai-taxi-service", title: "Dammam → Dubai", line: "~800 km · 9–10.5 hrs", icon: "car" },
        { href: "/saudi-arabia-to-uae-taxi-service", title: "Saudi Arabia → UAE", line: "Any Saudi city · door to door", icon: "route" },
      ],
    },
    events: [
      {
        id: "abu-dhabi-grand-prix",
        image: { src: "/images/blog/events/abu-dhabi-grand-prix-ride.webp", srcSet: "/images/blog/events/abu-dhabi-grand-prix-ride-600.webp 600w, /images/blog/events/abu-dhabi-grand-prix-ride.webp 1200w", sizes: "(max-width: 700px) calc(100vw - 32px), 690px", alt: "Night race at a marina circuit during the Abu Dhabi Grand Prix weekend", width: 1200, height: 900 },
        name: "Formula 1 Abu Dhabi Grand Prix",
        group: "Abu Dhabi",
        city: "Abu Dhabi",
        category: "Sport",
        badge: { big: "3–6", small: "Dec" },
        dates: "3–6 December 2026",
        months: ["m1"],
        venue: "Yas Marina Circuit, Yas Island",
        body: "The 2026 Formula 1 season ends at Yas Marina Circuit on Yas Island. Visit Abu Dhabi says grandstand ticket holders also get entry to one Yas Island theme park and one cultural attraction between 2 and 7 December, so check what your ticket includes.",
        source: { href: "https://visitabudhabi.ae/en/events/platinum-events/f1-etihad-abudhabi-grand-prix", label: "Visit Abu Dhabi" },
        getThere: [
          { from: "Dammam → Yas Island", time: "~700 km · 8–9.5 hrs", href: "/dammam-to-abu-dhabi-taxi-service" },
          { from: "Riyadh → Yas Island", time: "~960 km · 10–11.5 hrs", href: "/riyadh-to-abu-dhabi-taxi-service" },
        ],
        ride: { event: "the Abu Dhabi Grand Prix", place: "Yas Marina Circuit, Abu Dhabi", date: "3–6 December 2026", label: "Yas Marina Circuit" },
        tableLink: { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam → Abu Dhabi" },
      },
      {
        id: "al-dhafra-festival",
        image: { src: "/images/blog/events/al-dhafra-festival.webp", srcSet: "/images/blog/events/al-dhafra-festival-600.webp 600w, /images/blog/events/al-dhafra-festival.webp 1200w", sizes: "(max-width: 700px) calc(100vw - 32px), 690px", alt: "Camels and Bedouin heritage at Al Dhafra Festival in the desert", width: 1200, height: 900 },
        name: "Al Dhafra Festival",
        group: "Al Dhafra",
        city: "Al Dhafra Region",
        category: "Festival",
        badge: { big: "3 Dec", small: "to 12 Jan" },
        dates: "Madinat Zayed stage 3–10 Dec 2026 · Finale 12–19 Dec · Elite rounds 3–12 Jan 2027",
        months: ["m1", "m2"],
        venue: "Madinat Zayed, Al Dhafra Region (3–10 Dec stage)",
        body: "The 20th Al Dhafra Festival is a season of camel competitions and heritage contests that moves between Abu Dhabi's regions. The schedule puts the Madinat Zayed stage on 3–10 December, the finale on 12–19 December, and the elite rounds on 3–12 January 2027. During the finale, heritage competitions run at the Al Dhafra Traditional Market.",
        source: { href: "https://www.mediaoffice.abudhabi/en/arts-culture/under-patronage-of-uae-president-20th-al-dhafra-festival-to-begin-october-27/", label: "Abu Dhabi Media Office" },
        getThere: [
          { from: "Dammam → Madinat Zayed", time: "~640 km · 7.5–9 hrs", href: "/dammam-to-abu-dhabi-taxi-service" },
          { from: "Al Batha border tips", time: "Before you cross", href: "/border-crossing" },
        ],
        ride: { event: "the Al Dhafra Festival", place: "Madinat Zayed, Al Dhafra Region", date: "3–10 December 2026", label: "Madinat Zayed" },
        tableLink: { href: "/distance/dammam-to-abu-dhabi", label: "Dammam–Abu Dhabi road" },
      },
      {
        id: "gitex-global",
        image: { src: "/images/blog/events/dubai-tech-expo-conference.webp", srcSet: "/images/blog/events/dubai-tech-expo-conference-600.webp 600w, /images/blog/events/dubai-tech-expo-conference.webp 1200w", sizes: "(max-width: 700px) calc(100vw - 32px), 690px", alt: "Technology exhibition hall in Dubai with digital displays", width: 1200, height: 900 },
        name: "GITEX Global 2026",
        group: "Dubai",
        city: "Dubai",
        category: "Tech expo",
        badge: { big: "7–11", small: "Dec" },
        dates: "7–11 December 2026",
        months: ["m1"],
        venue: "Summit: Dubai World Trade Centre (7 Dec) · Expo: Dubai Exhibition Centre, Expo City Dubai (8–11 Dec)",
        body: "The big tech show moves to a new home this year. The organiser lists a one-day summit at Dubai World Trade Centre on 7 December, then four expo days at Dubai Exhibition Centre in Expo City Dubai. Check which venue your pass is for before you plan the ride.",
        source: { href: "https://www.gitex.com/plan-your-visit-2026", label: "GITEX Global" },
        getThere: [
          { from: "Riyadh → Expo City Dubai", time: "~970 km · 11–12.5 hrs", href: "/riyadh-to-dubai-taxi-service" },
          { from: "Dammam → Expo City Dubai", time: "~800 km · 9–10.5 hrs", href: "/dammam-to-dubai-taxi-service" },
        ],
        ride: { event: "GITEX Global", place: "Dubai Exhibition Centre, Expo City Dubai", date: "7–11 December 2026", label: "GITEX Global" },
        tableLink: { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh → Dubai" },
      },
      {
        id: "shrm-mena-conference",
        image: { src: "/images/blog/events/dubai-tech-expo-conference.webp", srcSet: "/images/blog/events/dubai-tech-expo-conference-600.webp 600w, /images/blog/events/dubai-tech-expo-conference.webp 1200w", sizes: "(max-width: 700px) calc(100vw - 32px), 690px", alt: "Technology exhibition hall in Dubai with digital displays", width: 1200, height: 900 },
        name: "SHRM MENA Annual Conference & Expo 2026",
        group: "Dubai",
        city: "Dubai",
        category: "Business",
        badge: { big: "15–17", small: "Dec" },
        dates: "15–17 December 2026",
        months: ["m1"],
        venue: "Madinat Jumeirah, Dubai",
        body: "The region's annual HR conference and exhibition. SHRM MENA lists it for 15–17 December at Madinat Jumeirah, with the SHRM Star Awards on the closing day.",
        source: { href: "https://www.shrm.org/mena", label: "SHRM MENA" },
        getThere: [
          { from: "Dammam → Madinat Jumeirah", time: "~790 km · 9–10.5 hrs", href: "/dammam-to-dubai-taxi-service" },
          { from: "Riyadh → Madinat Jumeirah", time: "~990 km · 11–12.5 hrs", href: "/riyadh-to-dubai-taxi-service" },
        ],
        ride: { event: "the SHRM MENA Annual Conference", place: "Madinat Jumeirah, Dubai", date: "15–17 December 2026", label: "Madinat Jumeirah" },
        tableLink: { href: "/dammam-to-dubai-taxi-service", label: "Dammam → Dubai" },
      },
      {
        id: "world-sports-summit",
        image: { src: "/images/blog/events/dubai-tech-expo-conference.webp", srcSet: "/images/blog/events/dubai-tech-expo-conference-600.webp 600w, /images/blog/events/dubai-tech-expo-conference.webp 1200w", sizes: "(max-width: 700px) calc(100vw - 32px), 690px", alt: "Technology exhibition hall in Dubai with digital displays", width: 1200, height: 900 },
        name: "World Sports Summit",
        group: "Dubai",
        city: "Dubai",
        category: "Business",
        badge: { big: "28–29", small: "Dec" },
        dates: "28–29 December 2026",
        months: ["m1"],
        venue: "Madinat Jumeirah Conference & Events Centre, Dubai",
        body: "The second edition of Dubai's sports summit, organised by Dubai Sports Council: two days of talks on the business and future of sport, just before New Year.",
        source: { href: "https://www.wam.ae/en/article/c0vxk4y-dubai-host-second-edition-%E2%80%98world-sports-summit%E2%80%99", label: "WAM (Emirates News Agency)" },
        getThere: [
          { from: "Riyadh to Dubai by road", time: "Route & stops", href: "/distance/riyadh-to-dubai" },
          { from: "Any Saudi city → Dubai", time: "Door to door", href: "/saudi-arabia-to-uae-taxi-service" },
        ],
        ride: { event: "the World Sports Summit", place: "Madinat Jumeirah Conference & Events Centre, Dubai", date: "28–29 December 2026", label: "the World Sports Summit" },
        tableLink: { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia → UAE" },
      },
    ],
  },
  sections: [
    {
      id: "at-a-glance",
      heading: "UAE events in December 2026 and January 2027",
      toc: "All events by month",
      blocks: [
        { type: "p", text: "Pick a month to filter the table and the cards below. Tap an event name to jump to its details." },
        { type: "monthFilter" },
        { type: "eventTable", caption: "UAE events, December 2026 – January 2027" },
      ],
    },
    {
      id: "abu-dhabi",
      heading: "Abu Dhabi: Formula 1 on Yas Island",
      toc: "Abu Dhabi",
      blocks: [
        { type: "events", group: "Abu Dhabi" },
        {
          type: "cta",
          image: { src: "/images/blog/events/event-ride-cta-banner.webp", srcSet: "/images/blog/events/event-ride-cta-banner-1200.webp 1200w, /images/blog/events/event-ride-cta-banner.webp 2400w", sizes: "(max-width: 700px) calc(100vw - 32px), 760px", alt: "Private car drop-off at an event venue", width: 2400, height: 800 },
          heading: "Going to the Abu Dhabi Grand Prix? Book a private car from Riyadh, Dammam or Bahrain",
          body: "One driver from your door to Yas Island, across the Al Batha border, and a pickup after the race.",
        },
      ],
    },
    {
      id: "dubai",
      heading: "Dubai: GITEX Global and December summits",
      toc: "Dubai",
      blocks: [{ type: "events", group: "Dubai" }],
    },
    {
      id: "al-dhafra",
      heading: "Al Dhafra: the camel festival in Madinat Zayed",
      toc: "Al Dhafra",
      blocks: [{ type: "events", group: "Al Dhafra" }],
    },
    {
      id: "getting-there",
      heading: "Riyadh to Dubai by road, and other ways in from Saudi Arabia",
      toc: "Getting there from Saudi Arabia",
      blocks: [
        { type: "p", text: "Every road from Saudi Arabia to the UAE crosses at **Al Batha**, called **Ghuwaifat** on the UAE side. From there it's roughly 300 km to Madinat Zayed or about 370 km along the coast to Abu Dhabi city, then on to Dubai." },
        { type: "p", text: "A car with a driver from Riyadh to Dubai saves you the airport runs at both ends and keeps your group and luggage in one car. The driver stays with you through the border." },
        {
          type: "table",
          caption: "Driving times to the UAE by road (border time varies)",
          head: ["From → to", "Distance", "Time", "Book"],
          rows: [
            ["Riyadh → Dubai", "~1,000 km", "11–12.5 hrs", "[Riyadh to Dubai taxi](/riyadh-to-dubai-taxi-service)"],
            ["Riyadh → Abu Dhabi", "~960 km", "10–11.5 hrs", "[Riyadh to Abu Dhabi taxi](/riyadh-to-abu-dhabi-taxi-service)"],
            ["Dammam → Abu Dhabi", "~700 km", "8–9.5 hrs", "[Dammam to Abu Dhabi taxi](/dammam-to-abu-dhabi-taxi-service)"],
            ["Dammam → Dubai", "~800 km", "9–10.5 hrs", "[Dammam to Dubai taxi](/dammam-to-dubai-taxi-service)"],
            ["Al-Ahsa → Abu Dhabi", "~640 km", "6.5–7.5 hrs + border", "[Al-Ahsa to Abu Dhabi taxi](/al-ahsa-to-abu-dhabi-taxi-service)"],
            ["Doha → Abu Dhabi", "~600 km", "6–7 hrs + borders", "[Doha to Abu Dhabi taxi](/doha-to-abu-dhabi-taxi-service)"],
            ["Doha → Dubai", "~700 km", "7–8 hrs + borders", "[Doha to Dubai taxi](/doha-to-dubai-taxi-service)"],
          ],
          note: "Border time varies by day and hour. More detail: [how far Riyadh is from Dubai by road](/distance/riyadh-to-dubai) and [the Dammam to Abu Dhabi route, step by step](/distance/dammam-to-abu-dhabi).",
        },
        { type: "p", text: "Staying a few days after the event? Our [Dubai guide for visitors from Saudi Arabia](/destinations/dubai) covers districts, hotels and getting around." },
      ],
    },
    {
      id: "tips",
      heading: "Travel tips for UAE event days",
      toc: "Travel tips",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "calendar", text: "**Book early for peak dates.** Grand Prix weekend and the National Day holiday are the busiest days of the month." },
            { icon: "flag", text: "**Allow time at Al Batha.** Queues change by hour and day; holidays are busier. Read our [Saudi–UAE border tips](/border-crossing)." },
            { icon: "document", text: "**Check your documents.** Look up the UAE entry rules for your nationality on official government sites before you set off." },
            { icon: "traffic", text: "**Expect venue traffic.** Roads around Yas Island and Expo City are busiest just before the start and right after the finish." },
            { icon: "pin", text: "**Agree a pickup point.** Big venues have several gates: send your driver a pin or a named gate, and set a time a little after the end." },
            { icon: "clock", text: "**Arrive the day before.** Riyadh to Dubai is a full day on the road, so aim to arrive the evening before the event." },
          ],
        },
        { type: "callout", tone: "info", title: "Also going to events in Saudi Arabia?", text: "See [Saudi Arabia events in December and January](/blog/upcoming-events-in-saudi-arabia): Riyadh Season, Khobar Season, AlUla's winter calendar and January expos." },
      ],
    },
  ],
  faqs: [
    { q: "How do I get from Riyadh to the Abu Dhabi Grand Prix?", a: "By road it's about **960 km** via the **Al Batha (Ghuwaifat)** border, around 10–11.5 hours. Book a [car with a driver from Riyadh to Abu Dhabi](/riyadh-to-abu-dhabi-taxi-service) for the whole trip." },
    { q: "When and where is GITEX Global 2026?", a: "**7–11 December 2026**: the summit is at **Dubai World Trade Centre** on 7 December and the expo at **Dubai Exhibition Centre, Expo City Dubai** on 8–11 December." },
    { q: "How long is the drive from Riyadh to Dubai?", a: "About **1,000 km** and **11–12.5 hours** including the border, so plan an early start." },
    { q: "Can I take a taxi from Dammam to Abu Dhabi for an event?", a: "Yes. A private car covers the **~700 km** in **8–9.5 hours** door to door. [Book a Dammam–Abu Dhabi transfer](/dammam-to-abu-dhabi-taxi-service) to your hotel or the venue." },
    { q: "Which border do you cross from Saudi Arabia to the UAE by road?", a: "**Al Batha** on the Saudi side and **Ghuwaifat** on the UAE side. It's the only road crossing between the two countries." },
    { q: "Are these event dates final?", a: "Organisers can change dates or venues. Each event links to its **official source**: check it before you book travel." },
  ],
  routes: [
    { href: "/riyadh-to-dubai-taxi-service", title: "Riyadh → Dubai", body: "~1,000 km via Al Batha, 11–12.5 hrs", icon: "car" },
    { href: "/dammam-to-abu-dhabi-taxi-service", title: "Dammam → Abu Dhabi", body: "~700 km, 8–9.5 hrs", icon: "car" },
    { href: "/dammam-to-dubai-taxi-service", title: "Dammam → Dubai", body: "~800 km, 9–10.5 hrs", icon: "car" },
    { href: "/riyadh-to-abu-dhabi-taxi-service", title: "Riyadh → Abu Dhabi", body: "~960 km, Ertiga from 2,500 SAR per car", icon: "car" },
    { href: "/doha-to-dubai-taxi-service", title: "Doha → Dubai", body: "~700 km through Saudi Arabia", icon: "car" },
    { href: "/saudi-arabia-to-uae-taxi-service", title: "Saudi Arabia → UAE", body: "From any Saudi city to Dubai or Abu Dhabi", icon: "route" },
  ],
  related: ["/blog/upcoming-events-in-saudi-arabia", "/blog/doha-travel-guide-from-riyadh", "/blog/bahrain-weekend-trip-from-saudi-arabia"],
  sourcesNote: "Event dates and venues come from each event's official page or official news agency, checked on 1 December 2026. Road distances and times come from our route pages.",
};

export default function UpcomingEventsUaePage() {
  return <TravelGuidePage data={data} />;
}
