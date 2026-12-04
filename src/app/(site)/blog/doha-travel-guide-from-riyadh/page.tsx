import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Doha Travel Guide from Riyadh: Top Places & Tips",
  brandSuffix: false,
  description: "Doha from Riyadh by road: Souq Waqif, the museums, the Corniche, Katara, The Pearl and Lusail, with Salwa–Abu Samra border tips and a 3-day plan.",
  path: "/blog/doha-travel-guide-from-riyadh",
  ogImage: "/images/blog/doha-travel-guide-from-riyadh-og.jpg",
  ogImageAlt: "Doha travel guide from Riyadh: top places and tips, by Gulf Trip Service",
});

/*
 * Blog batch 1 (30 Nov 2026), travel-guide layout.
 *
 * Intent: "Doha travel guide", "places to visit in Doha", "Riyadh to Doha
 * by road", "Qatar visa for Saudi residents", "Salwa border tips". Search
 * Console's Qatar queries are taxi and distance questions (taxi from
 * riyadh to doha 37 / 2.4 …), owned by the route and distance pages: this
 * post is the trip itself and links to them.
 *
 * Does not compete with: /destinations/doha (destination hub),
 * /riyadh-to-qatar-taxi-service (booking), /distance/doha-to-riyadh.
 *
 * Figures: route pages (Riyadh ~580 km, 6.5–7.5 hrs with the border, from
 * 1,500 SAR; Dammam Airport ~350 km; Qatar → Dammam ~330 km). Inside Doha,
 * OSRM from Souq Waqif (30 Nov 2026): Katara ~12 min, The Pearl ~15 min,
 * Lusail ~22 min. Museum days: Qatar Museums (MIA closed Wednesday, NMoQ
 * closed Tuesday; some NMoQ galleries under maintenance to Dec 2026).
 * Hayya GCC Resident Visa (A2): Qatar Tourism, Nov 2025; worded as "check".
 */
