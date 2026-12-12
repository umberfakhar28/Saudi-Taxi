import Link from "@/components/IntentLink";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import { WhatsAppIcon } from "@/components/Icons";
import { blogPostingSchema, faqSchema, jsonLd } from "@/lib/jsonld";
import { waLink } from "@/lib/contact";
import { routeFare } from "@/lib/distanceFare";
import { SITE_CONFIG } from "@/lib/seo";
import s from "./KuwaitRoadGuide.module.css";

/*
 * /guides/saudi-arabia-to-kuwait-by-road — designed layout (Dec 2026).
 *
 * Same words, facts, H2 order, table rows and FAQs as the GuidePage version
 * it replaces; only the block types changed (stat tiles, cards, timeline,
 * accordion). Everything is server-rendered: the TOC and FAQ are <details>,
 * and the CTAs are tracked by the site-wide click listener (WhatsAppTracking)
 * through data-wa-cta (position) and data-cta (non-WhatsApp CTA links).
 *
 * FIGURES: the same as the route and distance pages. Riyadh: owner-confirmed
 * route and time (19 Nov 2026): ~648 km, ~7 h 40 min DRIVING, border extra.
 * Dammam and Khafji: map routing (OSRM), Nov 2026. Fares come from the route
 * data (routeFare); a route with no confirmed fare says "Quote on WhatsApp".
 */

const PATH = "/guides/saudi-arabia-to-kuwait-by-road";
export const KUWAIT_GUIDE = {
  path: PATH,
  h1: "Saudi Arabia to Kuwait by Road: Routes, Borders, Documents & Travel Time",
  lead: "Which road to take from Riyadh, Dammam or Khafji, how the Al Khafji–Al Nuwaiseeb border works, what each passenger needs to carry, and how long the trip really takes.",
  datePublished: "2026-11-19",
  /** The deploy date of the redesign; also the visible "Last reviewed". */
  dateModified: "2026-12-12",
  ogImage: "/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-og.jpg",
};

const RIYADH_FARE = routeFare("riyadh-to-kuwait-taxi-service");
const fareOr = (slug: string) => {
  const f = routeFare(slug);
  return f ? `From ${f.en}` : "Quote on WhatsApp";
};

/* ── Inline text: **bold** and [anchor](/path) ── */
const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]*)\)/g;
function rich(text: string): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(m[1] !== undefined ? <strong key={at}>{m[1]}</strong> : <Link key={at} href={m[3]}>{m[2]}</Link>);
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
const plain = (text: string) => text.replace(INLINE, (_, bold, anchor) => bold ?? anchor);
const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const WA = {
  hero: "Hi, I want a quote for a private car from Saudi Arabia to Kuwait",
  riyadh: "Hi, I want a quote for a private car from Riyadh to Kuwait",
  dammam: "Hi, I want a quote for a private car from Dammam to Kuwait",
  khafji: "Hi, I want a quote for a private car from Khafji to Kuwait",
  final: "Hi, I want to book a private car from Saudi Arabia to Kuwait",
};

/* ── Content (unchanged facts; paragraphs split for scanning) ── */

const QUICK_STATS = [
  { icon: "border", label: "Main crossing", value: "Al Khafji – Al Nuwaiseeb" },
  { icon: "route", label: "Distance from Riyadh", value: "~648 km by road" },
  { icon: "clock", label: "Border time", value: "Varies by day and hour" },
  { icon: "doc", label: "Documents", value: "Passport (6+ months) + visa if needed" },
] as const;

const QUICK_POINTS = [
  "Most road trips from Saudi Arabia to Kuwait cross at **Al Khafji** (Saudi side) / **Al Nuwaiseeb** (Kuwaiti side), on the Gulf coast.",
  "Riyadh to Kuwait City is about **648 km**, roughly **7 hours 40 minutes** of driving. Dammam is about 410 km (about 4.5 hours); Khafji about 125 km (about 1.5 hours).",
  "Border time comes on top and varies with the day and hour. Weekends and public holidays are the busiest.",
  "Each passenger needs a passport valid for 6+ months and a Kuwait visa or eVisa if their nationality requires one; GCC citizens usually cross on their national ID.",
];

const GLANCE = [
  { from: "Riyadh", href: "/distance/riyadh-to-kuwait", km: "~648 km", time: "~7 h 40 min", border: "Al Khafji / Al Nuwaiseeb" },
  { from: "Dammam", href: "/distance/dammam-to-kuwait", km: "~410 km", time: "~4.5 h", border: "Al Khafji / Al Nuwaiseeb" },
  { from: "Al Khafji", href: "/distance/khafji-to-kuwait", km: "~125 km", time: "~1.5 h", border: "Al Khafji / Al Nuwaiseeb" },
];

