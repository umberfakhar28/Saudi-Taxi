import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Riyadh Metro Guide 2027: Lines, Stations, Tickets & Hours",
  brandSuffix: false,
  description: "Riyadh Metro 2027: 6 lines, 85 stations, the 4 SAR two-hour ticket, hours, the Yellow Line to the airport, and when a car is easier with luggage.",
  path: "/blog/riyadh-metro-guide",
});

/*
 * Riyadh blogs (3 Dec 2026), travel-guide layout.
 *
 * Intent: "Riyadh metro", "Riyadh metro map/lines", "Riyadh metro fare/
 * ticket price", "Riyadh metro to airport", "Darb card". Informational;
 * links to /riyadh-airport-taxi-service and /services/riyadh for the trips
 * the metro does not cover well.
 *
 * Does not compete with: /guides/king-khalid-airport (terminals),
 * /blog/getting-around-riyadh (all ways of getting around, compared).
 *
 * Facts (checked 3 Dec 2026): lines, lengths, station counts, termini,
 * interchanges and opening dates from Wikipedia "Riyadh Metro"; 2-hour
 * ticket 4 SAR / 10 SAR first class, valid on metro and Riyadh Bus, Darb
 * card 10 SAR, contactless bank cards at the gates: Riyadh Public Transport
 * FAQ and several current guides. Multi-day pass prices and hours differ
 * between sources, so the post points to the Darb app for those. No metro
 * station serves Diriyah or the Diplomatic Quarter (worded as "no station").
 * Airport drive times: our RUH page (OSRM, 1 Dec 2026).
 *
 * Dec 2026 GSC review (664 impressions, 0 clicks; "riyadh metro" at 8.3):
 * title and meta rewritten for clicks, hours added, "metro vs private car"
 * section. Hours: about 6 am to midnight, as reported at launch; the
 * official sites (rpt.sa, rcrc.gov.sa) refuse automated reads, so the post
 * points readers to the Darb app for the day's first and last trains.
 */
