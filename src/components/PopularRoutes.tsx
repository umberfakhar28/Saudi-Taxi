import Link from "@/components/IntentLink";
import { ArrowRight } from "lucide-react";
import Tabs from "./Tabs";
import { POPULAR_ROUTE_TABS, POPULAR_ROUTE_TABS_AR } from "@/lib/popularRoutes";
import { waLink } from "@/lib/contact";
import styles from "./PopularRoutes.module.css";

const TEXT = {
  en: {
    heading: "Most Popular Private Transfer Routes",
    intro: "Fixed-fare private taxis between Saudi cities and across the borders to Bahrain, Qatar, the UAE and Kuwait. Tap a route for fares, travel time and booking.",
    tabsLabel: "Route groups",
    book: "Book on WhatsApp",
    quote: "Get a quote on WhatsApp",
    all: "View all routes",
    allHref: "/routes",
  },
  ar: {
    heading: "أشهر رحلات النقل الخاص",
    intro: "تاكسي خاص بسعر ثابت بين المدن السعودية وعبر الحدود إلى البحرين وقطر والكويت. اختر الرحلة لمعرفة السعر ومدة الرحلة والحجز.",
    tabsLabel: "مجموعات الرحلات",
    book: "احجز عبر واتساب",
    quote: "اطلب السعر عبر واتساب",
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
 * Card foot (Dec 2026): the fare as plain text, then a WhatsApp button —
 * "Book on WhatsApp" with a booking message when the card has a fare, "Get
 * a quote on WhatsApp" with the route's distance and time when it has none.
 * The button is a sibling of the card link, never nested in it. Its clicks
 * are whatsapp_click with button_location "route_card" and the route.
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
            {t.all} <ArrowRight size={17} strokeWidth={2.25} aria-hidden="true" className={styles.allArrow} />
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
                        // Pre-sized WebP (400, 600 and 800 wide), not next/image:
                        // no per-request resizing. Below the fold, so lazy. The
                        // 600 copy is for phones (a ~300px card at 1.75–2x).
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={c.image}
                          srcSet={`${c.image.replace(/\.webp$/, "-400.webp")} 400w, ${c.image.replace(/\.webp$/, "-600.webp")} 600w, ${c.image} 800w`}
                          sizes="(max-width: 640px) 76vw, (max-width: 1024px) 45vw, 25vw"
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
                    </span>
                  </Link>
                  <div className={styles.footer}>
                    {c.price && <span className={styles.price}>{c.price}</span>}
                    <a
                      href={waLink(c.waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.wa}
                      data-wa-cta="route-card"
                      data-route={c.gaRoute}
                      aria-label={`${c.price ? t.book : t.quote}: ${c.name}`}
                    >
                      {c.price ? t.book : t.quote}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </Tabs>

        {/* Phones: the same link again as a full-width button under the cards. */}
        <Link href={t.allHref} className={styles.allLinkBottom}>
          {t.all} <ArrowRight size={17} strokeWidth={2.25} aria-hidden="true" className={styles.allArrow} />
        </Link>
      </div>
    </section>
  );
}