const ROUTES = [
  {
    id: "from-riyadh",
    heading: "From Riyadh to Kuwait by Road",
    eyebrow: "Route 1 · From the capital",
    stops: ["Riyadh", "Routes 65 · 550 · 95", "Al Khafji border", "Route 40", "Kuwait City"],
    km: "~648 km",
    drive: "~7 h 40 min driving",
    total: "Plan a full day with the border",
    paras: [
      "From Riyadh the road runs north-east to the Gulf coast on Routes 65, 550 and 95, crosses at Al Khafji / Al Nuwaiseeb, and finishes on Route 40 into Kuwait City.",
      "It is about 648 km and roughly 7 hours 40 minutes of driving, so with a rest stop and the border most travelers plan a full day. Leaving early is the best way to reach the border in daylight.",
      "If you would rather not drive, a [private taxi from Riyadh to Kuwait](/riyadh-to-kuwait-taxi-service) covers the whole trip door to door in one car, starting from 3,000 SAR per vehicle.",
    ],
    note: "Riyadh to Kuwait private taxi: one car, one driver, door to door.",
    route: "/riyadh-to-kuwait-taxi-service",
    routeLabel: "View Riyadh to Kuwait",
    fare: fareOr("riyadh-to-kuwait-taxi-service"),
    wa: WA.riyadh,
    ga: "Riyadh-Kuwait",
  },
  {
    id: "from-dammam",
    heading: "From Dammam and the Eastern Province",
    eyebrow: "Route 2 · The business corridor",
    stops: ["Dammam / Al Khobar", "Jubail", "Al Khafji border", "Kuwait City"],
    km: "~410 km",
    drive: "~4.5 h driving",
    total: "5 to 6 hours with the border",
    paras: [
      "From Dammam or Al Khobar the drive follows the coast highway north past Jubail to Al Khafji: about 410 km and around 4.5 hours of driving to Kuwait City, or 5 to 6 hours with the border.",
      "It is the most common business corridor between the two countries. See the [Dammam to Kuwait distance](/distance/dammam-to-kuwait) for more detail, or book a [Dammam to Kuwait taxi](/dammam-to-kuwait-taxi-service).",
    ],
    route: "/dammam-to-kuwait-taxi-service",
    routeLabel: "View Dammam to Kuwait",
    fare: fareOr("dammam-to-kuwait-taxi-service"),
    wa: WA.dammam,
    ga: "Dammam-Kuwait",
  },
  {
    id: "from-khafji",
    heading: "From Al Khafji: the Shortest Way In",
    eyebrow: "Route 3 · Last Saudi town",
    stops: ["Al Khafji", "Border (~15 km)", "Al Nuwaiseeb", "Kuwait City"],
    km: "~125 km",
    drive: "~1.5 h driving",
    total: "2 to 3 hours with the crossing",
    paras: [
      "Al Khafji is the last Saudi town before Kuwait. The border post is only about 15 km from the town centre, and Kuwait City is about 125 km away in total, around 1.5 hours of driving, or 2 to 3 hours with the crossing.",
      "Our [Khafji to Kuwait taxi](/khafji-to-kuwait-taxi-service) page explains the Al Nuwaiseeb crossing step by step.",
    ],
    route: "/khafji-to-kuwait-taxi-service",
    routeLabel: "Step-by-step crossing guide",
    fare: fareOr("khafji-to-kuwait-taxi-service"),
    wa: WA.khafji,
    ga: "Khafji-Kuwait",
  },
];

const DOCS = [
  { title: "Passport", body: "A passport valid for at least six months" },
  { title: "Visa", body: "A Kuwait visa or eVisa if your nationality needs one; some nationalities can get a visa on arrival" },
  { title: "GCC ID", body: "GCC citizens: the national ID card is usually enough" },
  { title: "Residency", body: "Saudi residents: a valid Iqama and an exit and re-entry visa to come back" },
  { title: "Address", body: "The address of your hotel or drop-off in Kuwait" },
];

const TIPS = [
  { icon: "clock", title: "Border delays", body: "Border time varies with the day and the hour; driving time is the predictable part." },
  { icon: "calendar", title: "Weekend and holiday peaks", body: "Weekends (Thursday and Friday evenings) and public holidays are the busiest." },
  { icon: "coffee", title: "Rest stop", body: "On a long trip from Riyadh, add a rest stop of 20 to 30 minutes." },
  { icon: "traffic", title: "City traffic", body: "Allow for traffic at both ends of the trip." },
  { icon: "sun", title: "Leave early", body: "An early start gives you daylight at the border and an arrival in Kuwait City before the evening rush." },
];

