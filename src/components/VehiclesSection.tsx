import Link from "@/components/IntentLink";
import FleetShowcase from "@/components/FleetShowcase";
import { HOME_SHOWCASE } from "@/lib/fleetShowcase";
import styles from "./VehiclesSection.module.css";

/**
 * Homepage "Choose Your Car with Driver" (EN and AR), Dec 2026: the owner's
 * own vehicle photos as informational cards (8 on the homepage, the rest on
 * /fleet), with filter pills, route/city tags, "Starting from" prices where
 * the route data has one, WhatsApp and "Select in form" (fills the hero
 * booking form). Data: src/lib/fleetShowcase.ts.
 */

const TEXT = {
  en: {
    h2: "Choose Your Car with Driver: Sedan, SUV or Van",
    intro: "Private car with an English & Arabic speaking driver, door to door, 24/7.",
    all: "See the full fleet",
    href: "/fleet",
  },
  ar: {
    h2: "اختر سيارتك مع سائق: سيدان أو دفع رباعي أو فان",
    intro: "سيارة خاصة مع سائق يتحدث العربية والإنجليزية، من الباب إلى الباب، على مدار الساعة.",
    all: "شاهد الأسطول كاملاً",
    href: "/ar/fleet",
  },
};

export default function VehiclesSection({ lang = "en" }: { lang?: "en" | "ar" }) {
  const t = TEXT[lang];
  return (
    <section className={styles.section} id="fleet" aria-labelledby="fleet-heading" data-cv="fleet">
      <div className="container">
        <div className="section-header centered">
          <h2 className="section-title" id="fleet-heading">{t.h2}</h2>
          <p className="section-subtitle">{t.intro}</p>
        </div>

        <FleetShowcase vehicles={HOME_SHOWCASE} lang={lang} variant="home" />

        <div className={styles.viewAll}>
          <Link href={t.href} className={styles.allLink}>
            {t.all} <span aria-hidden="true" className={styles.arrow}>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
