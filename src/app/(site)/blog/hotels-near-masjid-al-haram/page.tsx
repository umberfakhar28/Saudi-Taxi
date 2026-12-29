import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData, PlaceCard } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Hotels Near Masjid al-Haram 2027: Walking Times & Drop-off",
  brandSuffix: false,
  description: "Hotels near Masjid al-Haram in 2027 by area: Clock Tower (2–5 min walk), Jabal Omar, Ajyad and the shuttle districts, with drop-off tips for your transfer.",
  path: "/blog/hotels-near-masjid-al-haram",
  ogImage: "/images/blog/hotels-near-masjid-al-haram-og.jpg",
  ogImageAlt: "Best hotels near Masjid al-Haram for easy transfers, by Gulf Trip Service",
});

/*
 * Blog batch 1 (30 Nov 2026), travel-guide layout.
 *
 * Intent: "hotels near Haram", "closest hotels to Masjid al-Haram",
 * "Clock Tower hotels", "Aziziyah hotels shuttle", "taxi drop-off near the
 * Haram". No Makkah hotel queries in Search Console yet.
 *
 * Rules (owner's brief): hotel name, area, approximate walk, type and a
 * transfer CTA only. No prices, ratings or photos from other sites, and no
 * partnership claims. Walking times are per area, to the nearest gate, from
 * hotel and booking-site listings (Nov 2026), which disagree, so ranges.
 * Left out: Makkah Hotel & Towers (partial renovation 15 Jun 2026 –
 * 15 Jan 2027, per its own site). Kudai shuttle: hotel listings.
 * Drop-off rules: streets around the Haram close to cars around Friday
 * prayer and at peaks; Ramadan rules restrict private cars (Gulf News).
 */
const CTA = "Book transfer to this hotel";
const hotel = (id: string, name: string, tag: string, body: string, area: string, time: string, goodFor: string, note?: string): PlaceCard =>
  ({ id, name, tag, body, area, time, goodFor, note, cta: CTA, ridePlace: `${name}, Makkah` });

