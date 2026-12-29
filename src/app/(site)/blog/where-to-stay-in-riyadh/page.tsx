import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Where to Stay in Riyadh 2027: Best Areas & Hotels by Area",
  brandSuffix: false,
  description: "Where to stay in Riyadh in 2027: Olaya, KAFD, Diriyah, Al Malqa or the airport area, example hotels, drive times and getting around from each area.",
  path: "/blog/where-to-stay-in-riyadh",
});

/*
 * Riyadh blogs (3 Dec 2026), travel-guide layout (place cards = areas).
 *
 * Intent: "where to stay in Riyadh", "best area to stay in Riyadh", "Riyadh
 * neighbourhoods for tourists", "hotels near KAFD / Boulevard". Areas only:
 * no hotel names or room prices (they change, and we can't stand behind
 * them). Links to /hotel-transfers, /riyadh-airport-taxi-service.
 *
 * Does not compete with: /services/riyadh (Riyadh service page),
 * /blog/top-attractions-riyadh (sights).
 *
 * Times: airport rows from our RUH page (OSRM, 1 Dec 2026). Between areas:
 * OSRM free-flow (3 Dec 2026) widened for traffic: Olaya–KAFD 10 km,
 * Olaya–At-Turaif 19 km, KAFD–At-Turaif 10 km, KAFD–Boulevard 8 km,
 * At-Turaif–Boulevard 7 km, Al Malqa–Boulevard 8 km, Al Malqa–airport
 * 25 km, Al Malqa–Olaya 15 km, National Museum–airport 42 km, Olaya–DQ 9 km.
 * Metro stations: see riyadh-metro-guide (Blue Line along Olaya Street; KAFD
 * Blue/Yellow/Purple; National Museum Blue/Green; no station in Diriyah or
 * the Diplomatic Quarter).
 *
 * Dec 2026 GSC review (pos 15): owner's brief asks for an area-by-area table
 * with hotel names only, plus "getting around from each area". Hotels are
 * named examples that are open now (press releases: W Riyadh – KAFD Jul
 * 2026, Kimpton KAFD Sep 2025, Atheel Sep 2026, Bab Samhan Diriyah), with a
 * not-affiliated note. Still no prices or star ratings. Regent and
 * InterContinental KAFD (opening Jan 2027) left out until they open.
 */
