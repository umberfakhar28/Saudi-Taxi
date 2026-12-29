import { generatePageMetadata } from "@/lib/seo";
import TravelGuidePage from "@/components/TravelGuidePage";
import type { ArticleData } from "@/lib/articles";

export const metadata = generatePageMetadata({
  title: "Best Time to Visit Riyadh 2027: Weather by Month & Events",
  brandSuffix: false,
  description: "Best time to visit Riyadh in 2027: November to February, 20–27 °C. Weather by month, the Saudi Cup, Ramadan from about 8 Feb, holidays and what to pack.",
  path: "/blog/best-time-to-visit-riyadh",
});

/*
 * Riyadh blogs (3 Dec 2026), travel-guide layout.
 *
 * Intent: "best time to visit Riyadh", "Riyadh weather by month", "Riyadh in
 * December/summer", "Riyadh Season dates". Links to the events guide for the
 * current programme rather than repeating it.
 *
 * Does not compete with: /blog/upcoming-events-in-saudi-arabia (dated
 * events), /blog/top-attractions-riyadh (sights).
 *
 * Climate: rounded long-term averages for Riyadh (climate-zone.com 1991–2020
 * normals, climate-data.org, JMA normals for Riyadh airport: Jan mean ~14 °C,
 * Jul ~36 °C; highs ~20 °C in Jan, 43–44 °C Jun–Aug; ~66 mm rain a year,
 * mostly Nov–Apr). Worded as "about".
 * Dates: Riyadh Season 2026 opened 21 Oct 2026, a ten-week programme (GEA,
 * via Saudi Gazette / Gulf News); no official end date, so none is given.
 * Ramadan 1448 expected from about 8 Feb 2027, Eid al-Fitr about 9–10 Mar
 * 2027, Eid al-Adha expected mid-May 2027 (astronomical estimates; worded as
 * "expected"). Founding Day 22 Feb, National Day 23 Sep (fixed).
 *
 * 29 Dec 2026 refresh for 2027: Saudi Cup dated 5–6 Feb 2027 (Jockey Club
 * of Saudi Arabia calendar, via Thoroughbred Daily News). Riyadh Season's
 * ten-week programme from 21 Oct 2026 is over, so it is described as an
 * October-onwards season (next season's dates not announced yet).
 */
