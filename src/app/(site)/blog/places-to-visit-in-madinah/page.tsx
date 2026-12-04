import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Best Places to Visit in Madinah: Ziyarat Guide",
  brandSuffix: false,
  description: "Masjid an-Nabawi and the Rawdah, Quba, Qiblatayn, Mount Uhud, Jannat al-Baqi and more: a Madinah Ziyarat guide with times, etiquette and transport.",
  path: "/blog/places-to-visit-in-madinah",
  ogImage: "/images/blog/places-to-visit-in-madinah-og.jpg",
  ogImageAlt: "Best places to visit in Madinah: a Ziyarat guide by Gulf Trip Service",
});

/*
 * Blog batch 1 (30 Nov 2026), travel-guide layout.
 *
 * Intent: "places to visit in Madinah", "Ziyarat places in Madinah",
 * "how many days in Madinah", "Rawdah permit". Search Console has no
 * informational Madinah queries yet (only airport-taxi ones, owned by
 * /madina-airport-taxi-service), so H2s and FAQs follow common questions.
 *
 * Does not compete with: /ziyarat-services-in-saudi-arabia (the booking
 * page, one line per site), /services/madinah (city service page),
 * /guides/umrah-transportation (moving between the cities).
 *
 * Figures: road distances and drive times from OSRM, 30 Nov 2026 (Haram to
 * MED airport 18.7 km / 23 min; the half-day loop ~34 km). City-to-city
 * figures are the route pages' own. Rawdah rules: Saudi Gazette (Dec 2025),
 * Gulf News (Nusuk instant booking). Rules that change are worded as
 * "check before you go"; no prices, no prayer times.
 */
