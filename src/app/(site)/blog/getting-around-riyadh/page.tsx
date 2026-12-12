import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Getting Around Riyadh: Metro, Taxi, Apps or a Driver?",
  brandSuffix: false,
  description: "How to get around Riyadh: the metro and buses, ride-hailing apps, taxis, renting a car or a car with a driver, with traffic times and airport travel times.",
  path: "/blog/getting-around-riyadh",
});

/*
 * Riyadh blogs (3 Dec 2026), travel-guide layout.
 *
 * Intent: "getting around Riyadh", "how to get around Riyadh", "Riyadh
 * transport", "taxi in Riyadh", "Uber Riyadh", "car with driver Riyadh".
 * The comparison post; the metro details live in /blog/riyadh-metro-guide.
 *
 * Does not compete with: /guides/rent-a-car-vs-private-driver (Saudi-wide,
 * rental vs driver), /services/riyadh and /car-with-driver-saudi-arabia (booking pages).
 *
 * Figures: metro fare (see riyadh-metro-guide). Airport times: our RUH page
 * (OSRM, 1 Dec 2026). Between districts: OSRM free-flow times (3 Dec 2026)
 * widened for normal traffic: Olaya–KAFD 10 km, Olaya–At-Turaif 19 km,
 * Olaya–Boulevard 14 km, Olaya–National Museum 9 km, Olaya–DQ 9 km.
 * Intercity fares: our route pages (Bahrain 1,250 SAR, Doha 1,500 SAR, Dubai
 * 3,000 SAR, Kuwait 3,000 SAR). No city or hourly prices are published, so
 * none are quoted. Rush hours as on our RUH page.
 */
