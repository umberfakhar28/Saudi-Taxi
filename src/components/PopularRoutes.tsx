import Link from "@/components/IntentLink";
import { ArrowRight } from "lucide-react";
import Tabs from "./Tabs";
import { POPULAR_ROUTE_TABS, POPULAR_ROUTE_TABS_AR } from "@/lib/popularRoutes";
import styles from "./PopularRoutes.module.css";

const TEXT = {
  en: {
    heading: "Most Popular Private Transfer Routes",
    intro: "Fixed-fare private taxis between Saudi cities and across the borders to Bahrain, Qatar, the UAE and Kuwait. Tap a route for fares, travel time and booking.",
    tabsLabel: "Route groups",
    quote: "Get a quote",
    all: "View all routes",
    allHref: "/routes",
  },
  ar: {
    heading: "أشهر رحلات النقل الخاص",
    intro: "تاكسي خاص بسعر ثابت بين المدن السعودية وعبر الحدود إلى البحرين وقطر والكويت. اختر الرحلة لمعرفة السعر ومدة الرحلة والحجز.",
    tabsLabel: "مجموعات الرحلات",
    quote: "اطلب عرض سعر",
    all: "كل رحلات عبور الحدود",
    allHref: "/ar/border-crossing",
  },
};

/**
 * Homepage "Most Popular Private Transfer Routes" (redesign 30 Nov 2026).
 * Filter tabs over route cards; every tab's cards are in the HTML (Tabs
 * hides the inactive panels), so all the links stay crawlable. Cards come
 * from lib/popularRoutes, which reads names, times, distances and fares from
 * the route pages' own data.
 *
 * Layout: 4 per row on desktop, 2 on tablets, a sideways swipe row on
 * phones. Clicks are tracked as route_card_click (data-route-card, see
 * WhatsAppTracking).
 *
 * The icons repeated on every card (placeholder, clock, arrow) are drawn in
 * CSS (mask images), not inline SVG: 33 cards x 3 icons would otherwise add
 * about 100 SVGs to the page and to what React has to hydrate.
 */
export default function PopularRoutes({ locale = "en" }: { locale?: "en" | "ar" }) {
  const t = TEXT[locale];
  const tabs = locale === "ar" ? POPULAR_ROUTE_TABS_AR : POPULAR_ROUTE_TABS;

  return (
    <section className={styles.section} aria-labelledby="popular-routes-heading">
      <div className="container">
        <div className={styles.header}>
          <div>
            <h2 id="popular-routes-heading" className={styles.heading}>{t.heading}</h2>
            <p className={styles.intro}>{t.intro}</p>
          </div>
          <Link href={t.allHref} className={styles.allLink}>
            {t.all} <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className={styles.flip} />
          </Link>
        </div>

        <Tabs
          idBase={`popular-routes-${locale}`}
          label={t.tabsLabel}
          tabs={tabs.map(({ id, label }) => ({ id, label }))}
          classes={{ root: styles.tabs, list: styles.tabList, tab: styles.tab, panel: styles.panel }}
        >
          {tabs.map((tab) => (
            <ul key={tab.id} className={styles.grid} data-route-list={tab.id}>
              {tab.cards.map((c) => (
                <li key={c.slug} className={styles.item}>
                  <Link href={c.href} className={styles.card} data-route-card={c.name}>
                    <span className={styles.media}>
                      {c.image ? (
                        // Pre-sized WebP (800 and 400 wide), not next/image: no
                        // per-request resizing. Below the fold, so lazy.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={c.image}
                          srcSet={`${c.image.replace(/\.webp$/, "-400.webp")} 400w, ${c.image} 800w`}
                          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 25vw"
                          width={800}
                          height={600}
                          alt={c.alt}
                          loading="lazy"
                          decoding="async"
                          className={styles.img}
                        />
                      ) : (
                        <span className={styles.placeholder} aria-hidden="true" />
                      )}
                    </span>
                    <span className={styles.body}>
                      <span className={styles.name}>{c.name}</span>
                      <span className={styles.meta}>{c.meta}</span>
                      <span className={styles.footer}>
                        <span className={c.price ? styles.price : styles.quote}>{c.price ?? t.quote}</span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