const data: ArticleData = {
  path: "/blog/doha-travel-guide-from-riyadh",
  kind: "blog",
  topic: "bahrain",
  h1: "Doha Travel Guide from Riyadh: Top Places & Tips",
  lead: "Doha is about **580 km from Riyadh by road**, 6.5–7.5 hours with the **Salwa–Abu Samra** border. The top places are **Souq Waqif**, the **Museum of Islamic Art**, the **National Museum of Qatar**, the **Corniche**, **Msheireb**, **Katara**, **The Pearl** and **Lusail**. Two or three days is enough for a first visit.",
  description: "Doha from Riyadh by road: Souq Waqif, the museums, the Corniche, Katara, The Pearl and Lusail, with Salwa–Abu Samra border tips and a 3-day plan.",
  published: "2026-11-30",
  updated: "2026-11-30",
  ogImage: "/images/blog/doha-travel-guide-from-riyadh-og.jpg",
  quickAnswer: {
    stats: [
      { icon: "route", label: "From Riyadh", value: "About 580 km, 6.5–7.5 hrs" },
      { icon: "flag", label: "Border", value: "Salwa (KSA) / Abu Samra (Qatar)" },
      { icon: "info", label: "Visa", value: "Hayya visa for GCC residents" },
      { icon: "sun", label: "Best season", value: "November to March" },
    ],
    points: [
      "Most sights are within **15–25 minutes** of Souq Waqif by car.",
      "The **Museum of Islamic Art closes on Wednesdays** and the **National Museum on Tuesdays**: plan around them.",
      "GCC residents apply for Qatar's **GCC Resident Visa (A2)** on the Hayya platform; check the rules before you go.",
    ],
  },
  cta: {
    heading: "Book a private car from Riyadh to Doha",
    body: "Door to door across the Salwa–Abu Samra border, with one driver all the way, from 1,500 SAR per car.",
    waMessage: "Hi, I'd like a private car from Riyadh to Doha.",
    bookHref: "/book-online?service=private-taxi&from=Riyadh&to=Doha",
    route: "Riyadh-Doha",
  },
  travel: {
    tag: "Qatar Guide",
    city: "Doha",
    sidebar: {
      title: "Planning a trip to Doha?",
      body: "A private car from Riyadh or Dammam to your Doha hotel, and back, at a fixed fare.",
      routes: [
        { href: "/riyadh-to-qatar-taxi-service", title: "Riyadh → Doha", line: "~580 km · 6.5–7.5 hrs · from 1,500 SAR", icon: "car" },
        { href: "/qatar-to-riyadh-taxi-service", title: "Doha → Riyadh", line: "The trip home · from 1,500 SAR", icon: "car" },
        { href: "/dammam-airport-to-qatar-taxi-service", title: "Dammam Airport → Doha", line: "~350 km · 4.5–5.5 hrs · private car", icon: "plane" },
        { href: "/qatar-to-dammam-taxi-service", title: "Doha → Dammam", line: "~330 km · 4.5–5.5 hrs · private car", icon: "car" },
        { href: "/destinations/doha", title: "Doha destination guide", line: "Districts, hotels and transfers", icon: "map" },
      ],
    },
  },
  sections: [
    {
      id: "places",
      heading: "8 places to visit in Doha",
      toc: "Places to visit",
      blocks: [
        { type: "p", text: "Old Doha (the souq, Msheireb and the Corniche) is walkable; Katara, The Pearl and Lusail are short drives north." },
        {
          type: "places",
          items: [
            {
              id: "souq-waqif",
              name: "Souq Waqif",
              tag: "Souq",
              body: "Doha's restored old market: lanes of spices, textiles and crafts, the falcon souq, and outdoor cafés that fill up after sunset.",
              area: "Central Doha",
              time: "2–3 hours",
              best: "Evening",
              ridePlace: "Souq Waqif, Doha",
            },
            {
              id: "museum-of-islamic-art",
              name: "Museum of Islamic Art",
              tag: "Museum",
              body: "Islamic art from three continents across 1,400 years, in I. M. Pei's landmark building on its own point off the Corniche.",
              area: "Corniche, central Doha",
              time: "2 hours",
              best: "Morning",
              note: "Closed on **Wednesdays**.",
              ridePlace: "the Museum of Islamic Art, Doha",
            },
            {
              id: "national-museum",
              name: "National Museum of Qatar",
              tag: "Museum",
              body: "Qatar's story from desert life to the present, in Jean Nouvel's \"desert rose\" building around the old palace.",
              area: "South end of the Corniche",
              time: "2 hours",
              best: "Morning",
              note: "Closed on **Tuesdays**; some galleries under maintenance to December 2026.",
              ridePlace: "the National Museum of Qatar, Doha",
            },
          ],
        },
        { type: "cta", heading: "Need a reliable ride to Doha?" },
        {
          type: "places",
          items: [
            {
              id: "corniche",
              name: "The Corniche",
              tag: "Waterfront",
              body: "The long waterfront promenade around Doha Bay, with the West Bay skyline across the water and traditional dhows moored along the edge.",
              area: "Doha Bay",
              time: "1 hour",
              best: "Sunset",
              ridePlace: "the Doha Corniche",
            },
            {
              id: "msheireb",
              name: "Msheireb Downtown",
              tag: "Heritage",
              body: "A rebuilt city-centre quarter beside Souq Waqif, with heritage-house museums, shaded streets and cafés.",
              area: "Next to Souq Waqif",
              time: "1–2 hours",
              best: "Late afternoon",
              ridePlace: "Msheireb Downtown, Doha",
            },
            {
              id: "katara",
              name: "Katara Cultural Village",
              tag: "Culture",
              body: "Galleries, an open-air amphitheatre, a beach and the much-photographed Katara mosque, by the sea north of West Bay.",
              area: "North of West Bay, about 12 min from the souq",
              time: "2 hours",
              best: "Evening",
              ridePlace: "Katara Cultural Village, Doha",
            },
            {
              id: "the-pearl",
              name: "The Pearl",
              tag: "Marina",
              body: "An island district of marinas, Mediterranean-style streets and waterfront cafés, good for an easy evening.",
              area: "About 15 min north of the souq",
              time: "2 hours",
              best: "Evening",
              ridePlace: "The Pearl, Doha",
            },
            {
              id: "lusail",
              name: "Lusail",
              tag: "New city",
              body: "Qatar's new city north of Doha: Lusail Boulevard, the waterfront, and the stadium that hosted the 2022 World Cup final.",
              area: "About 20–25 min north",
              time: "2–3 hours",
              best: "Evening",
              ridePlace: "Lusail Boulevard, Qatar",
            },
          ],
        },
      ],
    },
    {
      id: "border",
      heading: "Crossing at Salwa and Abu Samra: tips",
      toc: "Border tips",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "shield", text: "**Passport or GCC ID.** Residents also carry their iqama and an exit and re-entry visa from Absher." },
            { icon: "phone", text: "**GCC residents: apply for the Hayya GCC Resident Visa (A2)** before you travel and keep it on your phone." },
            { icon: "car", text: "**The car's side is ours**: vehicle permits, insurance and border fees for the car are part of the fare." },
            { icon: "clock", text: "**Allow extra time at weekends and holidays**, when the queues at both border posts are longer." },
            { icon: "info", text: "**The route**: Riyadh to Al-Ahsa, then the Salwa road to the border, with a rest stop near Al-Ahsa." },
            { icon: "check", text: "**Declare what you carry** and avoid restricted items; the car can be inspected on both sides." },
          ],
        },
        { type: "p", text: "Hours and kilometres in detail: see the [Doha to Riyadh distance guide](/distance/doha-to-riyadh). Coming from the Eastern Province? The [Dammam Airport to Qatar transfer](/dammam-airport-to-qatar-taxi-service) is about 350 km." },
      ],
    },
    {
      id: "plan",
      heading: "A 3-day Doha plan from Riyadh",
      toc: "3-day plan",
      blocks: [
        {
          type: "timeline",
          items: [
            { when: "Day 1, 7 am", title: "Leave Riyadh", body: "Arrive in Doha mid-afternoon; check in and rest." },
            { when: "Day 1 evening", title: "Souq Waqif", body: "Dinner in the souq, then a walk on the Corniche." },
            { when: "Day 2 morning", title: "Museum of Islamic Art", body: "(Not on Wednesdays.) Lunch in Msheireb." },
            { when: "Day 2 evening", title: "Katara and The Pearl", body: "Sunset at Katara beach, dinner at The Pearl." },
            { when: "Day 3 morning", title: "National Museum of Qatar", body: "(Not on Tuesdays.) Then a drive up to Lusail." },
            { when: "Day 3, 2 pm", title: "Head home", body: "Back in Riyadh late in the evening." },
          ],
        },
      ],
    },
    {
      id: "getting-there",
      heading: "Getting to Doha",
      toc: "Getting there",
      blocks: [
        {
          type: "table",
          head: ["From", "Distance", "Time", "Private car"],
          rows: [
            ["Riyadh", "~580 km", "6.5–7.5 hrs", "[From 1,500 SAR](/riyadh-to-qatar-taxi-service)"],
            ["Dammam Airport (DMM)", "~350 km", "4.5–5.5 hrs", "[Get a quote](/dammam-airport-to-qatar-taxi-service)"],
            ["Doha → Riyadh", "~580 km", "6.5–7.5 hrs", "[From 1,500 SAR](/qatar-to-riyadh-taxi-service)"],
            ["Doha → Dammam", "~330 km", "4.5–5.5 hrs", "[Get a quote](/qatar-to-dammam-taxi-service)"],
          ],
          note: "Times include both border posts on a normal day. Fares are per car, one way. More on the city in our [Doha destination guide](/destinations/doha).",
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
            "Passport valid for at least six months, or your GCC ID.",
            "Hayya visa approved (GCC residents), saved on your phone.",
            "Hotel booking confirmation.",
            "Some Qatari riyals or a card; most places take cards.",
            "Modest clothes for the souq and for any mosque visit.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "How long is the drive from Riyadh to Doha?", a: "About **6.5–7.5 hours** for the roughly 580 km, including the border." },
    { q: "Do I need a visa for Qatar from Saudi Arabia?", a: "GCC citizens don't; **GCC residents apply for the Hayya GCC Resident Visa (A2)**." },
    { q: "Which border do you cross from Riyadh to Doha?", a: "**Salwa** on the Saudi side and **Abu Samra** on the Qatari side." },
    { q: "When is the best time to visit Doha?", a: "**November to March**, when evenings outdoors are pleasant." },
    { q: "How many days do you need in Doha?", a: "**Two to three days** covers the souq, the museums, the Corniche and Lusail." },
    { q: "Can I take a taxi from Riyadh to Doha?", a: "**Yes**, our [Riyadh to Doha taxi](/riyadh-to-qatar-taxi-service) goes door to door, from **1,500 SAR** per car." },
    { q: "Which Doha museums close which day?", a: "The **Museum of Islamic Art on Wednesdays**, the **National Museum on Tuesdays**." },
  ],
  routes: [
    { href: "/riyadh-to-qatar-taxi-service", title: "Riyadh → Doha", body: "~580 km · 6.5–7.5 hrs · from 1,500 SAR", icon: "car" },
    { href: "/qatar-to-riyadh-taxi-service", title: "Doha → Riyadh", body: "The trip home · from 1,500 SAR", icon: "car" },
    { href: "/dammam-airport-to-qatar-taxi-service", title: "Dammam Airport → Doha", body: "~350 km · 4.5–5.5 hrs · private car", icon: "plane" },
    { href: "/qatar-to-dammam-taxi-service", title: "Doha → Dammam", body: "~330 km · 4.5–5.5 hrs · door to door", icon: "car" },
  ],
  related: ["/blog/bahrain-weekend-trip-from-saudi-arabia", "/blog/bahrain-to-dammam-travel-options", "/guides/long-distance-private-transfers"],
  sourcesNote: "Distances, times and fares: our route pages. Inside Doha: OSRM road routing (30 Nov 2026). Museum days: Qatar Museums. Visa and border rules change: check before you travel.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
