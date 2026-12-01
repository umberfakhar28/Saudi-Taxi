import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Bahrain Weekend Trip from Saudi Arabia: Places to Visit",
  brandSuffix: false,
  description: "A Bahrain weekend from Riyadh or Dammam: Bab Al Bahrain, Bahrain Fort, National Museum, Al Fateh Mosque and Sakhir, with causeway tips and a 2-day plan.",
  path: "/blog/bahrain-weekend-trip-from-saudi-arabia",
  ogImage: "/images/blog/bahrain-weekend-trip-from-saudi-arabia-og.jpg",
  ogImageAlt: "Bahrain weekend trip from Saudi Arabia: places to visit, by Gulf Trip Service",
});

/*
 * Blog batch 1 (30 Nov 2026), travel-guide layout.
 *
 * Intent: "Bahrain weekend trip from Saudi", "places to visit in Bahrain",
 * "best time to cross the causeway", "Bahrain visa for Saudi residents".
 * Search Console's Bahrain queries are distance and taxi questions, owned
 * by /distance/* and the route pages: this post is the leisure trip and
 * links to them.
 *
 * Does not compete with: /blog/bahrain-to-dammam-travel-options (ways to
 * travel), /guides/bahrain-saudi-commuter-guide (commuting), the route
 * pages (booking).
 *
 * Figures: route pages (Riyadh ~470 km, 4.5–5.5 hrs, from 1,250 SAR;
 * Dammam ~65 km, 1–2 hrs, from 500 SAR; Dammam Airport ~100 km, from 550
 * SAR). Inside Bahrain, OSRM from Bab Al Bahrain (30 Nov 2026): Bahrain
 * Fort ~10 min, Al Fateh Mosque ~8 min, Sakhir ~30 min. Al Fateh visiting
 * hours: culture.gov.bh (Sat–Thu 9 am–4 pm, closed to non-Muslims on
 * Friday). Bahrain Fort: UNESCO World Heritage Site (2005). Visa rules for
 * GCC residents are worded as "check": sources disagree.
 */
