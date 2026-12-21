import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Riyadh to Abu Dhabi by Road: Al Batha–Al Ghuwaifat Guide",
  brandSuffix: false,
  description: "Driving from Riyadh to Abu Dhabi: about 960 km via the Al Batha–Al Ghuwaifat border. The route, stops, documents, timing and private car options.",
  path: "/blog/riyadh-to-abu-dhabi-by-road",
  ogImage: "/images/distance/abu-dhabi.webp",
  ogImageAlt: "Sheikh Zayed Grand Mosque in Abu Dhabi, the end of the road from Riyadh",
});

/*
 * UAE brief, Part C1 (Dec 2026). Informational post that supports the
 * Riyadh ↔ Abu Dhabi and Dammam ↔ Abu Dhabi route pages. Queries: "riyadh
 * to abu dhabi by road", "al batha border crossing", "al ghuwaifat border
 * crossing", "batha border to abu dhabi distance".
 *
 * Figures: OSRM, city centre to city centre, 21 Dec 2026 (Riyadh → Abu
 * Dhabi 958 km; Riyadh → Al Batha 602 km; Al Ghuwaifat → Abu Dhabi 361 km;
 * Dammam → Abu Dhabi 706 km; Hofuf → Abu Dhabi 639 km). Fares: the route
 * pages' own (owner brief). Visa and entry rules: official portals only,
 * linked; no rule stated as ours. No border opening hours or waiting
 * times are given, because none could be confirmed.
 */

