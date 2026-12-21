import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Doha to Dubai & Abu Dhabi by Road Through Saudi Arabia",
  brandSuffix: false,
  description: "Driving from Doha to Dubai or Abu Dhabi means crossing Saudi Arabia: four border posts, about 600–700 km. Route, documents, timing and private car fares.",
  path: "/blog/doha-to-dubai-abu-dhabi-by-road",
  ogImage: "/images/qatar-to-dammam/border-checkpoint-golden-hour-1200.webp",
  ogImageAlt: "Private car at the Salwa land border on the road out of Qatar",
});

/*
 * UAE brief, Part C2 (Dec 2026). Supports /doha-to-dubai-taxi-service and
 * /doha-to-abu-dhabi-taxi-service. Queries: "doha to dubai by road", "qatar
 * to dubai by car", "doha to abu dhabi by road", "can i drive from qatar to
 * uae".
 *
 * Figures: OSRM, 21 Dec 2026 (Doha → Dubai 695 km; Doha → Abu Dhabi 599 km;
 * Doha → Abu Samra 95 km; Salwa → Al Batha 136 km; Al Ghuwaifat → Abu Dhabi
 * 361 km; Al Ghuwaifat → Dubai 458 km). Fares: owner brief (Ertiga 2,200 /
 * 1,800 SAR per car; SUVs on request). The Saudi-eligibility sentence is
 * the owner's exact wording. No border hours or waiting times given.
 */

