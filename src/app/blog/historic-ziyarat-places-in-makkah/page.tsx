import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Historic Ziyarat Sites in Makkah: Visitor Guide",
  brandSuffix: false,
  description: "Cave of Hira, Jabal Thawr, Mina, Muzdalifah, Arafat and Masjid Aisha: a Makkah Ziyarat guide with climb times, a half-day route and etiquette.",
  path: "/blog/historic-ziyarat-places-in-makkah",
  ogImage: "/images/blog/historic-ziyarat-places-in-makkah-og.jpg",
  ogImageAlt: "Historic Ziyarat sites in Makkah: a visitor guide by Gulf Trip Service",
});

/*
 * Blog batch 1 (30 Nov 2026), travel-guide layout.
 *
 * Intent: "Ziyarat places in Makkah", "historical places in Makkah",
 * "Cave of Hira climb", "visit Arafat outside Hajj", "Masjid Aisha
 * distance". No informational Makkah queries in Search Console yet.
 *
 * Does not compete with: /ziyarat-services-in-saudi-arabia (booking page,
 * one line per site), /guides/hajj-transportation (Mina, Arafat and
 * Muzdalifah as Hajj-day logistics; this post covers visiting them outside
 * Hajj), /services/makkah.
 *
 * Figures: drive times from the Haram by road, OSRM, 30 Nov 2026 (Jabal
 * al-Nour ~15 min, Jabal Thawr ~20 min, Mina ~15 min, Muzdalifah ~25 min,
 * Arafat ~30 min, Masjid Aisha ~15 min). Jeddah Airport to Makkah: the
 * site's own figure (~80 km, ~1.5 hrs). Climb times and step counts vary
 * by source, so they are given as ranges. Hira Cultural District: Arab
 * News / Saudipedia (opened 2023). Two Holy Mosques Architecture
 * Exhibition: booking via visits.alharamain.gov.sa (Arab News).
 */