const data: ArticleData = {
  path: "/blog/places-to-visit-in-madinah",
  kind: "blog",
  topic: "umrah",
  h1: "Best Places to Visit in Madinah: Ziyarat Guide",
  lead: "The places most visitors see in Madinah are **Masjid an-Nabawi** with the Rawdah, **Masjid Quba**, **Masjid al-Qiblatayn**, **Mount Uhud**, **Jannat al-Baqi**, the **Seven Mosques** and the dates market. The outer sites fit into one half-day Ziyarat by car; the Rawdah is booked through the Nusuk app.",
  description: "Masjid an-Nabawi and the Rawdah, Quba, Qiblatayn, Mount Uhud, Jannat al-Baqi and more: a Madinah Ziyarat guide with times, etiquette and transport.",
  published: "2026-11-30",
  updated: "2026-11-30",
  ogImage: "/images/blog/places-to-visit-in-madinah-og.jpg",
  quickAnswer: {
    stats: [
      { icon: "clock", label: "Time needed", value: "2–3 days; outer sites in half a day" },
      { icon: "sun", label: "Best time", value: "Early morning; Nov–Feb is coolest" },
      { icon: "plane", label: "Airport to Haram", value: "About 19 km, ~25 min" },
      { icon: "phone", label: "Rawdah", value: "Time slot via the Nusuk app" },
    ],
    points: [
      "Quba, Qiblatayn, the Seven Mosques and Uhud are 4–11 km apart: a [car with a driver](/car-with-driver-saudi-arabia) covers **all four in about 3–4 hours**.",
      "The Rawdah needs a **Nusuk permit**; the standard booking is once every 365 days.",
      "Opening times and visiting rules change: **check on the day** at the mosque or in the app.",
    ],
  },
  cta: {
    heading: "Book a private car in Madinah",
    body: "Airport pickups, a half-day Ziyarat with your own driver, and transfers to Makkah or Jeddah, at a fixed fare.",
    waMessage: "Hi, I'd like a private car for Ziyarat in Madinah.",
    bookHref: "/book-online?service=ziyarat&from=Madinah",
    route: "Madinah-Ziyarat",
  },
  travel: {
    tag: "Madinah Guide",
    city: "Madinah",
    sidebar: {
      title: "Planning your Ziyarat in Madinah?",
      body: "A private car and driver for the airport, the holy sites and the road to Makkah or Jeddah.",
      routes: [
        { href: "/ziyarat-services-in-saudi-arabia", title: "Madinah Ziyarat by car", line: "Quba · Qiblatayn · Uhud · half a day", icon: "landmark" },
        { href: "/madina-airport-taxi-service", title: "Madinah Airport → hotel", line: "MED arrivals · ~25 min to the Haram", icon: "plane" },
        { href: "/makkah-to-madinah-taxi-service", title: "Makkah → Madinah", line: "~450 km · 4–5 hrs · private car", icon: "car" },
        { href: "/jeddah-airport-to-madinah-taxi-service", title: "Jeddah Airport → Madinah", line: "~420 km · ~4.5 hrs · private car", icon: "car" },
        { href: "/madinah-to-jeddah-airport-taxi-service", title: "Madinah → Jeddah Airport", line: "~420 km · ~4.5 hrs · for your flight home", icon: "plane" },
      ],
    },
  },
  sections: [
    {
      id: "places",
      heading: "7 places to visit in Madinah",
      toc: "Places to visit",
      blocks: [
        { type: "p", text: "Start at the Prophet's Mosque, then plan the outer sites as one trip. Each card says how long to allow and when to go." },
        {
          type: "places",
          items: [
            {
              id: "masjid-an-nabawi",
              name: "Masjid an-Nabawi and the Rawdah",
              tag: "Mosque",
              body: "The Prophet's Mosque ﷺ is the heart of the city and holds his resting place. The **Rawdah**, between his house and his minbar, opens to visitors at set times for men and for women.",
              area: "Central Madinah (Markaziya)",
              time: "As long as you wish; a Rawdah slot is short",
              best: "Late at night or mid-morning, away from the prayer rush",
              note: "Rawdah entry needs a **Nusuk permit**: booking steps below.",
              ridePlace: "Masjid an-Nabawi, Madinah",
            },
            {
              id: "masjid-quba",
              name: "Masjid Quba",
              tag: "Mosque",
              body: "The first mosque built in Islam. The Prophet ﷺ used to visit it on Saturdays, and a hadith in Sunan Ibn Majah links praying here, after making wudu at home, to the reward of an Umrah.",
              area: "Quba, about 3 km south of the Haram",
              time: "30–45 minutes",
              best: "Morning; Saturday mornings are busiest",
              note: "On foot, the **Quba walkway** from the Haram is about 3 km.",
              ridePlace: "Masjid Quba, Madinah",
            },
            {
              id: "masjid-al-qiblatayn",
              name: "Masjid al-Qiblatayn",
              tag: "History",
              body: "The Mosque of the Two Qiblas. Its name recalls the prayer, in the second year after the Hijrah, during which the direction of prayer changed from Jerusalem to the Kaaba.",
              area: "North-west Madinah, 5–7 km from the Haram",
              time: "20–30 minutes",
              best: "Morning, between prayers",
              ridePlace: "Masjid al-Qiblatayn, Madinah",
            },
          ],
        },
        { type: "cta" },
        {
          type: "places",
          items: [
            {
              id: "mount-uhud",
              name: "Mount Uhud and the Martyrs' Cemetery",
              tag: "History",
              body: "Site of the Battle of Uhud in the third year after the Hijrah. The martyrs of the battle, including **Hamza ibn Abd al-Muttalib**, the Prophet's uncle, rest at its foot, facing the small Archers' Hill.",
              area: "North Madinah, about 6 km from the Haram",
              time: "45–60 minutes",
              best: "Early morning, before the heat",
              note: "The Archers' Hill path is steep and unshaded: wear proper shoes.",
              ridePlace: "Mount Uhud, Madinah",
            },
            {
              id: "jannat-al-baqi",
              name: "Jannat al-Baqi",
              tag: "Cemetery",
              body: "Madinah's main cemetery, beside the Prophet's Mosque, where many of his family and Companions are buried. The graves are kept simple and unmarked.",
              area: "East side of the Haram",
              time: "15–30 minutes",
              best: "Usually opens after Fajr and after Asr",
              note: "Visiting rules for women differ from men's: **check on the day**.",
              ridePlace: "Jannat al-Baqi, Madinah",
            },
            {
              id: "seven-mosques",
              name: "The Seven Mosques",
              tag: "History",
              body: "Small mosques on the ground of the Battle of the Trench (Khandaq). **Masjid al-Fath**, on the slope of Mount Sala, is the best known; the larger Masjid al-Khandaq stands close by.",
              area: "West of the Haram, about 5 km",
              time: "About 30 minutes",
              best: "Morning, or just before Maghrib",
              ridePlace: "the Seven Mosques (Masjid al-Fath), Madinah",
            },
            {
              id: "dates-market",
              name: "The dates market",
              tag: "Market",
              body: "Madinah is known for its dates, above all **Ajwa**. The central dates market near the Haram and the shops along the Quba road sell boxes to take home.",
              area: "Near the Haram and on the Quba road",
              time: "30–60 minutes",
              best: "After Asr, when the shops are busy",
              note: "Sellers usually let you taste first; sealed boxes travel best.",
              ridePlace: "the central dates market, Madinah",
            },
          ],
        },
      ],
    },
    {
      id: "rawdah",
      heading: "How to book a visit to the Rawdah",
      toc: "Booking the Rawdah",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Install the **Nusuk** app and sign in with your passport or iqama details.",
            "Choose the Rawdah permit (men's and women's times are separate) and pick a date and time.",
            "Arrive early at the entrance named on your permit, with the permit ready on your phone.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "How often can you go?",
          text: "The standard permit is **once every 365 days**. When you are already near the mosque, the app's instant option can sometimes give a same-day slot, subject to space. These rules change, so check the app before you plan around them.",
        },
      ],
    },
    {
      id: "route",
      heading: "A half-day Ziyarat route by car",
      toc: "Half-day route",
      blocks: [
        {
          type: "timeline",
          items: [
            { when: "7:30", title: "Masjid Quba", body: "Start early, pray two rakat, and leave before the tour groups arrive." },
            { when: "8:30", title: "Masjid al-Qiblatayn", body: "About 10 minutes' drive across the city." },
            { when: "9:15", title: "The Seven Mosques", body: "Five minutes on; walk up to Masjid al-Fath for the view." },
            { when: "10:00", title: "Mount Uhud", body: "Visit the Martyrs' Cemetery and the Archers' Hill before the heat." },
            { when: "11:00", title: "Back to the Haram", body: "In time for Dhuhr, or stop at the dates market on the way." },
          ],
        },
        { type: "p", text: "The loop is about **35 km of driving**. With a [private Ziyarat car](/ziyarat-services-in-saudi-arabia), the driver plans the order and waits at each stop, so families and older travellers can rest between sites." },
      ],
    },
    {
      id: "getting-there",
      heading: "Getting to Madinah and around",
      toc: "Getting there",
      blocks: [
        {
          type: "table",
          head: ["From", "Distance", "Time", "Book"],
          rows: [
            ["Makkah", "~450 km", "4–5 hrs", "[Makkah to Madinah taxi](/makkah-to-madinah-taxi-service)"],
            ["Jeddah Airport (KAIA)", "~420 km", "~4.5 hrs", "[Jeddah Airport to Madinah car](/jeddah-airport-to-madinah-taxi-service)"],
            ["Madinah Airport (MED)", "~19 km", "~25 min", "[Madinah airport pickup](/madina-airport-taxi-service)"],
            ["Madinah → Jeddah Airport", "~420 km", "~4.5 hrs", "[Transfer for your flight home](/madinah-to-jeddah-airport-taxi-service)"],
          ],
          note: "Driving times without long stops. The Haramain train also links Madinah with Jeddah and Makkah; a car goes door to door, which is easier with family and luggage.",
        },
        { type: "p", text: "Coming for Umrah? Our [Umrah transportation guide](/guides/umrah-transportation) covers the whole Jeddah, Makkah and Madinah circuit, and the [Umrah planning checklist](/blog/umrah-travel-planning) helps before you fly." },
      ],
    },
    {
      id: "tips",
      heading: "Practical tips",
      toc: "Tips",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "sun", text: "**Go early.** From May to September the midday heat is strong; see outdoor sites before 10 am." },
            { icon: "phone", text: "**Keep Nusuk handy** for your Rawdah slot and any change of timings." },
            { icon: "footprints", text: "**Wear comfortable shoes**: Uhud and the Quba walkway mean walking on hot paving." },
            { icon: "clock", text: "**Plan around prayers.** Roads near the Haram slow down before each prayer." },
            { icon: "car", text: "**Give your driver the list of stops** at the start, so the route avoids doubling back." },
            { icon: "shopping", text: "**Buy dates last**, in sealed boxes, so they are fresh for the flight home." },
          ],
        },
      ],
    },
    {
      id: "etiquette",
      heading: "Etiquette and dress code",
      toc: "Etiquette",
      blocks: [
        {
          type: "checklist",
          items: [
            "Dress modestly: loose clothes; men in long trousers, women in an abaya with a headscarf in the mosques.",
            "Keep voices low in the mosques and at Jannat al-Baqi.",
            "Follow the separate entrances and times for men and women.",
            "Ask before photographing people, and follow staff instructions about photos inside the mosques.",
            "The central area around the Prophet's Mosque is **for Muslims only**; check current rules before you go.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "What are the main Ziyarat places in Madinah?", a: "**Masjid an-Nabawi, Masjid Quba, Masjid al-Qiblatayn, Mount Uhud, Jannat al-Baqi** and the Seven Mosques." },
    { q: "How many days are enough in Madinah?", a: "Most visitors stay **2–3 days**: time for prayers at the Haram and a half-day Ziyarat." },
    { q: "Do I need a permit for the Rawdah?", a: "**Yes**, book a time slot in the **Nusuk app**; the standard permit is once every 365 days." },
    { q: "How far is Masjid Quba from the Prophet's Mosque?", a: "About **3 km**: roughly 40 minutes on foot along the Quba walkway, or about 10 minutes by car." },
    { q: "Can women visit Jannat al-Baqi?", a: "Rules for women **differ from men's** and can change, so check at the site on the day." },
    { q: "Can I do Ziyarat in Madinah by taxi?", a: "**Yes**, a private car with a driver covers the outer sites in about **3–4 hours**." },
    { q: "Is Madinah open to non-Muslims?", a: "Parts of the city are, but the **central area around the Prophet's Mosque is for Muslims only**." },
  ],
  routes: [
    { href: "/ziyarat-services-in-saudi-arabia", title: "Madinah and Makkah Ziyarat", body: "A driver for half a day or a full day of Ziyarat", icon: "landmark" },
    { href: "/makkah-to-madinah-taxi-service", title: "Makkah → Madinah", body: "~450 km · 4–5 hrs · private car", icon: "car" },
    { href: "/jeddah-airport-to-madinah-taxi-service", title: "Jeddah Airport → Madinah", body: "~420 km · ~4.5 hrs · meet at arrivals", icon: "plane" },
    { href: "/madina-airport-taxi-service", title: "Madinah Airport taxi", body: "MED arrivals to your hotel · ~25 min", icon: "plane" },
  ],
  related: ["/blog/historic-ziyarat-places-in-makkah", "/blog/hotels-near-masjid-al-haram", "/guides/umrah-transportation"],
  sourcesNote: "Distances inside Madinah: OSRM road routing (30 Nov 2026). City-to-city figures: our route pages. Rawdah rules: Saudi Gazette and the Nusuk app. Visiting rules change: check before you go.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
