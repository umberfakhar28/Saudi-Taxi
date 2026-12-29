import { generatePageMetadata } from "@/lib/seo";
import ArticlePage from "@/components/ArticlePage";
import { COVERS, type ArticleData } from "@/lib/articles";

const PATH = "/blog/dammam-railway-station-to-bahrain";
const TITLE = "Dammam Railway Station to Bahrain: Janabiya & Manama Guide";
const DESCRIPTION = "Dammam railway station to Bahrain: about 55 km to Janabiya and 68 km to Manama over King Fahd Causeway. What crosses the border, times, documents, booking.";

export const metadata = generatePageMetadata({
  title: TITLE,
  brandSuffix: false,
  description: DESCRIPTION,
  path: PATH,
});

/*
 * New post, 29 Dec 2026 (SEO brief C3). Query: "uber taxi from dammam train
 * station to janabiya bahrain" (104 impressions, pos 10, Dec 2026). The
 * Bahrain–Dammam travel-options post keeps its short station section and
 * links here for the detail.
 *
 * Distances: OSRM driving routes, 29 Dec 2026, from Dammam railway station
 * (OpenStreetMap: 26.4097, 50.1263, Abdullah Fuad): Janabiya 54.8 km /
 * 46 min, Saar 58.5 km / 53 min, Seef 65.1 km / 54 min, Bab Al Bahrain
 * 68.4 km / 55 min, Bahrain International Airport 76.7 km / 65 min, Al
 * Khobar 19.1 km / 16 min. Driving only: the causeway border is extra.
 *
 * Ride-hailing: what this site can stand behind is that an app booking is
 * made in one country and the border is not walkable, so it says to check
 * the app for a cross-border option and plan as if there is none. No claim
 * about any app's licensing. Fare: /dammam-to-bahrain-taxi-service "from".
 */