const COMPARE = {
  cols: [
    { key: "taxi", name: "Private taxi", recommended: true },
    { key: "self", name: "Self-drive" },
    { key: "flight", name: "Flight" },
  ],
  rows: [
    { label: "Door to door", cells: ["Yes", "Yes", "No"] },
    {
      label: "What to know",
      cells: [
        "One car and driver for the whole trip; the driver handles the vehicle side of the border",
        "You buy Kuwaiti vehicle insurance at the border; a rental car needs the rental company's permission to leave Saudi Arabia",
        "Fastest in the air, plus airport time and a transfer at each end",
      ],
    },
  ],
};

const PRICES = [
  { from: "Riyadh → Kuwait", fare: RIYADH_FARE ? `From ${RIYADH_FARE.en}` : "Quote on WhatsApp", unit: RIYADH_FARE ? "per car, one way" : "pickup, drop-off, date and passengers", href: "/riyadh-to-kuwait-taxi-service#booking", label: "Book Riyadh to Kuwait", wa: WA.riyadh, featured: true },
  { from: "Dammam → Kuwait", fare: fareOr("dammam-to-kuwait-taxi-service"), unit: "pickup, drop-off, date and passengers", href: "/dammam-to-kuwait-taxi-service", label: "View Dammam to Kuwait", wa: WA.dammam },
  { from: "Khafji → Kuwait", fare: fareOr("khafji-to-kuwait-taxi-service"), unit: "pickup, drop-off, date and passengers", href: "/khafji-to-kuwait-taxi-service", label: "View Khafji to Kuwait", wa: WA.khafji },
];

const RELATED = [
  { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait Taxi", reason: "Private car door to door, starting from 3,000 SAR per car.", img: "/images/home/routes/riyadh-to-kuwait-route-400.webp", alt: "The desert highway from Riyadh to Kuwait at sunset" },
  { href: "/distance/riyadh-to-kuwait", label: "Riyadh to Kuwait Distance", reason: "648 km by road: route, time and border in detail.", img: "/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-768.webp", alt: "SUV on the desert highway toward Kuwait City" },
  { href: "/distance/dammam-to-kuwait", label: "Dammam to Kuwait Distance", reason: "410 km up the Gulf coast, in both directions.", img: "/images/home/routes/kuwait-to-riyadh-route-400.webp", alt: "Kuwait Towers seen from a private car" },
  { href: "/khafji-to-kuwait-taxi-service", label: "Khafji to Kuwait Taxi", reason: "The shortest way in, and the Al Nuwaiseeb crossing step by step.", img: "/images/home/routes/khafji-to-kuwait-route-400.webp", alt: "Private car approaching the Saudi–Kuwait land border" },
  { href: "/destinations/kuwait-city", label: "Chauffeur Service in Kuwait", reason: "Kuwait Airport pickups, hotels and city rides.", img: "/images/home/routes/kuwait-to-riyadh-route-400.webp", alt: "Kuwait City towers at dusk" },
  { href: "/border-crossing", label: "All Border Crossings", reason: "Every Saudi land border we drive across.", img: "/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing-768.webp", alt: "SUV at the Al Khafji–Al Nuwaiseeb border post" },
];

/* The visible FAQ text is the schema text (markup stripped). */
const FAQS = [
  { q: "Can you travel from Saudi Arabia to Kuwait by road?", a: "**Yes.** The main road crossing is **Al Khafji (Saudi) / Al Nuwaiseeb (Kuwait)** on the Gulf coast, **open 24 hours**. An inland crossing, Al Ruqi'i / Al Salmi, is near Hafar Al Batin." },
  { q: "How far is Saudi Arabia from Kuwait by road?", a: "It depends where you start: about **648 km from Riyadh**, about **410 km from Dammam** and about **125 km from Al Khafji**, to central Kuwait City." },
  { q: "How long does it take to drive from Riyadh to Kuwait?", a: "Roughly **7 hours 40 minutes of driving** for about 648 km, plus a rest stop and the border, which varies." },
  { q: "Which is the main Kuwait–Saudi border crossing?", a: "**Al Khafji** on the Saudi side and **Al Nuwaiseeb** on the Kuwaiti side, on the coast road (Route 95 in Saudi Arabia, Route 40 in Kuwait)." },
  { q: "What documents do I need to enter Kuwait by road?", a: "A **passport valid for six months** or more, and a **Kuwait visa or eVisa** if your nationality needs one. GCC citizens usually cross on their **national ID**. Check official sources before you travel." },
  { q: "Do I have to change cars at the border?", a: "**No.** In a private car or taxi you stay in the same vehicle through both posts; you only step out if officials ask you to." },
  { q: "How much is a taxi from Riyadh to Kuwait?", a: "A private taxi with Gulf Trip Service **starts from 3,000 SAR per car, one way**. Prices may vary depending on date and availability." },
];

const TOC = [
  { id: "at-a-glance", label: "At a glance" },
  { id: "land-crossings", label: "The two land crossings" },
  { id: "from-riyadh", label: "From Riyadh" },
  { id: "from-dammam", label: "From Dammam" },
  { id: "from-khafji", label: "From Al Khafji" },
  { id: "at-the-border", label: "At the border" },
  { id: "documents", label: "Documents" },
  { id: "trip-time", label: "Trip time and when to go" },
  { id: "taxi-drive-or-fly", label: "Taxi, self-drive or flight" },
  { id: "booking", label: "Booking a private taxi" },
  { id: "faq", label: "FAQ" },
];

/* ── Icons (inline, stroke) ── */
const ICONS: Record<string, string> = {
  border: "M4 21V8l8-5 8 5v13M9 21v-6h6v6M2 21h20",
  route: "M6 19a3 3 0 1 0 0-.01M18 5a3 3 0 1 0 0-.01M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5",
  coffee: "M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3",
  traffic: "M8 3h8v18H8zM12 7.5v.01M12 12v.01M12 16.5v.01",
  sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
  check: "M20 6 9 17l-5-5",
  steering: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 10h5.6M14.9 10h5.6M12 15v6",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16v-5M12 8v.01",
  arrow: "M5 12h14M13 6l6 6-6 6",
  wave: "M3 15c2.5-3 5-3 7.5 0s5 3 7.5 0 2.5-1.5 3-2M3 9c2.5-3 5-3 7.5 0s5 3 7.5 0",
  dunes: "M2 18c3-5 6-7 10-7s7 2 10 7M2 21h20",
};
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={ICONS[name]} />
    </svg>
  );
}