const data: ArticleData = {
  path: "/blog/historic-ziyarat-places-in-makkah",
  kind: "blog",
  topic: "umrah",
  h1: "Historic Ziyarat Sites in Makkah: Visitor Guide",
  lead: "The historic sites most pilgrims visit in Makkah are **Jabal al-Nour** (the Cave of Hira), **Jabal Thawr**, the Hajj sites of **Mina, Muzdalifah and Arafat**, and **Masjid Aisha**, the Miqat for a second Umrah. Without the climbs, all of them fit into a half-day Ziyarat by car. Makkah is open to Muslims only.",
  description: "Cave of Hira, Jabal Thawr, Mina, Muzdalifah, Arafat and Masjid Aisha: a Makkah Ziyarat guide with climb times, a half-day route and etiquette.",
  published: "2026-11-30",
  updated: "2026-11-30",
  ogImage: "/images/blog/historic-ziyarat-places-in-makkah-og.jpg",
  quickAnswer: {
    stats: [
      { icon: "clock", label: "Time needed", value: "Half a day by car; add 2–3 hrs per climb" },
      { icon: "sun", label: "Best time", value: "Early morning; Nov–Feb is coolest" },
      { icon: "plane", label: "From Jeddah Airport", value: "About 80 km, ~1.5 hrs" },
      { icon: "info", label: "Entry", value: "Makkah is for Muslims only" },
    ],
    points: [
      "Mina, Muzdalifah and Arafat lie east of the Haram in a line: **one drive covers all three** in about 2 hours.",
      "The climbs to the **Cave of Hira** and **Jabal Thawr** are steep: go at dawn, take water, and skip them in the midday heat.",
      "During the Hajj season the Hajj sites are **closed to visitors without a Hajj permit**.",
    ],
  },
  cta: {
    heading: "Book a private car for Ziyarat in Makkah",
    body: "A car and driver for the historic sites, Masjid Aisha, Jeddah Airport and the road to Madinah, at a fixed fare.",
    waMessage: "Hi, I'd like a private car for Ziyarat in Makkah.",
    bookHref: "/book-online?service=ziyarat&from=Makkah",
    route: "Makkah-Ziyarat",
  },
  travel: {
    tag: "Makkah Guide",
    city: "Makkah",
    sidebar: {
      title: "Planning your Ziyarat in Makkah?",
      body: "A private car and driver for the historic sites, Masjid Aisha and your airport transfers.",
      routes: [
        { href: "/ziyarat-services-in-saudi-arabia", title: "Makkah Ziyarat by car", line: "Hira · Thawr · Mina · Arafat · half a day", icon: "landmark" },
        { href: "/jeddah-to-makkah-taxi-service", title: "Jeddah Airport → Makkah", line: "~80 km · ~1.5 hrs · to your hotel", icon: "plane" },
        { href: "/makkah-to-madinah-taxi-service", title: "Makkah → Madinah", line: "~450 km · 4–5 hrs · private car", icon: "car" },
        { href: "/umrah-transport-package", title: "Umrah transport package", line: "Airport, Makkah, Madinah in one booking", icon: "moon" },
        { href: "/taif-ziyarat-taxi-service", title: "Taif Ziyarat day trip", line: "~90 km · mountain road · full day", icon: "mountain" },
      ],
    },
  },
  sections: [
    {
      id: "places",
      heading: "8 historic places to visit in Makkah",
      toc: "Places to visit",
      blocks: [
        { type: "p", text: "Start with the sites north of the Haram (Hira and Masjid Aisha), then drive east through the Hajj sites. Each card says how long to allow." },
        {
          type: "places",
          items: [
            {
              id: "jabal-al-nour",
              name: "Jabal al-Nour and the Cave of Hira",
              tag: "History",
              body: "The \"Mountain of Light\", where the first verses of the Quran were revealed to the Prophet ﷺ in the Cave of Hira near its summit. The path is a long flight of stone steps.",
              area: "North-east Makkah, about 15 min by car",
              time: "1.5–3 hours with the climb",
              best: "Before sunrise or late afternoon",
              note: "Roughly **1,200 steps**: take water and good shoes.",
              ridePlace: "Jabal al-Nour (Cave of Hira), Makkah",
            },
            {
              id: "hira-cultural-district",
              name: "Hira Cultural District",
              tag: "Museum",
              body: "Opened in 2023 at the foot of Jabal al-Nour: a visitor centre on the story of the revelation, the **Holy Quran Museum**, gardens and cafés. A good choice for families and older visitors who will not climb.",
              area: "Foot of Jabal al-Nour",
              time: "1–2 hours",
              best: "Evening, when it is cooler",
              note: "Opening hours change by season: check before you go.",
              ridePlace: "Hira Cultural District, Makkah",
            },
            {
              id: "jabal-thawr",
              name: "Jabal Thawr",
              tag: "History",
              body: "The mountain where the Prophet ﷺ and Abu Bakr hid in a cave for three nights at the start of the Hijrah to Madinah. A harder, rockier climb than Hira.",
              area: "South Makkah, about 20 min by car",
              time: "2–4 hours with the climb",
              best: "Dawn, in the cooler months",
              note: "For fit walkers only; others can see it from the base.",
              ridePlace: "Jabal Thawr, Makkah",
            },
          ],
        },
        { type: "cta" },
        {
          type: "places",
          items: [
            {
              id: "mina",
              name: "Mina",
              tag: "Hajj site",
              body: "The valley of white tents where pilgrims stay during Hajj, and the site of the **Jamarat**. Outside Hajj the tent city is empty and you see it from the road.",
              area: "East of the Haram, about 15 min by car",
              time: "20–30 minutes",
              best: "Any time outside the Hajj season",
              ridePlace: "Mina, Makkah",
            },
            {
              id: "muzdalifah",
              name: "Muzdalifah",
              tag: "Hajj site",
              body: "The open plain between Mina and Arafat where pilgrims spend the night after the Day of Arafah. **Masjid al-Mash'ar al-Haram** stands here.",
              area: "Between Mina and Arafat, about 25 min by car",
              time: "15–20 minutes",
              best: "On the way to or from Arafat",
              ridePlace: "Muzdalifah, Makkah",
            },
            {
              id: "arafat",
              name: "Arafat and Jabal al-Rahmah",
              tag: "Hajj site",
              body: "The plain where pilgrims stand on the 9th of Dhul Hijjah, the heart of Hajj. **Jabal al-Rahmah**, the Mount of Mercy, rises from it, and **Masjid Namirah** stands at its western edge.",
              area: "About 30 min east of the Haram",
              time: "45–60 minutes",
              best: "Early morning: there is little shade",
              note: "Open to visitors outside Hajj, with few facilities.",
              ridePlace: "Arafat (Jabal al-Rahmah), Makkah",
            },
            {
              id: "masjid-aisha",
              name: "Masjid Aisha (Taneem)",
              tag: "Miqat",
              body: "The nearest Miqat to the Haram, named after Aisha, who entered Ihram here. Pilgrims already in Makkah come here to enter **Ihram for an extra Umrah**.",
              area: "North-west Makkah, about 15 min by car",
              time: "30–45 minutes",
              best: "Outside the busy hours after Isha",
              note: "Wear or bring your Ihram.",
              ridePlace: "Masjid Aisha (Taneem), Makkah",
            },
            {
              id: "architecture-exhibition",
              name: "Two Holy Mosques Architecture Exhibition",
              tag: "Museum",
              body: "Rare pieces and models from the 1,400-year history of the Two Holy Mosques, in the Umm al-Joud district.",
              area: "Umm al-Joud, about 15 min by car",
              time: "45–60 minutes",
              best: "Book a slot in advance",
              note: "Visits are booked on the official portal, visits.alharamain.gov.sa; check the hours there.",
              ridePlace: "the Two Holy Mosques Architecture Exhibition, Umm al-Joud, Makkah",
            },
          ],
        },
      ],
    },
    {
      id: "hira-climb",
      heading: "Climbing to the Cave of Hira: what to expect",
      toc: "Climbing to Hira",
      blocks: [
        {
          type: "tips",
          items: [
            { icon: "footprints", text: "**About 1,200 steps** up the mountain; most people take 40–90 minutes to reach the cave." },
            { icon: "sun", text: "**Start before sunrise** or after Asr: the steps are unshaded and hold the day's heat." },
            { icon: "check", text: "**Take water** and wear shoes with grip; the steps are uneven." },
            { icon: "users", text: "**Not for everyone**: older travellers and young children can visit the Hira Cultural District at the foot instead." },
          ],
        },
        { type: "p", text: "Your driver waits at the base, so you can come down at your own pace. Allow extra time on Fridays and in the Umrah high season, when the path is busy." },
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
            { when: "6:30", title: "Jabal al-Nour", body: "See the mountain, or visit the Hira Cultural District when it opens." },
            { when: "8:00", title: "Jabal Thawr", body: "A short stop at the base, about 25 minutes away." },
            { when: "8:45", title: "Mina", body: "Drive through the tent city and past the Jamarat." },
            { when: "9:15", title: "Muzdalifah", body: "A stop at Masjid al-Mash'ar al-Haram." },
            { when: "9:45", title: "Arafat", body: "Jabal al-Rahmah and Masjid Namirah, then back to the Haram before Dhuhr." },
          ],
        },
        { type: "p", text: "Without climbs the loop takes **3–4 hours**. With a [private Ziyarat car](/ziyarat-services-in-saudi-arabia) the driver handles parking and waits at each stop. Pilgrims on an [Umrah transport package](/umrah-transport-package) can add the tour to their booking." },
      ],
    },
    {
      id: "masjid-aisha-umrah",
      heading: "A second Umrah from Masjid Aisha",
      toc: "Umrah from Masjid Aisha",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Go to Masjid Aisha (Taneem), about 15 minutes by car from the Haram.",
            "Make your intention and enter **Ihram** there, after praying two rakat if you wish.",
            "Return to the Haram to perform Tawaf and Sa'i, then trim or shave your hair.",
          ],
        },
        { type: "callout", tone: "tip", title: "Avoid the rush", text: "The mosque and the road back are busiest **after Isha and late at night**. Going mid-morning is usually quicker." },
      ],
    },
    {
      id: "getting-there",
      heading: "Getting to Makkah",
      toc: "Getting there",
      blocks: [
        {
          type: "table",
          head: ["From", "Distance", "Time", "Book"],
          rows: [
            ["Jeddah Airport or city", "~80 km", "1–1.5 hrs", "[Jeddah to Makkah taxi](/jeddah-to-makkah-taxi-service)"],
            ["Madinah", "~450 km", "4–5 hrs", "[Madinah to Makkah car](/madinah-to-makkah-taxi-service)"],
            ["Taif", "~90 km", "~1.5 hrs", "[Taif Ziyarat day trip](/taif-ziyarat-taxi-service)"],
          ],
          note: "Driving times without long stops. In the last ten days of Ramadan and during Hajj, traffic into Makkah is controlled, so allow more time.",
        },
        { type: "p", text: "Staying near the Haram? Our guide to [hotels near Masjid al-Haram](/blog/hotels-near-masjid-al-haram) compares areas by walking time. For the whole trip, see [Umrah taxi services](/umrah-taxi-services) and the [Umrah planning checklist](/blog/umrah-travel-planning)." },
      ],
    },
    {
      id: "etiquette",
      heading: "Etiquette and respect at the holy sites",
      toc: "Etiquette",
      blocks: [
        {
          type: "checklist",
          items: [
            "Makkah is **for Muslims only**; non-Muslims may not enter the city.",
            "Dress modestly: men in long trousers, women in an abaya with a headscarf.",
            "Visit the historic sites to remember and reflect; avoid rituals that are not part of the Sunnah, such as touching or wiping the rocks.",
            "Keep the mountains clean: take your rubbish back down.",
            "Follow the signs and the guards; some paths close in bad weather or at busy times.",
          ],
        },
      ],
    },
  ],
  faqs: [
    { q: "What are the Ziyarat places in Makkah?", a: "**Jabal al-Nour (Hira), Jabal Thawr, Mina, Muzdalifah, Arafat** and Masjid Aisha are the main ones." },
    { q: "How long does it take to climb to the Cave of Hira?", a: "Usually **40–90 minutes up**, and about 2–3 hours for the whole visit." },
    { q: "Can I visit Arafat outside Hajj?", a: "**Yes**, Arafat and Jabal al-Rahmah are open outside the Hajj season; there is little shade." },
    { q: "How far is Masjid Aisha from the Haram?", a: "About **15 minutes by car**, on the road north towards Madinah." },
    { q: "Can non-Muslims enter Makkah?", a: "**No**, the city of Makkah is open to **Muslims only**." },
    { q: "How long is a Makkah Ziyarat tour by car?", a: "About **3–4 hours** without the mountain climbs." },
    { q: "Can I visit Mina during Hajj without a permit?", a: "**No**, the Hajj sites are closed to visitors **without a Hajj permit** in the Hajj season." },
  ],
  routes: [
    { href: "/ziyarat-services-in-saudi-arabia", title: "Makkah and Madinah Ziyarat", body: "A driver for half a day or a full day of Ziyarat", icon: "landmark" },
    { href: "/jeddah-to-makkah-taxi-service", title: "Jeddah → Makkah", body: "~80 km · 1–1.5 hrs · airport or city", icon: "car" },
    { href: "/umrah-taxi-services", title: "Umrah taxi services", body: "Every leg of your Umrah, by private car", icon: "moon" },
    { href: "/taif-ziyarat-taxi-service", title: "Taif Ziyarat", body: "~90 km · a full day in the mountains", icon: "mountain" },
  ],
  related: ["/blog/places-to-visit-in-madinah", "/blog/hotels-near-masjid-al-haram", "/guides/hajj-transportation"],
  sourcesNote: "Drive times: OSRM road routing from the Haram (30 Nov 2026). Jeddah to Makkah: our route page. Step counts and climb times vary by source and are given as ranges. Opening hours change: check before you go.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
