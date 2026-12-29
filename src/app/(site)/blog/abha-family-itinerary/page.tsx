import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

const PATH = "/blog/abha-family-itinerary";
const TITLE = "Abha Itinerary for Families with Kids: 3 to 5 Days (2027)";
const DESCRIPTION = "A 3 to 5-day Abha itinerary for families with kids: Green Mountain, Al Soudah, Habala, Rijal Almaa and Al Muftaha, weather by season and getting around.";

export const metadata = generatePageMetadata({
  title: TITLE,
  brandSuffix: false,
  description: DESCRIPTION,
  path: PATH,
});

/*
 * New post, 29 Dec 2026 (SEO brief C2). Query: "plan an itinerary for abha
 * for a family with kids" (77 impressions, pos 5.7, Dec 2026), which the
 * Abha vs Taif comparison held with a short 3-day plan. That post keeps the
 * comparison and links here for the day-by-day plan.
 *
 * Distances: Abha airport–city ~21 km, Abha–Al Soudah ~25 km, Abha–Habala
 * ~45 km (OSRM 20 Nov 2026, as in the Abha vs Taif post); Abha–Rijal Almaa
 * heritage village 51 km / ~50 min free-flow, Abha–Khamis Mushait 33 km
 * (OSRM 29 Dec 2026), worded "about an hour" for the escarpment road.
 * Al Muftaha opens in the late afternoon (travel guides); Habala's cable car
 * runs on seasonal hours: both say "check on the day". Climate rounded from
 * long-term normals for Abha (~2,200 m). No fares: Abha has no fixed-fare
 * route page, so WhatsApp quote.
 */

