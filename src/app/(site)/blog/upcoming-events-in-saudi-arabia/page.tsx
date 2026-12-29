import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Saudi Events Jan–Mar 2027: Saudi Cup, AlUla & Seasons",
  brandSuffix: false,
  description: "Saudi events January to March 2027: the Saudi Cup in Riyadh, AlUla Arts Festival, Khobar Season and an expo, plus the drive from Bahrain, Qatar or Kuwait.",
  path: "/blog/upcoming-events-in-saudi-arabia",
  ogImage: "/images/blog/events/saudi-events-cover-og.webp",
  ogImageAlt: "Saudi Arabia events, January to March 2027, by Gulf Trip Service",
});

/*
 * Blog batch 2 (Dec 2026): event guide, evergreen URL (no year in the slug).
 * Refresh each season: see docs/seo/content/event-guides.md.
 *
 * Intent (Search Console, Nov 2026): riyadh taxi service, chauffeur service
 * riyadh, riyadh airport taxi, alula taxi / tour, taxi service khobar,
 * bahrain to dammam / khobar taxi, bahrain to riyadh by car, qatar to
 * riyadh taxi (taxi from doha to riyadh), kuwait to riyadh taxi. Angle: GCC
 * visitors driving in for the winter seasons.
 *
 * Facts checked on 1 Dec 2026:
 * - Riyadh Season: opened 21 Oct 2026, announced as a ten-week programme
 *   (Gulf News / Arab News, citing the GEA chairman). No official end date
 *   found, so the card covers December only and says to check January.
 *   riyadhseason.com is the official site (script-only, links as Source).
 * - Khobar Season: 13 Nov 2026 – 5 Feb 2027, 10+ locations (Eastern
 *   Province Development Authority + Saudi Tourism Authority announcement,
 *   as reported by Sayidaty, 5 Nov 2026).
 * - AlUla: dated December/January events from Experience AlUla's What's On
 *   (official). The "AlUla Moments 1 Oct – 1 Jan" window was not found.
 * - "The Arena Riyadh, 26–28 Jan 2027": the event at The Arena on those
 *   dates on an organiser's site is the Saudi Franchise Expo.
 * No prices (Kuwait fares differ between branches), attendance or quotes.
 *
 * Road figures from the route pages: Bahrain–Riyadh ~470 km, 4.5–5.5 hrs;
 * Doha–Riyadh ~580 km, 6.5–7.5 hrs; Kuwait–Riyadh ~648 km, ~7 h 40 min
 * plus the border; Dammam–Riyadh ~400 km, ~4 hrs; Bahrain–Dammam 1–2 hrs
 * with the causeway; Doha–Dammam ~330 km, 4.5–5.5 hrs. Madinah–AlUla
 * ~340 km from OSRM (1 Dec 2026).
 *
 * Refreshed 29 Dec 2026 for January–March 2027 (owner's brief: remove past
 * events, add confirmed Jan–Mar 2027 events from official sources only):
 * - Removed: Riyadh Season card (the ten-week programme from 21 Oct is
 *   over; zone end dates found only on unofficial sites, so a paragraph
 *   points to the official site instead), AlUla Half Marathon (19 Dec).
 * - Added: Saudi Cup 5–6 Feb 2027 (Jockey Club of Saudi Arabia 2026–27
 *   season calendar, reported by Thoroughbred Daily News; King Abdulaziz
 *   Cup 12 Mar, season to 17 Apr); AlUla Arts Festival 15 Jan – 6 Feb 2027
 *   (Experience AlUla / RCU, reported by Arab News and Asharq Al-Awsat).
 * - Not added: Dakar 2027 (moved to Portugal and Morocco, Oct 2026), the
 *   Diriyah E-Prix (Formula E's Saudi round moved to Jeddah in April 2027).
 * - Ramadan: expected from about 8 Feb 2027 (Umm al-Qura), Eid al-Fitr
 *   about 9 Mar, both subject to moon sighting.
 * - Third month tab (m3) added to EventItem and MonthFilter.
 */
