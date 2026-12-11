import Link from "@/components/IntentLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import FleetShowcase, { FleetGalleryGrid } from "@/components/FleetShowcase";
import { WhatsAppIcon } from "@/components/Icons";
import { generatePageMetadata, SITE_CONFIG } from "@/lib/seo";
import { jsonLd } from "@/lib/jsonld";
import { waLink } from "@/lib/contact";
import { FLEET_VEHICLES } from "@/lib/fleetVehicles";
import { SHOWCASE, byCategory, galleryImages } from "@/lib/fleetShowcase";
import s from "./fleet.module.css";

/**
 * Arabic fleet page (Dec 2026), the twin of /fleet: the same vehicle cards
 * from the owner's photos (Arabic alt texts), the models we book on
 * request, and the fleet gallery. hreflang pairs it with /fleet.
 */

export const metadata = generatePageMetadata({
  title: "أسطولنا: سيارات سيدان ودفع رباعي وفانات مع سائق في السعودية",
  brandSuffix: false,
  description: "صور حقيقية لسياراتنا مع سائق: سيدان وسيارات عائلية وجي إم سي يوكون وتاهو وفانات وحافلات صغيرة، مع عدد المقاعد والمسارات والأسعار الابتدائية.",
  path: "/ar/fleet",
  hreflangPath: "/fleet",
  ogImage: "/og/fleet.webp",
  ogImageAlt: "سيارة شيفروليه سوبربان سوداء من أسطول جلف تريب، سيارة دفع رباعي خاصة مع سائق",
});

/** Arabic names of the models booked on request (no photo yet). */
const AR_NAMES: Record<string, string> = {
  "ford-taurus": "فورد تورس",
  "mercedes-s-class": "مرسيدس الفئة S",
  "bmw-7-series": "بي إم دبليو الفئة السابعة",
  "genesis-g90": "جينيسيس G90",
  "cadillac-escalade-esv": "كاديلاك إسكاليد ESV",
  "mercedes-v-class": "مرسيدس الفئة V",
  "hyundai-starex": "هيونداي ستاركس",
  "toyota-hiace": "تويوتا هايس",
  "mercedes-sprinter": "مرسيدس سبرينتر",
  "toyota-coaster-18-seater": "تويوتا كوستر (18 مقعداً)",
};

const ROUTES = [
  { href: "/ar/riyadh-to-qatar-taxi-service", label: "الرياض إلى الدوحة" },
  { href: "/ar/qatar-to-riyadh-taxi-service", label: "الدوحة إلى الرياض" },
  { href: "/ar/riyadh-to-kuwait-taxi-service", label: "الرياض إلى الكويت" },
  { href: "/ar/riyadh-to-bahrain-taxi-service", label: "الرياض إلى البحرين" },
  { href: "/ar/dammam-to-bahrain-taxi-service", label: "الدمام إلى البحرين" },
];

export default function ArabicFleetPage() {
  const showcaseSlugs = new Set(SHOWCASE.map((v) => v.slug));
  const onRequest = FLEET_VEHICLES.filter((v) => !showcaseSlugs.has(v.slug) && AR_NAMES[v.slug]);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "أسطول جلف تريب",
    itemListElement: byCategory(SHOWCASE).map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: v.name.ar,
      url: `${SITE_CONFIG.baseUrl}/ar/fleet#vehicle-${v.slug}`,
      image: `${SITE_CONFIG.baseUrl}${v.images[0].src}`,
    })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(itemList) }} />

      <section className={s.hero}>
        <div className="container">
          <Breadcrumbs lang="ar" className={s.crumbs} listClassName="" crumbs={[{ name: "الرئيسية", path: "/ar" }, { name: "أسطولنا", path: "/ar/fleet" }]} />
          <h1 className={s.title}>أسطولنا: سيارات سيدان ودفع رباعي وفانات <em>مع سائق في السعودية</em></h1>
          <p className={s.sub}>
            صور حقيقية للسيارات التي يقودها سائقونا: سيدان، وسيارات عائلية، وسيارات دفع رباعي كبيرة، وفانات وحافلات
            صغيرة، مع المسارات التي تعمل عليها وسعر ابتدائي حيث ننشره.
          </p>
          <div className={s.ctas}>
            <a href={waLink("مرحباً، أريد الاستفسار عن سياراتكم مع سائق")} data-wa-cta="hero" target="_blank" rel="noopener noreferrer" className={s.wa}>
              <WhatsAppIcon size={18} /> احجز عبر واتساب
            </a>
            <Link href="/ar/book-online" className={s.ghost}>احجز أونلاين</Link>
          </div>
        </div>
      </section>

      <section className={s.section} id="vehicles">
        <div className="container">
          <div className={s.header}>
            <h2 className={s.h2}>اختر سيارتك مع سائق حسب النوع</h2>
            <p className={s.intro}>
              كل سيارة مع سائق مرخّص ومخصصة لمجموعتك وحدها. اضغط على الصورة لعرضها بحجم أكبر؛ وتبيّن الوسوم
              المسارات والمدن التي تعمل عليها كل سيارة.
            </p>
          </div>

          <FleetShowcase vehicles={SHOWCASE} lang="ar" variant="full" />

          <div className={s.onRequest}>
            <h3 className={s.onRequestTitle}>سيارات أخرى عند الطلب</h3>
            <p className={s.text}>نحجز أيضاً هذه الطرازات لرحلات كبار الضيوف والشركات والمجموعات: راسلنا بالتاريخ وسنؤكد لك السيارة.</p>
            <ul className={s.onRequestList}>
              {onRequest.map((v) => (
                <li key={v.slug}>
                  <span className={s.onRequestName}>{AR_NAMES[v.slug]}</span>
                  <span className={s.onRequestMeta}>حتى {v.passengers} ركاب</span>
                  <Link href={`/ar/book-online?vehicle=${v.slug}&vehicleName=${encodeURIComponent(v.name)}`} className={s.onRequestLink}>
                    احجز<span className="sr-only"> {AR_NAMES[v.slug]}</span> ←
                  </Link>
                </li>
              ))}
            </ul>
            <p className={s.text}>
              مسارات شائعة:{" "}
              {ROUTES.map((r, i) => (
                <span key={r.href}>
                  <Link href={r.href}>{r.label}</Link>
                  {i < ROUTES.length - 1 ? "، " : "."}
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.ivory}`} id="gallery">
        <div className="container">
          <div className={s.header}>
            <h2 className={s.h2}>معرض الأسطول</h2>
            <p className={s.intro}>صور لسياراتنا قبل الرحلات. أرقام اللوحات مموّهة.</p>
          </div>
          <FleetGalleryGrid images={galleryImages()} lang="ar" />
        </div>
      </section>

      <section className={s.cta}>
        <div className="container">
          <h2 className={s.ctaTitle}>لست متأكداً من السيارة المناسبة؟</h2>
          <p className={s.ctaText}>أخبرنا بعدد الركاب والحقائب والمسار، وسنقترح السيارة المناسبة ونؤكد السعر عبر واتساب.</p>
          <div className={s.ctas}>
            <a href={waLink("مرحباً، أحتاج مساعدة في اختيار السيارة المناسبة لرحلتي")} data-wa-cta="closing-cta" target="_blank" rel="noopener noreferrer" className={s.wa}>
              <WhatsAppIcon size={18} /> تواصل عبر واتساب
            </a>
            <Link href="/ar/book-online" className={s.ghost}>احجز أونلاين</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
