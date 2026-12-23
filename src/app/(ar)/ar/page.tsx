import Link from "@/components/IntentLink";
import { generatePageMetadata } from "@/lib/seo";
import { faqSchema, breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { homeFaqsAr, faqForSchema } from "@/lib/homeFaqs";
import { LandmarkIcon, PlaneIcon, CarIcon, HotelIcon, CompassIcon, CheckCircleIcon, GlobeIcon } from "@/components/Icons";
import Hero from "@/components/Hero";
import PopularRoutes from "@/components/PopularRoutes";
import ReviewsSection from "@/components/ReviewsSection";
import FAQSection from "@/components/FAQSection";
import VehiclesSection from "@/components/VehiclesSection";
import GccRouteMap from "@/components/GccRouteMap";
import { BookingSteps, CrossBorderSection } from "@/components/HomeSections";
import styles from "../../(site)/page.module.css";
import ar from "./home.module.css";

export const metadata = generatePageMetadata({
  title: "تاكسي في السعودية | نقل العمرة والمطارات ودول الخليج",
  description: "تاكسي خاص وسيارة مع سائق في السعودية: المطارات، والرحلات بين المدن وعبر الحدود إلى البحرين وقطر والإمارات والكويت، ونقل العمرة. أسعار ثابتة والحجز بواتساب.",
  path: "/ar",
  hreflangPath: "/",
});

/*
  Arabic homepage (redesign 30 Nov 2026): the same layout as the English
  homepage, right to left — navy hero with the booking form, popular routes
  (Arabic pages only), cross-border cards, services, why us, stats, 3 steps
  and FAQ. Sections with no Arabic pages to link to (airports, Umrah) are
  English-only for now.
*/

const services = [
  { icon: <LandmarkIcon size={26} />, title: "تاكسي العمرة", desc: "مكة · المدينة · جدة — نقل مباشر بين الأماكن المقدسة." },
  { icon: <PlaneIcon size={26} />, title: "النقل من المطار", desc: "استقبال فوري من مطار جدة مع تتبع الرحلات ودون انتظار." },
  { icon: <CarIcon size={26} />, title: "جدة إلى مكة", desc: "أسرع طريقة للوصول إلى مكة من جدة، بسعر ثابت وسيارات فاخرة." },
  { icon: <HotelIcon size={26} />, title: "النقل من الفندق", desc: "نقل سلس من وإلى الفندق والحرم مع المساعدة في الأمتعة." },
  { icon: <CompassIcon size={26} />, title: "خدمات الزيارة", desc: "جولات مرشدة إلى المواقع التاريخية الإسلامية في مكة والمدينة." },
  { icon: <GlobeIcon size={26} />, title: "عبور الحدود", desc: "رحلات مباشرة إلى البحرين وقطر والإمارات والكويت عبر الجسر والمنافذ البرية." },
];

/* Matches the English homepage: only confirmed facts. */
const stats = [
  { number: "+10", label: "سنوات خبرة" },
  { number: "24/7", label: "متوفرون دائماً" },
  { number: "365", label: "يوماً في السنة" },
  { number: "4", label: "لغات نتحدثها" },
];

const whyUs = [
  "سيارة واحدة وسائق واحد من الباب إلى الباب، حتى عبر الحدود",
  "أسعار ثابتة معلنة مسبقاً — بدون رسوم مفاجئة",
  "سائقون يتحدثون العربية والإنجليزية والأردية",
  "تحديثات فورية عبر واتساب لكل حجز",
  "سيارات سيدان ودفع رباعي وحافلات صغيرة حديثة",
  "الدفع نقداً بعد الوصول أو تحويلاً بنكياً أو بالبطاقة (تُضاف رسوم ١٥٪ على الدفع بالبطاقة أو رابط الدفع)",
];

const homeSchemas = [
  faqSchema(faqForSchema(homeFaqsAr)),
  breadcrumbSchema([{ name: "الرئيسية", path: "/ar" }]),
];

export default function ArabicHome() {
  return (
    <main className={styles.homepage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeSchemas) }} />

      <Hero locale="ar" />

      <PopularRoutes locale="ar" />

      {/* آراء العملاء — Trustpilot reviews, text kept in English */}
      <ReviewsSection lang="ar" />

      <CrossBorderSection locale="ar" />

      {/* Services */}
      <section className={ar.section}>
        <div className="container">
          <div className={ar.header}>
            <h2 className={ar.heading}>خدمات التاكسي والسائق الخاص في السعودية</h2>
            <p className={ar.intro}>من الاستقبال في المطار إلى رحلات العمرة وعبور الحدود، مثل <Link href="/ar/dammam-to-bahrain-taxi-service" style={{ color: "var(--accent)", fontWeight: 600 }}>تاكسي الدمام إلى البحرين</Link> و<Link href="/ar/riyadh-to-kuwait-taxi-service" style={{ color: "var(--accent)", fontWeight: 600 }}>تاكسي الرياض إلى الكويت</Link>، بسعر ثابت وسائق مرخّص.</p>
          </div>
          <ul className={ar.serviceGrid}>
            {services.map((s) => (
              <li key={s.title} className={ar.serviceCard}>
                <span className={ar.iconBadge}>{s.icon}</span>
                <h3 className={ar.cardTitle}>{s.title}</h3>
                <p className={ar.cardText}>{s.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Fleet: the owner's vehicle photos (Dec 2026), as on the English homepage */}
      <VehiclesSection lang="ar" />

      {/* GCC route network map (Dec 2026), Arabic labels, map not mirrored */}
      <GccRouteMap lang="ar" />

      {/* Why choose us: tiles, not a plain list */}
      <section className={`${ar.section} ${ar.ivory}`}>
        <div className="container">
          <div className={ar.header}>
            <h2 className={ar.heading}>لماذا تختار خدمة السائق الخاص لدينا</h2>
          </div>
          <ul className={ar.whyGrid}>
            {whyUs.map((item) => (
              <li key={item} className={ar.whyTile}>
                <CheckCircleIcon size={20} className={ar.check} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stats */}
      <section className={ar.stats}>
        <div className="container">
          <ul className={ar.statGrid}>
            {stats.map((stat) => (
              <li key={stat.label}>
                <div className={ar.statNumber}>{stat.number}</div>
                <div className={ar.statLabel}>{stat.label}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BookingSteps locale="ar" />

      <FAQSection
        faqs={homeFaqsAr}
        title="الأسئلة الشائعة"
        subtitle="إجابات سريعة عن حجز تاكسي خاص أو سيارة مع سائق في السعودية."
      />
    </main>
  );
}
