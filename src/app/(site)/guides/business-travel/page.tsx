import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Business Travel Transportation in Saudi Arabia",
  brandSuffix: false,
  description: "Business travel transport in Saudi Arabia: Riyadh, the Eastern Province and Jeddah, airport timing, executive cars, VIP arrivals and corporate accounts.",
  path: "/guides/business-travel",
  keywords: ["business travel Saudi Arabia", "corporate taxi Riyadh", "executive transfer Saudi Arabia", "VIP transport Saudi Arabia", "Eastern Province business travel"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from GuidePage onto ArticlePage, and
 * /blog/vip-transport-saudi merged in (301) as the "Executive and VIP
 * arrivals" section. Still owns "business travel Saudi Arabia". "Aramco"
 * is mentioned once as regional context (its headquarters), never as a
 * client or partner. Promises match /corporate-transportation-services:
 * an invoice for every booking, monthly invoicing and priority booking for
 * regular clients, the same driver where we can. Dropped: the "dedicated
 * account manager", "24/7 priority line", "executive-vehicle guarantee",
 * cars "less than 3 years old", volume discounts and "confirmation within
 * 2 hours" from the old pages.
 */

const data: ArticleData = {
  path: "/guides/business-travel",
  kind: "guide",
  topic: "driver",
  h1: "Business Travel Transportation Guide — Saudi Arabia",
  lead: "**Book airport transfers outside the rush hours, keep one driver for a day of meetings, and plan around Fridays and Ramadan.** Riyadh's business districts are about 35 km from the airport, the Eastern Province is spread out and car-dependent, and Jeddah's traffic peaks with the Umrah and Hajj seasons. Regular travellers can have a monthly invoice.",
  description: "How business travellers get around Riyadh, the Eastern Province and Jeddah: airport timing, executive cars, VIP arrivals and corporate accounts.",
  published: "2026-09-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "plane", label: "RUH to KAFD/Olaya", value: "About 35 km" },
      { icon: "traffic", label: "Riyadh peaks", value: "7–9am, 4–7pm" },
      { icon: "briefcase", label: "Executive cars", value: "On request" },
      { icon: "document", label: "Invoices", value: "Every booking, or monthly" },
    ],
    points: [
      "Schedule **airport runs outside the weekday peaks** in Riyadh: it is the easiest time saving.",
      "In the **Eastern Province**, a driver who knows your exact site or gate matters most.",
      "For a **day of meetings**, book the car by the hour or day so it waits between stops.",
      "**Regular clients** can have one monthly invoice and priority booking.",
    ],
  },
  cta: {
    heading: "Book business transport",
    body: "Executive airport pickups, meeting days and team transfers in Riyadh, Jeddah and the Eastern Province, with an invoice for every booking.",
    waMessage: "Hi, I need business transport. City:  Dates:  Airport pickup or meeting day:  Passengers:",
    bookHref: "/corporate-transportation-services",
    route: "Business",
  },
  sections: [
    {
      id: "landscape",
      heading: "Saudi Arabia's business travel landscape",
      toc: "The landscape",
      blocks: [
        { type: "p", text: "Investment under Vision 2030 has made Saudi Arabia one of the busiest business destinations in the region. Riyadh's King Abdullah Financial District (KAFD), Jeddah's commercial districts, the Eastern Province's energy sector and the new giga-projects each draw a different kind of business traveller, with a different transport picture." },
      ],
    },
    {
      id: "riyadh",
      heading: "Riyadh: the corporate core",
      toc: "Riyadh",
      blocks: [
        { type: "p", text: "Most meetings in Riyadh are in Olaya, KAFD and the Diplomatic Quarter. King Khalid International Airport (RUH) is about 35 km from the centre, and weekday traffic peaks between 7–9am and 4–7pm. Scheduling airport transfers and moves between meetings outside those windows is the most reliable way to protect a tight day." },
        { type: "list", items: [
          "KAFD and Olaya are the most common meeting-day pickup zones.",
          "A 35–50 minute airport transfer is typical outside the peaks.",
          "Riyadh Season (roughly October to March) adds evening traffic around Boulevard City.",
        ] },
        { type: "p", text: "Booking in the capital: [Riyadh with a driver](/services/riyadh)." },
      ],
    },
    {
      id: "eastern-province",
      heading: "Eastern Province: Dammam, Khobar, Dhahran and Jubail",
      toc: "Eastern Province",
      blocks: [
        { type: "p", text: "The Eastern Province hosts Saudi Aramco's headquarters in Dhahran, SABIC and many energy and petrochemical contractors. Jubail Industrial City runs almost entirely on business and contractor traffic. The Dammam–Khobar–Dhahran area and Jubail further north are spread out and car-dependent, so a driver who knows the exact site or gate matters more here than in most Saudi cities." },
        { type: "table", head: ["Area", "Typical business traveller", "Key consideration"], rows: [
          ["Dammam / Khobar", "Corporate and finance visitors", "King Fahd International Airport (DMM) is the gateway"],
          ["Dhahran", "Energy-sector visitors", "Home to Saudi Aramco's headquarters"],
          ["Jubail", "Contractors and technical staff", "Traffic follows shift changes, not the usual rush hour; several gated entry points"],
        ] },
        { type: "p", text: "Booking in the region: [Dammam](/services/dammam) and [Jubail](/services/jubail)." },
      ],
    },
    {
      id: "vip",
      heading: "Executive and VIP arrivals",
      toc: "Executive and VIP",
      blocks: [
        { type: "p", text: "For client-facing trips and senior visitors, what matters is a calm, punctual, discreet service." },
        { type: "cards", items: [
          { icon: "car", title: "Executive cars", body: "Executive sedans such as a Mercedes S-Class or BMW 7 Series on request, plus SUVs and vans for teams.", href: "/fleet", linkLabel: "Our vehicles" },
          { icon: "users", title: "The same driver", body: "For a multi-day visit, the same driver where we can, so the schedule doesn't need explaining at every pickup." },
          { icon: "shield", title: "Discretion", body: "Drivers keep conversation to the passenger's lead and don't discuss who they are driving." },
          { icon: "plane", title: "Met at arrivals", body: "Visitors met in the arrivals hall with a name board and taken straight to the hotel or office." },
        ] },
        { type: "callout", tone: "tip", title: "Book early", text: "Send the meeting schedule, hotels and flight numbers as soon as you have them, especially for multi-car arrivals." },
      ],
    },
    {
      id: "accounts",
      heading: "Corporate accounts and invoices",
      toc: "Accounts",
      blocks: [
        { type: "p", text: "Every booking comes with an invoice. Companies with regular travel (airport runs, executive visits, standing transfers between offices) can have **one monthly invoice and priority booking** instead of paying trip by trip. Set it up on our [corporate transportation](/corporate-transportation-services) page or on WhatsApp." },
        { type: "p", text: "Payment: bank transfer or cash at the quoted price, or a card or payment link with a 15% card / payment link fee added." },
      ],
    },
    {
      id: "calendar",
      heading: "Timing around the business calendar",
      toc: "Timing",
      blocks: [
        { type: "list", items: [
          "Friday midday prayers bring a short, predictable lull in traffic.",
          "**Ramadan** shifts working hours: many meetings move to after Iftar, and daytime schedules compress.",
          "In the busiest **Umrah and Hajj** weeks, Jeddah's airport and the roads towards Makkah are much busier, which affects business trips too.",
        ] },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "Do you offer monthly corporate accounts?", a: "Yes. Regular clients can have one monthly invoice and priority booking; every booking comes with an invoice either way." },
    { q: "Can you provide the same driver for a multi-day visit?", a: "Yes, where we can. Tell us the dates and schedule when you book." },
    { q: "Do you have executive cars?", a: "Yes. Executive sedans such as a Mercedes S-Class or BMW 7 Series are available on request, alongside SUVs and vans for larger groups." },
    { q: "How do I arrange transfers for a team of 10 or more?", a: "Send the flight details and group size on WhatsApp. We plan the cars together so the whole team is met as one booking." },
    { q: "Is business travel to Jubail different from Riyadh or Jeddah?", a: "Yes. Jubail's traffic is mostly business and contractor travel and follows industrial shift changes, and drivers need to know the exact Industrial City gate or site." },
    { q: "Does Ramadan affect business travel?", a: "Yes. Working hours shift, many meetings move to after Iftar, and daytime schedules compress. Build extra flexibility into the itinerary." },
  ],
  routes: [
    { href: "/corporate-transportation-services", title: "Corporate transport", body: "Executive pickups, meeting days and staff transport.", icon: "briefcase" },
    { href: "/services/riyadh", title: "Riyadh with a driver", body: "KAFD, Olaya and the airport.", icon: "building" },
    { href: "/services/dammam", title: "Dammam with a driver", body: "Eastern Province transfers and DMM airport.", icon: "map" },
    { href: "/services/jubail", title: "Jubail transport", body: "Industrial City sites and gates.", icon: "route" },
    { href: "/car-with-driver-saudi-arabia", title: "Car with driver", body: "By the hour or the day.", icon: "car" },
  ],
  related: ["/guides/rent-a-car-vs-private-driver", "/guides/king-khalid-airport", "/guides/long-distance-private-transfers"],
};

export default function BusinessTravelGuide() {
  return <ArticlePage data={data} />;
}