const data: ArticleData = {
  path: "/blog/hotels-near-masjid-al-haram",
  kind: "blog",
  topic: "umrah",
  h1: "Best Hotels Near Masjid al-Haram for Easy Transfers",
  lead: "The closest hotels to Masjid al-Haram are in the **Abraj Al Bait (Clock Tower)** complex, a few minutes' walk from the gates. Next come **Jabal Omar and Ibrahim Al Khalil Road**, then **Ajyad** and **Umm al-Qura Street**, and the value areas of **Kudai and Aziziyah**, which run shuttles. Below: each area's walking time, who it suits and how your transfer reaches it.",
  description: "Hotels near Masjid al-Haram by area: Clock Tower, Jabal Omar, Ajyad and the shuttle districts, with walking times and drop-off tips for your transfer.",
  published: "2026-11-30",
  updated: "2026-12-29",
  ogImage: "/images/blog/hotels-near-masjid-al-haram-og.jpg",
  quickAnswer: {
    stats: [
      { icon: "footprints", label: "Closest area", value: "Clock Tower, 2–5 min walk" },
      { icon: "plane", label: "From Jeddah Airport", value: "About 80 km, ~1.5 hrs" },
      { icon: "car", label: "Drop-off", value: "Cars can't always reach the door" },
      { icon: "wallet", label: "Value areas", value: "Kudai, Aziziyah (shuttle)" },
    ],
    points: [
      "Walking times below are **to the nearest gate**; at prayer times the crowds can double them.",
      "Near the Haram, roads close to cars **around Friday prayer and at busy times**: your driver uses the nearest open drop-off.",
      "We list no prices or ratings and have **no partnership** with these hotels: check rates and reviews when you book.",
      "**Arriving at Jeddah airport?** Book a [Jeddah to Makkah taxi](/jeddah-to-makkah-taxi-service) to the nearest open drop-off for your hotel.",
    ],
  },
  cta: {
    heading: "Book your transfer to a Makkah hotel",
    body: "Jeddah Airport to your hotel door (or the nearest drop-off), with a driver who knows the Haram roads, at a fixed fare.",
    waMessage: "Hi, I'd like a transfer from Jeddah Airport to my hotel in Makkah.",
    bookHref: "/book-online?service=airport-transfer&from=Jeddah%20Airport&to=Makkah",
    route: "JED-Makkah",
  },
  travel: {
    tag: "Makkah Hotels",
    city: "Makkah",
    sidebar: {
      title: "Arriving at your Makkah hotel?",
      body: "Meet-and-greet at Jeddah Airport and a private car to your hotel, day or night.",
      routes: [
        { href: "/jeddah-airport-taxi-service", title: "Jeddah Airport pickup", line: "Terminal 1 and the Hajj Terminal · 24/7", icon: "plane" },
        { href: "/jeddah-to-makkah-taxi-service", title: "Jeddah → Makkah hotel", line: "~80 km · 1–1.5 hrs · private car", icon: "car" },
        { href: "/hotel-transfers", title: "Hotel-to-hotel transfers", line: "Between hotels, with luggage help", icon: "hotel" },
        { href: "/makkah-to-madinah-taxi-service", title: "Makkah → Madinah", line: "~450 km · 4–5 hrs · from your hotel", icon: "car" },
      ],
    },
  },
  sections: [
    {
      id: "by-area",
      heading: "Choose by walking distance",
      toc: "Areas compared",
      blocks: [
        {
          type: "table",
          head: ["Area", "Walk to the Haram", "Good for", "Car access"],
          rows: [
            ["Abraj Al Bait (Clock Tower)", "2–5 min", "Luxury, families", "Drop-off at the complex; closed at peaks"],
            ["Jabal Omar / Ibrahim Al Khalil Rd", "5–10 min", "Upscale, families", "Good, from Ibrahim Al Khalil Road"],
            ["Ajyad", "5–10 min, partly uphill", "Mid-range", "Often closed near prayer times"],
            ["Umm al-Qura St / King Fahd Gate", "6–10 min", "Mid-range", "Fair"],
            ["Kudai / Misfalah", "Shuttle, about 3 km", "Value", "Easy"],
            ["Aziziyah", "Shuttle or taxi, 4–7 km", "Budget, long stays", "Easy"],
          ],
          note: "Approximate, to the nearest gate, from hotel and booking-site listings (November 2026). Confirm the walking route with your hotel.",
        },
      ],
    },
    {
      id: "hotels",
      heading: "Hotels near the Haram, by area",
      toc: "Hotels by area",
      blocks: [
        { type: "subhead", text: "Abraj Al Bait (Clock Tower)" },
        {
          type: "places",
          items: [
            hotel("fairmont-makkah", "Fairmont Makkah Clock Royal Tower", "Luxury", "In the Clock Tower itself, on the Haram's southern side, with the shopping mall below.", "Abraj Al Bait", "2–5 min walk", "Luxury stays, couples"),
            hotel("raffles-makkah", "Raffles Makkah Palace", "Luxury", "An all-suite hotel in the Abraj Al Bait complex, beside the King Abdulaziz Gate side of the Haram.", "Abraj Al Bait", "2–5 min walk", "Suites, larger families"),
            hotel("swissotel-makkah", "Swissôtel Makkah", "Families", "A large hotel in the Clock Tower complex, a short walk across the plaza to the Haram.", "Abraj Al Bait", "2–5 min walk", "Families, first-time pilgrims"),
            hotel("pullman-zamzam", "Pullman ZamZam Makkah", "Families", "In the Abraj Al Bait towers, a short walk from the mall food court and the Haram plaza.", "Abraj Al Bait", "3–5 min walk", "Families, groups"),
          ],
        },
        { type: "cta", heading: "Need a reliable ride to your Makkah hotel?" },
        { type: "subhead", text: "Jabal Omar and Ibrahim Al Khalil Road" },
        {
          type: "places",
          items: [
            hotel("conrad-makkah", "Conrad Makkah", "Luxury", "In the Jabal Omar development, west of the Haram, close to Ibrahim Al Khalil Road.", "Jabal Omar", "5–10 min walk", "Luxury stays"),
            hotel("hyatt-regency-makkah", "Hyatt Regency Makkah Jabal Omar", "Upscale", "A large modern hotel in the Jabal Omar towers, west of the Haram.", "Jabal Omar", "5–10 min walk", "Couples, business travellers"),
            hotel("hilton-suites-jabal-omar", "Hilton Suites Jabal Omar Makkah", "Families", "An all-suite hotel on Ibrahim Al Khalil Road, suited to longer stays.", "Ibrahim Al Khalil Road", "5–10 min walk", "Families, longer stays", "Listings disagree on the walk (4–16 min): ask for the route."),
          ],
        },
        { type: "subhead", text: "Ajyad and Umm al-Qura Street" },
        {
          type: "places",
          items: [
            hotel("makarem-ajyad", "Makarem Ajyad Makkah Hotel", "Mid-range", "On Ajyad Street, walking towards the King Abdulaziz Gate side of the Haram.", "Ajyad", "About 5 min walk", "Mid-range, families", "Police often close Ajyad Street to cars at prayer times."),
            hotel("anjum-makkah", "Anjum Hotel Makkah", "Mid-range", "A large hotel on the north-west side of the Haram, near the King Fahd Gate.", "Umm al-Qura Street", "6–8 min to King Fahd Gate", "Groups, families"),
          ],
        },
        { type: "subhead", text: "Kudai (shuttle)" },
        {
          type: "places",
          items: [
            hotel("le-meridien-towers", "Le Méridien Towers Makkah", "Value", "Large towers on Kudai Road, about 3 km from the Haram, with a shuttle bus that hotel listings describe as running around the clock.", "Kudai, about 3 km", "Shuttle, ~10 min", "Value, groups", "Confirm the shuttle times with the hotel."),
          ],
        },
        { type: "p", text: "**Aziziyah**, 4–7 km away, has many budget and long-stay hotels. Most run shuttles that are busiest in the 90 minutes before each prayer; outside those times a taxi is often quicker." },
      ],
    },
    {
      id: "drop-off",
      heading: "Drop-off near the Haram: what to expect",
      toc: "Drop-off tips",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "clock", text: "**Around Friday prayer** the streets nearest the Haram close to cars for about an hour before and after." },
            { icon: "car", text: "**At busy times police close roads** near the gates; your driver uses the nearest open drop-off point." },
            { icon: "luggage", text: "**Heavy luggage?** Clock Tower and Jabal Omar hotels have the easiest arrivals; ask your hotel for its car entrance." },
            { icon: "calendar", text: "**In the last ten days of Ramadan**, private cars may have to stop at car parks on the edge of Makkah: plan extra time." },
            { icon: "phone", text: "**Share your hotel name and booking** with your driver before landing so the route is planned." },
            { icon: "moon", text: "**Late arrivals are easier**: roads near the Haram are quieter after midnight, outside Ramadan." },
          ],
        },
      ],
    },
    {
      id: "getting-there",
      heading: "Getting to your hotel and moving on",
      toc: "Transfers",
      blocks: [
        {
          type: "table",
          head: ["Trip", "Distance", "Time", "Book"],
          rows: [
            ["Jeddah Airport → Makkah hotel", "~80 km", "~1.5 hrs", "[Jeddah Airport taxi](/jeddah-airport-taxi-service)"],
            ["Jeddah city → Makkah", "~80 km", "1–1.5 hrs", "[Jeddah to Makkah transfer](/jeddah-to-makkah-taxi-service)"],
            ["Between Makkah hotels", "—", "15–30 min", "[Hotel transfers](/hotel-transfers)"],
            ["Makkah → Madinah", "~450 km", "4–5 hrs", "[Makkah to Madinah car](/makkah-to-madinah-taxi-service)"],
          ],
          note: "Driving times without long stops; allow more in Ramadan and the Hajj season.",
        },
        { type: "cta", heading: "A car from the airport to your Makkah hotel", body: "A driver at Jeddah arrivals, then straight to your hotel's nearest drop-off point, with room for Zamzam and luggage. Price agreed on WhatsApp before you fly." },
        { type: "p", text: "While you are in Makkah, our guide to the [historic Ziyarat sites](/blog/historic-ziyarat-places-in-makkah) covers Hira, Thawr and Arafat, and the [Madinah guide](/blog/places-to-visit-in-madinah) helps plan the second half of the trip." },
      ],
    },
  ],
  faqs: [
    { q: "Which hotels are closest to Masjid al-Haram?", a: "The **Abraj Al Bait (Clock Tower)** hotels, such as the Fairmont, Raffles, Swissôtel and Pullman ZamZam, about **2–5 minutes** from the gates." },
    { q: "Can a taxi drop me at my hotel door near the Haram?", a: "**Not always**: roads close at busy times, so drivers use the **nearest open drop-off**." },
    { q: "How long is the drive from Jeddah Airport to Makkah hotels?", a: "About **1.5 hours** for the roughly 80 km, longer in Ramadan." },
    { q: "Are Aziziyah hotels within walking distance of the Haram?", a: "**No**, Aziziyah is **4–7 km** away; use the hotel shuttle or a taxi." },
    { q: "Which area is best for families?", a: "**Abraj Al Bait or Jabal Omar**: short walks and the easiest arrivals with luggage." },
    { q: "Do hotels near the Haram have shuttles?", a: "Hotels in **Kudai and Aziziyah** usually do; the central hotels are within walking distance." },
  ],
  routes: [
    { href: "/jeddah-airport-taxi-service", title: "Jeddah Airport taxi", body: "Meet and greet · to any Makkah hotel", icon: "plane" },
    { href: "/jeddah-to-makkah-taxi-service", title: "Jeddah → Makkah", body: "~80 km · 1–1.5 hrs · private car", icon: "car" },
    { href: "/hotel-transfers", title: "Hotel transfers", body: "Hotel to hotel and hotel to Haram", icon: "hotel" },
    { href: "/makkah-to-madinah-taxi-service", title: "Makkah → Madinah", body: "~450 km · 4–5 hrs · door to door", icon: "car" },
  ],
  related: ["/blog/historic-ziyarat-places-in-makkah", "/blog/places-to-visit-in-madinah", "/blog/umrah-travel-planning"],
  sourcesNote: "Walking times: hotel and booking-site listings (Nov 2026), given as ranges because they disagree. We have no partnership with any hotel listed. Drop-off rules change by season: check before you travel.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