const data: ArticleData = {
  path: PATH,
  kind: "blog",
  topic: "family",
  h1: "Abha Itinerary for Families with Kids (3–5 Days)",
  lead: "**Three days covers Abha's highlights with children; five lets you add Rijal Almaa and slow days in the parks.** Plan **one outing a day**: Green Mountain at night, Al Soudah's forest and viewpoints, the cliff village of Habala, and the stone towers of Rijal Almaa. Abha sits at about **2,200 m**, so summer days are mild, and the sights are **20 to 50 km apart** on mountain roads.",
  description: DESCRIPTION,
  published: "2026-12-29",
  updated: "2026-12-29",
  quickAnswer: {
    stats: [
      { icon: "calendar", label: "How long", value: "3 days core, 5 days relaxed" },
      { icon: "sun", label: "Best for families", value: "June to September (mild)" },
      { icon: "mountain", label: "Altitude", value: "About 2,200 m" },
      { icon: "route", label: "Sights from Abha", value: "Al Soudah 25 km · Habala 45 km · Rijal Almaa 50 km" },
    ],
    points: [
      "**3 days:** Green Mountain at night, Al Soudah, then Habala or Rijal Almaa.",
      "**5 days:** add the other of Habala or Rijal Almaa, Al Muftaha arts village, and a free day for parks and Khamis Mushait's malls.",
      "**Getting around:** the sights are on mountain roads with little public transport, so book a [car with a driver for the day](/services/abha), child seats on request.",
      "**Flying in?** Book an [Abha airport taxi](/abha-airport-taxi-service): about 21 km, 20 minutes into the city.",
    ],
  },
  cta: {
    heading: "Plan your Abha family trip with a driver",
    body: "Airport pickup, then a driver by the day for Al Soudah, Habala and Rijal Almaa, with child seats fitted and stops when the kids need them. Price on WhatsApp; no advance payment.",
    waMessage: "Hi, we're planning a family trip to Abha. Dates:  Arriving at (airport or city):  Adults and children (ages):",
    bookHref: "/book-online?service=private-taxi&from=Abha",
    route: "Abha-family",
  },
  sections: [
    {
      id: "plan",
      heading: "Abha family itinerary at a glance",
      toc: "Plan at a glance",
      blocks: [
        { type: "p", text: "Each day has one main outing in the morning or evening, with the afternoon free for rest, a park or the hotel pool. That pace works with small children and with grandparents." },
        {
          type: "table",
          caption: "Abha with kids: 3-day and 5-day plans",
          head: ["Day", "3-day plan", "5-day plan"],
          rows: [
            ["Day 1", "Arrive; Green Mountain after dark", "Arrive; Green Mountain after dark"],
            ["Day 2", "Al Soudah: forest, viewpoints, picnic", "Al Soudah: forest, viewpoints, picnic"],
            ["Day 3", "Habala or Rijal Almaa, then fly home or move on", "Habala and the hanging village"],
            ["Day 4", "", "Rijal Almaa heritage village"],
            ["Day 5", "", "Al Muftaha in the late afternoon, parks, Khamis Mushait"],
          ],
        },
        { type: "cta", heading: "A driver for every day of the plan", body: "One car and driver for your Abha days, so you're not waiting for taxis on mountain roads with children. Send your dates and the children's ages on WhatsApp." },
      ],
    },
    {
      id: "day-by-day",
      heading: "Day by day: Abha with children",
      toc: "Day by day",
      blocks: [
        {
          type: "timeline",
          items: [
            { when: "Day 1 · evening", title: "Arrive, then Green Mountain", body: "Pickup at Abha airport, about 20 minutes into the city. Rest after the flight, then drive up Green Mountain (Jabal Al Akhdar) after dark for the city lights and the cool air." },
            { when: "Day 2 · morning", title: "Al Soudah and the juniper forest", body: "About 25 km from Abha, among the highest ground in the country. Juniper forest, viewpoints and picnic spots; bring a jacket even in summer. Back to Abha for lunch." },
            { when: "Day 3 · morning", title: "Habala, the cliff village", body: "About 45 km away. The village sits below the cliff edge, reached by cable car when it is running; the park at the top has views and space for children. A full half-day." },
            { when: "Day 4 · morning", title: "Rijal Almaa's stone towers", body: "About 50 km, roughly an hour down a steep escarpment road. Painted stone houses and a museum in one of the old palaces. Leave after breakfast; it is warmer down in the valley." },
            { when: "Day 5 · afternoon", title: "Al Muftaha and a free day", body: "Al Muftaha, the arts village in restored stone houses, opens in the late afternoon. Before that, a lazy morning, a park, or the malls in Khamis Mushait, about 33 km away." },
          ],
        },
        { type: "callout", tone: "info", title: "Check opening on the day", text: "Cable cars and mountain attractions run on seasonal hours and can close for weather or works. Your driver can swap two days if one is closed." },
      ],
    },
    {
      id: "weather",
      heading: "Abha weather by season, for families",
      toc: "Weather by season",
      blocks: [
        {
          type: "table",
          head: ["Season", "What to expect", "With kids"],
          rows: [
            ["June to September", "Mild days, around the mid-20s °C; fog and afternoon showers some days", "The best time: outdoor days without the heat"],
            ["October and November", "Clear, pleasant days; cooler evenings", "Good, and quieter than summer"],
            ["December to February", "Cool days, cold nights that can drop below 10 °C", "Pack warm layers; mornings are crisp"],
            ["March to May", "Spring: warm days, green hills, some rain", "Good, outside school holidays"],
          ],
          highlightRow: 0,
          note: "Rounded from long-term averages for Abha. Mountain weather changes quickly; fog can roll in at Al Soudah within minutes.",
        },
      ],
    },
    {
      id: "tips",
      heading: "Family tips for Abha",
      toc: "Family tips",
      blocks: [
        { type: "tips", items: [
          { icon: "baby", text: "Ask for child seats when you book, with each child's age." },
          { icon: "shirt", text: "Pack a jacket for evenings and for Al Soudah, even in August." },
          { icon: "clock", text: "One outing a day; keep the afternoons for rest." },
          { icon: "car", text: "Mountain roads are steep and winding: plan stops for children who get car-sick." },
          { icon: "utensils", text: "Restaurants are busiest after sunset in summer; eat early with small children." },
          { icon: "sun", text: "Sunscreen at altitude: the sun is strong even when the air is cool." },
        ] },
      ],
    },
    {
      id: "getting-there",
      heading: "Getting to Abha and around",
      toc: "Getting there",
      blocks: [
        { type: "p", text: "Most families fly into **Abha International Airport (AHB)**: flights come from Riyadh, Jeddah and other cities. By road Abha is about 690 km from Jeddah and 950 km from Riyadh, so flying makes sense for a short trip." },
        {
          type: "cards",
          items: [
            { icon: "plane", title: "Airport pickup", body: "A driver at arrivals, about 20 minutes to your Abha hotel.", href: "/abha-airport-taxi-service", linkLabel: "Abha airport taxi" },
            { icon: "mountain", title: "A driver by the day", body: "Al Soudah, Habala and Rijal Almaa at your own pace.", href: "/services/abha", linkLabel: "Abha with a driver" },
            { icon: "building", title: "Khamis Mushait", body: "About 33 km from Abha: malls and hotels.", href: "/services/khamis-mushait", linkLabel: "Khamis Mushait with a driver" },
          ],
        },
        { type: "p", text: "Still choosing between the mountain cities? Read [Abha vs Taif for a summer family trip](/blog/abha-vs-taif-summer-family-trip), or [best Saudi destinations for a first family trip](/blog/family-saudi-destinations)." },
      ],
    },
  ],
  faqs: [
    { q: "How many days do you need in Abha with kids?", a: "Three days for the highlights, five for a relaxed trip with Rijal Almaa." },
    { q: "What can kids do in Abha?", a: "Green Mountain at night, Al Soudah's forest and viewpoints, Habala's cable car and the parks." },
    { q: "When is the best time to visit Abha with family?", a: "June to September, when the mountain days are mild while the rest of Saudi Arabia is hot." },
    { q: "How far is Rijal Almaa from Abha?", a: "About 50 km, roughly an hour on a steep mountain road." },
    { q: "Do we need a car in Abha?", a: "Yes in practice; a car with a driver for the day is easiest with children." },
  ],
  routes: [
    { href: "/abha-airport-taxi-service", title: "Abha Airport taxi", body: "Pickup at arrivals, about 20 minutes to the city.", icon: "plane" },
    { href: "/services/abha", title: "Abha with a driver", body: "Days out to Al Soudah, Habala and Rijal Almaa.", icon: "mountain" },
    { href: "/services/khamis-mushait", title: "Khamis Mushait with a driver", body: "Hotels, malls and the airport.", icon: "building" },
    { href: "/car-with-driver-saudi-arabia", title: "Car with driver", body: "By the hour, the day or the trip.", icon: "car" },
  ],
  related: ["/blog/abha-vs-taif-summer-family-trip", "/blog/family-saudi-destinations", "/guides/regional-airport-transfer-guide"],
  sourcesNote: "Distances: OpenStreetMap road routing (OSRM), 20 November and 29 December 2026, rounded. Places: Saudi Tourism Authority's [Aseer guide](https://www.visitsaudi.com/en/aseer) and attraction pages. Opening hours change by season: check on the day.",
};

export default function Post() {
  return <ArticlePage data={data} />;
}
