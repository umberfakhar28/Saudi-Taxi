import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "10 Airport Transfer Tips for Saudi Arabia",
  brandSuffix: false,
  description: "Ten tips for a smooth airport arrival in Saudi Arabia: pre-booking, flight numbers, meeting points, Ihram, luggage, peak seasons and your driver's number.",
  path: "/blog/airport-transfer-tips",
  keywords: ["Saudi airport transfer tips", "Riyadh airport taxi tips", "KAIA transfer advice", "why book a private airport transfer"],
});

/*
 * Blog wave 2 (23 Dec 2026): moved from BlogPost onto ArticlePage. The ten
 * tips are kept; /blog/benefits-private-airport-transfer is merged in (301)
 * as the "Why pre-book" section. Dropped because they could not be
 * verified: "taxi queues add 45–90 minutes", the 10 L Zamzam allowance,
 * "licensed by the Saudi Transport Authority" and the 300–500% surge figure.
 * KAIA terminals as on /guides/king-abdulaziz-airport.
 */

const data: ArticleData = {
  path: "/blog/airport-transfer-tips",
  kind: "blog",
  topic: "airports",
  h1: "10 Airport Transfer Tips Every Saudi Arabia Traveler Should Know",
  lead: "**Book your transfer before you fly, send your flight number, and confirm the terminal and meeting point.** Those three steps prevent most arrival problems at Riyadh, Jeddah, Madinah and Dammam airports. The rest of this list covers Ihram, luggage, peak seasons and staying in touch with your driver.",
  description: "Ten practical tips for airport arrivals in Saudi Arabia, and why a pre-booked private transfer beats the taxi queue.",
  published: "2025-06-01",
  updated: "2026-12-23",
  quickAnswer: {
    stats: [
      { icon: "plane", label: "Send", value: "Your flight number" },
      { icon: "pin", label: "Confirm", value: "Terminal and meeting point" },
      { icon: "luggage", label: "Tell us", value: "Bags and Zamzam" },
      { icon: "phone", label: "Save", value: "Your driver's WhatsApp" },
    ],
    points: [
      "**Pre-book** so a driver is waiting whatever time you land, even in Ramadan and the Hajj season.",
      "With your **flight number**, the driver follows your landing time if the flight is early or late.",
      "Agree the **price before you travel**. Cash and bank transfer pay the quoted price; card or payment link adds a 15% card / payment link fee.",
      "Declare **large luggage and Zamzam** so the right car comes.",
    ],
  },
  cta: {
    heading: "Book an airport transfer",
    body: "A driver at arrivals at every major Saudi airport, with the price agreed before you fly.",
    waMessage: "Hi, I need an airport transfer. Airport:  Flight number:  Date:  Passengers and bags:  Drop-off:",
    bookHref: "/book-online",
    route: "Airport-transfer",
  },
  sections: [
    {
      id: "before",
      heading: "Before you fly",
      toc: "Before you fly",
      blocks: [
        { type: "subhead", text: "1. Pre-book before you land" },
        { type: "p", text: "The most common mistake is assuming you'll find a car easily at the airport. In Umrah season, Hajj and during big events, the taxi queues at Jeddah (KAIA) and Riyadh (RUH) get long. A pre-booked transfer means a driver is waiting, whatever time you land." },
        { type: "subhead", text: "2. Share your flight number" },
        { type: "p", text: "Send your full flight number (for example SV123) when you book. Your driver follows the flight, so an early or late landing changes the pickup time, not your plans." },
        { type: "subhead", text: "3. Confirm the terminal and meeting point" },
        { type: "p", text: "Big Saudi airports have several terminals and exits. Jeddah has Terminal 1, Terminal 4 and the Hajj and Umrah Terminal; Riyadh has five terminals. Check which one your flight uses, and agree where the driver will wait. A photo of the name sign on WhatsApp removes any doubt." },
        { type: "callout", tone: "tip", title: "Airport guides", text: "Terminal by terminal: [Riyadh airport (RUH)](/guides/king-khalid-airport) and [Jeddah airport (JED)](/guides/king-abdulaziz-airport)." },
      ],
    },
    {
      id: "booking",
      heading: "When you book",
      toc: "When you book",
      blocks: [
        { type: "subhead", text: "4. Mention Ihram for Makkah" },
        { type: "p", text: "Going from Jeddah Airport to Makkah in Ihram? Tell us. The driver keeps the car cool, avoids strong fragrance and allows time for prayer on the way." },
        { type: "subhead", text: "5. Get a fixed price upfront" },
        { type: "p", text: "Never get into an unmetered taxi without agreeing a price first. With a pre-booked transfer the price is agreed before you travel. Cash to the driver and bank transfer pay that price; a card or payment link adds a 15% card / payment link fee on top." },
        { type: "subhead", text: "6. Declare large luggage at booking" },
        { type: "p", text: "Pilgrim luggage, Zamzam containers, prams and golf bags all change the car you need. Tell us what you are bringing so a sedan, SUV or van is sent to match." },
      ],
    },
    {
      id: "arrival",
      heading: "On arrival",
      toc: "On arrival",
      blocks: [
        { type: "subhead", text: "7. Use WhatsApp" },
        { type: "p", text: "Saudi Arabia runs on WhatsApp. You get your driver's number before you land; message as you collect your bags and the driver confirms exactly where they are." },
        { type: "subhead", text: "8. Allow extra time in peak seasons" },
        { type: "p", text: "Ramadan, the busiest Umrah months and the Hajj season bring heavy traffic on the roads out of the airports, even for pre-booked cars. Add a buffer to anything you have planned after landing." },
        { type: "subhead", text: "9. Carry your hotel address in Arabic" },
        { type: "p", text: "Screenshot your hotel's name and address in Arabic from Google Maps before you fly. It saves time at the drop-off, especially for smaller hotels and apartments." },
        { type: "subhead", text: "10. Save your driver's number straight away" },
        { type: "p", text: "Save it as soon as the booking is confirmed. If your roaming or a new SIM is slow to start, you can still reach the driver on the airport Wi-Fi." },
      ],
    },
    {
      id: "why-pre-book",
      heading: "Why a pre-booked private transfer beats the taxi queue",
      toc: "Why pre-book",
      blocks: [
        {
          type: "cards",
          items: [
            { icon: "plane", title: "The driver follows your flight", body: "A delay of a few hours moves the pickup with it. You don't wait at arrivals, and the driver doesn't leave." },
            { icon: "wallet", title: "One price, agreed before you fly", body: "No negotiating after a long flight, and the same price on a quiet weekday or the busiest night of Ramadan." },
            { icon: "users", title: "The right car for your group", body: "A solo traveller, a family of six with Zamzam and a business team need different cars. Pre-booking sends the right one." },
            { icon: "clock", title: "Day and night", body: "Early-morning and late-night arrivals are normal: book them like any other time." },
          ],
        },
        { type: "cta" },
      ],
    },
  ],
  faqs: [
    { q: "How early should I book an airport transfer in Saudi Arabia?", a: "As soon as your flight is booked. At least 24 hours ahead is a good rule, and earlier for Ramadan, the Hajj season and late-night arrivals." },
    { q: "What happens if my flight is delayed?", a: "Send your flight number when you book. The driver follows the flight, so the pickup moves with your landing time." },
    { q: "Where will the driver meet me?", a: "In the arrivals area of your terminal, with a name sign. Confirm the terminal when you book; the driver sends their exact spot on WhatsApp." },
    { q: "How do I pay for an airport transfer?", a: "Cash to the driver after drop-off or bank transfer at the quoted price, or a card or payment link with a 15% card / payment link fee added. No advance payment." },
    { q: "Can you take us from Jeddah Airport straight to Makkah?", a: "Yes. Tell us if you will be in Ihram, and send your Makkah hotel name so the drop-off is planned." },
  ],
  routes: [
    { href: "/airport-transfers", title: "Airport transfers", body: "Every Saudi airport we cover.", icon: "plane" },
    { href: "/riyadh-airport-taxi-service", title: "Riyadh airport taxi", body: "King Khalid International (RUH).", icon: "plane" },
    { href: "/jeddah-airport-taxi-service", title: "Jeddah airport taxi", body: "KAIA arrivals to Jeddah, Makkah or Madinah.", icon: "plane" },
    { href: "/jeddah-to-makkah-taxi-service", title: "Jeddah to Makkah taxi", body: "Straight from the airport to your hotel.", icon: "route" },
  ],
  related: ["/guides/king-abdulaziz-airport", "/guides/king-khalid-airport", "/guides/regional-airport-transfer-guide"],
};

export default function Post() {
  return <ArticlePage data={data} />;
}