const data: ArticleData = {
  path: "/blog/doha-to-dubai-abu-dhabi-by-road",
  kind: "blog",
  topic: "bahrain",
  author: "Gulf Trip Service Team",
  h1: "Doha to Dubai and Abu Dhabi by Road Through Saudi Arabia: What to Know",
  lead: "Qatar and the UAE don't share a land border, so the road from **Doha** to **Dubai** or **Abu Dhabi** runs through Saudi Arabia: out of Qatar at **Abu Samra**, into Saudi Arabia at **Salwa**, out again at **Al Batha** and into the UAE at **Al Ghuwaifat**. It's about **700 km to Dubai** and **600 km to Abu Dhabi**. **Passengers need to be eligible to enter/transit Saudi Arabia. Check current visa rules before booking.**",
  description: "Driving from Doha to Dubai or Abu Dhabi means crossing Saudi Arabia: four border posts, about 600–700 km. Route, documents, timing and private car fares.",
  published: "2026-12-21",
  updated: "2026-12-21",
  cover: {
    src: "/images/qatar-to-dammam/border-checkpoint-golden-hour-1200.webp",
    srcSet: "/images/qatar-to-dammam/border-checkpoint-golden-hour-800.webp 800w, /images/qatar-to-dammam/border-checkpoint-golden-hour-1200.webp 1200w",
    sizes: "(max-width: 700px) calc(100vw - 32px), 760px",
    alt: "Private car at the Salwa land border on the road out of Qatar",
    width: 1200,
    height: 900,
  },
  ogImage: "/images/qatar-to-dammam/border-checkpoint-golden-hour-1200.webp",
  quickAnswer: {
    stats: [
      { icon: "route", label: "Doha → Dubai", value: "About 700 km" },
      { icon: "route", label: "Doha → Abu Dhabi", value: "About 600 km" },
      { icon: "flag", label: "Border posts", value: "4: Abu Samra, Salwa, Al Batha, Al Ghuwaifat" },
      { icon: "wallet", label: "Car with driver", value: "From 1,800 SAR per car" },
    ],
    points: [
      "There is **no direct road** between Qatar and the UAE. You drive about **135 km through Saudi Arabia** between Salwa and Al Batha.",
      "That means **every passenger must be able to enter or transit Saudi Arabia**, as well as enter the UAE.",
      "Plan on **7–8 hours of driving to Dubai** or **6–7 hours to Abu Dhabi**, plus time at four posts.",
      "Our fares are **per car**: Suzuki Ertiga **2,200 SAR to Dubai**, **1,800 SAR to Abu Dhabi**; SUVs are quoted on WhatsApp.",
    ],
  },
  cta: {
    heading: "Book a car with driver from Doha to the UAE",
    body: "One car and one driver from your door in Doha to your address in Dubai or Abu Dhabi. Suzuki Ertiga: 2,200 SAR to Dubai, 1,800 SAR to Abu Dhabi, per car.",
    waMessage: "Hi, I want to book Doha to Dubai / Abu Dhabi. Pickup:  Drop-off:  Date:  Passengers:",
    bookHref: "/doha-to-dubai-taxi-service#book",
    route: "Doha-UAE",
  },
  sections: [
    {
      id: "why-saudi-arabia",
      heading: "Why the road goes through Saudi Arabia",
      toc: "Why via Saudi Arabia",
      blocks: [
        { type: "p", text: "Qatar's only land border is with Saudi Arabia, at **Abu Samra** on the Qatari side and **Salwa** on the Saudi side. The UAE's road border with Saudi Arabia is at **Al Ghuwaifat**, opposite the Saudi post at **Al Batha**. So any car going from Doha to the Emirates crosses Qatar, a short stretch of Saudi Arabia, then the UAE." },
        { type: "p", text: "The Saudi stretch is short, about **135 km** between Salwa and Al Batha, but it means two Saudi formalities: an entry at Salwa and an exit at Al Batha. That's the part of the trip people most often forget to plan for." },
        { type: "callout", tone: "warn", title: "Check Saudi eligibility first", text: "Passengers need to be eligible to enter/transit Saudi Arabia. Check current visa rules before booking. The official source is the [Saudi visa platform](https://visa.mofa.gov.sa)." },
      ],
    },
    {
      id: "four-posts",
      heading: "The four border posts, in order",
      toc: "Four border posts",
      blocks: [
        {
          type: "timeline",
          items: [
            { when: "~95 km", title: "Abu Samra (Qatar exit)", body: "About 95 km south of Doha. Passports are checked out of Qatar and the car's papers are checked." },
            { when: "Next door", title: "Salwa (Saudi entry)", body: "Saudi passport control and customs. Every passenger needs to be able to enter or transit Saudi Arabia." },
            { when: "~135 km", title: "Al Batha (Saudi exit)", body: "After about 135 km of Saudi highway, you are stamped out of Saudi Arabia." },
            { when: "A short drive", title: "Al Ghuwaifat (UAE entry)", body: "UAE passport control and customs, then the E11 east along the coast." },
          ],
        },
        { type: "p", text: "After Al Ghuwaifat, Abu Dhabi is about **360 km** away and Dubai about **460 km**. You stay in the same car the whole way: there's no changing vehicles at any of the four posts when you travel with us." },
        {
          type: "table",
          head: ["Stretch", "Distance", "Country"],
          rows: [
            ["Doha → Abu Samra", "About 95 km", "Qatar"],
            ["Salwa → Al Batha", "About 135 km", "Saudi Arabia"],
            ["Al Ghuwaifat → Abu Dhabi", "About 360 km", "UAE"],
            ["Al Ghuwaifat → Dubai", "About 460 km", "UAE"],
            ["**Doha → Abu Dhabi, total**", "**About 600 km**", "6–7 hours driving + borders"],
            ["**Doha → Dubai, total**", "**About 700 km**", "7–8 hours driving + borders"],
          ],
          caption: "Road distances: OpenStreetMap routing, city centre to city centre, December 2026.",
        },
      ],
    },
    {
      id: "documents",
      heading: "Documents for three countries",
      toc: "Documents",
      blocks: [
        { type: "p", text: "Because you pass through three countries, check each passenger against three sets of rules: leaving Qatar, entering or transiting Saudi Arabia, and entering the UAE. Keep everything in the cabin, not in the boot." },
        { type: "list", items: [
          "A **passport valid for at least six months**, or a GCC national ID for GCC citizens.",
          "**Saudi Arabia**: a visa or other eligibility to enter or transit, for every passenger.",
          "**UAE**: a visa, or eligibility for one on arrival.",
          "If you live in Qatar, your **Qatar ID**.",
          "A copy of your **hotel booking** or the address you are staying at in the UAE.",
          "Driving yourself: the **vehicle registration** and **insurance valid in Qatar, Saudi Arabia and the UAE**.",
        ] },
        { type: "callout", tone: "info", title: "Official sources", text: "Saudi Arabia: [visa.mofa.gov.sa](https://visa.mofa.gov.sa) and [Visit Saudi](https://www.visitsaudi.com). UAE: [u.ae](https://u.ae/en/information-and-services/visa-and-emirates-id) and [ICP](https://icp.gov.ae). Qatar: [Ministry of Interior](https://portal.moi.gov.qa). We don't give visa advice; please check these before you book." },
      ],
    },
    {
      id: "dubai-or-abu-dhabi",
      heading: "Dubai or Abu Dhabi: which is the easier drive?",
      toc: "Dubai or Abu Dhabi",
      blocks: [
        { type: "p", text: "Both trips share everything up to Al Ghuwaifat. The difference is the last stretch: Abu Dhabi is about **100 km closer**, which saves about an hour and costs less." },
        {
          type: "cards",
          items: [
            { icon: "building", tag: "About 600 km", title: "Doha to Abu Dhabi", body: "6–7 hours of driving plus four posts. Suzuki Ertiga **1,800 SAR per car**.", href: "/doha-to-abu-dhabi-taxi-service", linkLabel: "Doha to Abu Dhabi taxi" },
            { icon: "building", tag: "About 700 km", title: "Doha to Dubai", body: "7–8 hours of driving plus four posts. Suzuki Ertiga **2,200 SAR per car**.", href: "/doha-to-dubai-taxi-service", linkLabel: "Doha to Dubai taxi" },
          ],
        },
        {
          type: "image",
          image: {
            src: "/images/routes/uae/dammam-to-dubai-hero-800.webp",
            srcSet: "/images/routes/uae/dammam-to-dubai-hero-800.webp 800w, /images/routes/uae/dammam-to-dubai-hero.webp 1600w",
            sizes: "(max-width: 700px) calc(100vw - 32px), 760px",
            alt: "Private car on the highway into Dubai at sunset, towards the Burj Khalifa",
            width: 1600,
            height: 900,
          },
          caption: "The last stretch into Dubai, about 460 km after the UAE border.",
        },
        { type: "p", text: "Going to both? Many families stay in Abu Dhabi first and continue to Dubai later. Tell us your plan and we'll quote it as one trip or two." },
      ],
    },
    {
      id: "planning-the-day",
      heading: "Planning the day",
      toc: "Planning the day",
      blocks: [
        { type: "p", text: "Four posts in one day is the main reason this drive takes longer than the kilometres suggest. Time at each post depends on the day, the hour, the queue and how many passengers need individual processing; nobody can promise a number. A few things help:" },
        { type: "list", items: [
          "**Leave early.** You want the posts behind you in daylight.",
          "**Have documents in hand**, one folder per family, before each post.",
          "**Pack so the boot is easy to open**; customs may look inside.",
          "**Don't plan a tight same-day flight** from Dubai or Abu Dhabi.",
          "**Water and snacks in the cabin**, especially with children.",
        ] },
        { type: "p", text: "The Saudi section between Salwa and Al Batha is short, but it runs through open desert. Use the facilities before you leave Qatar or at the first services after Salwa, rather than counting on a stop halfway." },
        {
          type: "image",
          image: {
            src: "/images/distance/abu-dhabi-800.webp",
            srcSet: "/images/distance/abu-dhabi-800.webp 800w, /images/distance/abu-dhabi.webp 1536w",
            sizes: "(max-width: 700px) calc(100vw - 32px), 760px",
            alt: "Sheikh Zayed Grand Mosque in Abu Dhabi reflected in its pools",
            width: 1536,
            height: 1024,
          },
          caption: "Abu Dhabi is about 100 km closer to Doha than Dubai.",
        },
      ],
    },
    {
      id: "fly-or-drive",
      heading: "Is driving better than flying from Doha?",
      toc: "Fly or drive",
      blocks: [
        { type: "p", text: "Doha to Dubai is a short flight, and for one or two people with light bags, flying is usually quicker. The road makes sense when the group is larger, when you carry a lot of luggage, or when not everyone is comfortable with airports. Because our fare is per car, five people pay the same as one." },
        { type: "p", text: "Remember the extra step on the road: every passenger must be eligible to enter or transit Saudi Arabia, which doesn't apply when you fly direct. If anyone in your group can't, flying is the answer. For the same question from Saudi cities, see [fly or drive to the UAE](/blog/fly-or-drive-saudi-to-uae)." },
      ],
    },
    {
      id: "private-car",
      heading: "Why a car with driver works on this route",
      toc: "Car with driver",
      blocks: [
        { type: "p", text: "Taking your own Qatari car means insurance and paperwork for three countries and seven or eight hours at the wheel. With a **car with driver** you're collected at your door in Doha, The Pearl, Lusail, Al Wakrah or Hamad International Airport, and the same car and driver take you through all four posts to your hotel or home in the UAE." },
        { type: "list", items: [
          "**One fare per car, not per person.** A family of five pays one price.",
          "**Suzuki Ertiga** (budget friendly): 2,200 SAR to Dubai, 1,800 SAR to Abu Dhabi.",
          "**GMC Yukon** or **Chevrolet Suburban** (premium service): quoted on WhatsApp.",
          "Rest stops on the way are fine; tell the driver when you need one.",
        ] },
        { type: "cta" },
      ],
    },
    {
      id: "when-booking",
      heading: "What to send us when you book",
      toc: "When you book",
      blocks: [
        { type: "p", text: "We price per car, so the quickest way to a firm fare is one short WhatsApp message with:" },
        { type: "list", items: [
          "**Pickup in Qatar**: area and building, or Hamad International with your flight number.",
          "**Drop-off in the UAE**: the hotel name or a map pin in Dubai or Abu Dhabi.",
          "**Date and the time** you'd like to leave.",
          "**Passengers**, including children, and the **number and size of suitcases**, so we can match the car.",
          "**Any stop** you want on the way.",
        ] },
        { type: "p", text: "We confirm the car, the fare and the pickup time on WhatsApp before the day. If any passenger's Saudi or UAE eligibility is unclear, settle that first: no driver can take a passenger through a border they aren't allowed to cross." },
      ],
    },
    {
      id: "other-routes",
      heading: "Other roads out of Qatar",
      toc: "Other routes",
      blocks: [
        { type: "p", text: "Not going to the UAE? The same Salwa crossing takes you to the Eastern Province and the Saudi capital: see [Qatar to Dammam](/qatar-to-dammam-taxi-service) and [Qatar to Riyadh](/qatar-to-riyadh-taxi-service). If you're visiting Doha first, our [Doha travel guide](/blog/doha-travel-guide-from-riyadh) and [Doha transfers](/destinations/doha) page cover the city. For every land border we drive, see [border crossings](/border-crossing)." },
      ],
    },
  ],
  faqs: [
    { q: "Can you drive from Doha to Dubai?", a: "Yes, through Saudi Arabia: Abu Samra, Salwa, Al Batha and Al Ghuwaifat." },
    { q: "How far is Doha to Dubai by road?", a: "About **700 km**; Doha to Abu Dhabi is about **600 km**." },
    { q: "Do I need a Saudi visa to drive from Qatar to the UAE?", a: "Every passenger must be eligible to enter or transit Saudi Arabia; check the current rules." },
    { q: "How long does the drive take?", a: "About **7–8 hours** to Dubai or **6–7 hours** to Abu Dhabi, plus border time." },
    { q: "How much is a car with driver from Doha to Dubai?", a: "**2,200 SAR per car** in a Suzuki Ertiga; 1,800 SAR to Abu Dhabi." },
  ],
  routes: [
    { href: "/doha-to-dubai-taxi-service", title: "Doha to Dubai taxi", body: "Suzuki Ertiga 2,200 SAR per car, through Saudi Arabia.", icon: "car" },
    { href: "/doha-to-abu-dhabi-taxi-service", title: "Doha to Abu Dhabi taxi", body: "Suzuki Ertiga 1,800 SAR per car, about 600 km.", icon: "car" },
    { href: "/qatar-to-dammam-taxi-service", title: "Qatar to Dammam taxi", body: "Through Salwa to the Eastern Province.", icon: "route" },
    { href: "/qatar-to-riyadh-taxi-service", title: "Qatar to Riyadh taxi", body: "Doha to the Saudi capital by road.", icon: "route" },
  ],
  related: ["/blog/riyadh-to-abu-dhabi-by-road", "/blog/fly-or-drive-saudi-to-uae", "/blog/doha-travel-guide-from-riyadh"],
  sourcesNote: "Distances: OpenStreetMap routing (OSRM), city centre to city centre, 21 December 2026. Fares: our route pages, per car, one way. Entry rules: the official portals linked above; check them before you travel.",
};

export default function Page() {
  return <ArticlePage data={data} />;
}
