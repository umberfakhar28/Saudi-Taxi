import Link from "@/components/IntentLink";
import { WhatsAppIcon } from "@/components/Icons";
import GccRouteMapController from "@/components/GccRouteMapController";
import { MAIN_LAND, OTHER_LAND, BORDERS } from "@/content/gcc-map-geo";
import {
  MAP_W, MAP_H, HUB, CITIES, CITIES_SERVED, COUNTRY_LABELS, CROSSINGS, MAP_LINES, PANEL_ROUTES,
} from "@/content/gcc-map";
import styles from "./GccRouteMap.module.css";

/**
 * Homepage "Private Car with Driver Across the GCC" (EN and AR), Dec 2026:
 * the approved route-network mockup. Server-rendered inline SVG (no map
 * library, no tiles, no API key) beside a route panel whose links, figures
 * and WhatsApp buttons are all in the HTML, so the section works and is
 * crawlable without JavaScript. GccRouteMapController only adds the route
 * tabs, pauses the animation off-screen and reports map_route_select.
 *
 * The map is not mirrored on /ar; its labels are translated.
 */

const COPY = {
  en: {
    eyebrow: "Our GCC route network",
    live: "Now expanding across the GCC",
    h2: "Private Car with Driver Across the GCC",
    intro: "From our Riyadh hub to Bahrain, Qatar, the UAE and Kuwait, plus Makkah and Madinah: one private car and one driver, door to door, across every border.",
    stats: [["5", "GCC countries"], ["5", "Border crossings"], [`${CITIES_SERVED}+`, "Cities served"], ["24/7", "Private transfers"]],
    mapLabel: "Map of our GCC routes from Riyadh to Bahrain, Qatar, the UAE, Kuwait, Makkah and Madinah, with the five border crossings. The same routes are listed beside the map.",
    hub: "OUR HUB",
    legend: ["Riyadh hub", "Main cities", "Border crossing", "Private car route", "Country border"],
    tabsLabel: "Show a route on the map",
    all: "All routes",
    hint: "Tap a route to see the border, journey time and fare.",
    selected: "Selected route",
    distance: "Distance",
    journey: "Journey time",
    via: "Border / via",
    fare: "Fare per car",
    book: "Book on WhatsApp",
    quote: "Get a quote on WhatsApp",
    details: "View route details",
    english: "",
    note: "Distances and times are approximate and depend on traffic and border queues. Prices may vary by date and availability.",
  },
  ar: {
    eyebrow: "شبكة مساراتنا في الخليج",
    live: "نتوسع في دول الخليج",
    h2: "سيارة خاصة مع سائق في جميع دول الخليج",
    intro: "من مركزنا في الرياض إلى البحرين وقطر والإمارات والكويت، وإلى مكة المكرمة والمدينة المنورة: سيارة خاصة واحدة وسائق واحد، من الباب إلى الباب، عبر كل المنافذ الحدودية.",
    stats: [["5", "دول خليجية"], ["5", "منافذ حدودية"], [`+${CITIES_SERVED}`, "مدينة نخدمها"], ["24/7", "رحلات خاصة"]],
    mapLabel: "خريطة مساراتنا في الخليج من الرياض إلى البحرين وقطر والإمارات والكويت ومكة المكرمة والمدينة المنورة، مع المنافذ الحدودية الخمسة. المسارات نفسها مذكورة بجانب الخريطة.",
    hub: "مركزنا",
    legend: ["مركز الرياض", "المدن الرئيسية", "منفذ حدودي", "مسار السيارة الخاصة", "حدود الدول"],
    tabsLabel: "اعرض مساراً على الخريطة",
    all: "كل المسارات",
    hint: "اضغط على أي مسار لمعرفة المنفذ ومدة الرحلة والسعر.",
    selected: "المسار المختار",
    distance: "المسافة",
    journey: "مدة الرحلة",
    via: "المنفذ / الطريق",
    fare: "السعر لكل سيارة",
    book: "احجز عبر واتساب",
    quote: "اطلب السعر عبر واتساب",
    details: "تفاصيل المسار",
    english: " (بالإنجليزية)",
    note: "المسافات والأوقات تقريبية وتعتمد على حركة المرور والانتظار عند الحدود. قد تختلف الأسعار حسب التاريخ والتوفر.",
  },
};

const GOLD = "#C49A5A";

/** In an rtl text run "start" is the right edge: swap so an Arabic label
 *  sits on the same side of its dot as the English one. */
const FLIP = { start: "end", middle: "middle", end: "start" } as const;
const NAVY = "#0B1A26";

/** Barrier glyph inside a 22×22 badge centred on 0,0. */
const BARRIER = "M-6,5V-5M6,5V-5M-6,-2H6";

