import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Top 10 Attractions in Riyadh",
  description: "From Diriyah to Boulevard World — the essential Riyadh attractions for tourists, first-time visitors, and returning travelers.",
  path: "/blog/top-attractions-riyadh",
});

/*
 * Blog wave 2 (23 Dec 2026): moved from BlogPost onto ArticlePage. Title,
 * meta and H1 unchanged (44 impressions in the 28 days to 23 Dec). All ten
 * sights and the "Staying near Kingdom Centre" grouping are kept (GSC
 * queries "attractions near kingdom centre tower", "places to visit near
 * king fahd district", Sept 2026). Dropped because they could not be
 * confirmed: "free entry on Saturdays" at the National Museum, the 300 m
 * heights and the 120 km park length.
 */

const data: ArticleData = {
  path: "/blog/top-attractions-riyadh",
  kind: "blog",
  topic: "destinations",
  h1: "Top 10 Attractions in Riyadh You Must Visit",
  lead: "**Start with Diriyah, the National Museum and Masmak Fortress for history, then Kingdom Centre and Boulevard for the modern city.** Add Wadi Hanifa for a green escape and the Edge of the World for a full day out. The sights sit far apart, so group them by area.",
  description: "Ten Riyadh attractions for first-time and returning visitors, grouped by area from Olaya and Kingdom Centre.",
  published: "2025-06-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "landmark", label: "History", value: "Diriyah, Masmak, the museum" },
      { icon: "building", label: "Modern", value: "Kingdom Centre, Boulevard" },
      { icon: "mountain", label: "Day trip", value: "Edge of the World" },
      { icon: "car", label: "Getting around", value: "Sights are far apart" },
    ],
    points: [
      "**Diriyah** (At-Turaif) is a UNESCO World Heritage Site: allow half a day.",
      "**Kingdom Centre and Al Faisaliah** stand close together on King Fahd Road in Olaya.",
      "**Masmak Fortress** and the old souqs fit into one cool morning.",
      "**Riyadh Season** runs roughly October to March: check the official programme.",
    ],
  },
  cta: {
    heading: "See Riyadh with a driver",
    body: "Diriyah, the museum, Boulevard or the Edge of the World in one booking, with the driver waiting at each stop.",
    waMessage: "Hi, I'd like a car with driver in Riyadh for sightseeing. Date:  Pickup:  Places:  Passengers:",
    bookHref: "/services/riyadh",
    route: "Riyadh",
  },
  sections: [
    {
      id: "top-10",
      heading: "The ten attractions",
      toc: "The ten attractions",
      blocks: [
        { type: "subhead", text: "1. Diriyah — UNESCO World Heritage Site" },
        { type: "p", text: "The birthplace of the first Saudi state. The At-Turaif district is a mudbrick old city on the edge of Wadi Hanifa, and the Diriyah development around it adds restaurants and museums. Allow at least half a day; late afternoon gives the best light." },
        { type: "subhead", text: "2. Kingdom Centre Tower Sky Bridge" },
        { type: "p", text: "The bridge across the top of Kingdom Centre gives a panorama over the whole city. The tower is in Olaya, on King Fahd Road, an easy trip from most hotels." },
        { type: "subhead", text: "3. National Museum of Saudi Arabia" },
        { type: "p", text: "One of the best museums in the region, from the Arabian Peninsula's earliest history to the founding of the Kingdom, in themed halls. In the King Abdulaziz Historical Centre, close to Masmak." },
        { type: "subhead", text: "4. Boulevard Riyadh City and Boulevard World" },
        { type: "p", text: "Open-air entertainment districts with restaurants, shows and rides. Boulevard World has zones themed on countries from around the world. Busiest with families at weekends and during Riyadh Season." },
        { type: "subhead", text: "5. Al Faisaliah Tower" },
        { type: "p", text: "The tower with the golden globe, a short hop from Kingdom Centre in Olaya. The globe has a restaurant and views over the business district." },
        { type: "subhead", text: "6. Masmak Fortress" },
        { type: "p", text: "The mudbrick fort in central Riyadh linked to King Abdulaziz's recapture of the city in 1902, now a museum with weapons, photographs and the story of that night. In Al-Dira, walking distance from the old souqs." },
        { type: "subhead", text: "7. Souq Al-Zal and the Al-Dira souqs" },
        { type: "p", text: "The old market district: antiques, carpets, gold, perfume and handicrafts. Less polished than the malls and far more characterful. Go on a cooler morning." },
        { type: "subhead", text: "8. Riyadh Season venues" },
        { type: "p", text: "From roughly October to March, Riyadh Season turns venues across the city into concert, food and entertainment zones. Dates change every year: check the official programme before you go." },
        { type: "subhead", text: "9. Wadi Hanifa" },
        { type: "p", text: "The long valley along Riyadh's western side has been landscaped with paths, parks and picnic areas under the escarpment: a green contrast to the city." },
        { type: "subhead", text: "10. The Edge of the World (Jebel Fihrayn)" },
        { type: "p", text: "A dramatic escarpment about 90 km from Riyadh with views over the old seabed below. The last stretch is off-road, so it needs a 4x4: ask us on WhatsApp for your date." },
      ],
    },
    {
      id: "kingdom-centre",
      heading: "Staying near Kingdom Centre? How the sights fit together",
      toc: "Near Kingdom Centre",
      blocks: [
        { type: "p", text: "Kingdom Centre and Al Faisaliah Tower both stand on King Fahd Road in Olaya, Riyadh's main business district, which is why so many hotels, malls and restaurants cluster around them. The rest of this list is spread across a large city; grouped by distance from Olaya, it is much easier to plan:" },
        { type: "table", head: ["Area", "Sights", "How to plan it"], rows: [
          ["Olaya", "Kingdom Centre Sky Bridge, Al Faisaliah Tower", "A short hop between the two"],
          ["South, the historic centre", "National Museum, Masmak Fortress, Al-Zal and Al-Dira souqs", "One morning together"],
          ["North-west", "Diriyah, Boulevard Riyadh City", "Separate trips"],
          ["West", "Wadi Hanifa", "An afternoon"],
          ["Out of town", "Edge of the World, about 90 km", "A full day by 4x4"],
        ] },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "What is there to see near Kingdom Centre in Riyadh?", a: "Kingdom Centre's own Sky Bridge observation deck, and Al Faisaliah Tower's observation globe a short taxi hop along King Fahd Road. Both are in Olaya, Riyadh's main business district, surrounded by hotels, malls and restaurants." },
    { q: "How do I get from Olaya to Diriyah or Boulevard?", a: "Both are a transfer rather than a walk — Diriyah is on Riyadh's north-western edge and Boulevard Riyadh City lies to the north-west, so they're easiest to reach by taxi or a pre-booked transfer from your hotel." },
    { q: "Can I see Masmak Fortress and the old souqs in one visit?", a: "Yes. Masmak Fortress is in the Al-Dira district, within walking distance of the Al-Zal and Al-Dira souqs, so the two fit comfortably into a single morning — ideally a cooler one." },
    { q: "How far is the Edge of the World from Riyadh?", a: "About 90 km. The final stretch is off-road, so you need a 4x4; plan a full day and leave time for sunset." },
  ],
  routes: [
    { href: "/services/riyadh", title: "Riyadh with a driver", body: "Diriyah, Boulevard and the city's districts.", icon: "car" },
    { href: "/riyadh-airport-taxi-service", title: "Riyadh airport taxi", body: "King Khalid International (RUH).", icon: "plane" },
    { href: "/car-with-driver-saudi-arabia", title: "Car with driver", body: "By the hour or the day.", icon: "clock" },
  ],
  related: ["/blog/where-to-stay-in-riyadh", "/blog/getting-around-riyadh", "/blog/best-time-to-visit-riyadh"],
};

export default function Post() {
  return <ArticlePage data={data} />;
}
