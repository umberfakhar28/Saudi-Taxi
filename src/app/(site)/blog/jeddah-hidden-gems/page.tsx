import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Hidden Gems in Jeddah Most Tourists Miss",
  description: "Beyond the Al-Balad street views: Nassif House, the floating mosque, the Corniche sculptures, King Fahd's Fountain at night and the Jeddah Waterfront.",
  path: "/blog/jeddah-hidden-gems",
  keywords: ["Jeddah hidden gems", "secret places Jeddah", "Jeddah local guide", "things to do Jeddah"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from BlogPost onto ArticlePage. Kept:
 * Al-Balad (UNESCO), the Al-Rahma "floating" mosque and the Corniche
 * sculptures (Miró, Calder, Henry Moore). Dropped because their current
 * state could not be confirmed: Al-Shallal Theme Park and the "fishing
 * village at dawn". Added two well-known, long-standing sights: King Fahd's
 * Fountain and Nassif House. No opening hours or ticket prices.
 */

const data: ArticleData = {
  path: "/blog/jeddah-hidden-gems",
  kind: "blog",
  topic: "destinations",
  h1: "Hidden Gems in Jeddah Most Tourists Miss",
  lead: "**Most visitors see Al-Balad from the street and the Corniche from the car.** Go inside a merchant house, walk the Corniche's open-air sculpture collection, catch the floating mosque at sunset and see King Fahd's Fountain lit at night. The sights are spread along a long coast, so a driver for the day helps.",
  description: "Five Jeddah sights most visitors miss: Nassif House, the floating mosque, the Corniche sculptures, King Fahd's Fountain and the Waterfront.",
  published: "2025-06-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "landmark", label: "Old town", value: "Al-Balad (UNESCO)" },
      { icon: "waves", label: "Coast", value: "The Corniche" },
      { icon: "moon", label: "Best time", value: "Late afternoon to night" },
      { icon: "car", label: "Getting around", value: "A driver for the day" },
    ],
    points: [
      "In **Al-Balad**, go inside: Nassif House shows how a coral-stone merchant house worked.",
      "The **Al-Rahma Mosque** seems to float on the sea; go at sunset.",
      "The **Corniche** is an open-air gallery, with works by Miró, Calder and Henry Moore.",
      "**King Fahd's Fountain** is best seen lit up after dark.",
    ],
  },
  cta: {
    heading: "See Jeddah with a driver",
    body: "Al-Balad, the Corniche and the Waterfront in one day, at your own pace, with the price agreed before you go.",
    waMessage: "Hi, I'd like a car with driver in Jeddah for the day. Date:  Pickup:  Passengers:",
    bookHref: "/jeddah-city-tour-services-in-saudi-arabia",
    route: "Jeddah",
  },
  sections: [
    {
      id: "gems",
      heading: "Five Jeddah sights worth seeking out",
      toc: "The five sights",
      blocks: [
        {
          type: "cards",
          items: [
            { icon: "landmark", tag: "Al-Balad", title: "Inside the merchant houses", body: "Al-Balad's coral-stone houses with their wooden rawasheen balconies are a UNESCO World Heritage Site. Most people photograph the facades; **Nassif House**, a restored merchant house, lets you see the rooms, stairs and courtyard inside." },
            { icon: "moon", tag: "Corniche", title: "Al-Rahma, the floating mosque", body: "Built out over the water, the Al-Rahma Mosque looks as if it floats on the Red Sea. Visit at high tide and stay for sunset." },
            { icon: "camera", tag: "Corniche", title: "The open-air sculptures", body: "Jeddah's Corniche holds one of the largest open-air sculpture collections anywhere, with works by Joan Miró, Alexander Calder and Henry Moore alongside Saudi and Arab artists. Few visitors realise it is there." },
            { icon: "waves", tag: "Night", title: "King Fahd's Fountain", body: "One of the tallest fountains in the world, shooting sea water high over the Red Sea. It is lit after dark and visible along much of the Corniche." },
            { icon: "footprints", tag: "Waterfront", title: "Jeddah Waterfront", body: "A long promenade with beaches, cafés and play areas, busy with families in the cooler evening hours." },
          ],
        },
      ],
    },
    {
      id: "plan",
      heading: "Putting it into one day",
      toc: "A one-day plan",
      blocks: [
        { type: "timeline", items: [
          { when: "Late morning", title: "Al-Balad", body: "Walk the lanes and visit Nassif House while it is quieter." },
          { when: "Afternoon", title: "Rest and lunch", body: "Back to the hotel in the heat of the day, or a long lunch." },
          { when: "Before sunset", title: "The Corniche sculptures", body: "Stop at the sculptures along the coast road." },
          { when: "Sunset", title: "Al-Rahma Mosque", body: "The floating effect is best as the light goes." },
          { when: "Evening", title: "Waterfront and the fountain", body: "Walk the Waterfront and see King Fahd's Fountain lit up." },
        ] },
        { type: "p", text: "The sights are spread along many kilometres of coast. A [car with driver for the day](/jeddah-city-tour-services-in-saudi-arabia) waits at each stop, so you don't need to find a taxi each time." },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "Is Al-Balad worth visiting?", a: "Yes. It is Jeddah's historic old town and a UNESCO World Heritage Site. Go inside a restored house such as Nassif House, not just the streets." },
    { q: "When is the best time to see the floating mosque?", a: "At high tide and around sunset, when the mosque seems to float and the light is best." },
    { q: "Where are the sculptures in Jeddah?", a: "Along the Corniche, the coast road. Works by Miró, Calder and Henry Moore stand among pieces by Saudi and Arab artists." },
    { q: "Can I see these places in one day?", a: "Yes, with a car: Al-Balad in the morning, the Corniche in the late afternoon and the Waterfront and fountain in the evening." },
  ],
  routes: [
    { href: "/jeddah-city-tour-services-in-saudi-arabia", title: "Jeddah city tour", body: "A driver for the day.", icon: "map" },
    { href: "/services/jeddah", title: "Jeddah with a driver", body: "Al-Balad, the Corniche and the city.", icon: "car" },
    { href: "/jeddah-airport-taxi-service", title: "Jeddah airport taxi", body: "From KAIA to your hotel.", icon: "plane" },
  ],
  related: ["/guides/red-sea-coast-travel", "/blog/family-saudi-destinations", "/blog/airport-transfer-tips"],
};

export default function Post() {
  return <ArticlePage data={data} />;
}