const data: ArticleData = {
  path: "/blog/riyadh-to-abu-dhabi-by-road",
  kind: "blog",
  topic: "bahrain",
  author: "Gulf Trip Service Team",
  h1: "Riyadh to Abu Dhabi by Road: Al Batha–Al Ghuwaifat Border Guide",
  lead: "Riyadh to Abu Dhabi is about **960 km by road**: roughly **600 km** of Saudi highway to the border at **Al Batha**, the UAE post at **Al Ghuwaifat** a short drive on, then about **360 km** of motorway into the city. Plan on **9.5 to 10.5 hours of driving** plus time at the border, which varies.",
  description: "Driving from Riyadh to Abu Dhabi: about 960 km via the Al Batha–Al Ghuwaifat border. The route, stops, documents, timing and private car options.",
  published: "2026-12-21",
  updated: "2026-12-21",
  cover: {
    src: "/images/distance/abu-dhabi.webp",
    srcSet: "/images/distance/abu-dhabi-800.webp 800w, /images/distance/abu-dhabi.webp 1536w",
    sizes: "(max-width: 700px) calc(100vw - 32px), 760px",
    alt: "Sheikh Zayed Grand Mosque in Abu Dhabi reflected in its pools",
    width: 1536,
    height: 1024,
  },
  ogImage: "/images/distance/abu-dhabi.webp",
  quickAnswer: {
    stats: [
      { icon: "route", label: "Distance", value: "About 960 km" },
      { icon: "clock", label: "Driving", value: "9.5–10.5 hours + border" },
      { icon: "flag", label: "Border", value: "Al Batha (KSA) / Al Ghuwaifat (UAE)" },
      { icon: "wallet", label: "Private car with driver", value: "From 2,500 SAR per car" },
    ],
    points: [
      "There is **one road border** between Saudi Arabia and the UAE: **Al Batha** on the Saudi side, **Al Ghuwaifat** on the UAE side.",
      "Most of the distance is in Saudi Arabia. The UAE stretch from the border to the city is about **360 km**.",
      "Entry rules depend on your passport and residency. Check the **official portals** linked below before you set off.",
      "From the Eastern Province the drive is shorter: **Dammam about 700 km**, **Al-Ahsa about 640 km**.",
    ],
  },
  cta: {
    heading: "Book a car with driver from Riyadh to Abu Dhabi",
    body: "One car and one driver from your door in Riyadh to your address in Abu Dhabi. Suzuki Ertiga from 2,500 SAR, GMC Yukon or Chevrolet Suburban from 3,700 SAR, per car.",
    waMessage: "Hi, I want to book Riyadh to Abu Dhabi. Pickup:  Drop-off:  Date:  Passengers:",
    bookHref: "/riyadh-to-abu-dhabi-taxi-service#book",
    route: "Riyadh-AbuDhabi",
  },
  sections: [
    {
      id: "route-at-a-glance",
      heading: "The route at a glance",
      toc: "Route at a glance",
      blocks: [
        { type: "p", text: "The drive splits into three parts: a long run across the Saudi desert to the border, the two border posts, and a coastal motorway through the Al Dhafra region into Abu Dhabi. The figures below are road distances between city centres; your own start and end points change them a little." },
        {
          type: "table",
          head: ["Stretch", "Distance", "What it's like"],
          rows: [
            ["Riyadh → Al Batha (Saudi exit)", "About 600 km", "Long, straight desert highway; the main part of the day"],
            ["Al Batha → Al Ghuwaifat (UAE entry)", "A short drive", "Two posts close together; you stay with the car"],
            ["Al Ghuwaifat → Abu Dhabi city", "About 360 km", "The E11 along the coast through Al Dhafra"],
            ["**Total, Riyadh → Abu Dhabi**", "**About 960 km**", "**9.5–10.5 hours of driving, plus border time**"],
          ],
          highlightRow: 3,
          caption: "Road distances: OpenStreetMap routing, city centre to city centre, December 2026.",
        },
        { type: "p", text: "If you are starting in the Eastern Province instead, the road joins the same border: about **700 km** from Dammam and about **640 km** from Hofuf in Al-Ahsa. Our [Dammam to Abu Dhabi distance guide](/distance/dammam-to-abu-dhabi) breaks that version down stretch by stretch." },
      ],
    },
    {
      id: "leaving-riyadh",
      heading: "Leaving Riyadh: the long Saudi stretch",
      toc: "Leaving Riyadh",
      blocks: [
        { type: "p", text: "The first 600 km set the pace of the day. The highway heads south-east out of the capital and across open desert, with long distances between towns. It is easy driving in the sense that there are few junctions, and tiring for exactly the same reason: hour after hour of the same horizon." },
        { type: "p", text: "Three habits make this stretch easier. **Leave early**, so you reach the border in daylight and Abu Dhabi before late evening. **Fill up and take breaks when you can**, rather than waiting for the tank or your back to tell you. And **keep water and snacks in the car**, especially with children, because the next service area may be further away than you expect." },
        { type: "callout", tone: "tip", title: "Plan two proper stops", text: "On a 10-hour day we plan at least two real breaks: one in Saudi Arabia before the border, and one in the UAE after it. A five-minute fuel stop doesn't count as rest." },
        {
          type: "image",
          image: {
            src: "/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway-800.webp",
            srcSet: "/images/routes/riyadh-to-dubai/riyadh-to-dubai-highway-800.webp 800w, /images/routes/riyadh-to-dubai/riyadh-to-dubai-highway.webp 1600w",
            sizes: "(max-width: 700px) calc(100vw - 32px), 760px",
            alt: "Private car on a Gulf highway at sunset",
            width: 1600,
            height: 900,
          },
          caption: "Most of the day is open highway, so plan your stops.",
        },
      ],
    },
    {
      id: "al-batha-al-ghuwaifat",
      heading: "The Al Batha – Al Ghuwaifat border crossing",
      toc: "The border",
      blocks: [
        { type: "p", text: "People search for it under both names, because it is two posts. **Al Batha** is the Saudi side, where you leave Saudi Arabia. **Al Ghuwaifat** is the UAE side, where you enter the UAE. They sit a short drive apart, and in a car you go through both without getting out for long." },
        {
          type: "timeline",
          items: [
            { when: "Post 1", title: "Al Batha (Saudi exit)", body: "Passports are checked and stamped out of Saudi Arabia, and the car's papers are checked for leaving the Kingdom." },
            { when: "Post 2", title: "Al Ghuwaifat (UAE entry)", body: "UAE passport control and customs. Visitors who need a visa, or qualify for one on arrival, are processed here." },
            { when: "After", title: "On to Abu Dhabi", body: "Back on the E11, about 360 km to the city." },
          ],
        },
        { type: "p", text: "How long it takes is the one thing nobody can promise. It depends on the day, the hour, the queue of trucks and cars, and how many people in your car need individual processing. Holidays and long weekends can be busier. Build slack into your plans instead of a fixed arrival time, and don't book a tight onward flight from Zayed International on the same day." },
        { type: "callout", tone: "warn", title: "Same car, both sides", text: "Your car has to be allowed to leave Saudi Arabia and enter the UAE, with insurance that covers both countries. If it is a rental, check that the agreement allows it before you go, not at the post." },
      ],
    },
    {
      id: "documents",
      heading: "Documents to have in the car",
      toc: "Documents",
      blocks: [
        { type: "p", text: "Keep passports and IDs in the cabin with you, not packed in the boot. For each passenger:" },
        { type: "list", items: [
          "A **passport valid for at least six months**, or a GCC national ID for GCC citizens.",
          "**UAE entry**: a visa, or eligibility for a visa on arrival. Check what applies to each passport.",
          "If you live in Saudi Arabia, your **Iqama** and, where required, a valid exit and re-entry visa.",
          "A copy of your **hotel booking** or the address you are staying at in Abu Dhabi.",
          "Driving yourself: the **vehicle registration**, and **insurance valid in both countries**.",
        ] },
        { type: "callout", tone: "info", title: "Check the official sources", text: "Rules change and depend on your passport. UAE entry: the [UAE government portal](https://u.ae/en/information-and-services/visa-and-emirates-id) and [ICP](https://icp.gov.ae). Saudi Arabia: the [Saudi visa platform](https://visa.mofa.gov.sa). We don't give visa advice; these sources do." },
      ],
    },
    {
      id: "into-abu-dhabi",
      heading: "Into Abu Dhabi: the last 360 km",
      toc: "Arriving in Abu Dhabi",
      blocks: [
        { type: "p", text: "After Al Ghuwaifat the E11 runs east along the coast through the Al Dhafra region, then into Abu Dhabi. The city is spread over islands and the mainland, so tell your driver early which part you're going to. The Corniche and Al Maryah Island are on the main island; **Saadiyat** and **Yas** are islands of their own; **Zayed International Airport (AUH)** is on the mainland near Yas." },
        {
          type: "image",
          image: {
            src: "/images/routes/uae/dammam-to-abu-dhabi-hero-800.webp",
            srcSet: "/images/routes/uae/dammam-to-abu-dhabi-hero-800.webp 800w, /images/routes/uae/dammam-to-abu-dhabi-hero.webp 1600w",
            sizes: "(max-width: 700px) calc(100vw - 32px), 760px",
            alt: "Private SUV outside the Louvre Abu Dhabi on Saadiyat Island",
            width: 1600,
            height: 900,
          },
          caption: "Saadiyat Island, home of the Louvre Abu Dhabi, is a common drop-off.",
        },
        { type: "p", text: "Popular first stops include the **Sheikh Zayed Grand Mosque**, the **Louvre Abu Dhabi**, **Qasr Al Watan** and the theme parks on **Yas Island**. Our [Abu Dhabi transfers](/destinations/abu-dhabi) page lists more." },
      ],
    },
    {
      id: "family-day",
      heading: "Travelling with family on a 10-hour day",
      toc: "With family",
      blocks: [
        { type: "p", text: "A day this long is very different with children or older relatives. The distance is the same, but the number of stops, and how long each one takes, goes up. Plan for that rather than fight it." },
        { type: "list", items: [
          "**Split the day around the border.** A proper break before Al Batha means everyone is rested for the paperwork; another after Al Ghuwaifat breaks up the UAE stretch.",
          "**Keep a small day bag in the cabin**: passports, chargers, medicines, snacks, water and a change of clothes for small children.",
          "**Tell us about car seats, wheelchairs or mobility needs when you book**, so we can tell you honestly what fits in the car.",
          "**Have a plan for the evening.** You'll reach Abu Dhabi tired, so pick a hotel that's easy to find and check in late.",
        ] },
        { type: "p", text: "In a car with driver nobody in the family has to drive, and that is the biggest difference on this road: the adults rest too, not just the children." },
      ],
    },
    {
      id: "common-mistakes",
      heading: "Four common mistakes on this drive",
      toc: "Common mistakes",
      blocks: [
        { type: "list", ordered: true, items: [
          "**Checking only the UAE rules.** Residents of Saudi Arabia also need to be able to leave and come back, so check the exit and re-entry side before you go.",
          "**Booking a same-day flight out of Abu Dhabi.** Border time can't be predicted; leave a real buffer.",
          "**Packing passports in the boot.** You need them at both posts, in your hand.",
          "**Sending only \"Abu Dhabi\" as the address.** The city covers islands and the mainland; send the hotel name or a map pin.",
        ] },
      ],
    },
    {
      id: "self-drive-or-driver",
      heading: "Driving yourself or a car with driver?",
      toc: "Self-drive or driver",
      blocks: [
        {
          type: "cards",
          items: [
            { icon: "car", tag: "Self-drive", title: "Your own car", body: "Works well with a GCC-registered car and cross-border insurance. You do the 10 hours of driving and the border paperwork yourself." },
            { icon: "users", tag: "With driver", title: "A private car with driver", body: "One car and one driver from your door to your Abu Dhabi address. You rest, the driver handles the car at both posts.", href: "/riyadh-to-abu-dhabi-taxi-service", linkLabel: "Riyadh to Abu Dhabi taxi" },
          ],
        },
        { type: "p", text: "Our fares for this road are **per car, not per person**, one way: the **Suzuki Ertiga** from **2,500 SAR**, and the **GMC Yukon** or **Chevrolet Suburban** from **3,700 SAR**. For a family of five, that is one fare for everyone. Wondering whether flying is better? Our [fly or drive comparison](/blog/fly-or-drive-saudi-to-uae) goes through it honestly." },
        { type: "cta" },
      ],
    },
    {
      id: "coming-back",
      heading: "Coming back, and other ways in",
      toc: "Return and other routes",
      blocks: [
        { type: "p", text: "The return is the same road in reverse: E11 west to **Al Ghuwaifat**, Saudi entry at **Al Batha**, then inland to the capital. Book it as [Abu Dhabi to Riyadh](/abu-dhabi-to-riyadh-taxi-service). If your trip starts or ends in the Eastern Province, see [Dammam to Abu Dhabi](/dammam-to-abu-dhabi-taxi-service) and [Abu Dhabi to Dammam](/abu-dhabi-to-dammam-taxi-service)." },
        { type: "list", items: [
          "**Riyadh to Abu Dhabi:** about 960 km. [Book it](/riyadh-to-abu-dhabi-taxi-service).",
          "**Dammam to Abu Dhabi:** about 700 km, Suzuki Ertiga 2,200 SAR per car. [Book it](/dammam-to-abu-dhabi-taxi-service).",
          "**Al-Ahsa to Abu Dhabi:** about 640 km, Suzuki Ertiga 2,000 SAR per car. [Book it](/al-ahsa-to-abu-dhabi-taxi-service).",
          "**Riyadh to Dubai:** about 1,000 km on the same border. [Book it](/riyadh-to-dubai-taxi-service).",
        ] },
      ],
    },
    {
      id: "checklist",
      heading: "A short planning checklist",
      toc: "Checklist",
      blocks: [
        { type: "list", items: [
          "Check every passenger's entry rules on the official portals.",
          "Confirm your car is allowed to cross, or book a car with driver.",
          "Leave early; aim to cross the border in daylight.",
          "Plan two proper rest stops.",
          "Don't book a same-day flight that depends on the border being quick.",
          "Send your Abu Dhabi address in advance: island, area and building.",
        ] },
      ],
    },
  ],
  faqs: [
    { q: "How far is Riyadh to Abu Dhabi by road?", a: "About **960 km**, via the Al Batha–Al Ghuwaifat border." },
    { q: "How long does the drive take?", a: "About **9.5–10.5 hours** of driving, plus time at the border." },
    { q: "What is the Al Ghuwaifat border crossing?", a: "The UAE post opposite **Al Batha** in Saudi Arabia; it is the road crossing between the two countries." },
    { q: "How far is the Batha border from Abu Dhabi?", a: "About **360 km** from Al Ghuwaifat to Abu Dhabi city." },
    { q: "Is there a car with driver from Riyadh to Abu Dhabi?", a: "Yes, door to door, from **2,500 SAR per car** in a Suzuki Ertiga." },
  ],
  routes: [
    { href: "/riyadh-to-abu-dhabi-taxi-service", title: "Riyadh to Abu Dhabi taxi", body: "Ertiga from 2,500 SAR, Yukon or Suburban from 3,700 SAR per car.", icon: "car" },
    { href: "/abu-dhabi-to-riyadh-taxi-service", title: "Abu Dhabi to Riyadh taxi", body: "The return trip, door to door.", icon: "route" },
    { href: "/dammam-to-abu-dhabi-taxi-service", title: "Dammam to Abu Dhabi taxi", body: "About 700 km, Ertiga 2,200 SAR per car.", icon: "route" },
    { href: "/abu-dhabi-to-dammam-taxi-service", title: "Abu Dhabi to Dammam taxi", body: "Back to the Eastern Province.", icon: "route" },
  ],
  related: ["/blog/fly-or-drive-saudi-to-uae", "/blog/doha-to-dubai-abu-dhabi-by-road", "/blog/upcoming-events-in-uae"],
  sourcesNote: "Distances: OpenStreetMap routing (OSRM), city centre to city centre, 21 December 2026. Fares: our route pages, per car, one way. Entry rules: the official portals linked above; check them before you travel.",
};

export default function Page() {
  return <ArticlePage data={data} />;
}
