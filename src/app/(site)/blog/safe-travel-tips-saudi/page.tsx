import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

const TITLE = "Saudi Arabia Travel Tips 2027: Visas, Dress, Money & Safety";
const DESCRIPTION = "Saudi Arabia travel tips for 2027: the eVisa, what to wear, prayer times, cards and cash, a local SIM, getting around, safety, families and women.";

export const metadata = generatePageMetadata({
  title: TITLE,
  brandSuffix: false,
  description: DESCRIPTION,
  path: "/blog/safe-travel-tips-saudi",
  keywords: ["saudi arabia travel tips", "Saudi Arabia first time visitor tips", "Saudi Arabia travel safety", "Saudi Arabia dress code tourists", "Saudi tourist visa"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from BlogPost onto ArticlePage. Kept: the
 * safety picture, transport, heat, etiquette and emergency numbers. Dropped
 * because they could not be confirmed: the "Tourist Police" phone number,
 * cars "air-conditioned to 22°C", drivers "tracked via our operations
 * system" and the shared-taxi seating rule. Emergency numbers are the
 * national ones (911 unified; 999, 997, 998, 993).
 *
 * Dec 2026 GSC review: "saudi arabia travel tips" (183 impressions, pos
 * 10.4). Retitled for the query and widened from safety to the full set of
 * first-trip questions: visa, dress, prayer times, money, SIM, getting
 * around, families, women. Visa terms link to the official portal and say
 * "check before you apply", because eligibility lists change. No visa fees
 * or SIM prices: both change and we can't keep them current.
 */

const data: ArticleData = {
  path: "/blog/safe-travel-tips-saudi",
  kind: "blog",
  topic: "driver",
  h1: "Saudi Arabia Travel Tips 2027: What First-Time Visitors Should Know",
  lead: "**Saudi Arabia is a safe, easy country to visit once you know a few rules.** Check the eVisa before you book, dress modestly, carry a card (almost everywhere takes one), get a local SIM at the airport and book your transport ahead. Save **911** before you land.",
  description: DESCRIPTION,
  published: "2025-06-01",
  updated: "2026-12-29",
  quickAnswer: {
    stats: [
      { icon: "document", label: "Visa", value: "eVisa or on arrival (many countries)" },
      { icon: "shirt", label: "Dress", value: "Shoulders and knees covered" },
      { icon: "wallet", label: "Money", value: "SAR; cards almost everywhere" },
      { icon: "phone", label: "Emergency", value: "911" },
    ],
    points: [
      "Many nationalities get a **one-year, multiple-entry tourist eVisa** online; check yours on the [official Saudi eVisa portal](https://visa.visitsaudi.com).",
      "Women visitors **don't have to wear an abaya** or cover their hair in public; modest clothing is expected for everyone.",
      "Buy a **SIM at the airport** with your passport; STC, Mobily and Zain all have arrivals counters at the main airports.",
      "**Need a car from the airport?** Book a [car with driver in Saudi Arabia](/car-with-driver-saudi-arabia): price agreed on WhatsApp before you fly, no advance payment.",
    ],
  },
  cta: {
    heading: "Book a private car with driver",
    body: "Airport pickups, city days and trips between cities, with the price agreed before you travel. No advance payment; free cancellation up to 24 hours before pickup.",
    waMessage: "Hi, I'm visiting Saudi Arabia and need a car with driver. City:  Dates:  Passengers:",
    bookHref: "/book-online",
  },
  sections: [
    {
      id: "visa",
      heading: "Do you need a visa for Saudi Arabia?",
      toc: "Visa",
      blocks: [
        { type: "p", text: "Most first-time visitors need a visa, but for many nationalities it is a quick online form. The **tourist eVisa** is a one-year, multiple-entry visa that lets you stay up to 90 days, and it can be used for Umrah outside the Hajj season. Citizens of some countries can also get it on arrival, and residents of GCC countries and holders of some US, UK or Schengen visas may qualify too." },
        { type: "table", head: ["Who you are", "What to check"], rows: [
          ["Citizen of an eVisa country", "Apply online on the [Saudi eVisa portal](https://visa.visitsaudi.com) before you fly"],
          ["GCC resident or holder of a US, UK or Schengen visa", "Check the portal: you may qualify even if your passport is not on the main list"],
          ["Any other passport", "Apply through a Saudi embassy or an approved visa agent"],
          ["Coming for Hajj", "A tourist visa does not cover Hajj; a Hajj visa is separate"],
        ], note: "Lists of eligible countries change. Always confirm on the official portal before you book flights." },
        { type: "callout", tone: "warn", title: "We can't arrange visas", text: "We drive you; we don't issue or promise visas. Visa and personal entry fees are never part of our fares." },
      ],
    },
    {
      id: "dress",
      heading: "What to wear in Saudi Arabia",
      toc: "Dress and etiquette",
      blocks: [
        { type: "p", text: "The rule is modest, not covered. Men and women should keep **shoulders and knees covered** in public: malls, souqs, restaurants and government offices. Women visitors don't have to wear an abaya or a headscarf in public places." },
        { type: "checklist", items: [
          "Loose trousers, long skirts or dresses, and tops with sleeves work everywhere.",
          "At mosques, women cover their hair and wear a long, loose outfit or abaya; men wear long trousers.",
          "Swimwear is fine at hotel pools and resort beaches, not on public beaches or in town.",
          "Avoid clothing with rude words or images; the public decency rules cover this.",
        ] },
        { type: "list", items: [
          "A greeting of **Assalamu alaikum** is appreciated by drivers and hotel staff.",
          "Use your right hand to give and take things, especially food and money.",
          "Ask before photographing people, and don't photograph government buildings or checkpoints.",
          "Public displays of affection are best kept to a minimum.",
        ] },
      ],
    },
    {
      id: "prayer",
      heading: "Prayer times and Ramadan",
      toc: "Prayer times",
      blocks: [
        { type: "p", text: "There are five prayers a day, and their times move with the sun. Some smaller shops and pharmacies pause for prayer, so if you need something, check the time in a prayer-times app before you set off. Plan long drives around prayer stops too: drivers on intercity trips usually stop at a mosque at a fuel station." },
        { type: "callout", tone: "info", title: "During Ramadan", text: "Don't eat, drink or smoke in public during fasting hours, including in a car with the windows down. Restaurants open at sunset (iftar) and stay busy late; the roads are busiest just before iftar." },
      ],
    },
    {
      id: "money",
      heading: "Money, cards and tipping",
      toc: "Money and cards",
      blocks: [
        { type: "p", text: "The currency is the **Saudi riyal (SAR)**, fixed at 3.75 riyals to one US dollar. Cards and phone payments are accepted almost everywhere, from malls to fuel stations and small cafés, so you need very little cash." },
        { type: "tips", items: [
          { icon: "wallet", text: "Visa and Mastercard work widely; Apple Pay and Google Pay are common at card machines." },
          { icon: "shopping", text: "Keep some cash for souqs, small shops in the old towns and rural fuel stations." },
          { icon: "building", text: "ATMs are everywhere in the cities; tell your bank you are travelling." },
          { icon: "star", text: "Tipping is not required. Rounding up or around 10% for good service is appreciated." },
        ] },
      ],
    },
    {
      id: "sim",
      heading: "A local SIM or eSIM",
      toc: "SIM and internet",
      blocks: [
        { type: "p", text: "Mobile data makes everything easier: maps, ride-hailing apps, payments and WhatsApp with your driver. The three main networks are **STC, Mobily and Zain**, and all three sell visitor packages at counters in the arrivals halls of the main airports." },
        { type: "list", ordered: true, items: [
          "Take your passport to the counter; you'll need it to register the SIM.",
          "Expect a fingerprint scan: SIM cards are registered to the user in Saudi Arabia.",
          "Choose a visitor package for the length of your stay; staff can set up an eSIM instead of a physical card.",
          "Or buy a travel eSIM before you leave; they run on the same local networks.",
        ] },
      ],
    },
    {
      id: "transport",
      heading: "Getting around safely",
      toc: "Getting around",
      blocks: [
        { type: "p", text: "Saudi cities are spread out and built for cars. In Riyadh the [metro](/blog/riyadh-metro-guide) covers the main districts and the airport; between Jeddah, Makkah and Madinah the Haramain train is fast. For everything else, you'll be in a car." },
        { type: "table", head: ["Option", "Best for", "Watch out for"], rows: [
          ["Ride-hailing apps", "Short trips in the big cities", "Check the plate and car match before you get in"],
          ["Pre-booked car with driver", "Airports, families, luggage, intercity trips", "Agree the price before you travel"],
          ["Self-drive rental", "Confident drivers outside the cities", "Fast highways, speed cameras, long distances"],
          ["Riyadh Metro, Haramain train", "Light luggage on the covered routes", "The last leg to your door"],
        ] },
        { type: "list", items: [
          "Book airport and intercity transport in advance instead of accepting rides from unofficial drivers in arrivals halls.",
          "Highway speeds are high. On long drives, a driver who knows the road and takes proper rest stops matters more than speed.",
          "Share your trip details with someone you trust, and keep your phone charged.",
        ] },
        { type: "p", text: "Not sure whether to rent, take a taxi or book a driver? See [rent a car with driver or self-drive](/guides/rent-a-car-vs-private-driver)." },
        { type: "cta", heading: "Book a car with driver for your trip", body: "Airport pickup, city days or a full trip between cities: one car, one price, agreed on WhatsApp before you fly." },
      ],
    },
    {
      id: "safety",
      heading: "How safe is Saudi Arabia for visitors?",
      toc: "Safety",
      blocks: [
        { type: "p", text: "Violent crime against tourists is rare, and the main cities feel safe day and night. The things that actually catch visitors out are **fast highway driving**, the **summer heat** and not knowing local rules. All three are easy to plan for. Before you go, read your government's travel advice, such as the [UK's advice for Saudi Arabia](https://www.gov.uk/foreign-travel-advice/saudi-arabia)." },
        { type: "callout", tone: "warn", title: "Laws visitors get wrong", text: "Alcohol and drugs are illegal, with severe penalties. Don't bring them in, even in your luggage." },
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
      id: "families",
      heading: "Travel tips for families",
      toc: "Families",
      blocks: [
        { type: "tips", items: [
          { icon: "baby", text: "Bring your own child seat or ask for one when you book; say the child's age." },
          { icon: "clock", text: "Plan one main outing a day and stay indoors in the afternoon heat from May to September." },
          { icon: "users", text: "Malls and family restaurants are open late; evenings are when Saudi families go out." },
          { icon: "luggage", text: "For a family with luggage, one larger car is often cheaper than two taxis." },
        ] },
        { type: "p", text: "Where to go first: [best Saudi destinations for a first family trip](/blog/family-saudi-destinations)." },
      ],
    },
    {
      id: "women",
      heading: "Tips for women travellers",
      toc: "Women travellers",
      blocks: [
        { type: "p", text: "Women can visit, stay in hotels and travel around Saudi Arabia on their own. Women drive, run businesses and work in shops and hotels, and solo female visitors are a common sight in Riyadh, Jeddah and AlUla." },
        { type: "checklist", items: [
          "In taxis and private cars, sitting in the back seat is normal and expected.",
          "Carry a light scarf for mosques and the old towns.",
          "Share your driver's name and car details with a friend on longer trips.",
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
    { q: "What are the most important Saudi Arabia travel tips?", a: "Check the eVisa, dress modestly, carry a card, get a local SIM at the airport and pre-book your transport." },
    { q: "Is Saudi Arabia safe for tourists?", a: "Yes. Crime against visitors is rare; plan for the heat and for fast highway driving." },
    { q: "Do women have to wear an abaya in Saudi Arabia?", a: "No. Women visitors dress modestly, with shoulders and knees covered; an abaya and headscarf are only needed at mosques." },
    { q: "Can I use a credit card in Saudi Arabia?", a: "Yes. Cards and phone payments are accepted almost everywhere; keep a little cash for souqs." },
    { q: "What is the emergency number in Saudi Arabia?", a: "911 is the unified emergency number; police 999, ambulance 997, civil defence 998, traffic accidents 993." },
    { q: "Can women travel alone in Saudi Arabia?", a: "Yes. Women can travel, stay in hotels and take taxis or private cars on their own." },
  ],
  routes: [
    { href: "/airport-transfers", title: "Airport transfers", body: "A driver waiting at arrivals.", icon: "plane" },
    { href: "/car-with-driver-saudi-arabia", title: "Car with driver", body: "By the hour, the day or the journey.", icon: "car" },
    { href: "/services/riyadh", title: "Riyadh with a driver", body: "City days and the airport.", icon: "building" },
    { href: "/services/jeddah", title: "Jeddah with a driver", body: "Al-Balad, the Corniche and the airport.", icon: "map" },
  ],
  related: ["/blog/getting-around-riyadh", "/guides/rent-a-car-vs-private-driver", "/blog/family-saudi-destinations"],
  sourcesNote: "Visa: [Saudi eVisa portal](https://visa.visitsaudi.com) (Ministry of Tourism). Safety and laws: [UK travel advice for Saudi Arabia](https://www.gov.uk/foreign-travel-advice/saudi-arabia). Riyal peg: Saudi Central Bank (SAMA). Emergency numbers: the national unified numbers. Checked 29 December 2026.",
};

export default function Post() {
  return <ArticlePage data={data} />;
}
