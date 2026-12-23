import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Umrah Travel Planning Checklist",
  description: "A step-by-step Umrah travel checklist: visa and permit, hotels, transport between Jeddah, Makkah and Madinah, packing, and what to do when you land.",
  path: "/blog/umrah-travel-planning",
  keywords: ["Umrah travel checklist", "Umrah planning guide", "Umrah preparation tips", "how to plan Umrah trip"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from BlogPost onto ArticlePage. Removed:
 * the "mahram declaration for women under 45" (out of date), "Tawaf up to
 * 4 km", "lockers available" and "limited charging points" at the Haram
 * (not confirmed). Corrected: pilgrims flying in enter Ihram before the
 * plane passes the Miqat, not at the airport after landing. Visa rules
 * differ by nationality, so the post says to check rather than listing them.
 */

const data: ArticleData = {
  path: "/blog/umrah-travel-planning",
  kind: "blog",
  topic: "umrah",
  h1: "The Complete Umrah Travel Planning Checklist",
  lead: "**Sort your visa and Umrah permit first, then hotels, then every transfer, then packing.** Booking the airport pickup, the Makkah to Madinah drive and the trip back before you fly means you arrive with nothing left to arrange, and can give the days to worship.",
  description: "Step-by-step Umrah checklist: visa and permit, hotels, transport, packing and arrival in Jeddah or Madinah.",
  published: "2025-06-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "document", label: "First", value: "Visa and Umrah permit" },
      { icon: "hotel", label: "Then", value: "Makkah and Madinah hotels" },
      { icon: "car", label: "Then", value: "Every transfer" },
      { icon: "luggage", label: "Last", value: "Ihram and packing" },
    ],
    points: [
      "Visa routes differ by **nationality**: check yours, and book your Umrah permit in the **Nusuk** app.",
      "Book **Ramadan** dates early: hotels near the Haram fill first.",
      "Plan **three transfers**: airport to Makkah, Makkah to Madinah, Madinah back to an airport.",
      "Flying in for Umrah, you enter **Ihram before the plane passes the Miqat**.",
    ],
  },
  cta: {
    heading: "Book your Umrah transfers",
    body: "Airport pickup, the Makkah to Madinah drive and the trip back, planned together for your group.",
    waMessage: "Hi, I'm planning Umrah. Arrival airport and date:  Makkah hotel:  Madinah hotel:  Departure airport and date:  Passengers:",
    bookHref: "/umrah-transport-package",
    route: "Umrah",
  },
  sections: [
    {
      id: "visa",
      heading: "Months before: visa, permit and hotels",
      toc: "Visa and hotels",
      blocks: [
        { type: "list", items: [
          "**Visa:** check the current route for your nationality. Many visitors can perform Umrah on a tourist eVisa; others use an Umrah visa through an approved agent.",
          "**Umrah permit:** book your Umrah appointment in the Nusuk app before you travel.",
          "**Hotels:** decide between walking distance to the Haram and a cheaper area with a shuttle. Our guide to [hotels near Masjid al-Haram](/blog/hotels-near-masjid-al-haram) compares the areas.",
          "**Ramadan and school holidays** sell out first: book as early as you can.",
        ] },
        { type: "callout", tone: "info", title: "Rules change", text: "Visa and permit rules are updated from time to time. Check the official sources before you book flights." },
      ],
    },
    {
      id: "transport",
      heading: "Before you fly: book every transfer",
      toc: "Transport",
      blocks: [
        { type: "p", text: "Transport gets harder to find and slower in peak months. Book these before you leave home:" },
        { type: "table", head: ["Leg", "Typical drive", "Book"], rows: [
          ["Jeddah Airport → Makkah hotel", "1–1.5 hours", "[Jeddah to Makkah taxi](/jeddah-to-makkah-taxi-service)"],
          ["Makkah → Madinah", "4–5 hours", "[Makkah to Madinah taxi](/makkah-to-madinah-taxi-service)"],
          ["Ziyarat in Makkah or Madinah", "Half a day", "[Ziyarat services](/ziyarat-services-in-saudi-arabia)"],
          ["Madinah → airport", "Depends on the airport", "[Madinah airport taxi](/madina-airport-taxi-service)"],
        ] },
        { type: "p", text: "Prefer one booking for the whole trip? An [Umrah transport package](/umrah-transport-package) plans every ride together." },
      ],
    },
    {
      id: "prepare",
      heading: "The month before: preparation",
      toc: "Preparation",
      blocks: [
        { type: "list", items: [
          "Learn the steps of Umrah: Ihram, Tawaf, Sa'i, and shaving or trimming the hair.",
          "Learn the duas you want to make.",
          "Tawaf and Sa'i mean several kilometres of walking, often in crowds: if you have a health condition, talk to your doctor.",
          "Break in the shoes or sandals you will walk in.",
        ] },
      ],
    },
    {
      id: "packing",
      heading: "Packing essentials",
      toc: "Packing",
      blocks: [
        { type: "checklist", items: [
          "**Men:** two sets of Ihram cloth, sandals that leave the top of the foot uncovered, a belt for the Ihram.",
          "**Women:** loose, modest clothing and abayas, several headscarves, comfortable walking shoes.",
          "**Everyone:** a small bag for the Haram, printed or saved copies of bookings, medication with prescriptions, a power bank.",
          "Unscented toiletries for the time in Ihram.",
          "Space in the luggage for Zamzam water and gifts on the way home.",
        ] },
      ],
    },
    {
      id: "arrival",
      heading: "On arrival: what to do first",
      toc: "Arrival",
      blocks: [
        { type: "p", text: "If you are flying in for Umrah, you enter Ihram **before** the plane passes the Miqat, so most pilgrims change at home, at the departure airport or on board. The crew usually announce when the Miqat is near." },
        { type: "list", items: [
          "Keep your passport and booking references to hand.",
          "Message your driver on WhatsApp while you wait for your bags.",
          "Go to the hotel, rest and eat before Tawaf, especially after a long flight.",
        ] },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "How early should I plan Umrah?", a: "Several months ahead for Ramadan and school holidays, when hotels near the Haram fill first. Book transport as soon as your dates are fixed." },
    { q: "Do I need a permit for Umrah?", a: "Yes. Book your Umrah appointment in the Nusuk app. Check the current visa route for your nationality as well." },
    { q: "Where do I put on Ihram if I fly to Jeddah?", a: "Before your flight passes the Miqat, so at home, at the departure airport or on the plane. Not after landing in Jeddah." },
    { q: "How do I get from Jeddah Airport to Makkah?", a: "By pre-booked private car (about 1 to 1.5 hours), the Haramain train, or a bus. A private car takes you to your hotel door with your luggage." },
    { q: "How do I travel from Makkah to Madinah?", a: "By private car (4–5 hours, door to door) or the Haramain high-speed train between the two cities' stations." },
  ],
  routes: [
    { href: "/umrah-transport-package", title: "Umrah transport package", body: "Every ride of your trip in one plan.", icon: "moon" },
    { href: "/jeddah-to-makkah-taxi-service", title: "Jeddah to Makkah taxi", body: "From KAIA arrivals to your hotel.", icon: "route" },
    { href: "/makkah-to-madinah-taxi-service", title: "Makkah to Madinah taxi", body: "Hotel to hotel, 4–5 hours.", icon: "route" },
    { href: "/ziyarat-services-in-saudi-arabia", title: "Ziyarat tours", body: "Makkah and Madinah sites with a driver.", icon: "landmark" },
  ],
  related: ["/guides/umrah-transportation", "/blog/hotels-near-masjid-al-haram", "/blog/places-to-visit-in-madinah"],
};

export default function Post() {
  return <ArticlePage data={data} />;
}
