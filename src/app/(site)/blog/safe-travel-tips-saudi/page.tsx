import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Safe Travel Tips for Saudi Arabia",
  description: "Safety and etiquette tips for first-time visitors to Saudi Arabia: getting around, the summer heat, customs in the car, Ramadan and emergency numbers.",
  path: "/blog/safe-travel-tips-saudi",
  keywords: ["safe travel Saudi Arabia", "Saudi Arabia first time visitor tips", "Saudi Arabia travel safety", "Saudi Arabia customs tips"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from BlogPost onto ArticlePage. Kept: the
 * safety picture, transport, heat, etiquette and emergency numbers. Dropped
 * because they could not be confirmed: the "Tourist Police" phone number,
 * cars "air-conditioned to 22°C", drivers "tracked via our operations
 * system" and the shared-taxi seating rule. Emergency numbers are the
 * national ones (911 unified; 999, 997, 998, 993).
 */

const data: ArticleData = {
  path: "/blog/safe-travel-tips-saudi",
  kind: "blog",
  topic: "driver",
  h1: "Safe Travel Tips for First-Time Visitors to Saudi Arabia",
  lead: "**Saudi Arabia is a safe country to visit; the real risks are the roads and the heat, not crime.** Book your transport ahead, drink more water than you think you need, and learn a few customs. Save the emergency number **911** before you land.",
  description: "Safety and etiquette for first-time visitors to Saudi Arabia: transport, heat, customs, Ramadan and emergency numbers.",
  published: "2025-06-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "phone", label: "Emergency", value: "911" },
      { icon: "sun", label: "Summer", value: "Avoid 11am–4pm outdoors" },
      { icon: "car", label: "Transport", value: "Pre-booked, not hailed" },
      { icon: "moon", label: "Ramadan", value: "No eating in public by day" },
    ],
    points: [
      "Crime against visitors is rare. Road safety and **heat** are the things to plan for.",
      "Use **pre-booked transport** or the official apps rather than unofficial cars at airports.",
      "Dress modestly in public places; cover shoulders and knees, and more at mosques.",
      "Save **911**, your hotel address in Arabic and your driver's WhatsApp number.",
    ],
  },
  cta: {
    heading: "Book a private car with driver",
    body: "Airport pickups, city days and trips between cities, with the price agreed before you travel.",
    waMessage: "Hi, I'm visiting Saudi Arabia and need a car with driver. City:  Dates:  Passengers:",
    bookHref: "/book-online",
  },
  sections: [
    {
      id: "safety",
      heading: "How safe is Saudi Arabia for visitors?",
      toc: "How safe it is",
      blocks: [
        { type: "p", text: "Violent crime against tourists is rare, and the main cities feel safe day and night. The things that actually catch visitors out are **fast highway driving**, the **summer heat** and not knowing local etiquette. All three are easy to plan for." },
      ],
    },
    {
      id: "transport",
      heading: "Getting around safely",
      toc: "Transport",
      blocks: [
        { type: "list", items: [
          "Book airport and intercity transport in advance instead of accepting rides from unofficial drivers in arrivals halls.",
          "In town, the official ride-hailing apps work in the main cities; check the plate and car match before you get in.",
          "Highway speeds are high. On long drives, a driver who knows the road and takes proper rest stops matters more than speed.",
          "Share your trip details with someone you trust, and keep your phone charged.",
        ] },
        { type: "p", text: "Not sure whether to rent, take a taxi or book a driver? See [rent a car, taxi or private driver](/guides/rent-a-car-vs-private-driver)." },
      ],
    },
    {
      id: "heat",
      heading: "Heat and dehydration",
      toc: "Heat",
      blocks: [
        { type: "p", text: "Summer temperatures in Riyadh can pass 45°C, and the coast is hot and humid. Dehydration is the most common health problem for visitors." },
        { type: "tips", items: [
          { icon: "sun", text: "Keep outdoor walking to early morning and evening between May and September." },
          { icon: "check", text: "Carry water in the car and when you walk between sights." },
          { icon: "shirt", text: "Wear loose, light clothing and a hat; sunscreen even in winter." },
          { icon: "clock", text: "On long drives, leave early and plan stops in the shade." },
        ] },
      ],
    },
    {
      id: "etiquette",
      heading: "Etiquette in the car and in public",
      toc: "Etiquette",
      blocks: [
        { type: "list", items: [
          "A greeting of **Assalamu alaikum** is appreciated by drivers and hotel staff.",
          "In a private car, families and mixed groups travel together as normal.",
          "During **Ramadan**, don't eat, drink or smoke in public during fasting hours, including in a car with the windows down.",
          "Ask before photographing people, and don't photograph government buildings or checkpoints.",
        ] },
      ],
    },
    {
      id: "emergency",
      heading: "Emergency numbers to save",
      toc: "Emergency numbers",
      blocks: [
        { type: "table", head: ["Service", "Number"], rows: [
          ["Unified emergency number (main regions)", "911"],
          ["Police", "999"],
          ["Ambulance (Saudi Red Crescent)", "997"],
          ["Civil defence (fire)", "998"],
          ["Traffic accidents", "993"],
        ] },
        { type: "callout", tone: "tip", title: "Also save", text: "Your hotel's name and address in Arabic, your embassy's number, and your driver's WhatsApp number from the booking confirmation." },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "Is Saudi Arabia safe for tourists?", a: "Yes. Crime against visitors is rare. Plan for the heat and for fast highway driving, and use pre-booked or official transport." },
    { q: "What is the emergency number in Saudi Arabia?", a: "911 is the unified emergency number in the main regions. Police 999, ambulance 997, civil defence 998 and traffic accidents 993 also work." },
    { q: "Is it safe to take a taxi from the airport?", a: "Use the official taxi rank, an official app or a pre-booked transfer. Avoid unofficial drivers who approach you in the arrivals hall." },
    { q: "Can women travel alone in a private car?", a: "Yes. Women travel alone in taxis, ride-hailing cars and pre-booked private cars." },
    { q: "What should I wear in Saudi Arabia?", a: "Modest clothing in public: shoulders and knees covered. Women visiting mosques cover their hair and wear a long, loose outfit or abaya." },
  ],
  routes: [
    { href: "/airport-transfers", title: "Airport transfers", body: "A driver waiting at arrivals.", icon: "plane" },
    { href: "/car-with-driver-saudi-arabia", title: "Car with driver", body: "By the hour, the day or the journey.", icon: "car" },
    { href: "/services/riyadh", title: "Riyadh with a driver", body: "City days and the airport.", icon: "building" },
    { href: "/services/jeddah", title: "Jeddah with a driver", body: "Al-Balad, the Corniche and the airport.", icon: "map" },
  ],
  related: ["/blog/getting-around-riyadh", "/guides/rent-a-car-vs-private-driver", "/blog/airport-transfer-tips"],
};

export default function Post() {
  return <ArticlePage data={data} />;
}