function WaButton({ msg, cta, children, className }: { msg: string; cta: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" data-wa-cta={cta} className={`${s.btn} ${s.btnWa} ${className ?? ""}`}>
      <WhatsAppIcon size={18} /> {children}
    </a>
  );
}

function Section({ id, eyebrow, heading, tint, children }: { id: string; eyebrow: string; heading: string; tint?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`${s.section} ${tint ? s.tint : ""}`}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 id={`${id}-h`} className={s.h2}>{heading}</h2>
      {children}
    </section>
  );
}

/** An image slot: a real photo when we have one, otherwise a styled panel
 *  that holds the place until the photo is made (alt text is the brief). */
function Figure({ src, srcSet, alt, caption, placeholder }: { src?: string; srcSet?: string; alt: string; caption: string; placeholder?: "dunes" }) {
  return (
    <figure className={s.figure}>
      {src ? (
        // Pre-sized WebP, not next/image: no per-request resizing.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} srcSet={srcSet} sizes="(max-width: 1023px) 100vw, 760px" width={768} height={432} alt={alt} loading="lazy" decoding="async" />
      ) : (
        <div className={s.placeholder} role="img" aria-label={alt}>
          <Icon name={placeholder ?? "dunes"} size={40} />
        </div>
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const minutesToRead = () => {
  const text = [
    KUWAIT_GUIDE.lead, ...QUICK_POINTS, ...ROUTES.flatMap((r) => r.paras), ...DOCS.map((d) => d.body),
    ...TIPS.map((t) => t.body), ...COMPARE.rows.flatMap((r) => r.cells), ...FAQS.flatMap((f) => [f.q, f.a]),
  ].join(" ") + " " + BODY_WORDS;
  return Math.max(1, Math.round(plain(text).split(/\s+/).length / 220));
};
/* Paragraph copy that sits inline in the JSX below, for the read time. */
const BODY_WORDS = "Kuwait shares a land border with Saudi Arabia's Eastern Province and northern desert. For most travelers the road trip means one long drive to the coast, one border with two posts, and a short final stretch into Kuwait City. There are two road crossings. The coastal one is Al Khafji on the Saudi side and Al Nuwaiseeb on the Kuwaiti side. You stop twice: at the Saudi exit post at Al Khafji, then at the Kuwaiti entry post at Al Nuwaiseeb. Entry rules depend on your nationality and residency, and they change. A private taxi suits families, groups, travelers with luggage and anyone who would rather not drive across a border. Send your pickup, drop-off, date and number of passengers, and the fare is confirmed before you travel.";

export default function KuwaitRoadGuide() {
  const url = `${SITE_CONFIG.baseUrl}${PATH}`;
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides" },
    { name: "Saudi Arabia to Kuwait by Road", path: PATH },
  ];
  const schemas = [
    {
      ...blogPostingSchema({ headline: KUWAIT_GUIDE.h1, description: KUWAIT_GUIDE.lead, url: PATH, datePublished: KUWAIT_GUIDE.datePublished, image: KUWAIT_GUIDE.ogImage }),
      "@type": "Article",
      dateModified: KUWAIT_GUIDE.dateModified,
      mainEntityOfPage: url,
    },
    faqSchema(FAQS.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];
  const minutes = minutesToRead();
  const share = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(KUWAIT_GUIDE.h1);
  const fareText = RIYADH_FARE ? `from ${RIYADH_FARE.en}` : "";

  const tocList = (
    <ol className={s.tocList}>
      {TOC.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>)}
    </ol>
  );

  return (
    <main data-page-template="guide" data-route="Saudi Arabia-Kuwait" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── 1. Hero ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Breadcrumbs crumbs={crumbs} className={s.crumbs} listClassName="" />
            <span className={s.pill}>Kuwait Travel Guide</span>
            <h1 className={s.h1}>{KUWAIT_GUIDE.h1}</h1>
            <p className={s.byline}>
              <span><Icon name="user" size={15} /> By the <Link href="/about-us">Gulf Trip Service team</Link></span>
              <span><Icon name="calendar" size={15} /> Published <time dateTime={KUWAIT_GUIDE.datePublished}>{longDate(KUWAIT_GUIDE.datePublished)}</time></span>
              <span><Icon name="check" size={15} /> Last reviewed <time dateTime={KUWAIT_GUIDE.dateModified}>{longDate(KUWAIT_GUIDE.dateModified)}</time></span>
              <span><Icon name="clock" size={15} /> {minutes} min read</span>
            </p>
            <p className={s.lead}>{KUWAIT_GUIDE.lead}</p>

            <div className={s.ctaBlock} data-wa-cta="guide-hero">
              <div className={s.ctaRow}>
                <Link href="/riyadh-to-kuwait-taxi-service#booking" className={`${s.btn} ${s.btnGold}`} data-cta="book-riyadh-kuwait">
                  Book Riyadh to Kuwait {fareText}
                </Link>
                <WaButton msg={WA.hero} cta="guide-hero">Get a quote on WhatsApp</WaButton>
              </div>
              <p className={s.ctaLinks}>
                <Link href="/dammam-to-kuwait-taxi-service" data-cta="dammam-kuwait">Dammam to Kuwait <span aria-hidden="true">→</span></Link>
                <Link href="/khafji-to-kuwait-taxi-service" data-cta="khafji-kuwait">Khafji to Kuwait <span aria-hidden="true">→</span></Link>
                <Link href="/kuwait-to-riyadh-taxi-service" data-cta="kuwait-riyadh">Kuwait to Riyadh <span aria-hidden="true">→</span></Link>
              </p>
              <ul className={s.chips}>
                <li><Icon name="check" size={15} /> Private car, door to door</li>
                <li><Icon name="check" size={15} /> Driver handles vehicle paperwork at the border</li>
                <li><Icon name="check" size={15} /> 24/7</li>
                <li><Icon name="check" size={15} /> English &amp; Arabic speaking drivers</li>
              </ul>
            </div>

            <div className={s.share}>
              <span>Share:</span>
              <ul>
                <li><a data-share href={`https://wa.me/?text=${shareTitle}%20${share}`} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp"><WhatsAppIcon size={15} /></a></li>
                <li><a data-share href={`https://twitter.com/intent/tweet?url=${share}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.4 8.5L23.3 22h-6.8l-5.3-6.9L5 22H1.9l7.9-9L1.4 2h7l4.8 6.3L18.9 2Zm-1.2 18h1.9L7.4 4H5.4l12.3 16Z" /></svg>
                </a></li>
                <li><a data-share href={`https://www.facebook.com/sharer/sharer.php?u=${share}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.4V2h-3.3C10.4 2 9.6 4.6 9.6 6.3v2.2H7.2V12h2.4v10H14V12h3l.4-3.5H14Z" /></svg>
                </a></li>
                <li><a data-share href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm6.5 0h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4V9.5Z" /></svg>
                </a></li>
                <li><a data-share href={`mailto:?subject=${shareTitle}&body=${share}`} aria-label="Share by email">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 5h18v14H3zM3 6l9 7 9-7" /></svg>
                </a></li>
              </ul>
            </div>
          </div>

          <figure className={s.heroFigure}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-1280.webp"
              srcSet="/images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-768.webp 768w, /images/routes/riyadh-to-kuwait/riyadh-to-kuwait-taxi-by-road-1280.webp 1280w"
              sizes="(max-width: 1023px) calc(100vw - 32px), 560px"
              width={1280}
              height={720}
              alt="Private taxi from Riyadh to Kuwait by road, SUV on desert highway toward Kuwait City"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      {/* ── 2. Quick answer ── */}
      <div className="container">
        <aside className={s.quick} aria-label="Quick answer">
          <p className={s.quickTitle}><Icon name="info" size={18} /> Quick answer</p>
          <ul className={s.stats}>
            {QUICK_STATS.map((st) => (
              <li key={st.label}>
                <span className={s.statIcon}><Icon name={st.icon} /></span>
                <span className={s.statLabel}>{st.label}</span>
                <span className={s.statValue}>{st.value}</span>
              </li>
            ))}
          </ul>
          <ul className={s.quickList}>
            {QUICK_POINTS.map((p, i) => <li key={i}><Icon name="check" size={16} /> <span>{rich(p)}</span></li>)}
          </ul>
        </aside>
      </div>

      <div className={`container ${s.layout}`}>
        <article className={s.article}>
          <details className={s.tocMobile}>
            <summary>On this page</summary>
            <nav aria-label="On this page (mobile)">{tocList}</nav>
          </details>

          <Section id="at-a-glance" eyebrow="At a glance" heading="Saudi Arabia to Kuwait by Road at a Glance">
            <p>Kuwait shares a land border with Saudi Arabia&apos;s Eastern Province and northern desert. For most travelers the road trip means one long drive to the coast, one border with two posts, and a short final stretch into Kuwait City.</p>
            <p>The figures below are road distances to central Kuwait City; driving times do not include the border. For the full breakdown from the capital, see the <Link href="/distance/riyadh-to-kuwait">Riyadh to Kuwait distance by road</Link>.</p>
            <div className={s.tableWrap}>
              <table className={s.glance}>
                <thead>
                  <tr><th scope="col">From</th><th scope="col">Distance to Kuwait City</th><th scope="col">Driving time</th><th scope="col">Border</th></tr>
                </thead>
                <tbody>
                  {GLANCE.map((r) => (
                    <tr key={r.from}>
                      <th scope="row"><Link href={r.href}>{r.from}</Link></th>
                      <td data-label="Distance to Kuwait City">{r.km}</td>
                      <td data-label="Driving time">{r.time}</td>
                      <td data-label="Border">{r.border}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="land-crossings" eyebrow="Border options" heading="The Two Land Crossings Between Saudi Arabia and Kuwait" tint>
            <p>There are two road crossings. The coastal one is Al Khafji on the Saudi side and Al Nuwaiseeb on the Kuwaiti side, on the Gulf road just north of the town of Al Khafji.</p>
            <p>It is open 24 hours, it is the natural crossing from Dammam, Jubail and Khafji, and it is the one most drivers use from Riyadh too, because the coastal road has more towns and services.</p>
            <p>The inland crossing is Al Ruqi&apos;i on the Saudi side and Al Salmi on the Kuwaiti side, near Hafar Al Batin in the north-east desert. It can suit a trip that starts in the north of Saudi Arabia, but from Riyadh it is the longer and emptier road.</p>
            <div className={s.compareCards}>
              <div className={`${s.crossCard} ${s.crossMain}`}>
                <span className={s.badge}>Recommended for Riyadh, Dammam &amp; Khafji</span>
                <h3><Icon name="wave" /> Coastal: Al Khafji – Al Nuwaiseeb</h3>
                <dl>
                  <div><dt>Road</dt><dd>Al Khafji (Saudi) / Al Nuwaiseeb (Kuwait), Route 95 into Route 40</dd></div>
                  <div><dt>Best for</dt><dd>Trips from Riyadh, Dammam, Jubail and Khafji</dd></div>
                  <div><dt>Hours</dt><dd>Open 24 hours</dd></div>
                  <div><dt>Typical traffic</dt><dd>The crossing most drivers use; more towns and services on the way</dd></div>
                </dl>
              </div>
              <div className={s.crossCard}>
                <span className={`${s.badge} ${s.badgeQuiet}`}>Recommended for trips from northern Saudi Arabia</span>
                <h3><Icon name="dunes" /> Inland: Al Ruqi&apos;i – Al Salmi</h3>
                <dl>
                  <div><dt>Road</dt><dd>Al Ruqi&apos;i (Saudi) / Al Salmi (Kuwait), near Hafar Al Batin</dd></div>
                  <div><dt>Best for</dt><dd>A trip that starts in the north of Saudi Arabia</dd></div>
                  <div><dt>From Riyadh</dt><dd>The longer road</dd></div>
                  <div><dt>Typical traffic</dt><dd>An emptier desert road with fewer services</dd></div>
                </dl>
              </div>
            </div>
            <p className={s.note}><Icon name="info" size={16} /> Both: one exit post and one entry post, passed in the same car.</p>
            <Figure src="/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing-768.webp" srcSet="/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing-768.webp 768w, /images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing.webp 1280w" alt="Private SUV approaching the Al Khafji–Al Nuwaiseeb border post on the Saudi–Kuwait coast road" caption="The coastal crossing: Al Khafji on the Saudi side, Al Nuwaiseeb on the Kuwaiti side." />
          </Section>

          <aside className={s.midCta} data-wa-cta="guide-mid" aria-label="Book a private car to Kuwait">
            <div>
              <p className={s.midTitle}>Skip the driving. Keep the same car through both posts.</p>
              <p className={s.midBody}>Private car from Riyadh to Kuwait City {fareText}, door to door.</p>
            </div>
            <div className={s.ctaRow}>
              <Link href="/riyadh-to-kuwait-taxi-service#booking" className={`${s.btn} ${s.btnGold}`} data-cta="book-riyadh-kuwait">Book Riyadh to Kuwait</Link>
              <WaButton msg={WA.hero} cta="guide-mid">WhatsApp us</WaButton>
            </div>
          </aside>

          {ROUTES.map((r, i) => (
            <Section key={r.id} id={r.id} eyebrow={r.eyebrow} heading={r.heading} tint={i === 1}>
              <div className={s.routeCard} data-wa-cta="guide-route-card" data-route={r.ga}>
                <ol className={s.stops} aria-label="Route">
                  {r.stops.map((st) => <li key={st}>{st}</li>)}
                </ol>
                <ul className={s.routeFacts}>
                  <li><Icon name="route" size={18} /> <span><strong>{r.km}</strong> to Kuwait City</span></li>
                  <li><Icon name="clock" size={18} /> <span><strong>{r.drive}</strong></span></li>
                  <li><Icon name="border" size={18} /> <span>{r.total}</span></li>
                </ul>
                {r.paras.map((p, j) => <p key={j}>{rich(p)}</p>)}
                <div className={s.routeFoot}>
                  <span className={s.routeFare}>{r.fare}</span>
                  <div className={s.ctaRow}>
                    <Link href={r.route} className={`${s.btn} ${s.btnNavy}`} data-cta={`route-${r.id}`}>{r.routeLabel} <Icon name="arrow" size={16} /></Link>
                    <WaButton msg={r.wa} cta="guide-route-card">WhatsApp</WaButton>
                  </div>
                </div>
                {r.note && <p className={s.routeNote}>{r.note}</p>}
              </div>
              {r.id === "from-riyadh" && (
                <Figure alt="Private car on the Route 95 desert highway between Riyadh and the Gulf coast at sunrise" caption="Routes 65, 550 and 95 take you from Riyadh to the coast." placeholder="dunes" />
              )}
            </Section>
          ))}

          <Section id="at-the-border" eyebrow="Step by step" heading="What Happens at the Border">
            <p>You stop twice: at the Saudi exit post at Al Khafji, then at the Kuwaiti entry post at Al Nuwaiseeb. In a private car or taxi you stay with the same vehicle throughout; nobody walks across.</p>
            <p>The two sides of the crossing are handled by different people, and it helps to know who does what.</p>
            <ol className={s.timeline}>
              <li><span className={s.step}>1</span><div><strong>Saudi exit post</strong><span>Al Khafji</span></div></li>
              <li><span className={s.step}>2</span><div><strong>Kuwaiti entry post</strong><span>Al Nuwaiseeb</span></div></li>
            </ol>
            <div className={s.roles}>
              <div>
                <h3><Icon name="steering" /> Your driver handles</h3>
                <ul>
                  <li>The vehicle&apos;s registration and papers</li>
                  <li>The Kuwaiti vehicle insurance and toll bought at the border</li>
                  <li>The right lanes at each post</li>
                </ul>
              </div>
              <div>
                <h3><Icon name="user" /> You handle</h3>
                <ul>
                  <li>Presenting your own passport or GCC ID</li>
                  <li>Answering immigration questions yourself</li>
                </ul>
              </div>
            </div>
            <p className={s.note}><Icon name="info" size={16} /> Everyone: keeping documents in the cabin, not packed in the boot.</p>
          </Section>

          <Section id="documents" eyebrow="Checklist" heading="Documents You Need to Enter Kuwait by Road" tint>
            <p>Entry rules depend on your nationality and residency, and they change, so confirm your own case with official sources before you travel. As a general guide, this is what travelers carry.</p>
            <ul className={s.docs}>
              {DOCS.map((d) => (
                <li key={d.title}><span className={s.docCheck}><Icon name="check" size={16} /></span><div><strong>{d.title}</strong><span>{d.body}</span></div></li>
              ))}
            </ul>
            <p className={s.callout}><Icon name="info" size={18} /> Rules change, check official sources before you travel.</p>
          </Section>

          <Section id="trip-time" eyebrow="Timing" heading="How Long the Trip Takes, and When to Go">
            <p>Driving time is the predictable part. Border time is not: it varies with the day and the hour.</p>
            <ul className={s.tips}>
              {TIPS.map((t) => (
                <li key={t.title}><span className={s.tipIcon}><Icon name={t.icon} /></span><div><strong>{t.title}</strong><span>{t.body}</span></div></li>
              ))}
            </ul>
            <Figure src="/destinations/kuwait-city-towers-skyline.webp" alt="Kuwait Towers and the Kuwait City skyline at dusk, seen across the water" caption="Leave early to reach Kuwait City before the evening rush." />
          </Section>

          <Section id="taxi-drive-or-fly" eyebrow="Compare" heading="Private Taxi, Self-Drive or Flight?" tint>
            <p>Flying between Riyadh and Kuwait City is quicker for one person with light luggage. By road, the choice is between driving yourself and a private car with a driver.</p>
            <div className={s.tableWrap}>
              <table className={s.compare}>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Option</span></th>
                    {COMPARE.cols.map((c) => (
                      <th key={c.key} scope="col" className={c.recommended ? s.rec : undefined}>
                        {c.recommended && <span className={s.recBadge}>Recommended</span>}
                        {c.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      {r.cells.map((c, i) => <td key={i} data-label={COMPARE.cols[i].name} className={COMPARE.cols[i].recommended ? s.rec : undefined}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          <Section id="booking" eyebrow="Prices" heading="Booking a Private Taxi to Kuwait">
            <p>A private taxi suits families, groups, travelers with luggage and anyone who would rather not drive across a border. Send your pickup, drop-off, date and number of passengers, and the fare is confirmed before you travel.</p>
            <ul className={s.prices} data-wa-cta="guide-price-card">
              {PRICES.map((p) => (
                <li key={p.from} className={p.featured ? s.priceFeatured : undefined}>
                  <span className={s.priceRoute}>{p.from}</span>
                  <span className={s.priceFare}>{p.fare}</span>
                  <span className={s.priceUnit}>{p.unit}</span>
                  <div className={s.priceBtns}>
                    <Link href={p.href} className={`${s.btn} ${p.featured ? s.btnGold : s.btnNavy}`} data-cta={`price-${p.href.split("#")[0].slice(1)}`}>{p.label}</Link>
                    <WaButton msg={p.wa} cta="guide-price-card">Quote on WhatsApp</WaButton>
                  </div>
                </li>
              ))}
            </ul>
            <p className={s.small}>Prices may vary depending on date and availability.</p>
            <p>Coming back the other way? Book a <Link href="/kuwait-to-riyadh-taxi-service">taxi from Kuwait to Riyadh</Link> or a <Link href="/kuwait-to-khafji-taxi-service">Kuwait to Khafji taxi</Link>, or see our <Link href="/destinations/kuwait-city">chauffeur service in Kuwait</Link> for airport and city rides once you arrive.</p>
            <p className={s.reviewed}>Last reviewed: {longDate(KUWAIT_GUIDE.dateModified)}</p>
          </Section>

          <section id="faq" aria-labelledby="faq-h" className={s.section}>
            <span className={s.eyebrow}>FAQ</span>
            <h2 id="faq-h" className={s.h2}>Frequently Asked Questions</h2>
            <div className={s.faqs}>
              {FAQS.map((f, i) => (
                <details key={f.q} className={s.faq} open={i === 0}>
                  <summary><h3>{f.q}</h3></summary>
                  <p>{rich(f.a)}</p>
                </details>
              ))}
            </div>
          </section>
        </article>

        <aside className={s.side}>
          <nav className={s.toc} aria-label="On this page">
            <p className={s.tocTitle}>On this page</p>
            {tocList}
          </nav>
          <div className={s.sideCta} data-wa-cta="guide-sidebar">
            <p className={s.sideTitle}>Private car to Kuwait</p>
            <p className={s.sideFare}>{RIYADH_FARE ? <>from <strong>{RIYADH_FARE.en}</strong> from Riyadh</> : "Quote on WhatsApp"}</p>
            <WaButton msg={WA.hero} cta="guide-sidebar" className={s.btnBlock}>WhatsApp</WaButton>
            <Link href="/riyadh-to-kuwait-taxi-service#booking" className={`${s.btn} ${s.btnGold} ${s.btnBlock}`} data-cta="book-riyadh-kuwait">Book</Link>
          </div>
        </aside>
      </div>

      {/* ── Continue planning ── */}
      <section className={s.related} aria-labelledby="related-h">
        <div className="container">
          <span className={s.eyebrow}>Related resources</span>
          <h2 id="related-h" className={s.h2}>Continue Planning Your Trip</h2>
          <ul className={s.relatedGrid}>
            {RELATED.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={s.relatedCard}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.img} alt={l.alt} width={400} height={300} loading="lazy" decoding="async" />
                  <span className={s.relatedBody}>
                    <span className={s.relatedTitle}>{l.label}</span>
                    <span className={s.relatedReason}>{l.reason}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} data-wa-cta="guide-final" aria-labelledby="final-h">
        <div className="container">
          <h2 id="final-h">Travelling to Kuwait by Road?</h2>
          <p>Share your pickup, drop-off, date and number of passengers. Your fare is confirmed before you travel.</p>
          <div className={s.ctaRow}>
            <WaButton msg={WA.final} cta="guide-final">Book on WhatsApp</WaButton>
            <Link href="/book-online" className={`${s.btn} ${s.btnGoldLine}`}>Book online</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
