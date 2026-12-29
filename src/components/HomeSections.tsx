import Link from "@/components/IntentLink";
import {
  ArrowRight, BadgeCheck, CarFront, ClipboardList, Landmark, MapPinned, Plane,
} from "lucide-react";
import { WhatsAppIcon } from "./Icons";
import { waLink } from "@/lib/contact";
import styles from "./HomeSections.module.css";

/*
  Homepage sections added in the 30 Nov 2026 redesign, EN and AR:
  - CrossBorderSection: one card per GCC country, its border crossing and
    its main route pages (replaces the old paragraph + photo + chip row).
  - AirportUmrahSection: two link panels, airports and Umrah (EN only: the
    linked pages have no Arabic versions yet).
  - BookingSteps: "Book a Car with Driver in 3 Easy Steps", with the one
    closing Book online / WhatsApp pair (replaces "Ready to Book Your Ride?").
  Border names are the ones the route pages use; every link is a live page.
*/

type Locale = "en" | "ar";
const ICON = { size: 20, strokeWidth: 2, "aria-hidden": true } as const;

const arrow = <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className={styles.flip} />;

/* ── Cross-border ────────────────────────────────────────────────────── */

const COUNTRIES: Record<Locale, {
  name: string;
  crossing: string;
  hub: { href: string; label: string };
  links: { href: string; label: string }[];
}[]> = {
  en: [
    {
      name: "Bahrain",
      crossing: "King Fahd Causeway",
      hub: { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia to Bahrain taxi" },
      links: [
        { href: "/riyadh-to-bahrain-taxi-service", label: "Riyadh to Bahrain taxi" },
        { href: "/dammam-to-bahrain-taxi-service", label: "Dammam to Bahrain taxi" },
        { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain to Dammam taxi" },
      ],
    },
    {
      name: "Qatar",
      crossing: "Salwa / Abu Samra border",
      hub: { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia to Qatar taxi" },
      links: [
        { href: "/riyadh-to-qatar-taxi-service", label: "Riyadh to Doha taxi" },
        { href: "/dammam-airport-to-qatar-taxi-service", label: "Dammam Airport to Qatar taxi" },
        { href: "/qatar-to-riyadh-taxi-service", label: "Doha to Riyadh taxi" },
      ],
    },
    {
      name: "UAE",
      crossing: "Al Batha / Ghuwaifat border",
      hub: { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE taxi" },
      links: [
        { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai taxi" },
        { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam to Abu Dhabi taxi" },
        { href: "/dammam-to-dubai-taxi-service", label: "Dammam to Dubai taxi" },
      ],
    },
    {
      name: "Kuwait",
      crossing: "Al Khafji / Al Nuwaiseeb border",
      hub: { href: "/guides/saudi-arabia-to-kuwait-by-road", label: "Saudi Arabia to Kuwait by road" },
      links: [
        { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait taxi" },
        { href: "/kuwait-to-riyadh-taxi-service", label: "Kuwait to Riyadh taxi" },
        { href: "/khafji-to-kuwait-taxi-service", label: "Khafji to Kuwait taxi" },
      ],
    },
  ],
  ar: [
    {
      name: "البحرين",
      crossing: "جسر الملك فهد",
      hub: { href: "/ar/border-crossing", label: "كل رحلات عبور الحدود" },
      links: [
        { href: "/ar/riyadh-to-bahrain-taxi-service", label: "الرياض إلى البحرين" },
        { href: "/ar/dammam-to-bahrain-taxi-service", label: "الدمام إلى البحرين" },
        { href: "/ar/bahrain-to-dammam-taxi-service", label: "البحرين إلى الدمام" },
      ],
    },
    {
      name: "قطر",
      crossing: "منفذ سلوى / أبو سمرة",
      hub: { href: "/ar/border-crossing", label: "كل رحلات عبور الحدود" },
      links: [
        { href: "/ar/riyadh-to-qatar-taxi-service", label: "الرياض إلى الدوحة" },
        { href: "/ar/qatar-to-riyadh-taxi-service", label: "الدوحة إلى الرياض" },
        { href: "/ar/dammam-airport-to-qatar-taxi-service", label: "مطار الدمام إلى قطر" },
      ],
    },
    {
      name: "الإمارات",
      crossing: "منفذ البطحاء / الغويفات",
      hub: { href: "/ar/border-crossing", label: "كل رحلات عبور الحدود" },
      links: [
        { href: "/riyadh-to-dubai-taxi-service", label: "الرياض إلى دبي (بالإنجليزية)" },
        { href: "/ar/riyadh-to-abu-dhabi-taxi-service", label: "الرياض إلى أبوظبي" },
        { href: "/ar/dammam-to-abu-dhabi-taxi-service", label: "الدمام إلى أبوظبي" },
      ],
    },
    {
      name: "الكويت",
      crossing: "منفذ الخفجي / النويصيب",
      hub: { href: "/ar/border-crossing", label: "كل رحلات عبور الحدود" },
      links: [
        { href: "/ar/riyadh-to-kuwait-taxi-service", label: "الرياض إلى الكويت" },
      ],
    },
  ],
};

const CROSS_TEXT = {
  en: {
    heading: "Cross-Border Taxi to Bahrain, Qatar, UAE & Kuwait",
    intro: "One private car and one licensed driver from any Saudi city, across the border, to your door.",
  },
  ar: {
    heading: "تاكسي عبر الحدود إلى البحرين وقطر والإمارات والكويت",
    intro: "سيارة خاصة واحدة وسائق مرخّص من أي مدينة سعودية، عبر الحدود، حتى باب وجهتك.",
  },
};

export function CrossBorderSection({ locale = "en" }: { locale?: Locale }) {
  const t = CROSS_TEXT[locale];
  return (
    <section className={`${styles.section} ${styles.ivory}`} aria-labelledby={`cross-border-${locale}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 id={`cross-border-${locale}`} className={styles.heading}>{t.heading}</h2>
          <p className={styles.intro}>{t.intro}</p>
        </div>
        <ul className={styles.countryGrid}>
          {COUNTRIES[locale].map((c) => (
            <li key={c.name} className={styles.countryCard}>
              <div className={styles.countryHead}>
                <span className={styles.iconBadge}><MapPinned {...ICON} /></span>
                <div>
                  <h3 className={styles.countryName}>{c.name}</h3>
                  <p className={styles.crossing}>{c.crossing}</p>
                </div>
              </div>
              <ul className={styles.linkList}>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.listLink}>{l.label}</Link>
                  </li>
                ))}
              </ul>
              <Link href={c.hub.href} className={styles.hubLink}>{c.hub.label} {arrow}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Airports + Umrah (English) ──────────────────────────────────────── */

const PANELS = [
  {
    id: "airport-taxi",
    icon: <Plane {...ICON} />,
    heading: "Airport Taxi Service in Riyadh, Jeddah & Dammam",
    intro: "Meet and greet in arrivals, flight tracking and a fixed fare to your hotel or the next city.",
    links: [
      { href: "/riyadh-airport-taxi-service", label: "Riyadh Airport taxi (KKIA)" },
      { href: "/jeddah-airport-taxi-service", label: "Jeddah Airport taxi (KAIA)" },
      { href: "/dammam-airport-taxi-service", label: "Dammam Airport taxi (DMM)" },
      { href: "/madina-airport-taxi-service", label: "Madinah Airport taxi" },
    ],
    more: { href: "/airport-transfers", label: "All airport transfers" },
  },
  {
    id: "umrah-taxi",
    icon: <Landmark {...ICON} />,
    heading: "Umrah Taxi & Ziyarat Transport",
    intro: "Private cars between Jeddah, Makkah and Madinah, with drivers who know pilgrim travel.",
    links: [
      { href: "/jeddah-to-makkah-taxi-service", label: "Jeddah to Makkah taxi" },
      { href: "/makkah-to-madinah-taxi-service", label: "Makkah to Madinah taxi" },
      { href: "/ziyarat-services-in-saudi-arabia", label: "Ziyarat tours" },
      { href: "/umrah-transport-package", label: "Umrah transport package" },
    ],
    more: { href: "/umrah-taxi-services", label: "All Umrah taxi services" },
  },
];

export function AirportUmrahSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.panelGrid}>
          {PANELS.map((p) => (
            <div key={p.id} className={styles.panel}>
              <span className={styles.iconBadge}>{p.icon}</span>
              <h2 id={p.id} className={styles.panelHeading}>{p.heading}</h2>
              <p className={styles.panelIntro}>{p.intro}</p>
              <ul className={styles.chipList}>
                {p.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.chip}>{l.label}</Link>
                  </li>
                ))}
              </ul>
              <Link href={p.more.href} className={styles.hubLink}>{p.more.label} {arrow}</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 3 steps + the closing CTA pair ──────────────────────────────────── */

const STEPS_TEXT = {
  en: {
    heading: "Book a Car with Driver in 3 Easy Steps",
    steps: [
      { icon: <ClipboardList {...ICON} />, title: "Tell us your trip", body: "Pickup, drop-off, date and passengers, in the form above or on WhatsApp." },
      { icon: <BadgeCheck {...ICON} />, title: "Get your fixed price", body: "We confirm the fare and the car before you travel: no meter, no surge." },
      { icon: <CarFront {...ICON} />, title: "Meet your driver", body: "A licensed driver picks you up on time and takes you door to door." },
    ],
    book: "Book online",
    bookHref: "/book-online",
    wa: "Chat on WhatsApp",
    waMessage: "Hi, I'd like to book a ride.",
  },
  ar: {
    heading: "احجز سيارة مع سائق في 3 خطوات سهلة",
    steps: [
      { icon: <ClipboardList {...ICON} />, title: "أخبرنا عن رحلتك", body: "مكان الانطلاق والوصول والتاريخ وعدد الركاب، في النموذج أعلاه أو عبر واتساب." },
      { icon: <BadgeCheck {...ICON} />, title: "احصل على سعر ثابت", body: "نؤكد لك السعر والسيارة قبل الرحلة: بدون عدّاد وبدون زيادة في السعر." },
      { icon: <CarFront {...ICON} />, title: "قابل سائقك", body: "سائق مرخّص يستقبلك في الموعد ويوصلك من الباب إلى الباب." },
    ],
    book: "احجز أونلاين",
    bookHref: "/ar/book-online",
    wa: "تواصل عبر واتساب",
    waMessage: "مرحباً، أريد حجز رحلة.",
  },
};

export function BookingSteps({ locale = "en" }: { locale?: Locale }) {
  const t = STEPS_TEXT[locale];
  return (
    <section className={`${styles.section} ${styles.navy}`} aria-labelledby={`booking-steps-${locale}`}>
      <div className="container">
        <div className={`${styles.header} ${styles.centered}`}>
          <h2 id={`booking-steps-${locale}`} className={`${styles.heading} ${styles.onDark}`}>{t.heading}</h2>
        </div>
        <ol className={styles.steps}>
          {t.steps.map((s, i) => (
            <li key={s.title} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">{i + 1}</span>
              <span className={styles.stepIcon}>{s.icon}</span>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepBody}>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className={styles.ctaRow}>
          <Link href={t.bookHref} className="btn btn-primary btn-lg" data-wa-cta="final-cta">{t.book}</Link>
          <a
            href={waLink(t.waMessage)}
            data-wa-cta="final-cta"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waLink}
          >
            <WhatsAppIcon size={18} /> {t.wa}
          </a>
        </div>
      </div>
    </section>
  );
}
