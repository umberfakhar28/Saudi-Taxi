import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Fly or Drive? Riyadh, Dammam & Al-Ahsa to the UAE Compared",
  brandSuffix: false,
  description: "Is it better to fly or drive from Riyadh to Dubai? Door-to-door time, cost per car vs per seat, luggage and families, plus Dammam and Al-Ahsa compared.",
  path: "/blog/fly-or-drive-saudi-to-uae",
  ogImage: "/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway.webp",
  ogImageAlt: "Private car on the highway into Dubai at sunset, towards the Burj Khalifa",
});

/*
 * UAE brief, Part C3 (Dec 2026). Answers "is it better to fly or drive from
 * riyadh to dubai" and the same question from Dammam and Al-Ahsa. Links the
 * route pages A1, A2, B1, B3.
 *
 * Figures: OSRM, 21 Dec 2026 (Riyadh → Abu Dhabi 958 km; Dammam → Dubai
 * 803 km; Dammam → Abu Dhabi 706 km; Hofuf → Abu Dhabi 639 km); Riyadh →
 * Dubai ~1,000 km as on the route page. Fares: route pages (Riyadh → Dubai
 * from 3,000 SAR; Riyadh → Abu Dhabi from 2,500 SAR; Dammam → Abu Dhabi
 * 2,200 SAR; Al-Ahsa → Abu Dhabi 2,000 SAR, per car). No airfares quoted:
 * they change daily. Flight-side times are deliberately left as ranges the
 * reader fills in, not claims.
 */