const data: ArticleData = {
  path: "/blog/getting-around-riyadh",
  kind: "blog",
  topic: "driver",
  h1: "Getting Around Riyadh: Metro, Taxi, Apps or a Driver?",
  lead: "Riyadh is a city built for cars: districts are far apart and summer days are hot. The **metro** is cheap (**4 SAR for two hours**) and good along its lines; **ride-hailing apps** suit short hops; and a **car with a driver** is easiest for the airport, for families with luggage, and for places the metro misses, such as **Diriyah** and the **Diplomatic Quarter**.",
  description: "How to get around Riyadh: the metro and buses, ride-hailing apps, taxis, renting a car or a car with a driver, with traffic times and airport travel times.",
  published: "2026-12-03",
  updated: "2026-12-03",
  quickAnswer: {
    stats: [
      { icon: "train", label: "Cheapest", value: "Metro + bus, 4 SAR for 2 hours" },
      { icon: "phone", label: "Short hops", value: "Ride-hailing apps" },
      { icon: "car", label: "Easiest", value: "Car with a driver" },
      { icon: "traffic", label: "Rush hours", value: "7–9 am and 4–7 pm, Sun–Thu" },
    ],
    points: [
      "From the airport it is **35–50 minutes** to Olaya or Diriyah by car and **30–45 minutes** to KAFD.",
      "Plan around the **weekday rush hours** and **Riyadh Season event nights**, when roads near the venues close.",
      "For a day with **several stops**, an hourly or full-day car is simpler than booking each leg.",
    ],
  },
  cta: {
    heading: "Book a car with a driver in Riyadh",
    body: "Airport pickups, single trips, or a car and driver by the hour or the day, with a fixed price agreed before you travel.",
    waMessage: "Hi, I'd like a car with a driver in Riyadh.",
    bookHref: "/book-online?service=private-taxi&from=Riyadh",
    route: "Riyadh-city",
  },
  travel: {
    tag: "Riyadh Guide",
    city: "Riyadh",
    sidebar: {
      title: "Moving around Riyadh?",
      body: "One car and driver for the airport, meetings, sightseeing or a trip out of the city.",
      routes: [
        { href: "/riyadh-airport-taxi-service", title: "Riyadh Airport (RUH)", line: "Meet & greet at every terminal", icon: "plane" },
        { href: "/car-with-driver-saudi-arabia", title: "Driver by the hour or day", line: "Several stops, one car", icon: "clock" },
        { href: "/services/riyadh", title: "Car with driver in Riyadh", line: "KAFD, Olaya, Diriyah, Diplomatic Quarter", icon: "car" },
        { href: "/corporate-transportation-services", title: "Business travel", line: "Meetings, roadshows, delegations", icon: "briefcase" },
      ],
    },
  },
  sections: [
    {
      id: "options",
      heading: "Every way to get around Riyadh, compared",
      toc: "Options compared",
      blocks: [
        {
          type: "table",
          head: ["Option", "Cost", "Best for", "Watch out for"],
          rows: [
            ["**Metro**", "4 SAR for 2 hours", "Olaya, KAFD, old Riyadh, the airport line", "No stations in Diriyah or the Diplomatic Quarter"],
            ["**Riyadh Bus**", "Same ticket as the metro", "Short links to and from stations", "Longer waits than the metro; hot bus stops in summer"],
            ["**Ride-hailing apps**", "Metered by the app", "Short trips, one or two people", "Surge prices at peak times and after events"],
            ["**Street and airport taxis**", "Meter", "When you have no app or data", "Agree the meter is on before you set off"],
            ["**Rental car**", "Daily rate + fuel", "Confident drivers with a long stay", "Traffic, parking, and fast, busy highways"],
            ["**Car with a driver**", "Fixed price per trip, hour or day", "Airport, families, meetings, several stops", "Book ahead, especially for early flights"],
          ],
          caption: "Getting around Riyadh",
        },
        { type: "p", text: "The metro is covered line by line in our [Riyadh Metro guide](/blog/riyadh-metro-guide). For a longer stay, renting and hiring a driver are compared in [rent a car or book a car with driver](/guides/rent-a-car-vs-private-driver)." },
      ],
    },
    {
      id: "each",
      heading: "What each option is like",
      toc: "Each option",
      blocks: [
        {
          type: "cards",
          items: [
            { icon: "train", tag: "Public transport", title: "Metro and Riyadh Bus", body: "Six metro lines and a bus network on one ticket. Air-conditioned, cheap and reliable along its lines. The walk to and from stations is the hard part in summer.", href: "/blog/riyadh-metro-guide", linkLabel: "Riyadh Metro guide" },
            { icon: "phone", tag: "Apps", title: "Uber, Careem and other apps", body: "Widely used in Riyadh for short trips. Prices rise at rush hour and when events end; pickup points at malls and the airport can be busy." },
            { icon: "car", tag: "Taxi", title: "Taxis", body: "Licensed taxis use a meter. Fine for one trip; less practical when you need the car to wait or to make several stops." },
            { icon: "route", tag: "Self-drive", title: "Renting a car", body: "Gives full freedom, but Riyadh's ring roads and highways are fast and busy, and parking in Olaya and KAFD takes time. Visitors usually need an International Driving Permit: check with the rental company." },
            { icon: "users", tag: "Private", title: "Car with a driver", body: "The same driver for the airport, meetings or sightseeing, waiting between stops. A fixed price agreed before the trip, and room for luggage and child seats.", href: "/private-taxi", linkLabel: "Driver by the hour or day" },
          ],
        },
      ],
    },
    {
      id: "times",
      heading: "Travel times in Riyadh by car",
      toc: "Travel times",
      blocks: [
        {
          type: "table",
          head: ["From", "To", "Distance", "Time by car"],
          rows: [
            ["King Khalid Airport", "KAFD", "~30 km", "30–45 min"],
            ["King Khalid Airport", "Olaya (Kingdom Centre)", "~37 km", "35–50 min"],
            ["King Khalid Airport", "Diriyah (At-Turaif)", "~38 km", "35–50 min"],
            ["King Khalid Airport", "Diplomatic Quarter", "~45 km", "40–55 min"],
            ["Olaya", "KAFD", "~10 km", "15–25 min"],
            ["Olaya", "Diriyah (At-Turaif)", "~19 km", "20–35 min"],
            ["Olaya", "Boulevard City", "~14 km", "20–35 min"],
            ["Olaya", "National Museum", "~9 km", "15–25 min"],
          ],
          caption: "Drive times in Riyadh",
          note: "Road routing (December 2026), widened for normal traffic. Weekday rush hours and event nights add time. From the airport, see [Riyadh Airport transfers](/riyadh-airport-taxi-service).",
        },
      ],
    },
    {
      id: "traffic",
      heading: "Traffic and timing tips",
      toc: "Traffic tips",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "traffic", text: "**Rush hours** are about **7–9 am and 4–7 pm**, Sunday to Thursday. Leave earlier for flights and meetings." },
            { icon: "calendar", text: "**The weekend is Friday and Saturday.** Friday mornings are quiet; evenings get busy near malls and Boulevard City." },
            { icon: "ticket", text: "**Riyadh Season** (from late October) closes or slows roads near the venues on event nights." },
            { icon: "moon", text: "**In Ramadan** the city moves late: roads are busy just before iftar and again late at night." },
            { icon: "sun", text: "**From May to September** midday heat passes 40 °C: avoid long walks to stations." },
            { icon: "shield", text: "**The Diplomatic Quarter** has a security check at the entrance: carry your passport or ID." },
          ],
        },
      ],
    },
    {
      id: "out",
      heading: "Leaving Riyadh by road",
      toc: "Trips out of Riyadh",
      blocks: [
        {
          type: "table",
          head: ["Trip", "Distance", "Time", "Private car"],
          rows: [
            ["Riyadh → Bahrain", "~470 km", "4.5–5.5 hrs", "[From 1,250 SAR](/riyadh-to-bahrain-taxi-service)"],
            ["Riyadh → Doha", "~580 km", "6.5–7.5 hrs", "[From 1,500 SAR](/riyadh-to-qatar-taxi-service)"],
            ["Riyadh → Kuwait", "~648 km", "About 7 h 40 min + border", "[From 3,000 SAR](/riyadh-to-kuwait-taxi-service)"],
            ["Riyadh → Dubai", "~1,000 km", "11–12.5 hrs", "[From 3,000 SAR](/riyadh-to-dubai-taxi-service)"],
            ["Riyadh → Makkah", "~870 km", "9–10 hrs with the Miqat stop", "[Get a quote](/riyadh-to-makkah-taxi-service)"],
            ["Riyadh → Dammam Airport", "~400 km", "3–4.5 hrs", "[Get a quote](/riyadh-to-dammam-airport-taxi-service)"],
          ],
          caption: "Private car trips from Riyadh",
          note: "Fares are per car, one way. Border times are on top of the drive for Kuwait; the other cross-border times include the border on a normal day.",
        },
      ],
    },
  ],
  faqs: [
    { q: "What is the best way to get around Riyadh?", a: "The **metro** along its lines, **apps** for short trips, and a **car with a driver** for the airport, families and several stops." },
    { q: "Does Uber work in Riyadh?", a: "**Yes.** Uber and Careem are both widely used in Riyadh." },
    { q: "How much is the metro in Riyadh?", a: "**4 SAR** for a two-hour ticket, valid on the metro and Riyadh Bus." },
    { q: "How long is the drive from Riyadh airport to the city?", a: "About **35–50 minutes** to Olaya and **30–45 minutes** to KAFD outside rush hours." },
    { q: "Can tourists drive in Riyadh?", a: "**Yes**, usually with an **International Driving Permit**; check with the rental company first." },
    { q: "Can I hire a car with a driver for a day in Riyadh?", a: "**Yes.** You can book a car and driver **by the hour, the day or per trip**." },
    { q: "When is traffic worst in Riyadh?", a: "**7–9 am and 4–7 pm**, Sunday to Thursday, and near venues on **event nights**." },
  ],
  routes: [
    { href: "/car-with-driver-saudi-arabia", title: "Driver by the hour or day", body: "Several stops, one car, fixed price", icon: "clock" },
    { href: "/riyadh-airport-taxi-service", title: "Riyadh Airport transfer", body: "Meet & greet at every terminal · 24/7", icon: "plane" },
    { href: "/services/riyadh", title: "Car with driver in Riyadh", body: "KAFD, Olaya, Diriyah, Diplomatic Quarter", icon: "car" },
    { href: "/riyadh-to-bahrain-taxi-service", title: "Riyadh → Bahrain", body: "~470 km · 4.5–5.5 hrs · from 1,250 SAR", icon: "route" },
  ],
  related: ["/blog/riyadh-metro-guide", "/blog/where-to-stay-in-riyadh", "/guides/rent-a-car-vs-private-driver"],
  sourcesNote: "Metro fare: Riyadh Public Transport (December 2026). Drive times: our Riyadh airport page and OSRM road routing (December 2026), widened for traffic. Fares: our route pages. Driving rules for visitors change: check with the rental company.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