export default function GccRouteMap({ lang = "en" }: { lang?: "en" | "ar" }) {
  const t = COPY[lang];
  const routes = PANEL_ROUTES[lang];
  const id = "gcc-routes";
  const label = (c: { en: string; ar: string }) => (lang === "ar" ? c.ar : c.en);

  return (
    <section className={styles.section} id={id} aria-labelledby={`${id}-heading`} data-cv="gcc">
      <div className="container">
        <div className={styles.head}>
          <div className={styles.headText}>
            <div className={styles.tags}>
              <span className={styles.eyebrow}>{t.eyebrow}</span>
              <span className={styles.live}><span className={styles.liveDot} aria-hidden="true" />{t.live}</span>
            </div>
            <h2 className={styles.title} id={`${id}-heading`}>{t.h2}</h2>
            <p className={styles.intro}>{t.intro}</p>
          </div>
          <ul className={styles.stats}>
            {t.stats.map(([n, l]) => (
              <li key={l} className={styles.stat}>
                <span className={styles.statNum} dir="ltr">{n}</span>
                <span className={styles.statLabel}>{l}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.body}>
          <div className={styles.mapCard}>
            <svg
              className={styles.map}
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              role="img"
              aria-label={t.mapLabel}
              direction={lang === "ar" ? "rtl" : "ltr"}
              data-mode="all"
            >
              <defs>
                <pattern id="gcc-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="#1D3A52" />
                </pattern>
                <g id="gcc-car">
                  <circle r="12" fill={NAVY} stroke={GOLD} strokeWidth="2" />
                  <path d="M-6,2L-4.5,-3H4.5L6,2V5H-6ZM-4,5V6.5M4,5V6.5" fill={GOLD} stroke={GOLD} strokeWidth="1" />
                </g>
              </defs>

              <rect width={MAP_W} height={MAP_H} fill="#0E2233" />
              <rect width={MAP_W} height={MAP_H} fill="url(#gcc-dots)" />
              <path d={OTHER_LAND} fill="#132B3F" />
              <path d={MAIN_LAND} fill="#1B3B55" stroke="#2C506E" strokeWidth="1.2" strokeLinejoin="round" />
              <path d={BORDERS} fill="none" stroke="#5E7286" strokeWidth="1.2" strokeDasharray="4 4" />

              {COUNTRY_LABELS.map((c) => (
                <text
                  key={c.en}
                  className={`${c.faded ? styles.countryFaded : styles.country}${c.small ? ` ${styles.countrySmall}` : ""}`}
                  x={c.at[0]} y={c.at[1]}
                  fontSize={c.size}
                  textAnchor="middle"
                >
                  {label(c)}
                </text>
              ))}

              {MAP_LINES.map((l) => (
                <g key={l.key} className={styles.route} data-r={l.id}>
                  <path id={`gcc-line-${l.key}`} className={styles.line} d={l.d} />
                  <path className={styles.flow} d={l.d} />
                </g>
              ))}

              {CROSSINGS.map((b) => {
                const [x, y] = b.at;
                const bx = x + b.dx;
                const by = y + b.dy;
                return (
                  <g key={b.id} className={styles.crossing} style={{ "--o": `${x}px ${y}px` } as React.CSSProperties}>
                    <title>{lang === "ar" ? `${b.ar}: منفذ حدودي` : `${b.en} border crossing`}</title>
                    {(b.dx || b.dy) ? <line x1={x} y1={y} x2={bx} y2={by} stroke={GOLD} strokeWidth="1.2" /> : null}
                    <circle cx={x} cy={y} r="2.2" fill={GOLD} />
                    <rect x={bx - 11} y={by - 11} width="22" height="22" rx="6" fill="#FFFFFF" stroke={GOLD} strokeWidth="1.5" />
                    <path d={BARRIER} transform={`translate(${bx} ${by})`} stroke={NAVY} strokeWidth="1.8" strokeLinecap="round" fill="none" />
                  </g>
                );
              })}

              {CITIES.map((c) => {
                const [x, y] = c.at;
                const main = c.tier === "main";
                const suffix = lang === "ar" ? c.arSuffix : c.enSuffix;
                return (
                  <g key={c.id} className={main ? styles.city : styles.city2} style={{ "--o": `${x}px ${y}px` } as React.CSSProperties}>
                    {main && <circle cx={x} cy={y} r={c.capital ? 11 : 10} fill={GOLD} opacity="0.18" />}
                    <circle cx={x} cy={y} r={main ? (c.capital ? 6 : 5) : 3.5} fill={GOLD} stroke={NAVY} strokeWidth="1.5" />
                    <text
                      className={main ? (c.capital ? styles.capital : styles.mainLabel) : styles.minorLabel}
                      x={x + c.dx} y={y + c.dy} textAnchor={lang === "ar" ? FLIP[c.anchor] : c.anchor}
                    >
                      {label(c)}
                      {suffix && <tspan className={styles.suffix}>{suffix}</tspan>}
                    </text>
                  </g>
                );
              })}

              {/* Moving cars (SMIL, paused off-screen by the controller) */}
              {MAP_LINES.map((l) => (
                <g key={l.key} className={styles.car} data-r={l.id}>
                  <animateMotion
                    dur={`${l.dur}s`} begin={`${l.begin}s`} repeatCount="indefinite"
                    keyPoints="0;1;1" keyTimes="0;0.84;1" calcMode="linear"
                  >
                    <mpath href={`#gcc-line-${l.key}`} />
                  </animateMotion>
                  <use href="#gcc-car" className={styles.carIcon} />
                </g>
              ))}
              {/* Reduced motion: the same cars, parked at their destinations */}
              {MAP_LINES.map((l) => (
                <g key={l.key} className={styles.parked} data-r={l.id} transform={`translate(${l.end[0] + 14} ${l.end[1] - 14})`}>
                  <use href="#gcc-car" className={styles.carIcon} />
                </g>
              ))}

              {/* Hub last, so cars leaving Riyadh pass under it */}
              <g className={styles.hub} style={{ "--o": `${HUB.at[0]}px ${HUB.at[1]}px` } as React.CSSProperties}>
                <circle className={styles.pulse} cx={HUB.at[0]} cy={HUB.at[1]} r="10" fill="none" stroke={GOLD} strokeWidth="2" />
                <circle cx={HUB.at[0]} cy={HUB.at[1]} r="11" fill={GOLD} stroke="#FFFFFF" strokeWidth="3" />
                <rect x={HUB.at[0] - 54} y={HUB.at[1] + 16} width="108" height="42" rx="10" fill={NAVY} stroke={GOLD} strokeWidth="1.2" />
                <text className={styles.hubName} x={HUB.at[0]} y={HUB.at[1] + 37} textAnchor="middle">{label(HUB)}</text>
                <text className={styles.hubTag} x={HUB.at[0]} y={HUB.at[1] + 51} textAnchor="middle">{t.hub}</text>
              </g>
            </svg>

            <ul className={styles.legend}>
              <li><span className={styles.lgHub} aria-hidden="true" />{t.legend[0]}</li>
              <li><span className={styles.lgCity} aria-hidden="true" />{t.legend[1]}</li>
              <li><span className={styles.lgBorder} aria-hidden="true" />{t.legend[2]}</li>
              <li><span className={styles.lgRoute} aria-hidden="true" />{t.legend[3]}</li>
              <li><span className={styles.lgLine} aria-hidden="true" />{t.legend[4]}</li>
            </ul>
          </div>

          <div className={styles.panel}>
            <div className={styles.tabs} role="group" aria-label={t.tabsLabel}>
              <button type="button" className={styles.tab} data-pick="all" aria-pressed="true" aria-controls={`${id}-panel`}>{t.all}</button>
              {routes.map((r) => (
                <button key={r.id} type="button" className={styles.tab} data-pick={r.id} data-ga={r.gaRoute} aria-pressed="false" aria-controls={`${id}-panel`}>
                  {r.tab}
                </button>
              ))}
            </div>

            <div id={`${id}-panel`} className={styles.panelBody}>
              <div className={styles.list} data-panel="all">
                <ul>
                  {routes.map((r) => (
                    <li key={r.id}>
                      <a
                        className={styles.row}
                        href={r.href}
                        hrefLang={r.hrefEnglish ? "en" : undefined}
                        data-pick={r.id}
                        data-ga={r.gaRoute}
                        aria-describedby={`${id}-hint`}
                      >
                        <span className={styles.rowText}>
                          <span className={styles.rowTitle}>{r.title}</span>
                          <span className={styles.rowMeta}>{r.distance} · {r.time}</span>
                        </span>
                        <span className={styles.rowPrice}>{r.price}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <p className={styles.hint} id={`${id}-hint`}>{t.hint}</p>
              </div>

              {routes.map((r) => (
                <article key={r.id} className={styles.card} data-panel={r.id} data-route={r.gaRoute} data-wa-cta="gcc-map" aria-labelledby={`${id}-${r.id}`} hidden>
                  <span className={styles.selTag}>{t.selected}</span>
                  <h3 className={styles.cardTitle} id={`${id}-${r.id}`} tabIndex={-1}>{r.title}</h3>
                  <dl className={styles.facts}>
                    <div className={styles.fact}><dt>{t.distance}</dt><dd>{r.distance}</dd></div>
                    <div className={styles.fact}><dt>{t.journey}</dt><dd>{r.time}</dd></div>
                  </dl>
                  <div className={styles.via}>
                    <span className={styles.viaIcon} aria-hidden="true" />
                    <span className={styles.viaText}>
                      <span className={styles.viaLabel}>{t.via}</span>
                      <span className={styles.viaValue}>{r.via}</span>
                    </span>
                  </div>
                  <p className={styles.fare}>
                    <span className={styles.fareLabel}>{t.fare}</span>
                    <span className={styles.fareValue}>{r.fare}</span>
                  </p>
                  <a className={styles.wa} href={r.wa} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon size={20} className={styles.waIcon} />
                    {r.hasFare ? t.book : t.quote}
                  </a>
                  <Link className={styles.details} href={r.href} hrefLang={r.hrefEnglish ? "en" : undefined}>
                    {t.details}{t.english} <span aria-hidden="true">{lang === "ar" ? "←" : "→"}</span>
                  </Link>
                </article>
              ))}
            </div>

            <p className={styles.note}>{t.note}</p>
          </div>
        </div>
      </div>
      <GccRouteMapController id={id} />
    </section>
  );
}