const data: ArticleData = {
  path: "/blog/upcoming-events-in-saudi-arabia",
  kind: "blog",
  topic: "events",
  h1: "Saudi Arabia Events January to March 2027: Saudi Cup, AlUla Arts Festival & Travel Tips",
  lead: "The first months of 2027 bring the **AlUla Arts Festival** (15 January – 6 February), the **Saudi Franchise Expo** in Riyadh (26–28 January) and the **Saudi Cup** horse race in Riyadh (5–6 February), while **Khobar Season** runs on the Gulf coast until 5 February. **Ramadan** is expected from about 8 February. From Bahrain, Qatar or Kuwait, all of them are a drive away.",
  description: "Saudi events January to March 2027: the Saudi Cup in Riyadh, AlUla Arts Festival, Khobar Season and an expo, plus the drive from Bahrain, Qatar or Kuwait.",
  published: "2026-12-01",
  updated: "2026-12-29",
  ogImage: "/images/blog/events/saudi-events-cover-og.webp",
  cover: { src: "/images/blog/events/saudi-events-cover.webp", srcSet: "/images/blog/events/saudi-events-cover-800.webp 800w, /images/blog/events/saudi-events-cover.webp 1600w", sizes: "(max-width: 700px) calc(100vw - 32px), 760px", alt: "Saudi Arabia events this winter, from Riyadh lights to AlUla rocks", width: 1600, height: 900 },
  quickAnswer: {
    stats: [
      { icon: "trophy", label: "Headline event", value: "Saudi Cup, Riyadh, 5–6 Feb" },
      { icon: "pin", label: "Cities", value: "Riyadh, AlUla, Al Khobar" },
      { icon: "calendar", label: "Months", value: "January – March 2027" },
      { icon: "moon", label: "Ramadan", value: "Expected from about 8 Feb" },
    ],
    points: [
      "**Going to Riyadh for the Saudi Cup?** Book a [Bahrain to Riyadh taxi](/bahrain-to-riyadh-taxi-service) or a [Doha to Riyadh taxi](/qatar-to-riyadh-taxi-service): one car through the border.",
      "**Bahrain is closest:** Al Khobar is 1–2 hours away and Riyadh about 4.5–5.5 hours across the **King Fahd Causeway**.",
      "From **Doha** the road crosses at **Salwa (Abu Samra)**; from **Kuwait**, at **Al Khafji (Al Nuwaiseeb)**.",
      "Each event below links to its **official source**. Dates and line-ups can change, so check before you travel.",
    ],
  },
  cta: {
    heading: "Book a private car to Saudi events",
    body: "Door to door from Bahrain, Doha or Kuwait to Riyadh or Al Khobar, with one driver through the border.",
    waMessage: "Hi, I'd like a private car to an event in Saudi Arabia.",
    bookHref: "/book-online?service=private-taxi&from=Bahrain&to=Riyadh",
    route: "GCC-Saudi events",
  },
  travel: {
    tag: "Events Guide",
    crumb: "Events",
    city: "Saudi Arabia",
    factsTitle: "At a glance",
    video: { src: "/videos/blog/saudi-events-video.mp4", poster: "/images/blog/events/saudi-events-video-poster.webp", label: "Video: private car ride to Riyadh Season, AlUla and Khobar", width: 720, height: 1280 },
    months: [
      { id: "m1", label: "January 2027" },
      { id: "m2", label: "February 2027" },
      { id: "m3", label: "March 2027" },
    ],
    sidebar: {
      title: "Plan your event ride",
      body: "A private car from Bahrain, Qatar or Kuwait to your Saudi venue or hotel, and back after the event.",
      routesHeading: "Popular routes for these events",
      routes: [
        { href: "/bahrain-to-riyadh-taxi-service", title: "Bahrain → Riyadh", line: "~470 km · 4.5–5.5 hrs", icon: "car" },
        { href: "/qatar-to-riyadh-taxi-service", title: "Doha → Riyadh", line: "~580 km · 6.5–7.5 hrs", icon: "car" },
        { href: "/kuwait-to-riyadh-taxi-service", title: "Kuwait → Riyadh", line: "~648 km · plus the border", icon: "car" },
        { href: "/bahrain-to-dammam-taxi-service", title: "Bahrain → Dammam & Khobar", line: "1–2 hrs with the causeway", icon: "car" },
        { href: "/riyadh-airport-taxi-service", title: "Riyadh Airport (RUH)", line: "Meet & greet · 35 km to the city", icon: "plane" },
      ],
    },
    events: [
      {
        id: "saudi-cup",
        name: "The Saudi Cup 2027",
        group: "Riyadh",
        city: "Riyadh",
        category: "Sport",
        badge: { big: "5–6", small: "Feb" },
        dates: "5–6 February 2027 · King Abdulaziz Cup 12 March",
        months: ["m2", "m3"],
        venue: "King Abdulaziz Racecourse, Riyadh",
        body: "One of the world's richest horse races, run over two days with the **Saudi Derby** on Saudi Cup day, 6 February. It sits inside the Riyadh racing season, which carries on to April, with the **King Abdulaziz Cup** on 12 March. Check the official site for tickets and gate times.",
        source: { href: "https://thesaudicup.com.sa/", label: "The Saudi Cup (Jockey Club of Saudi Arabia)" },
        getThere: [
          { from: "Bahrain → Riyadh", time: "~470 km · 4.5–5.5 hrs", href: "/bahrain-to-riyadh-taxi-service" },
          { from: "Doha → Riyadh", time: "~580 km · 6.5–7.5 hrs", href: "/qatar-to-riyadh-taxi-service" },
          { from: "Kuwait City → Riyadh", time: "~648 km · 7 h 40 + border", href: "/kuwait-to-riyadh-taxi-service" },
          { from: "RUH Airport → your zone", time: "Airport pickup", href: "/riyadh-airport-taxi-service" },
        ],
        ride: { event: "the Saudi Cup", place: "King Abdulaziz Racecourse, Riyadh", date: "5–6 February 2027", label: "the Saudi Cup" },
        tableLink: { href: "/bahrain-to-riyadh-taxi-service", label: "Bahrain → Riyadh" },
      },
      {
        id: "khobar-season",
        image: { src: "/images/blog/events/khobar-season.webp", srcSet: "/images/blog/events/khobar-season-600.webp 600w, /images/blog/events/khobar-season.webp 1200w", sizes: "(max-width: 700px) calc(100vw - 32px), 690px", alt: "Khobar Season evening on the Al Khobar corniche", width: 1200, height: 900 },
        name: "Khobar Season 2026",
        group: "Al Khobar",
        city: "Al Khobar",
        category: "Season",
        badge: { big: "To 5", small: "Feb" },
        dates: "13 November 2026 – 5 February 2027",
        months: ["m1", "m2"],
        // On since November; the card now covers January and early February.
        venue: "More than 10 locations across Al Khobar",
        body: "The second Khobar Season, announced by the Eastern Province Development Authority with the Saudi Tourism Authority, spreads its events over more than ten locations in the city. It runs to 5 February, which makes it an easy weekend plan from Bahrain.",
        source: { href: "https://www.sayidaty.net/%D8%A8%D9%84%D8%B3/%D8%A3%D8%AE%D8%A8%D8%A7%D8%B1/1841701-%D9%85%D9%88%D8%B3%D9%85-%D8%A7%D9%84%D8%AE%D8%A8%D8%B1", label: "Season announcement (Sayidaty, Arabic)" },
        getThere: [
          { from: "Bahrain → Al Khobar", time: "1–2 hrs with the causeway", href: "/bahrain-to-dammam-taxi-service" },
          { from: "Doha → Eastern Province", time: "~330 km · 4.5–5.5 hrs", href: "/qatar-to-dammam-taxi-service" },
          { from: "Getting around Al Khobar", time: "City rides", href: "/services/khobar" },
        ],
        ride: { event: "Khobar Season", place: "Al Khobar", date: "", label: "Khobar Season", message: "Hi, I want a ride to Khobar Season in Al Khobar. My date and location: " },
        tableLink: { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain → Al Khobar" },
      },
      {
        id: "alula-winter-events",
        image: { src: "/images/blog/events/alula-moments.webp", srcSet: "/images/blog/events/alula-moments-600.webp 600w, /images/blog/events/alula-moments.webp 1200w", sizes: "(max-width: 700px) calc(100vw - 32px), 690px", alt: "AlUla rock formations at sunset", width: 1200, height: 900 },
        name: "AlUla Arts Festival and winter events",
        group: "AlUla",
        city: "AlUla",
        category: "Festival",
        badge: { big: "15 Jan", small: "to 6 Feb" },
        dates: "Arts Festival 15 Jan – 6 Feb 2027 · Trail Race 22 Jan · Ibn Battuta experience to 16 Jan",
        months: ["m1", "m2"],
        venue: "AlJadidah Arts District and sites across AlUla",
        body: "The sixth **AlUla Arts Festival**, themed *Rhythms of the Earth*, runs from 15 January to 6 February 2027 in the AlJadidah Arts District, with exhibitions, film, music and guided tours. The same weeks bring the **AlUla Trail Race** on 22 January, and the **In the Footsteps of Ibn Battuta** experience runs until 16 January.",
        source: { href: "https://www.experiencealula.com/en/whats-on", label: "Experience AlUla" },
        getThere: [
          { from: "AlUla Airport (ULH) pickup", time: "To your hotel", href: "/alula-airport-taxi-service" },
          { from: "Madinah → AlUla", time: "~340 km · about 5 hrs", href: "/reliable-alula-tour-taxi-service-in-saudi-arabia" },
        ],
        ride: { event: "the AlUla Arts Festival", place: "AlUla", date: "", label: "AlUla", message: "Hi, I want a ride in AlUla for the Arts Festival. My dates: " },
        tableLink: { href: "/alula-airport-taxi-service", label: "AlUla Airport (ULH) pickup" },
      },
      {
        id: "saudi-franchise-expo",
        image: { src: "/images/blog/events/the-arena-riyadh.webp", srcSet: "/images/blog/events/the-arena-riyadh-600.webp 600w, /images/blog/events/the-arena-riyadh.webp 1200w", sizes: "(max-width: 700px) calc(100vw - 32px), 690px", alt: "Modern arena venue in Riyadh lit up at night", width: 1200, height: 900 },
        name: "Saudi Franchise Expo 2027",
        group: "Riyadh",
        city: "Riyadh",
        category: "Business",
        badge: { big: "26–28", small: "Jan" },
        dates: "26–28 January 2027",
        months: ["m1"],
        venue: "The Arena, Riyadh",
        body: "A trade show for franchise brands and investors. The organiser lists the Riyadh edition at The Arena on 26–28 January 2027; check its site for visitor registration.",
        source: { href: "https://www.saudifranchiseexpo.com/", label: "Saudi Franchise Expo" },
        getThere: [
          { from: "Dammam → The Arena", time: "~400 km · ~4 hrs", href: "/dammam-to-riyadh-taxi-service" },
          { from: "Bahrain–Riyadh road guide", time: "Distance & stops", href: "/distance/bahrain-to-riyadh" },
        ],
        ride: { event: "the Saudi Franchise Expo", place: "The Arena, Riyadh", date: "26–28 January 2027", label: "The Arena Riyadh" },
        tableLink: { href: "/dammam-to-riyadh-taxi-service", label: "Dammam → The Arena" },
      },
    ],
  },
  sections: [
    {
      id: "at-a-glance",
      heading: "Saudi Arabia events, January to March 2027",
      toc: "All events by month",
      blocks: [
        { type: "p", text: "Pick a month to filter the table and the cards below. Tap an event name to jump to its details." },
        { type: "monthFilter" },
        { type: "eventTable", caption: "Saudi Arabia events, January – March 2027" },
        { type: "callout", tone: "info", title: "Ramadan and Eid in 2027", text: "Ramadan is expected to begin on about **8 February 2027** and Eid al-Fitr on about **9 March**, confirmed by moon sighting. Event hours shift to the evening, and the roads are busiest just before iftar." },
      ],
    },
    {
      id: "riyadh",
      heading: "Riyadh: the Saudi Cup and a January expo",
      toc: "Riyadh",
      blocks: [
        { type: "events", group: "Riyadh" },
        { type: "p", text: "**Riyadh Season:** the main ten-week programme that opened on 21 October 2026 is over, but some zones stay open into 2027. Check the [official Riyadh Season site](https://riyadhseason.com/) for what is open on your dates." },
        { type: "p", text: "Inside the city, a [chauffeur service in Riyadh](/services/riyadh) takes you between your hotel and the zones, and back late at night." },
        {
          type: "cta",
          image: { src: "/images/blog/events/event-ride-cta-banner.webp", srcSet: "/images/blog/events/event-ride-cta-banner-1200.webp 1200w, /images/blog/events/event-ride-cta-banner.webp 2400w", sizes: "(max-width: 700px) calc(100vw - 32px), 760px", alt: "Private car drop-off at an event venue", width: 2400, height: 800 },
          heading: "Going to the Saudi Cup? Book a private car from Bahrain, Qatar or Kuwait",
          body: "One driver from your door to your Riyadh hotel, through the border, and the ride home when you're ready.",
        },
      ],
    },
    {
      id: "alula",
      heading: "AlUla: the Arts Festival and a trail race",
      toc: "AlUla",
      blocks: [
        { type: "events", group: "AlUla" },
        { type: "p", text: "Between events, an [AlUla tour taxi](/reliable-alula-tour-taxi-service-in-saudi-arabia) can take you to Hegra, Elephant Rock and Jabal Ikmah at your own pace." },
        { type: "cta", heading: "A driver for your AlUla days", body: "Pickup at AlUla airport, then the festival, Hegra and the old town at your own pace, with the price agreed on WhatsApp." },
      ],
    },
    {
      id: "al-khobar",
      heading: "Al Khobar: Khobar Season on the Gulf coast",
      toc: "Al Khobar",
      blocks: [
        { type: "events", group: "Al Khobar" },
        { type: "p", text: "Need a [taxi service in Khobar](/services/khobar) for the evenings? A [private driver](/car-with-driver-saudi-arabia) saves you hunting for parking near busy venues." },
      ],
    },
    {
      id: "getting-there",
      heading: "Coming from Bahrain, Qatar or Kuwait",
      toc: "Getting there from the GCC",
      blocks: [
        { type: "p", text: "From Bahrain, Qatar and Kuwait it is a few hours by road. A private driver takes you door to door, stays with you through the border and drops you at your hotel or the venue." },
        {
          type: "table",
          caption: "Driving times to the event cities",
          head: ["From → to", "Distance", "Time", "Book"],
          rows: [
            ["Bahrain → Riyadh", "~470 km", "4.5–5.5 hrs", "[Bahrain to Riyadh taxi](/bahrain-to-riyadh-taxi-service)"],
            ["Doha → Riyadh", "~580 km", "6.5–7.5 hrs", "[Taxi from Doha to Riyadh](/qatar-to-riyadh-taxi-service)"],
            ["Kuwait City → Riyadh", "~648 km", "7 h 40 + border", "[Kuwait to Riyadh taxi](/kuwait-to-riyadh-taxi-service)"],
            ["Bahrain → Dammam / Khobar", "~65 km", "1–2 hrs", "[Bahrain to Khobar taxi](/bahrain-to-dammam-taxi-service)"],
            ["Dammam → Riyadh", "~400 km", "~4 hrs", "[Dammam to Riyadh by car](/dammam-to-riyadh-taxi-service)"],
          ],
          note: "Times include the causeway or border, except Kuwait, where border time varies. More detail: [how far Bahrain is from Riyadh by car](/distance/bahrain-to-riyadh).",
        },
        { type: "p", text: "Flying in instead? Book a [Riyadh airport taxi](/riyadh-airport-taxi-service) from King Khalid International (RUH), or a [pickup at AlUla airport](/alula-airport-taxi-service) for the AlUla events." },
      ],
    },
    {
      id: "tips",
      heading: "Travel tips for Saudi event days",
      toc: "Travel tips",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "calendar", text: "**Book early for weekends.** Weekend evenings are the peak time for events, so reserve your car and hotel early." },
            { icon: "flag", text: "**Time the border.** The **King Fahd Causeway** and **Salwa** queues vary by hour; weekend and holiday evenings are slower." },
            { icon: "document", text: "**Check your documents.** Look up the Saudi entry rules for your nationality on official government sites before you travel." },
            { icon: "traffic", text: "**Expect event traffic.** Roads around the Riyadh Season zones get busy in the evenings, so leave extra time." },
            { icon: "pin", text: "**Agree a pickup point.** Large zones have several gates: send your driver a pin and a time a little after the end." },
            { icon: "moon", text: "**Plan the late ride home.** Shows often finish late, so book the return with the outbound trip." },
          ],
        },
        { type: "callout", tone: "info", title: "Also travelling to UAE events?", text: "See [UAE events in December and January](/blog/upcoming-events-in-uae): the Abu Dhabi Grand Prix, GITEX Global and the Al Dhafra Festival." },
      ],
    },
  ],
  faqs: [
    { q: "When is the Saudi Cup 2027?", a: "On **5–6 February 2027** at King Abdulaziz Racecourse in Riyadh." },
    { q: "How do I get from Bahrain to Riyadh for an event?", a: "By road across the **King Fahd Causeway**: about **470 km** and 4.5–5.5 hours with a [private car from Bahrain to Riyadh](/bahrain-to-riyadh-taxi-service)." },
    { q: "Is there a taxi from Doha to Riyadh?", a: "Yes. A private car crosses at **Salwa (Abu Samra)**: about **580 km** and 6.5–7.5 hours. See our [Qatar to Riyadh transfers](/qatar-to-riyadh-taxi-service)." },
    { q: "How long is the drive from Kuwait to Riyadh?", a: "About **648 km**, roughly **7 h 40 min** of driving plus the border at Al Khafji. [Book a Kuwait–Riyadh car](/kuwait-to-riyadh-taxi-service) door to door." },
    { q: "When does Khobar Season 2026 end?", a: "It runs until **5 February 2027**. Check the season's official channels for the dates of individual events." },
    { q: "When is the AlUla Arts Festival 2027?", a: "From **15 January to 6 February 2027**; fly into AlUla airport (ULH) or drive from Madinah, about **340 km**." },
    { q: "Are these event dates final?", a: "Organisers can change dates, line-ups or venues. Each event links to its **official source**: check it before you book travel." },
  ],
  routes: [
    { href: "/bahrain-to-riyadh-taxi-service", title: "Bahrain → Riyadh", body: "~470 km via the King Fahd Causeway", icon: "car" },
    { href: "/qatar-to-riyadh-taxi-service", title: "Doha → Riyadh", body: "~580 km via Salwa, 6.5–7.5 hrs", icon: "car" },
    { href: "/kuwait-to-riyadh-taxi-service", title: "Kuwait → Riyadh", body: "~648 km via Al Khafji", icon: "car" },
    { href: "/bahrain-to-dammam-taxi-service", title: "Bahrain → Dammam & Khobar", body: "1–2 hrs with the causeway", icon: "car" },
    { href: "/riyadh-airport-taxi-service", title: "Riyadh Airport (RUH)", body: "Meet & greet at every terminal", icon: "plane" },
    { href: "/reliable-alula-tour-taxi-service-in-saudi-arabia", title: "AlUla tours", body: "Hegra, Elephant Rock and Jabal Ikmah", icon: "mountain" },
  ],
  related: ["/blog/upcoming-events-in-uae", "/blog/bahrain-weekend-trip-from-saudi-arabia", "/blog/doha-travel-guide-from-riyadh"],
  sourcesNote: "Event dates and venues come from each organiser's official page or the official announcement, checked on 29 December 2026: [The Saudi Cup](https://thesaudicup.com.sa/) (2026–27 season calendar as reported by Thoroughbred Daily News), [Experience AlUla](https://www.experiencealula.com/en/whats-on) (Arts Festival as reported by Arab News), [Saudi Franchise Expo](https://www.saudifranchiseexpo.com/), Khobar Season (Eastern Province Development Authority, via Sayidaty). Ramadan: Umm al-Qura calendar estimate. Road distances and times come from our route pages.",
};

export default function UpcomingEventsSaudiPage() {
  return <TravelGuidePage data={data} />;
}