const data: ArticleData = {
  path: "/blog/bahrain-weekend-trip-from-saudi-arabia",
  kind: "blog",
  topic: "bahrain",
  h1: "Bahrain Weekend Trip from Saudi Arabia: Places to Visit",
  lead: "For a weekend in Bahrain, most visitors from Saudi Arabia see **Bab Al Bahrain and Manama Souq**, **Bahrain Fort**, the **National Museum**, **Al Fateh Grand Mosque**, the **Sakhir circuit**, and eat out in **Seef, Amwaj or Juffair**. From Dammam it is about 65 km across the King Fahd Causeway; from Riyadh about 470 km.",
  description: "A Bahrain weekend from Riyadh or Dammam: Bab Al Bahrain, Bahrain Fort, National Museum, Al Fateh Mosque and Sakhir, with causeway tips and a 2-day plan.",
  published: "2026-11-30",
  updated: "2026-11-30",
  ogImage: "/images/blog/bahrain-weekend-trip-from-saudi-arabia-og.jpg",
  quickAnswer: {
    stats: [
      { icon: "route", label: "From Riyadh", value: "About 470 km, 4.5–5.5 hrs" },
      { icon: "car", label: "From Dammam", value: "About 65 km, 1–2 hrs" },
      { icon: "flag", label: "Crossing", value: "King Fahd Causeway" },
      { icon: "info", label: "Documents", value: "Passport or ID, plus a visa if needed" },
    ],
    points: [
      "Two days is enough for Manama, the fort, a museum and an evening by the sea.",
      "The causeway is busiest **Thursday evening and Friday** into Bahrain and **Saturday evening** back.",
      "GCC citizens need only their ID; **residents should check Bahrain's eVisa rules** before travelling.",
    ],
  },
  cta: {
    heading: "Book a private car to Bahrain",
    body: "Door to door from Riyadh, Dammam or Khobar across the King Fahd Causeway, at a fixed fare, 24/7.",
    waMessage: "Hi, I'd like a private car to Bahrain for the weekend.",
    bookHref: "/book-online?service=private-taxi&to=Bahrain",
    route: "Saudi-Bahrain",
  },
  travel: {
    tag: "Bahrain Guide",
    city: "Bahrain",
    sidebar: {
      title: "Planning a weekend in Bahrain?",
      body: "A private car across the causeway, there and back, with the same fixed fare both ways.",
      routes: [
        { href: "/riyadh-to-bahrain-taxi-service", title: "Riyadh → Bahrain", line: "~470 km · 4.5–5.5 hrs · from 1,250 SAR", icon: "car" },
        { href: "/dammam-to-bahrain-taxi-service", title: "Dammam → Bahrain", line: "~65 km · 1–2 hrs · from 500 SAR", icon: "car" },
        { href: "/dammam-airport-to-bahrain-taxi-service", title: "Dammam Airport → Bahrain", line: "~100 km · 1.5–2.5 hrs · from 550 SAR", icon: "plane" },
        { href: "/bahrain-to-riyadh-taxi-service", title: "Bahrain → Riyadh", line: "The trip home · from 1,250 SAR", icon: "car" },
        { href: "/bahrain-to-dammam-taxi-service", title: "Bahrain → Dammam", line: "~65 km · 1–2 hrs · the trip home", icon: "car" },
      ],
    },
  },
  sections: [
    {
      id: "places",
      heading: "7 places to visit on a Bahrain weekend",
      toc: "Places to visit",
      blocks: [
        { type: "p", text: "Manama's sights are 10 minutes apart by car; Sakhir is the one longer drive, about 30 minutes south." },
        {
          type: "places",
          items: [
            {
              id: "bab-al-bahrain",
              name: "Bab Al Bahrain and Manama Souq",
              tag: "Souq",
              body: "The old gateway to Manama, with the souq's lanes of spices, gold, perfume and fabric behind it. The best place to start a first visit.",
              area: "Central Manama",
              time: "1–2 hours",
              best: "Evening, when the lanes are busy",
              ridePlace: "Bab Al Bahrain, Manama",
            },
            {
              id: "bahrain-fort",
              name: "Bahrain Fort (Qal'at al-Bahrain)",
              tag: "UNESCO site",
              body: "A UNESCO World Heritage Site on the north coast: a Portuguese-era fort on layers of settlement going back thousands of years, with a small site museum.",
              area: "North coast, about 10 min from Manama",
              time: "1–2 hours",
              best: "Late afternoon into sunset",
              ridePlace: "Bahrain Fort (Qal'at al-Bahrain)",
            },
            {
              id: "national-museum",
              name: "Bahrain National Museum",
              tag: "Museum",
              body: "The island's history from the Dilmun burial mounds to pearl diving, in a waterfront building next to the National Theatre.",
              area: "Manama waterfront",
              time: "1.5 hours",
              best: "Morning, or the hot early afternoon",
              note: "Check opening hours before you go.",
              ridePlace: "Bahrain National Museum, Manama",
            },
          ],
        },
        { type: "cta", heading: "Need a reliable ride to Bahrain?" },
        {
          type: "places",
          items: [
            {
              id: "al-fateh",
              name: "Al Fateh Grand Mosque",
              tag: "Mosque",
              body: "One of the largest mosques in the region, open to visitors outside prayer times. Women are given an abaya at reception.",
              area: "Juffair, about 8 min from Bab Al Bahrain",
              time: "45 minutes",
              best: "Sat–Thu, 9 am–4 pm",
              note: "Closed to non-Muslim visitors on **Fridays**.",
              ridePlace: "Al Fateh Grand Mosque, Manama",
            },
            {
              id: "bahrain-international-circuit",
              name: "Bahrain International Circuit",
              tag: "Motorsport",
              body: "Home of the Bahrain Grand Prix at Sakhir, with events and driving experiences through the year.",
              area: "Sakhir, about 30 min south",
              time: "2–3 hours",
              best: "Event days: check the calendar",
              ridePlace: "Bahrain International Circuit, Sakhir",
            },
            {
              id: "seef",
              name: "Seef and the malls",
              tag: "Shopping",
              body: "Bahrain's main shopping district, with the big malls side by side: a good plan for the hot middle of the day.",
              area: "Seef, west Manama",
              time: "2–3 hours",
              best: "Midday or evening",
              ridePlace: "Seef district, Manama",
            },
            {
              id: "amwaj-juffair",
              name: "Amwaj Islands and Juffair dining",
              tag: "Dining",
              body: "Amwaj's lagoon-side promenade and Juffair's streets of restaurants and cafés are where most weekend visitors go for dinner.",
              area: "Amwaj (Muharraq) and Juffair",
              time: "An evening",
              best: "After sunset",
              ridePlace: "Amwaj Islands, Bahrain",
            },
          ],
        },
      ],
    },
    {
      id: "causeway",
      heading: "Crossing the King Fahd Causeway: tips",
      toc: "Causeway tips",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "clock", text: "**Leave early on Thursday**: from mid-afternoon into the night is the busiest time into Bahrain." },
            { icon: "calendar", text: "**Come back before Saturday evening**, and expect long queues at Eid and on public holidays." },
            { icon: "info", text: "**Check the live crossing status** on the causeway authority's app or website before you set off." },
            { icon: "shield", text: "**Carry your passport or GCC ID**; residents should also carry their iqama and an exit and re-entry visa." },
            { icon: "phone", text: "**Residents: check Bahrain's eVisa** (evisa.gov.bh) before you travel; the rules for GCC residents change." },
            { icon: "car", text: "**With a private car**, the driver handles the vehicle side and the toll: you just show your documents." },
          ],
        },
        { type: "p", text: "Coming from Dammam or Khobar? Our post on [Bahrain to Dammam travel options](/blog/bahrain-to-dammam-travel-options) compares taxis, buses and private cars, and the [commuter guide](/guides/bahrain-saudi-commuter-guide) covers the quiet and busy hours in detail." },
      ],
    },
    {
      id: "plan",
      heading: "A 2-day Bahrain weekend plan",
      toc: "2-day plan",
      blocks: [
        {
          type: "timeline",
          items: [
            { when: "Thu, 2 pm", title: "Leave Riyadh", body: "Or about 5 pm from Dammam, ahead of the evening queue at the causeway." },
            { when: "Thu night", title: "Manama Souq", body: "Check in, then walk through Bab Al Bahrain and the souq for dinner." },
            { when: "Fri morning", title: "National Museum", body: "Beat the heat indoors (Muslims can visit Al Fateh after Friday prayer)." },
            { when: "Fri evening", title: "Bahrain Fort at sunset", body: "Then dinner at Amwaj or in Juffair." },
            { when: "Sat morning", title: "Al Fateh Grand Mosque", body: "Visitor hours start at 9 am; then shopping or lunch in Seef." },
            { when: "Sat, 3 pm", title: "Head home", body: "Cross back before the Saturday evening rush." },
          ],
        },
      ],
    },
    {
      id: "getting-there",
      heading: "Getting to Bahrain from Saudi Arabia",
      toc: "Getting there",
      blocks: [
        {
          type: "table",
          head: ["From", "Distance", "Time", "Private car"],
          rows: [
            ["Riyadh", "~470 km", "4.5–5.5 hrs", "[From 1,250 SAR](/riyadh-to-bahrain-taxi-service)"],
            ["Dammam", "~65 km", "1–2 hrs", "[From 500 SAR](/dammam-to-bahrain-taxi-service)"],
            ["Dammam Airport (DMM)", "~100 km", "1.5–2.5 hrs", "[From 550 SAR](/dammam-airport-to-bahrain-taxi-service)"],
            ["Bahrain → Riyadh", "~470 km", "4.5–5.5 hrs", "[From 1,250 SAR](/bahrain-to-riyadh-taxi-service)"],
            ["Bahrain → Dammam", "~65 km", "1–2 hrs", "[Get a quote](/bahrain-to-dammam-taxi-service)"],
          ],
          note: "Times include the causeway on a normal day. Fares are per car, one way. Full distance and drive-time details: [Bahrain to Riyadh distance](/distance/bahrain-to-riyadh).",
        },
      ],
    },
    {
      id: "checklist",
      heading: "Before you go",
      toc: "Checklist",
      blocks: [
        {
          type: "checklist",
          items: [
            "Passport or GCC ID valid for your trip; residents: iqama and exit and re-entry visa.",
            "Bahrain eVisa if your nationality and residency need one.",
            "Hotel booking printed or on your phone (it may be asked for).",
            "Modest clothes for Al Fateh Mosque (women are given an abaya there).",
            "Some Bahraini dinars or a card for the souq and taxis.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "How long is the drive from Riyadh to Bahrain?", a: "About **4.5–5.5 hours** for the roughly 470 km, including the causeway." },
    { q: "When is the King Fahd Causeway busiest?", a: "**Thursday evening and Friday** into Bahrain, **Saturday evening** back, and at Eid." },
    { q: "Do Saudi residents need a visa for Bahrain?", a: "GCC citizens don't; **residents usually need a Bahrain eVisa**, so check before you go." },
    { q: "Can I take a taxi from Saudi Arabia to Bahrain?", a: "**Yes**, a private car takes you door to door across the causeway, from **500 SAR** from Dammam." },
    { q: "Is Al Fateh Grand Mosque open on Friday?", a: "Not to non-Muslim visitors: tours run **Saturday to Thursday, 9 am to 4 pm**." },
    { q: "Is a weekend enough for Bahrain?", a: "**Yes**: two days covers Manama, Bahrain Fort, a museum and an evening by the sea." },
  ],
  routes: [
    { href: "/riyadh-to-bahrain-taxi-service", title: "Riyadh → Bahrain", body: "~470 km · 4.5–5.5 hrs · from 1,250 SAR", icon: "car" },
    { href: "/dammam-to-bahrain-taxi-service", title: "Dammam → Bahrain", body: "~65 km · 1–2 hrs · from 500 SAR", icon: "car" },
    { href: "/bahrain-to-riyadh-taxi-service", title: "Bahrain → Riyadh", body: "The trip home · from 1,250 SAR", icon: "car" },
    { href: "/bahrain-to-dammam-taxi-service", title: "Bahrain → Dammam", body: "~65 km · 1–2 hrs · door to door", icon: "car" },
  ],
  related: ["/blog/bahrain-to-dammam-travel-options", "/guides/bahrain-saudi-commuter-guide", "/blog/doha-travel-guide-from-riyadh"],
  sourcesNote: "Distances, times and fares: our route pages. Inside Bahrain: OSRM road routing (30 Nov 2026). Al Fateh hours: Bahrain's culture authority. Visa and causeway rules change: check before you travel.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