const data: ArticleData = {
  path: PATH,
  kind: "blog",
  topic: "bahrain",
  h1: "Dammam Railway Station to Bahrain (Janabiya & Manama): How to Get There",
  lead: "**From Dammam railway station it is about 55 km to Janabiya and 68 km to central Manama**, roughly 45 to 55 minutes of driving plus the **King Fahd Causeway** border. The simplest way is a car that crosses with you: a pre-booked private car meets your train and drives you to your door in Bahrain.",
  description: DESCRIPTION,
  published: "2026-12-29",
  updated: "2026-12-29",
  cover: COVERS.CAUSEWAY_D2B,
  quickAnswer: {
    stats: [
      { icon: "route", label: "To Janabiya", value: "About 55 km, 45–50 min + border" },
      { icon: "pin", label: "To central Manama", value: "About 68 km, ~55 min + border" },
      { icon: "flag", label: "Border", value: "King Fahd Causeway, open 24 h" },
      { icon: "wallet", label: "Private car", value: "From 500 SAR per car" },
    ],
    points: [
      "**Easiest:** a private car that meets your train and crosses the causeway with you, to Janabiya, Saar, Seef, Manama or the airport.",
      "**Uber or Careem?** Plan as if the app ride stops at the border: you cannot walk across the causeway, so check the app for a cross-border option before you rely on it.",
      "**Documents:** passport or GCC ID, a Bahrain visa if your nationality needs one, and exit and re-entry if you live in Saudi Arabia.",
      "**Book it:** [Dammam to Bahrain taxi](/dammam-to-bahrain-taxi-service), sedan starting from 500 SAR per car; give the train time and the pickup follows any delay.",
    ],
  },
  cta: {
    heading: "Book a car from Dammam station to Bahrain",
    body: "Your driver meets you at the station and drives you through the causeway to your address in Bahrain. Price agreed on WhatsApp; no advance payment; free cancellation up to 24 hours before pickup.",
    waMessage: "Hi, I need a car from Dammam railway station to Bahrain. Train arrival time:  Going to (Janabiya / Manama / other):  Passengers and bags:",
    bookHref: "/book-online?service=private-taxi&from=Dammam%20Railway%20Station&to=Bahrain",
    route: "Dammam station-Bahrain",
  },
  sections: [
    {
      id: "distance",
      heading: "How far is Bahrain from Dammam railway station?",
      toc: "Distance and time",
      blocks: [
        { type: "p", text: "Dammam railway station sits in the Abdullah Fuad district, close to the Dammam–Khobar highway. From there the road runs south to Al Khobar and onto the 25 km King Fahd Causeway. Janabiya is the first Bahraini district after the causeway, which is why it is the shortest trip." },
        {
          type: "table",
          caption: "Driving from Dammam railway station",
          head: ["To", "Distance", "Driving time", "Plus"],
          rows: [
            ["Janabiya", "About 55 km", "45–50 min", "Causeway border"],
            ["Saar", "About 59 km", "50–55 min", "Causeway border"],
            ["Seef", "About 65 km", "About 55 min", "Causeway border"],
            ["Central Manama (Bab Al Bahrain)", "About 68 km", "About 55 min", "Causeway border"],
            ["Bahrain International Airport", "About 77 km", "About 65 min", "Causeway border"],
            ["Al Khobar (no border)", "About 19 km", "15–20 min", ""],
          ],
          highlightRow: 0,
          note: "Road routing (OpenStreetMap), checked 29 December 2026. Border time varies with the hour: weekday mornings are quickest; Thursday and Friday evenings the slowest. See also [Bahrain to Dammam distance](/distance/bahrain-to-dammam).",
        },
      ],
    },
    {
      id: "options",
      heading: "Your options from the station, compared",
      toc: "Options compared",
      blocks: [
        {
          type: "table",
          head: ["Option", "Crosses the causeway?", "Door to door?", "Good to know"],
          rows: [
            ["Private car booked ahead", "Yes, same car", "Yes", "Meets your train; the easiest with luggage or family"],
            ["Ride-hailing app (Uber, Careem)", "Plan as no", "Not across the border", "Fine for Dammam or Al Khobar; check the app for any cross-border option"],
            ["Taxi from the rank", "Usually no", "Not across the border", "Ask before you set off; you cannot walk across"],
            ["Scheduled coach", "Yes", "No, terminal to terminal", "Check that day's timetable; you need a ride to the coach stop"],
          ],
          highlightRow: 0,
        },
        { type: "callout", tone: "warn", title: "Don't get stranded at the checkpoint", text: "The causeway is a road bridge with border posts: there is no walking across. If a driver can't cross, you're left at the Saudi side with your bags. Confirm the car crosses before you get in." },
        { type: "cta", heading: "A car that crosses, booked to meet your train", body: "Sedan, SUV or van, by passengers and bags. Send the train time and your Bahrain address on WhatsApp for a price." },
      ],
    },
    {
      id: "uber",
      heading: "Can you take an Uber from Dammam train station to Janabiya?",
      toc: "Uber and Careem",
      blocks: [
        { type: "p", text: "You can take an app ride from the station to anywhere in Dammam or Al Khobar. For Bahrain, don't count on it: an app booking is made inside one country, the trip has to pass two border posts, and nobody can walk across the causeway. Open the app and check for a cross-border option on the day; if there isn't one, book a car that crosses or take the coach." },
        { type: "p", text: "Coming the other way, from Bahrain to the station? The same applies: book the crossing itself. More on each option in [Bahrain to Dammam: Uber, bus or private car](/blog/bahrain-to-dammam-travel-options)." },
      ],
    },
    {
      id: "steps",
      heading: "From the platform to Bahrain, step by step",
      toc: "Step by step",
      blocks: [
        {
          type: "timeline",
          items: [
            { when: "When you book", title: "Send the train and the address", body: "The train's arrival time, your Bahrain address, and how many people and bags." },
            { when: "At the station", title: "Meet your driver", body: "Your driver waits at the station exit and messages you on WhatsApp. If the train is late, the pickup moves." },
            { when: "15–20 min", title: "Through Al Khobar to the causeway", body: "South on the highway to the start of the King Fahd Causeway." },
            { when: "At the border", title: "Saudi exit, then Bahrain entry", body: "Passports at both posts, with a customs check of the car. You stay in the car." },
            { when: "After the border", title: "Janabiya in minutes, Manama in about 20", body: "Straight to your hotel, home or Bahrain International Airport." },
          ],
        },
      ],
    },
    {
      id: "documents",
      heading: "Documents for the crossing",
      toc: "Documents",
      blocks: [
        { type: "cards", items: [
          { icon: "flag", title: "GCC citizens", body: "Your national ID is usually enough to enter Bahrain." },
          { icon: "document", title: "Living in Saudi Arabia", body: "A valid **exit and re-entry visa** (Absher or Muqeem), your passport, and a Bahrain visa if your nationality needs one." },
          { icon: "plane", title: "Visitors", body: "Check whether you need a visa for Bahrain on the official [Bahrain eVisa portal](https://www.evisa.gov.bh) before you travel." },
        ] },
        { type: "callout", tone: "info", title: "What our fare includes", text: "Price includes fuel, tolls, driver and border vehicle fees. Visas and personal entry fees are not included. We don't arrange or promise visas." },
      ],
    },
    {
      id: "tips",
      heading: "Tips for a smooth trip from the station",
      toc: "Tips",
      blocks: [
        { type: "tips", items: [
          { icon: "train", text: "Book the car once you know your train; send the train number so the pickup follows any delay." },
          { icon: "clock", text: "Thursday and Friday evenings are the slowest at the causeway; an earlier train helps." },
          { icon: "luggage", text: "Say how many bags you have, so the right size of car comes." },
          { icon: "phone", text: "Keep your phone on when the train arrives; the driver messages you." },
        ] },
        { type: "p", text: "Coming from Riyadh by train? The trip to Bahrain by car all the way is also an option: [Riyadh to Bahrain taxi](/riyadh-to-bahrain-taxi-service), about 470 km door to door." },
      ],
    },
  ],
  faqs: [
    { q: "How far is Janabiya from Dammam railway station?", a: "About 55 km, 45–50 minutes of driving plus the causeway border." },
    { q: "Can I take an Uber from Dammam train station to Bahrain?", a: "Don't count on it: plan as if the app ride stops at the border, and book a car that crosses." },
    { q: "How long from Dammam station to Manama?", a: "About 68 km, roughly 55 minutes of driving plus the border." },
    { q: "Is there a bus from Dammam station to Bahrain?", a: "Coaches cross terminal to terminal; check the timetable and get a ride to the coach stop." },
    { q: "How much is a car from Dammam to Bahrain?", a: "A sedan starts from 500 SAR per car, not per person." },
  ],
  routes: [
    { href: "/dammam-to-bahrain-taxi-service", title: "Dammam to Bahrain taxi", body: "Over the causeway, from 500 SAR per car", icon: "car" },
    { href: "/bahrain-to-dammam-taxi-service", title: "Bahrain to Dammam taxi", body: "The trip back to the station or Al Khobar", icon: "car" },
    { href: "/dammam-airport-to-bahrain-taxi-service", title: "Dammam Airport to Bahrain", body: "Straight from KFIA arrivals", icon: "plane" },
    { href: "/riyadh-to-bahrain-taxi-service", title: "Riyadh to Bahrain taxi", body: "About 470 km, door to door", icon: "route" },
  ],
  related: ["/blog/bahrain-to-dammam-travel-options", "/guides/bahrain-saudi-commuter-guide", "/blog/bahrain-weekend-trip-from-saudi-arabia"],
  sourcesNote: "Distances and driving times: OpenStreetMap road routing (OSRM), checked 29 December 2026. Visas: [Bahrain eVisa portal](https://www.evisa.gov.bh). Fares: our Dammam to Bahrain route page.",
};

export default function Post() {
  return <ArticlePage data={data} />;
}