const data: ArticleData = {
  path: "/blog/where-to-stay-in-riyadh",
  kind: "blog",
  topic: "destinations",
  h1: "Where to Stay in Riyadh: Best Areas for Every Trip",
  lead: "For a first visit, stay in **Olaya**, the central hotel district on the **Blue metro line**. **KAFD** suits business trips and has the **metro to the airport**; **Diriyah** is the quiet, heritage choice; **North Riyadh** (Al Malqa, Hittin) is near **Boulevard City** and the airport; and **old Riyadh** puts you beside the National Museum and the souqs.",
  description: "Where to stay in Riyadh: Olaya, KAFD, Diriyah, North Riyadh, old Riyadh and the Diplomatic Quarter, who each area suits, and drive times to the airport.",
  published: "2026-12-03",
  updated: "2026-12-29",
  quickAnswer: {
    stats: [
      { icon: "hotel", label: "First visit", value: "Olaya" },
      { icon: "briefcase", label: "Business", value: "KAFD or Olaya" },
      { icon: "landmark", label: "Heritage", value: "Diriyah" },
      { icon: "users", label: "Families, Riyadh Season", value: "North Riyadh (Al Malqa, Hittin)" },
    ],
    points: [
      "Riyadh is spread out: pick the area for **what you'll do most**, then use a car for the rest.",
      "**From the airport**: about 30–45 min to KAFD, 35–50 min to Olaya or Diriyah, 25–35 min to Al Malqa.",
      "Hotels in **Diriyah** and the **Diplomatic Quarter** have no metro station nearby.",
      "**Early flight or one-night stopover?** The airport area, 5–10 minutes from the terminals.",
    ],
  },
  cta: {
    heading: "Book your hotel transfer in Riyadh",
    body: "From King Khalid Airport to any hotel in Riyadh, and between hotels, meetings and sights, in a private car with a driver.",
    waMessage: "Hi, I'd like a transfer to my hotel in Riyadh.",
    bookHref: "/book-online?service=airport-transfer&from=Riyadh%20Airport",
    route: "RUH-hotel",
  },
  travel: {
    tag: "Riyadh Guide",
    city: "Riyadh",
    sidebar: {
      title: "Arriving in Riyadh?",
      body: "A driver at the terminal with your name, straight to your hotel in any part of the city.",
      routes: [
        { href: "/riyadh-airport-taxi-service", title: "Airport → your hotel", line: "Meet & greet at every terminal", icon: "plane" },
        { href: "/hotel-transfers", title: "Hotel transfers", line: "Hotel to hotel, meetings, events", icon: "hotel" },
        { href: "/services/riyadh", title: "Car with driver in Riyadh", line: "KAFD, Olaya, Diriyah, Diplomatic Quarter", icon: "car" },
        { href: "/car-with-driver-saudi-arabia", title: "Driver by the hour or day", line: "Sightseeing and several stops", icon: "clock" },
      ],
    },
  },
  sections: [
    {
      id: "areas",
      heading: "The best areas to stay in Riyadh",
      toc: "Best areas",
      blocks: [
        { type: "p", text: "Six areas cover nearly every trip. Each card gives the drive to the airport and to the nearest landmark; times are for normal traffic." },
        {
          type: "places",
          items: [
            {
              id: "olaya",
              name: "Olaya and King Fahd Road",
              tag: "Central",
              body: "Riyadh's main hotel and business strip, around **Kingdom Centre** and **Al Faisaliah**. Malls, restaurants and the **Blue metro line** along Olaya Street make it the easiest base for a first visit.",
              area: "Airport 35–50 min · KAFD 15–25 min",
              time: "Diriyah 20–35 min",
              goodFor: "First visit, business, shopping",
              cta: "Get a ride to Olaya",
              ridePlace: "a hotel in Olaya, Riyadh",
            },
            {
              id: "kafd",
              name: "KAFD (King Abdullah Financial District)",
              tag: "Business",
              body: "Glass towers, newer hotels and walkable streets inside the district. Its station is on the **Blue, Yellow and Purple** lines, so the **airport is one metro line away**.",
              area: "Airport 30–45 min · Olaya 15–25 min",
              time: "Diriyah 15–25 min",
              goodFor: "Business trips, short stays",
              cta: "Get a ride to KAFD",
              ridePlace: "a hotel in KAFD, Riyadh",
            },
            {
              id: "diriyah",
              name: "Diriyah",
              tag: "Heritage",
              body: "Next to **At-Turaif**, the UNESCO-listed mudbrick old town, and the **Bujairi Terrace** restaurants. Quieter, resort-style hotels and evening walks in the Wadi Hanifa valley.",
              area: "Airport 35–50 min · Olaya 20–35 min",
              time: "Boulevard City 12–20 min",
              goodFor: "Couples, culture, a slower pace",
              note: "No metro station: plan on a car for trips into the city.",
              cta: "Get a ride to Diriyah",
              ridePlace: "a hotel in Diriyah",
            },
          ],
        },
        { type: "cta", heading: "Need a ride from the airport to your hotel?" },
        {
          type: "places",
          items: [
            {
              id: "north-riyadh",
              name: "North Riyadh: Al Malqa and Hittin",
              tag: "North",
              body: "Newer districts with family hotels, serviced apartments and restaurant streets, close to **Boulevard City** and other **Riyadh Season** venues, and the shortest drive to the airport.",
              area: "Airport 25–35 min · Boulevard City 15–20 min",
              time: "Olaya 20–30 min",
              goodFor: "Families, Riyadh Season, longer stays",
              cta: "Get a ride to North Riyadh",
              ridePlace: "a hotel in Al Malqa, Riyadh",
            },
            {
              id: "old-riyadh",
              name: "Old Riyadh: Al Murabba and Al Batha",
              tag: "Old town",
              body: "The **National Museum**, **Masmak Fortress** and the **Souq Al Zal** area, with simpler, lower-priced hotels. On the **Blue and Green** metro lines.",
              area: "Airport 40–55 min · Masmak 5–10 min",
              time: "Olaya 15–25 min",
              goodFor: "History, markets, budget stays",
              cta: "Get a ride to old Riyadh",
              ridePlace: "a hotel near the National Museum, Riyadh",
            },
            {
              id: "dq",
              name: "Diplomatic Quarter",
              tag: "Embassies",
              body: "A green, gated district of embassies and international organisations, with walking paths and a few hotels. Best when your visit is to an embassy or an organisation inside.",
              area: "Airport 40–55 min · Olaya 15–25 min",
              time: "Diriyah 20–30 min",
              goodFor: "Embassy and official visits",
              note: "Security check at the entrance: carry your passport or ID. No metro station.",
              cta: "Get a ride to the DQ",
              ridePlace: "the Diplomatic Quarter, Riyadh",
            },
          ],
        },
      ],
    },
    {
      id: "compare",
      heading: "Which area suits your trip",
      toc: "Compare areas",
      blocks: [
        {
          type: "table",
          head: ["Area", "To the airport", "Metro", "Best for"],
          rows: [
            ["Olaya", "35–50 min", "Blue Line", "First visit, shopping, business"],
            ["KAFD", "30–45 min", "Blue, Yellow (airport), Purple", "Business, short stays"],
            ["Diriyah", "35–50 min", "None", "Heritage, couples"],
            ["North Riyadh", "25–35 min", "None nearby", "Families, Riyadh Season, long stays"],
            ["Old Riyadh", "40–55 min", "Blue, Green", "History, souqs, budget"],
            ["Diplomatic Quarter", "40–55 min", "None", "Embassy visits"],
            ["Airport area", "5–10 min", "Yellow Line at the airport", "Early flights, one-night stopovers"],
          ],
          caption: "Riyadh areas compared",
          note: "Car times by road (December 2026), widened for normal traffic; add time on weekday rush hours (7–9 am, 4–7 pm). See also [getting around Riyadh](/blog/getting-around-riyadh).",
        },
      ],
    },
    {
      id: "hotels",
      heading: "Example hotels in each area, and getting around from there",
      toc: "Hotels by area",
      blocks: [
        {
          type: "table",
          head: ["Area", "Example hotels", "Getting around from here"],
          rows: [
            ["Olaya", "Four Seasons Hotel Riyadh at Kingdom Centre, Hyatt Regency Riyadh Olaya", "Blue Line along Olaya Street; short rides to malls; 35–50 min to the airport"],
            ["KAFD", "W Riyadh – KAFD, Kimpton KAFD Riyadh, Atheel KAFD Hotel", "KAFD station (Blue, Yellow, Purple): Yellow Line to the airport; car for Diriyah, about 10 km"],
            ["Diriyah", "Bab Samhan, a Luxury Collection Hotel", "No metro: plan a car for the city, 20–30 min to Olaya outside rush hour"],
            ["Al Malqa (North Riyadh)", "Serviced apartments and mid-range hotels such as Topaz Al Malqa Hotel", "No station nearby; car or app to Boulevard City (about 8 km) and the airport (25–35 min)"],
            ["Airport area", "Riyadh Airport Marriott Hotel", "Minutes to the terminals; 35–50 min by car to Olaya"],
          ],
          caption: "Riyadh hotels by area",
          note: "Hotel names are examples to help you find the area, not recommendations. We are not affiliated with any hotel and don't earn anything from them. Check prices and reviews on the hotel's own site or a booking site.",
        },
        { type: "cta", heading: "A driver from the airport to your hotel", body: "Whichever area you choose: a driver waiting at your terminal, then straight to your hotel, and back for your flight. Price agreed on WhatsApp before you fly." },
      ],
    },
    {
      id: "tips",
      heading: "Tips for choosing a hotel in Riyadh",
      toc: "Tips",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "pin", text: "**Pick the area first.** Two hotels with the same name can be 40 minutes apart in Riyadh traffic." },
            { icon: "train", text: "**Check the walk to the metro.** In summer even 10 minutes on foot is hard; a station next door helps." },
            { icon: "ticket", text: "**Riyadh Season nights** fill hotels near Boulevard City and slow the roads around them: book early." },
            { icon: "moon", text: "**In Ramadan** restaurants open after sunset; Olaya and North Riyadh stay lively until late." },
            { icon: "plane", text: "**Early flight?** North Riyadh and KAFD are the shortest drives to the airport." },
            { icon: "users", text: "**Families** often prefer serviced apartments in North Riyadh for space and kitchens." },
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "What is the best area to stay in Riyadh for tourists?", a: "**Olaya** for a first visit: central, on the Blue metro line, with malls and restaurants." },
    { q: "Where should I stay in Riyadh for business?", a: "**KAFD or Olaya**. KAFD has the metro line to the airport." },
    { q: "Is it worth staying in Diriyah?", a: "**Yes**, for heritage and a quieter stay; plan on a car for the city." },
    { q: "Which area of Riyadh is closest to the airport?", a: "The **airport area** itself, 5–10 minutes away; of the city districts, **North Riyadh** at 25–35 minutes." },
    { q: "Which hotels are in KAFD?", a: "Among others, **W Riyadh – KAFD**, **Kimpton KAFD Riyadh** and **Atheel KAFD Hotel**, all near the KAFD metro station." },
    { q: "Where should families stay in Riyadh?", a: "**North Riyadh**, near Boulevard City, with family hotels and serviced apartments." },
    { q: "How far is Olaya from the airport?", a: "About **37 km**, **35–50 minutes** outside rush hours." },
    { q: "Is old Riyadh a good place to stay?", a: "**Yes** for history and markets on a budget, beside the National Museum and Masmak." },
  ],
  routes: [
    { href: "/riyadh-airport-taxi-service", title: "Airport → your hotel", body: "Meet & greet at every terminal · 24/7", icon: "plane" },
    { href: "/hotel-transfers", title: "Hotel transfers", body: "Hotel to hotel, meetings and events", icon: "hotel" },
    { href: "/services/riyadh", title: "Car with driver in Riyadh", body: "KAFD, Olaya, Diriyah, Diplomatic Quarter", icon: "car" },
    { href: "/car-with-driver-saudi-arabia", title: "Driver by the hour or day", body: "Sightseeing and several stops", icon: "clock" },
  ],
  related: ["/blog/getting-around-riyadh", "/blog/best-time-to-visit-riyadh", "/blog/top-attractions-riyadh"],
  sourcesNote: "Drive times: our Riyadh airport page and OSRM road routing (December 2026), widened for normal traffic. Metro lines: Riyadh Metro. Hotels: opening announcements by the operators and Diriyah Company (2024–2026); names only, no prices, no affiliation.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