const data: ArticleData = {
  path: "/blog/riyadh-metro-guide",
  kind: "blog",
  topic: "destinations",
  h1: "Riyadh Metro Guide 2027: Lines, Stations, Tickets & Hours",
  lead: "The **Riyadh Metro** has **six colour-coded lines** and **85 stations** over about **176 km**. A **two-hour ticket costs 4 SAR** (10 SAR in first class) and also covers **Riyadh Bus**. The **Yellow Line** runs from **KAFD to King Khalid International Airport**, and you can tap a contactless bank card at the gates.",
  description: "Riyadh Metro 2027: 6 lines, 85 stations, the 4 SAR two-hour ticket, hours, the Yellow Line to the airport, and when a car is easier with luggage.",
  published: "2026-12-03",
  updated: "2026-12-29",
  quickAnswer: {
    stats: [
      { icon: "train", label: "Network", value: "6 lines, 85 stations, ~176 km" },
      { icon: "wallet", label: "Fare", value: "4 SAR for 2 hours (first class 10 SAR)" },
      { icon: "plane", label: "Airport", value: "Yellow Line from KAFD" },
      { icon: "clock", label: "Hours", value: "About 6 am to midnight (check the Darb app)" },
    ],
    points: [
      "One ticket works on the **metro and Riyadh Bus** for two hours.",
      "Change lines at **KAFD** (Blue, Yellow, Purple), **STC** (Blue, Red), **National Museum** (Blue, Green) and **Qasr Al Hokm** (Blue, Orange).",
      "There is **no metro station in Diriyah or the Diplomatic Quarter**: those trips are easier by car.",
      "**Big bags or a family?** A [Riyadh airport taxi](/riyadh-airport-taxi-service) goes door to door from any RUH terminal.",
    ],
  },
  cta: {
    heading: "Need a car where the metro doesn't go?",
    body: "A private car with a driver from the airport, your hotel or a metro station to Diriyah, the Diplomatic Quarter or anywhere in Riyadh.",
    waMessage: "Hi, I'd like a private car in Riyadh.",
    bookHref: "/book-online?service=private-taxi&from=Riyadh",
    route: "Riyadh-city",
  },
  travel: {
    tag: "Riyadh Guide",
    city: "Riyadh",
    sidebar: {
      title: "Getting around Riyadh?",
      body: "Airport pickups, hourly or full-day cars with a driver, and trips out of the city.",
      routes: [
        { href: "/riyadh-airport-taxi-service", title: "Riyadh Airport (RUH)", line: "Meet & greet at every terminal", icon: "plane" },
        { href: "/services/riyadh", title: "Car with driver in Riyadh", line: "KAFD, Olaya, Diriyah, Diplomatic Quarter", icon: "car" },
        { href: "/car-with-driver-saudi-arabia", title: "Hourly or daily driver", line: "By the hour, the day or per trip", icon: "clock" },
        { href: "/riyadh-to-bahrain-taxi-service", title: "Riyadh → Bahrain", line: "~470 km · from 1,250 SAR", icon: "route" },
      ],
    },
  },
  sections: [
    {
      id: "lines",
      heading: "The 6 Riyadh Metro lines",
      toc: "The 6 lines",
      blocks: [
        { type: "p", text: "Each line has a number and a colour; signs and the Darb app use both. The **Blue Line** is the spine of the network, running north–south along **Olaya Street** and **Al Batha**, and it meets all five other lines: **Red** at STC, **Orange** at Qasr Al Hokm, **Green** at the National Museum, and **Yellow** and **Purple** at KAFD." },
        {
          type: "table",
          head: ["Line", "From – to", "Length", "Stations"],
          rows: [
            ["**1 Blue**", "SAB Bank – Ad Dar Al Baida (north–south via Olaya and Batha)", "38 km", "25"],
            ["**2 Red**", "King Saud University – King Fahd Sports City (along King Abdullah Road)", "25.3 km", "15"],
            ["**3 Orange**", "Jeddah Road – Khashm Al An (west–east, the longest line)", "40.7 km", "22"],
            ["**4 Yellow**", "KAFD – King Khalid International Airport", "29.6 km", "9"],
            ["**5 Green**", "Ministry of Education – National Museum", "12.9 km", "12"],
            ["**6 Purple**", "KAFD – An Naseem", "29.9 km", "11"],
          ],
          caption: "Riyadh Metro lines",
          note: "Stations where lines meet are counted on each line, so the column adds up to more than the 85 stations in the network.",
        },
        {
          type: "cards",
          items: [
            { icon: "building", tag: "Blue · Yellow · Purple", title: "KAFD", body: "The business district and the start of the airport line. Its station is one of the network's landmark buildings." },
            { icon: "route", tag: "Blue · Red", title: "STC", body: "Where Olaya Street meets King Abdullah Road: the change for the Red Line east and west." },
            { icon: "landmark", tag: "Blue · Green", title: "National Museum", body: "Old Riyadh: the museum, Al Murabba and the Batha markets." },
            { icon: "landmark", tag: "Blue · Orange", title: "Qasr Al Hokm", body: "Central Riyadh near Masmak Fortress and the Souq Al Zal area." },
          ],
        },
      ],
    },
    {
      id: "tickets",
      heading: "Tickets, fares and the Darb card",
      toc: "Tickets and fares",
      blocks: [
        {
          type: "table",
          head: ["Ticket", "Price", "What it covers"],
          rows: [
            ["2-hour ticket, regular", "**4 SAR**", "Unlimited metro and Riyadh Bus rides for two hours"],
            ["2-hour ticket, first class", "**10 SAR**", "First-class carriages on the metro, regular class on buses"],
            ["Darb card", "**10 SAR** (one time)", "Reusable card you top up; it can also hold day passes"],
            ["3-, 7- and 30-day passes", "See the Darb app", "Unlimited travel for the period"],
          ],
          caption: "Riyadh Metro fares",
          note: "The fare is the same for any distance. Prices checked December 2026; multi-day pass prices change, so check the **Darb** app or a ticket machine.",
        },
        {
          type: "tips",
          items: [
            { icon: "wallet", text: "**Tap a contactless bank card or phone** at the gate and it charges a 2-hour regular fare; no card to buy." },
            { icon: "check", text: "**Tap in and tap out** with the same card or ticket at every trip." },
            { icon: "phone", text: "**The Darb app** sells tickets and passes and shows times and routes for the metro and buses." },
            { icon: "users", text: "**Carriage classes**: trains have first-class, family and single sections, marked on the platform." },
          ],
        },
      ],
    },
    {
      id: "airport",
      heading: "Riyadh Metro to the airport",
      toc: "Metro to the airport",
      blocks: [
        { type: "p", text: "**Key stations:** **KAFD** (Blue, Yellow and Purple) for the business district and the airport line; the **Blue Line stations along Olaya Street** for Kingdom Centre, Al Faisaliah and most big hotels, with **STC** as the change to the Red Line; and the **airport stations** at the end of the Yellow Line." },
        { type: "p", text: "The **Yellow Line (4)** runs from **KAFD** to **King Khalid International Airport**, about 30 km north. From Olaya, ride the Blue Line to KAFD and change to Yellow; from old Riyadh, the Blue Line runs straight up to KAFD. Check which airport station is closest to your terminal before you go: the airport has five passenger terminals." },
        {
          type: "callout",
          tone: "tip",
          title: "When a car is the better choice",
          text: "With **big suitcases**, a **family or group**, a **late-night arrival**, or a hotel in **Diriyah** or the **Diplomatic Quarter**, a car door to door is simpler. From the airport it is about **35–50 minutes** to Olaya or Diriyah and **30–45 minutes** to KAFD outside rush hours. See our [Riyadh Airport transfers](/riyadh-airport-taxi-service).",
        },
        { type: "cta", heading: "Landing at RUH with luggage?" },
      ],
    },
    {
      id: "metro-vs-car",
      heading: "Metro vs private car for the airport and luggage",
      toc: "Metro vs car",
      blocks: [
        { type: "p", text: "The metro is the cheapest way to and from King Khalid Airport for one person with a small bag. A private car wins when you have suitcases, children, a group, or a late arrival." },
        {
          type: "table",
          head: ["", "Riyadh Metro", "Private car with driver"],
          rows: [
            ["Door to door", "No: walk to and from the stations, one change at KAFD from Olaya", "**Yes**, hotel or home to the terminal"],
            ["Luggage", "What you can carry through stations and on to the train", "**Sedan up to 2 large bags, SUV up to 4, van up to 8**"],
            ["Cost for a group", "4 SAR per person per 2 hours (10 SAR first class)", "One fare for the whole car"],
            ["Late at night", "Check the last train in the Darb app", "**24/7**, with your flight tracked"],
            ["Diriyah or the Diplomatic Quarter", "No station", "About 35–50 min from the airport"],
          ],
          caption: "Metro or car to King Khalid International Airport",
          note: "Car times from our [Riyadh Airport page](/riyadh-airport-taxi-service), outside rush hours. Vehicle sizes: our [fleet](/fleet).",
        },
        { type: "cta", heading: "Book a Riyadh airport taxi", body: "Meet and greet at every RUH terminal, the right size car for your bags, and one fixed price per car." },
      ],
    },
    {
      id: "where",
      heading: "Where the metro takes you (and where it doesn't)",
      toc: "Metro or car?",
      blocks: [
        {
          type: "table",
          head: ["Going to", "By metro", "Better by car?"],
          rows: [
            ["Olaya, Kingdom Centre, Al Faisaliah", "Blue Line along Olaya Street", "Only with luggage"],
            ["KAFD", "Blue, Yellow or Purple Line", "No"],
            ["National Museum, Masmak, old markets", "Blue Line (National Museum, Qasr Al Hokm)", "No"],
            ["King Khalid Airport", "Yellow Line from KAFD", "With bags, groups or at night"],
            ["Diriyah (At-Turaif, Bujairi)", "No station", "**Yes**, about 20–35 min from Olaya"],
            ["Diplomatic Quarter", "No station", "**Yes**, 15–25 min from Olaya; ID check at the gate"],
            ["Boulevard City, Riyadh Season venues", "No direct station", "**Yes**, and expect closures on event nights"],
          ],
          caption: "Riyadh Metro coverage",
          note: "Car times: road routing from Olaya, allowing for normal traffic. More on every option in [getting around Riyadh](/blog/getting-around-riyadh).",
        },
      ],
    },
    {
      id: "tips",
      heading: "Riding tips",
      toc: "Tips",
      blocks: [
        {
          type: "checklist",
          items: [
            "Check the **first and last trains** in the Darb app; hours change during **Ramadan** and on **Eid** days.",
            "Rush hours are roughly **7–9 am and 4–7 pm** on weekdays (Sunday to Thursday).",
            "Don't eat or drink on the trains, and keep bags off the seats.",
            "Stations have lifts; ask staff for help with a wheelchair or pushchair.",
            "In summer, plan the walk from the station: midday heat in Riyadh is above 40 °C from May to September.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "How much is the Riyadh Metro?", a: "A **2-hour ticket is 4 SAR** in regular class and **10 SAR** in first class, for any distance." },
    { q: "Does the Riyadh Metro go to the airport?", a: "**Yes.** The **Yellow Line** runs from **KAFD** to King Khalid International Airport." },
    { q: "Can I pay with a bank card on the Riyadh Metro?", a: "**Yes.** Tap a contactless bank card or phone at the gate; it charges a 2-hour regular fare." },
    { q: "Does the metro ticket work on Riyadh buses?", a: "**Yes.** The 2-hour ticket covers the metro and **Riyadh Bus**." },
    { q: "How many lines does the Riyadh Metro have?", a: "**Six**: Blue, Red, Orange, Yellow, Green and Purple, with 85 stations." },
    { q: "Is there a metro station in Diriyah?", a: "**No.** Diriyah is about 20–35 minutes from Olaya by car." },
    { q: "What time does the Riyadh Metro open and close?", a: "Trains have run from **about 6 am to midnight**; check the Darb app for the day's first and last trains, especially in Ramadan and on Eid." },
    { q: "What is the Darb card?", a: "The **reusable Riyadh transport card** (10 SAR), topped up for the metro and buses." },
  ],
  routes: [
    { href: "/riyadh-airport-taxi-service", title: "Riyadh Airport transfer", body: "Meet & greet at every terminal · 24/7", icon: "plane" },
    { href: "/services/riyadh", title: "Car with driver in Riyadh", body: "KAFD, Olaya, Diriyah, Diplomatic Quarter", icon: "car" },
    { href: "/car-with-driver-saudi-arabia", title: "Driver by the hour or day", body: "Several stops, one car", icon: "clock" },
    { href: "/riyadh-to-bahrain-taxi-service", title: "Riyadh → Bahrain", body: "~470 km · 4.5–5.5 hrs · from 1,250 SAR", icon: "route" },
  ],
  related: ["/blog/getting-around-riyadh", "/blog/where-to-stay-in-riyadh", "/guides/king-khalid-airport"],
  sourcesNote: "Lines, stations and opening dates: Riyadh Metro (Wikipedia, December 2026). Fares, hours and the Darb card: [Riyadh Public Transport](https://www.rpt.sa/en) and the Darb app; the network is a project of the [Royal Commission for Riyadh City](https://www.rcrc.gov.sa/en). Car times: our Riyadh airport page and OSRM road routing (December 2026). Fares and hours change: check the Darb app before you travel.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
