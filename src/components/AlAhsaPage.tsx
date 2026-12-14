import {
  ArrowLeft, ArrowRight, BedDouble, CalendarClock, Car, Clock, Compass, Info, Landmark, MapPin, Plane, Sun, Users,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, seatsText, srcSet } from "@/lib/pageFleet";
import { AA_EN } from "@/lib/alAhsaPage";
import { AA_AR } from "@/lib/ar/alAhsaPageAr";
import s from "./AlAhsaPage.module.css";

/**
 * /services/al-ahsa and its Arabic twin (Dec 2026 redesign, "Heritage day
 * planner"). Oasis photo with an overlay card for the hero, the form below
 * it, half-day and full-day plans as timed itineraries, a 9-place
 * attractions grid, onward connections, hotels, fleet, short practical notes
 * and FAQs. No confirmed fare: hourly, daily and transfer prices are all "on
 * WhatsApp", no Offer in the schema. All copy comes from AA_EN / AA_AR.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const IMG = "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour";
const FACT_ICONS = [Clock, Plane, Compass];

export default function AlAhsaPage({ locale = "en" }: { locale?: "en" | "ar" }) {
  const c = locale === "ar" ? AA_AR : AA_EN;
  const Fwd = locale === "ar" ? ArrowLeft : ArrowRight;
  const CLASSES = fleetClasses(["sedan", "mpv", "suv", "van"], locale);
  const schemas = [
    serviceSchema({
      name: c.schema.name,
      description: c.sub,
      url: c.path,
      areaServed: c.schema.areaServed,
      airportsServed: [{ name: "King Fahd International Airport", iataCode: "DMM" }],
      image: `${IMG}.webp`,
    }),
    faqSchema(c.faq.items.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];

  return (
    <main data-page-template="city" data-city="al-ahsa" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: oasis photo with an overlay card ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroWrap}`}>
          <figure className={s.heroImg}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}-800.webp`} srcSet={`${IMG}-480.webp 480w, ${IMG}-800.webp 800w, ${IMG}.webp 861w`} sizes="(max-width: 899px) 100vw, 640px" width={861} height={941} alt={c.heroAlt} fetchPriority="high" decoding="async" />
          </figure>
          <div className={s.heroCard}>
            <Breadcrumbs crumbs={c.crumbs} lang={locale} className={s.crumbs} listClassName="" />
            <p className={s.badge}><Landmark {...I} size={14} /> {c.badge}</p>
            <h1 className={s.h1}>{c.h1}</h1>
            <p className={s.sub}>{c.sub}</p>
            <ul className={s.facts}>
              {c.facts.map(([b, t], i) => {
                const Icon = FACT_ICONS[i % FACT_ICONS.length];
                return <li key={b}><Icon {...I} size={16} /><span><strong>{b}</strong> {t}</span></li>;
              })}
            </ul>
            <div className={s.heroBtns}>
              <Wa text={c.waMain} cta="hero" label={c.heroWa} className={s.wa} />
              <a href="#book" className={s.ghost}>{c.heroBook}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Form ── */}
      <section id="book" className={s.book} aria-label={c.book.aria}>
        <div className="container">
          <div className={s.bookBox}>
            <p className={s.bookHead}><Car {...I} /> {c.book.head} <span>{c.book.note}</span></p>
            <HeroSearchBar
              locale={locale}
              fixedMode="transfers"
              initialFrom={c.cityValue}
              vehicles={formVehicles(CLASSES, () => c.quote)}
              formLocation={locale === "ar" ? "al_ahsa_page_ar" : "al_ahsa_page"}
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Day planner ── */}
      <section className={s.sec} aria-labelledby="aa-plan">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>{c.plan.kicker}</p>
            <h2 id="aa-plan">{c.plan.title}</h2>
            <p className={s.lede}>{c.plan.lede}</p>
          </header>
          <div className={s.plans}>
            {c.plans.map((p) => (
              <article key={p.id} className={s.plan}>
                <header className={s.planHead}>
                  <h3>{p.title}</h3>
                  <span><Clock {...I} size={14} /> {p.hours}</span>
                </header>
                <ol className={s.slots}>
                  {p.slots.map((t) => (
                    <li key={t.time + t.place}>
                      <time>{t.time}</time>
                      <div><strong>{t.place}</strong><small>{t.note}</small></div>
                    </li>
                  ))}
                </ol>
                <Wa text={c.plan.waText(p.title)} cta="day-plan" label={c.plan.wa} className={s.wa} />
              </article>
            ))}
          </div>
          <p className={s.small}><Info {...I} size={15} /> {c.plan.note}</p>
        </div>
      </section>

      {/* ── Attractions ── */}
      <section className={`${s.sec} ${s.palm}`} aria-labelledby="aa-sights">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>{c.sightsHead.kicker}</p>
            <h2 id="aa-sights">{c.sightsHead.title}</h2>
            <p className={s.lede}>{c.sightsHead.lede}</p>
          </header>
          <ul className={s.sights}>
            {c.sights.map((p, i) => (
              <li key={p.name}>
                <a href="#book" data-booking-fill data-fill-to={p.fill} className={s.sight}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{p.name}</strong>
                  <small>{p.line}</small>
                  <span className={s.go}>{c.sightsHead.go} <Fwd {...I} size={14} /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Connections ── */}
      <section className={s.sec} aria-labelledby="aa-conn">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>{c.conn.kicker}</p>
            <h2 id="aa-conn">{c.conn.title}</h2>
            <p className={s.lede}>{c.conn.lede}</p>
          </header>
          <ul className={s.conns}>
            {c.connections.map((cn) => (
              <li key={cn.to} className={s.conn}>
                <span className={s.connIco}>{cn.airport ? <Plane {...I} /> : <MapPin {...I} />}</span>
                <div className={s.connBody}>
                  <h3>{c.conn.from} {locale === "ar" ? "←" : "→"} {cn.to}</h3>
                  <p className={s.connTime}>{cn.time}</p>
                  <p className={s.connNote}>{cn.note}{cn.href && cn.anchor && <> {rich(c.conn.see(cn.anchor, cn.href))}</>}</p>
                </div>
                <div className={s.connBtns}>
                  <Wa text={c.conn.waText(cn.to)} cta="connection" label={c.conn.price} className={s.waSm} />
                  <a href="#book" data-booking-fill data-fill-to={cn.fill} className={s.ghostSm}>{c.conn.select}</a>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.text}>{rich(c.conn.text)}</p>
        </div>
      </section>

      {/* ── Hotels + fleet ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="aa-stay">
        <div className="container">
          <div className={s.split}>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>{c.stay.kicker}</p>
                <h2 id="aa-stay">{c.stay.title}</h2>
              </header>
              <ul className={s.hotels}>
                {c.hotels.map((h) => (
                  <li key={h.name}>
                    <a href="#book" data-booking-fill data-fill-from={h.fill} className={s.hotel}>
                      <BedDouble {...I} />
                      <span><strong>{h.name}</strong><small>{h.line}</small></span>
                      <span className={s.go}>{c.stay.go}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className={s.small}><Info {...I} size={15} /> {c.stay.note}</p>
            </div>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>{c.fleet.kicker}</p>
                <h2>{c.fleet.title}</h2>
              </header>
              <ul className={s.fleet}>
                {CLASSES.map((cl) => (
                  <li key={cl.key} data-vehicle={cl.label}>
                    <span className={s.fleetImg}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={cl.image.set[0].src} srcSet={srcSet(cl.image)} sizes="120px" width={cl.image.w} height={cl.image.h} alt={cl.image.alt[locale]} loading="lazy" decoding="async" style={{ objectPosition: cl.image.pos }} />
                    </span>
                    <span className={s.fleetText}>
                      <strong>{cl.label}</strong>
                      <small>{modelNames(cl)}</small>
                      <small><Users {...I} size={13} /> {seatsText(cl)}</small>
                    </span>
                    <a href="#book" data-booking-fill data-fill-vehicle={cl.fill} className={s.ghostSm}>{c.fleet.select}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Practical + FAQ ── */}
      <section className={s.sec} aria-labelledby="aa-faq">
        <div className="container">
          <div className={s.split}>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>{c.tips.kicker}</p>
                <h2>{c.tips.title}</h2>
              </header>
              <dl className={s.tips}>
                {c.practical.map((t) => (
                  <div key={t.title}><dt><Sun {...I} size={15} /> {t.title}</dt><dd>{t.text}</dd></div>
                ))}
              </dl>
              <p className={s.text}>{rich(c.tips.text)}</p>
            </div>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>{c.faq.kicker}</p>
                <h2 id="aa-faq">{c.faq.title}</h2>
              </header>
              <div className={s.faqs}>
                {c.faq.items.map((f, i) => (
                  <details key={f.q} className={s.faq} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{rich(f.a)}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="aa-final">
        <div className="container">
          <div className={s.finalBox}>
            <h2 id="aa-final">{c.final.title}</h2>
            <p>{c.final.text}</p>
            <div className={s.finalBtns}>
              <Wa text={c.waMain} cta="final-cta" label={c.final.wa} className={s.wa} />
              <a href="#book" className={s.ghostLight}>{c.final.quote}</a>
            </div>
            <p className={s.updated}><CalendarClock {...I} size={14} /> {c.final.updated} {c.updated}</p>
          </div>
        </div>
      </section>

      <RouteCtaBar waText={c.waMain} locale={locale} />
    </main>
  );
}