const data: ArticleData = {
  path: "/blog/fly-or-drive-saudi-to-uae",
  kind: "blog",
  topic: "driver",
  author: "Gulf Trip Service Team",
  h1: "Fly or Drive? Riyadh, Dammam and Al-Ahsa to the UAE Compared",
  lead: "**Is it better to fly or drive from Riyadh to Dubai?** If you are one or two people with carry-on bags and a tight schedule, **fly**. If you are a family or a group, have a lot of luggage, or hate airports, **driving with a private car and driver** is often simpler and can cost less, because you pay **per car, not per seat**. From Dammam and Al-Ahsa the drive is shorter, so the case for the road gets stronger.",
  description: "Is it better to fly or drive from Riyadh to Dubai? Door-to-door time, cost per car vs per seat, luggage and families, plus Dammam and Al-Ahsa compared.",
  published: "2026-12-21",
  updated: "2026-12-21",
  cover: {
    src: "/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway.webp",
    srcSet: "/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway-800.webp 800w, /images/routes/riyadh-to-dubai/riyadh-to-dubai-highway.webp 1600w",
    sizes: "(max-width: 700px) calc(100vw - 32px), 760px",
    alt: "Private car on the highway into Dubai at sunset, towards the Burj Khalifa",
    width: 1600,
    height: 900,
  },
  ogImage: "/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway.webp",
  quickAnswer: {
    stats: [
      { icon: "plane", label: "Fly if", value: "1–2 people, light bags, tight schedule" },
      { icon: "car", label: "Drive if", value: "Family or group, lots of luggage" },
      { icon: "wallet", label: "Car fare", value: "Per car, not per seat" },
      { icon: "route", label: "Shortest road trip", value: "Al-Ahsa → Abu Dhabi, ~640 km" },
    ],
    points: [
      "**Riyadh to Dubai** is about **1,000 km**: a full day on the road against a short flight plus airport time.",
      "**Dammam** and **Al-Ahsa** are much closer to the UAE border, at about **700 km** and **640 km** to Abu Dhabi.",
      "Airfares are **per seat**; a car with driver is **one price for up to six people**.",
      "The car takes you **door to door**, with no check-in, baggage limits or transfers at either end.",
    ],
  },
  cta: {
    heading: "Decided to drive? Book a car with driver",
    body: "One car and one driver from your door in Riyadh, Dammam or Al-Ahsa to your address in Dubai or Abu Dhabi, priced per car.",
    waMessage: "Hi, I want a price for a car with driver from Saudi Arabia to the UAE. From:  To:  Date:  Passengers:",
    bookHref: "/saudi-arabia-to-uae-taxi-service",
    route: "Saudi-UAE",
  },
  sections: [
    {
      id: "short-answer",
      heading: "The short answer",
      toc: "Short answer",
      blocks: [
        { type: "p", text: "Flying wins on time in the air. Driving wins on everything that happens around the flight: getting to the airport early, check-in, security, waiting for bags, immigration on arrival and the taxi to your hotel. For one traveller that overhead is worth it. For a family of five with suitcases, it often isn't." },
        {
          type: "table",
          head: ["", "Fly", "Drive with us"],
          rows: [
            ["**Door to door**", "Flight time, plus getting to the airport early, check-in, bags and a transfer at each end", "About 10–11 hours from Riyadh, 8–9 from Dammam, plus the border"],
            ["**Cost**", "Per seat; grows with every passenger", "One price per car, up to 6 passengers"],
            ["**Luggage**", "Airline allowance per passenger; extra bags cost extra", "Whatever fits the car; the Suburban takes the most"],
            ["**Families and elderly**", "Two airports, queues and connections", "One seat all day, stops when you need them"],
            ["**Border**", "Passport control at both airports", "Al Batha and Al Ghuwaifat, without leaving the car's company"],
            ["**Flexibility**", "Fixed departure times", "Leave when you are ready; stop in Abu Dhabi on the way to Dubai"],
          ],
          caption: "Our driving times are typical figures; border time varies and is extra.",
        },
      ],
    },
    {
      id: "riyadh",
      heading: "From Riyadh: is it better to fly or drive to Dubai?",
      toc: "From Riyadh",
      blocks: [
        { type: "p", text: "Riyadh is the longest of the three: about **1,000 km** to Dubai and **960 km** to Abu Dhabi, crossing at **Al Batha** and **Al Ghuwaifat**. That's a full day. For a solo business traveller with a laptop bag, the flight is the obvious choice." },
        { type: "p", text: "The road makes sense when the group grows. Our [Riyadh to Dubai](/riyadh-to-dubai-taxi-service) fare starts from **3,000 SAR per car**, and [Riyadh to Abu Dhabi](/riyadh-to-abu-dhabi-taxi-service) from **2,500 SAR per car** in a Suzuki Ertiga. Compare that with the price of five or six return airfares, plus excess baggage, on the dates you need. Also count the time: a flight that leaves at noon still means leaving home in the morning." },
        { type: "callout", tone: "tip", title: "A simple test", text: "Add up the airfares for everyone in your group, plus extra bags and taxis at both ends. If the total is close to the car fare, the car usually wins on comfort." },
        { type: "p", text: "Coming back? The same logic applies on [Dubai to Riyadh](/dubai-to-riyadh-taxi-service), and that page has its own fly or drive comparison." },
      ],
    },
    {
      id: "five-questions",
      heading: "Five questions that decide it",
      toc: "Five questions",
      blocks: [
        { type: "list", ordered: true, items: [
          "**How many of you are travelling?** One or two: lean towards flying. Four or more: price the car.",
          "**How much are you carrying?** Count the suitcases, not the people. A car that fits everything saves excess baggage fees and a second taxi.",
          "**How fixed is your arrival time?** If you must be somewhere by a set hour, fly; border time on the road can't be promised.",
          "**Can everyone handle airports easily?** Small children, older relatives and anyone with limited mobility often find one car simpler than two terminals.",
          "**Where exactly are you going?** If it's Abu Dhabi rather than Dubai, or a stop in both, the road gives you more control over the route.",
        ] },
        { type: "p", text: "If most of your answers point to the road, send us your dates and addresses on WhatsApp and we'll quote one price for the car." },
      ],
    },
    {
      id: "dammam",
      heading: "From Dammam and Al Khobar",
      toc: "From Dammam",
      blocks: [
        { type: "p", text: "From the Eastern Province the border is much closer: about **350 km** from Dammam to Al Batha. That puts Abu Dhabi at about **700 km** and Dubai at about **800 km**, an 8–9 hour drive to Dubai plus the border." },
        { type: "p", text: "At this distance the time gap between flying and driving shrinks a lot once you count airport time, and the car collects you from your door in Dammam, Al Khobar or Dhahran. See [Dammam to Dubai](/dammam-to-dubai-taxi-service) and [Dammam to Abu Dhabi](/dammam-to-abu-dhabi-taxi-service), where the Suzuki Ertiga is **2,200 SAR per car**." },
        {
          type: "image",
          image: {
            src: "/images/fleet/chevrolet-suburban-exterior-800.webp",
            srcSet: "/images/fleet/chevrolet-suburban-exterior-800.webp 800w, /images/fleet/chevrolet-suburban-exterior.webp 1600w",
            sizes: "(max-width: 700px) calc(100vw - 32px), 760px",
            alt: "Black Chevrolet Suburban long SUV with driver for families and long cross-border trips",
            width: 1600,
            height: 1200,
          },
          caption: "The Chevrolet Suburban: room for six and the most luggage space in our fleet.",
        },
      ],
    },
    {
      id: "al-ahsa",
      heading: "From Al-Ahsa: the shortest road to the UAE",
      toc: "From Al-Ahsa",
      blocks: [
        { type: "p", text: "Of the three cities, **Al-Ahsa** is closest to the UAE. From Hofuf it is about **285 km** to Al Batha and about **640 km** to Abu Dhabi, around 6.5–7.5 hours of driving. If there's no direct flight that suits your dates, flying can mean a drive to a bigger airport first, which makes the road even more attractive." },
        { type: "p", text: "Our [Al-Ahsa to Abu Dhabi](/al-ahsa-to-abu-dhabi-taxi-service) fare is **2,000 SAR per car** in a Suzuki Ertiga, with pickup in Hofuf, Mubarraz or the oasis villages." },
        {
          type: "image",
          image: {
            src: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour-800.webp",
            srcSet: "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour-480.webp 480w, /images/al-ahsa/al-ahsa-oasis-palms-golden-hour-800.webp 800w",
            sizes: "(max-width: 700px) calc(100vw - 32px), 560px",
            alt: "Date palms in the Al-Ahsa oasis at golden hour",
            width: 800,
            height: 874,
          },
          caption: "Al-Ahsa, about 640 km from Abu Dhabi: the shortest Saudi road to the UAE.",
        },
      ],
    },
    {
      id: "real-cost",
      heading: "Counting the real cost",
      toc: "The real cost",
      blocks: [
        { type: "p", text: "Comparing a car fare with one airfare is misleading. A fair comparison adds up what the whole trip costs your whole group:" },
        { type: "list", items: [
          "**Airfares for every passenger**, adults and children.",
          "**Checked bags** and any excess baggage.",
          "**Getting to the airport** in Saudi Arabia: a taxi, or parking for the days you're away.",
          "**The transfer** from the UAE airport to your hotel, and back again at the end.",
          "For the car: **one fare per car**, which on our cross-border routes already includes fuel, road tolls and the border fees listed on each route page.",
        ] },
        { type: "p", text: "Then compare the totals, and the time each option really takes door to door. For one person the flight usually wins. For four to six people the gap often closes or reverses, especially on dates when airfares are high." },
      ],
    },
    {
      id: "who-should-drive",
      heading: "Who should fly, and who should drive",
      toc: "Who should drive",
      blocks: [
        {
          type: "cards",
          items: [
            { icon: "plane", tag: "Fly", title: "Solo or couple, light bags", body: "A short flight and a taxi will usually be quicker, and per-seat fares stay low for one or two people." },
            { icon: "briefcase", tag: "Fly", title: "Tight schedules", body: "A same-day meeting, or a connection out of Dubai or Abu Dhabi: fly, so border time can't make you late." },
            { icon: "users", tag: "Drive", title: "Families and groups", body: "Up to six people for one fare, and stops whenever anyone needs one." },
            { icon: "luggage", tag: "Drive", title: "Lots of luggage", body: "Moving, shopping trips or long stays. No baggage limits beyond what fits the car." },
            { icon: "shield", tag: "Drive", title: "Older travellers", body: "No queues, no long walks through terminals, the same seat all day." },
            { icon: "map", tag: "Drive", title: "Two cities in one trip", body: "Stop in Abu Dhabi on the way to Dubai, or the other way round." },
          ],
        },
      ],
    },
    {
      id: "mix-and-match",
      heading: "Drive one way, fly the other",
      toc: "Mix and match",
      blocks: [
        { type: "p", text: "You don't have to choose once. Some families drive to the UAE with all the luggage they need while one adult flies back early for work; others fly out and book a car home with everything they bought. We drive one-way trips in both directions: [Dubai to Riyadh](/dubai-to-riyadh-taxi-service), [Abu Dhabi to Riyadh](/abu-dhabi-to-riyadh-taxi-service), [Dubai to Dammam](/dubai-to-dammam-taxi-service) and [Abu Dhabi to Dammam](/abu-dhabi-to-dammam-taxi-service)." },
        { type: "p", text: "If you're driving both ways, tell us both dates when you first book, so we can plan the car for the outbound and the return together." },
      ],
    },
    {
      id: "before-you-drive",
      heading: "Before you decide to drive",
      toc: "Before you drive",
      blocks: [
        { type: "list", items: [
          "Every passenger can **enter the UAE**: check the [UAE government portal](https://u.ae/en/information-and-services/visa-and-emirates-id) and [ICP](https://icp.gov.ae).",
          "Residents of Saudi Arabia: your **Iqama** and, where required, a valid **exit and re-entry visa**.",
          "**Passports valid for 6+ months**, or GCC national IDs.",
          "Your **hotel booking** or UAE address, ready to show.",
          "Build in **slack for the border**; times vary with the day and the queue.",
        ] },
        { type: "p", text: "For the full road guide, including the border posts in order, read [Riyadh to Abu Dhabi by road](/blog/riyadh-to-abu-dhabi-by-road). Every Saudi–UAE route we drive is on [Saudi Arabia to UAE taxi](/saudi-arabia-to-uae-taxi-service)." },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "Is it better to fly or drive from Riyadh to Dubai?", a: "Fly if you're one or two with light bags; drive if you're a family, a group or carrying lots of luggage." },
    { q: "How long is the drive from Riyadh to Dubai?", a: "About **1,000 km**, roughly 10–11 hours of driving plus the border." },
    { q: "Is driving cheaper than flying?", a: "Often for groups: our fares are **per car**, airfares are per seat." },
    { q: "Which Saudi city is closest to the UAE by road?", a: "**Al-Ahsa**: about 640 km from Hofuf to Abu Dhabi." },
    { q: "Do I stay in the same car at the border?", a: "Yes, the same car and driver from your door to your UAE address." },
  ],
  routes: [
    { href: "/riyadh-to-abu-dhabi-taxi-service", title: "Riyadh to Abu Dhabi taxi", body: "Ertiga from 2,500 SAR, Yukon or Suburban from 3,700 SAR per car.", icon: "car" },
    { href: "/dubai-to-riyadh-taxi-service", title: "Dubai to Riyadh taxi", body: "The road home, with its own fly or drive comparison.", icon: "route" },
    { href: "/al-ahsa-to-abu-dhabi-taxi-service", title: "Al-Ahsa to Abu Dhabi taxi", body: "The shortest road: Ertiga 2,000 SAR per car.", icon: "route" },
    { href: "/dammam-to-dubai-taxi-service", title: "Dammam to Dubai taxi", body: "Car with driver from the Eastern Province, about 800 km.", icon: "route" },
  ],
  related: ["/blog/riyadh-to-abu-dhabi-by-road", "/blog/doha-to-dubai-abu-dhabi-by-road", "/blog/upcoming-events-in-uae"],
  sourcesNote: "Distances: OpenStreetMap routing (OSRM), city centre to city centre, 21 December 2026; Riyadh to Dubai as on our route page. Fares: our route pages, per car, one way. We don't quote airfares: they change by date and airline.",
};

export default function Page() {
  return <ArticlePage data={data} />;
}