const data: ArticleData = {
  path: "/blog/best-time-to-visit-riyadh",
  kind: "blog",
  topic: "destinations",
  h1: "Best Time to Visit Riyadh in 2027: Weather by Month & Events",
  lead: "The best time to visit Riyadh is **November to February**, when days are about **20–27 °C** and evenings are cool. This is also when **Riyadh Season** fills the city with concerts, sport and festivals. **May to September** is very hot, often **above 43 °C** at midday, so plan indoor sights and short outdoor visits early or late in the day.",
  description: "Best time to visit Riyadh in 2027: November to February, 20–27 °C. Weather by month, the Saudi Cup, Ramadan from about 8 Feb, holidays and what to pack.",
  published: "2026-12-03",
  updated: "2026-12-29",
  quickAnswer: {
    stats: [
      { icon: "sun", label: "Best months", value: "November to February" },
      { icon: "trophy", label: "Saudi Cup 2027", value: "5–6 February" },
      { icon: "calendar", label: "Hottest", value: "June to August, 43–44 °C" },
      { icon: "moon", label: "Ramadan 2027", value: "Expected from about 8 February" },
    ],
    points: [
      "**December and January** are the coolest months; bring a jacket for evenings and desert trips.",
      "**March and April** are warm and pleasant, with the odd shower and dusty day.",
      "Summer visits work if you plan around the heat: **museums and malls by day, outdoors after sunset**.",
      "**Flying in?** Book a [Riyadh airport taxi](/riyadh-airport-taxi-service): a driver waiting at your terminal, day or night.",
    ],
  },
  cta: {
    heading: "Plan your Riyadh trip with a private driver",
    body: "Airport pickup, sightseeing days and Riyadh Season nights out, in an air-conditioned car with a driver who waits for you.",
    waMessage: "Hi, I'd like a car with a driver for my trip to Riyadh.",
    bookHref: "/book-online?service=private-taxi&from=Riyadh",
    route: "Riyadh-city",
  },
  travel: {
    tag: "Riyadh Guide",
    city: "Riyadh",
    sidebar: {
      title: "Visiting Riyadh?",
      body: "From the airport to your hotel, then sightseeing, events and day trips with one driver.",
      routes: [
        { href: "/riyadh-airport-taxi-service", title: "Riyadh Airport (RUH)", line: "Meet & greet at every terminal", icon: "plane" },
        { href: "/car-with-driver-saudi-arabia", title: "Driver by the hour or day", line: "Sightseeing and event nights", icon: "clock" },
        { href: "/services/riyadh", title: "Car with driver in Riyadh", line: "KAFD, Olaya, Diriyah, Diplomatic Quarter", icon: "car" },
        { href: "/riyadh-to-bahrain-taxi-service", title: "Riyadh → Bahrain", line: "~470 km · from 1,250 SAR", icon: "route" },
      ],
    },
  },
  sections: [
    {
      id: "months",
      heading: "Riyadh weather by month",
      toc: "Weather by month",
      blocks: [
        {
          type: "table",
          head: ["Month", "Day / night", "What it's like"],
          rows: [
            ["January", "~20 °C / 9 °C", "Coolest month; crisp evenings, best for walking and the desert"],
            ["February", "~23 °C / 11 °C", "Pleasant; Founding Day on 22 February"],
            ["March", "~28 °C / 15 °C", "Warm days; occasional showers and dust"],
            ["April", "~33 °C / 20 °C", "Hot by midday; the wettest month, though rain is still rare"],
            ["May", "~40 °C / 26 °C", "Summer begins; outdoor plans early or late"],
            ["June", "~43 °C / 28 °C", "Very hot and dry"],
            ["July", "~44 °C / 30 °C", "Hottest stretch; indoor sights by day"],
            ["August", "~44 °C / 29 °C", "Very hot; fewer visitors and events"],
            ["September", "~41 °C / 26 °C", "Still hot; National Day on 23 September"],
            ["October", "~35 °C / 21 °C", "Cooling; Riyadh Season starts late in the month"],
            ["November", "~27 °C / 15 °C", "Comfortable; Riyadh Season in full swing"],
            ["December", "~22 °C / 10 °C", "Cool and sunny; busy with Riyadh Season and winter holidays"],
          ],
          caption: "Riyadh average temperatures by month",
          note: "Rounded long-term averages. Riyadh gets only about 65 mm of rain a year, mostly between November and April.",
        },
      ],
    },
    {
      id: "seasons",
      heading: "Riyadh by season",
      toc: "By season",
      blocks: [
        {
          type: "cards",
          items: [
            { icon: "star", tag: "Best", title: "November to February", body: "Warm days and cool nights, outdoor dining, Diriyah evenings and desert trips. Riyadh Season adds concerts, sport and shows. Hotels are busiest and pricier." },
            { icon: "sun", tag: "Good", title: "March and April", body: "Warm and still pleasant mornings and evenings. Expect the occasional shower or dusty day; a good time for fewer crowds." },
            { icon: "info", tag: "Hot", title: "May to September", body: "Midday heat above 40 °C. Plan museums, malls and indoor attractions by day and go out after sunset. Lower hotel prices." },
            { icon: "calendar", tag: "Busy again", title: "October", body: "Heat eases through the month, and Riyadh Season opens late in October." },
          ],
        },
      ],
    },
    {
      id: "events",
      heading: "Riyadh Season, Ramadan and holidays",
      toc: "Events and holidays",
      blocks: [
        {
          type: "timeline",
          items: [
            { when: "5–6 February 2027", title: "The Saudi Cup", body: "One of the world's richest horse races, at King Abdulaziz Racecourse. See our [events guide](/blog/upcoming-events-in-saudi-arabia) for January to March." },
            { when: "22 February", title: "Founding Day", body: "A public holiday with celebrations across Riyadh, in Ramadan in 2027." },
            { when: "From about 8 February 2027", title: "Ramadan (expected)", body: "Daytime is quiet and most restaurants open at sunset; the city is lively late into the night. Dates depend on the moon sighting." },
            { when: "About 9–10 March 2027", title: "Eid al-Fitr (expected)", body: "A holiday of several days: family visits, events and busy roads." },
            { when: "Mid-May 2027", title: "Eid al-Adha (expected)", body: "Another public holiday; many residents travel, so flights and roads out of Riyadh are busy." },
            { when: "23 September", title: "Saudi National Day", body: "Fireworks, green flags and crowds; roads near the celebrations close in the evening." },
            { when: "From October", title: "Riyadh Season", body: "The city's big entertainment season: concerts, sport and family zones. The 2026 season opened on 21 October; dates for the 2027 season are announced by the organisers." },
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Dates to check",
          text: "Islamic holidays follow the moon and are confirmed only days ahead. The Riyadh Season programme is announced in stages. Check before you book flights.",
        },
        { type: "cta", heading: "A driver for your Riyadh dates", body: "Airport pickup, sightseeing days and event nights, with the driver waiting while you're inside. Price agreed on WhatsApp; no advance payment." },
      ],
    },
    {
      id: "pack",
      heading: "What to pack and wear",
      toc: "What to pack",
      blocks: [
        {
          type: "checklist",
          items: [
            "**Winter (Nov–Feb):** light layers for the day and a warm jacket for evenings and desert trips.",
            "**Summer (May–Sep):** loose, light, breathable clothes, sunglasses, a hat and sunscreen.",
            "**All year:** modest clothing that covers shoulders and knees, especially for heritage sites, souqs and government buildings.",
            "Comfortable shoes for Diriyah and the old souqs; the ground is uneven in places.",
            "A refillable water bottle; drink more than you think in the heat.",
          ],
        },
        {
          type: "tips",
          items: [
            { icon: "clock", text: "**Go out early or late.** Sunset to midnight is when Riyadh comes alive, all year." },
            { icon: "car", text: "**Short walks, air-conditioned rides.** In summer, a car door to door saves long hot walks to stations and car parks." },
            { icon: "ticket", text: "**Book Riyadh Season tickets early**, and plan how you'll get home: roads near venues close on event nights." },
          ],
        },
        { type: "p", text: "Planning the trip around the city? See [where to stay in Riyadh](/blog/where-to-stay-in-riyadh) and [getting around Riyadh](/blog/getting-around-riyadh)." },
      ],
    },
  ],
  faqs: [
    { q: "What is the best month to visit Riyadh?", a: "**December to February** for cool weather; **November** and **March** are also pleasant." },
    { q: "How hot is Riyadh in summer?", a: "Midday highs of about **43–44 °C** from June to August." },
    { q: "When is Riyadh Season?", a: "From **October**: the 2026 season opened on **21 October**; check the official site for the next one." },
    { q: "When is the Saudi Cup 2027?", a: "On **5–6 February 2027** at King Abdulaziz Racecourse, Riyadh." },
    { q: "Is it good to visit Riyadh in Ramadan?", a: "**Yes**, if you like late nights: days are quiet, evenings lively. Ramadan 2027 is expected from about **8 February**." },
    { q: "Does it rain in Riyadh?", a: "**Rarely**: about 65 mm a year, mostly between November and April." },
    { q: "What should I wear in Riyadh?", a: "**Modest, light clothes** covering shoulders and knees, plus a jacket for winter evenings." },
    { q: "Is Riyadh cold in winter?", a: "**Cool, not cold**: about 20 °C by day and 9–10 °C at night in January." },
  ],
  routes: [
    { href: "/riyadh-airport-taxi-service", title: "Riyadh Airport transfer", body: "Meet & greet at every terminal · 24/7", icon: "plane" },
    { href: "/car-with-driver-saudi-arabia", title: "Driver by the hour or day", body: "Sightseeing and event nights", icon: "clock" },
    { href: "/services/riyadh", title: "Car with driver in Riyadh", body: "KAFD, Olaya, Diriyah, Diplomatic Quarter", icon: "car" },
    { href: "/riyadh-to-bahrain-taxi-service", title: "Riyadh → Bahrain", body: "~470 km · 4.5–5.5 hrs · from 1,250 SAR", icon: "route" },
  ],
  related: ["/blog/where-to-stay-in-riyadh", "/blog/upcoming-events-in-saudi-arabia", "/blog/top-attractions-riyadh"],
  sourcesNote: "Climate: long-term averages for Riyadh (rounded). Riyadh Season 2026: General Entertainment Authority announcement. Saudi Cup 2027: [Jockey Club of Saudi Arabia](https://thesaudicup.com.sa/) season calendar. Ramadan and Eid 2027: astronomical estimates, confirmed by moon sighting. Check dates before you book.",
};

export default function Page() {
  return <TravelGuidePage data={data} />;
}
