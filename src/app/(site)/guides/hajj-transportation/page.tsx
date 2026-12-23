import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Hajj Transportation Guide",
  description: "How transport works for Hajj: Jeddah or Madinah airport to Makkah, the official transport between Mina, Arafat and Muzdalifah, and leaving for Madinah after Hajj.",
  path: "/guides/hajj-transportation",
  keywords: ["Hajj transportation guide", "Mina Arafat Muzdalifah transfer", "Hajj taxi service", "group transport Hajj"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from GuidePage onto ArticlePage.
 * Corrected: movement between Mina, Arafat and Muzdalifah is by the
 * pilgrim's official Hajj transport (the Hajj company's buses or the
 * Mashaer train), not private cars, as the old FAQ already said; the old
 * body text contradicted it. Removed as unverifiable: "partnerships with
 * licensed Hajj mission operators" in six named countries, "convoys of
 * 20–200+ pilgrims", the HiAce/Sprinter seat counts, "30-day advance
 * reservation" and "over 2 million pilgrims". What we do: airport ↔ Makkah
 * before and after the Hajj days, and Makkah → Madinah afterwards.
 */

const data: ArticleData = {
  path: "/guides/hajj-transportation",
  kind: "guide",
  topic: "umrah",
  h1: "Hajj Transportation Guide",
  lead: "**During the Hajj days, pilgrims move between Mina, Arafat and Muzdalifah on official Hajj transport, arranged through their Hajj package.** A private car is for the journeys either side: from Jeddah or Madinah airport to your Makkah hotel before Hajj, and on to Madinah or the airport afterwards. Book those early: the Hajj season is the busiest time of the year on these roads.",
  description: "Hajj transport explained: airport to Makkah, the official transport between the holy sites, and Makkah to Madinah after Hajj.",
  published: "2025-06-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "calendar", label: "Hajj days", value: "8–13 Dhul Hijjah" },
      { icon: "bus", label: "Between the sites", value: "Official Hajj transport" },
      { icon: "car", label: "Private car", value: "Airport, Makkah, Madinah" },
      { icon: "clock", label: "Book", value: "As early as you can" },
    ],
    points: [
      "Your **Hajj package** includes transport between Mina, Arafat and Muzdalifah, by bus or the Mashaer train.",
      "Private cars **cannot drive pilgrims around the holy sites** during Hajj; access is tightly controlled.",
      "Before Hajj: **airport to your Makkah hotel**. The Jeddah road is much slower than usual in the Hajj season.",
      "After Hajj: **Makkah to Madinah**, or to Jeddah or Madinah airport.",
    ],
  },
  cta: {
    heading: "Book your Hajj season transfers",
    body: "Airport to Makkah before Hajj, and Makkah to Madinah or the airport afterwards, for your family or group.",
    waMessage: "Hi, I need transfers for Hajj. Arrival airport and date:  Makkah hotel:  After Hajj to:  Passengers and bags:",
    bookHref: "/book-online",
    route: "Hajj",
  },
  sections: [
    {
      id: "days",
      heading: "The Hajj days and where pilgrims go",
      toc: "The Hajj days",
      blocks: [
        { type: "timeline", items: [
          { when: "8 Dhul Hijjah", title: "To Mina", body: "Pilgrims go to the tent city of Mina." },
          { when: "9 Dhul Hijjah", title: "Arafat", body: "The Standing (Wuquf) at Arafat, then to Muzdalifah after sunset for the night." },
          { when: "10 Dhul Hijjah", title: "Back to Mina", body: "Stoning at the Jamarat, the sacrifice, and Tawaf al-Ifadah in Makkah." },
          { when: "11–13 Dhul Hijjah", title: "Days in Mina", body: "The stoning on each day, then the farewell Tawaf before leaving Makkah." },
        ] },
        { type: "p", text: "Transport for all of these movements is part of your Hajj package: the Hajj company's buses, or the Mashaer metro line between the holy sites for pilgrims assigned to it." },
      ],
    },
    {
      id: "before",
      heading: "Before Hajj: getting to Makkah",
      toc: "Getting to Makkah",
      blocks: [
        { type: "p", text: "Most international pilgrims fly into Jeddah's King Abdulaziz International Airport, many through the Hajj and Umrah Terminal; others arrive in Madinah first. In the Hajj season the road from Jeddah to Makkah carries far more traffic than usual, so the drive takes longer than the normal 1 to 1.5 hours." },
        { type: "list", items: [
          "Send your flight number so the driver follows your landing.",
          "Tell us the terminal: Hajj flights often use the Hajj and Umrah Terminal.",
          "Send your Makkah hotel name and the number of bags.",
        ] },
        { type: "p", text: "Book: [Jeddah to Makkah taxi](/jeddah-to-makkah-taxi-service) or [Jeddah airport taxi](/jeddah-airport-taxi-service)." },
      ],
    },
    {
      id: "after",
      heading: "After Hajj: Madinah or the airport",
      toc: "After Hajj",
      blocks: [
        { type: "p", text: "After the Hajj days, many pilgrims spend some days in Madinah before flying home from Madinah or Jeddah. The road from Makkah to Madinah is about 450 km, 4 to 5 hours by car." },
        { type: "p", text: "Book: [Makkah to Madinah taxi](/makkah-to-madinah-taxi-service) or [Makkah to Jeddah](/makkah-to-jeddah-taxi-service)." },
      ],
    },
    {
      id: "groups",
      heading: "Families and groups",
      toc: "Groups",
      blocks: [
        { type: "p", text: "For a family or a small group, one booking can cover several cars or a van, so everyone and the luggage travel together. Tell us the number of people and bags, and whether anyone needs extra help getting in and out of the car." },
        { type: "callout", tone: "warn", title: "The Hajj season is the busiest time of the year", text: "Book transfers as soon as your Hajj dates and hotels are confirmed." },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "Can private cars take pilgrims to Mina and Arafat during Hajj?", a: "No. Movement between the holy sites during Hajj is tightly controlled, and pilgrims use the official transport in their Hajj package: buses or the Mashaer train." },
    { q: "What can I book a private car for during the Hajj season?", a: "The journeys either side of the Hajj days: from Jeddah or Madinah airport to Makkah, and from Makkah to Madinah or the airport afterwards." },
    { q: "How long does Jeddah Airport to Makkah take in the Hajj season?", a: "Longer than the usual 1 to 1.5 hours, because of the volume of traffic. Allow extra time and book in advance." },
    { q: "How early should I book Hajj season transfers?", a: "As soon as your dates and hotels are confirmed. Demand is at its highest of the year." },
  ],
  routes: [
    { href: "/jeddah-to-makkah-taxi-service", title: "Jeddah to Makkah taxi", body: "From KAIA to your Makkah hotel.", icon: "route" },
    { href: "/makkah-to-madinah-taxi-service", title: "Makkah to Madinah taxi", body: "After Hajj, hotel to hotel.", icon: "route" },
    { href: "/jeddah-airport-taxi-service", title: "Jeddah airport taxi", body: "Including the Hajj and Umrah Terminal.", icon: "plane" },
    { href: "/madina-airport-taxi-service", title: "Madinah airport taxi", body: "Arrivals and departures in Madinah.", icon: "plane" },
  ],
  related: ["/guides/umrah-transportation", "/guides/king-abdulaziz-airport", "/blog/umrah-travel-planning"],
};

export default function HajjTransportationGuide() {
  return <ArticlePage data={data} />;
}
