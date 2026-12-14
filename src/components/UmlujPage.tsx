import {
  Anchor, ArrowLeft, ArrowRight, BedDouble, CalendarClock, CalendarDays, Car, Clock, Info, MapPin, Navigation, Plane,
  Sailboat, Sun, Umbrella, Users,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, seatsText, srcSet } from "@/lib/pageFleet";
import { UM_EN } from "@/lib/umlujPage";
import { UM_AR } from "@/lib/ar/umlujPageAr";
import s from "./UmlujPage.module.css";

/**
 * /services/umluj and its Arabic twin (Dec 2026 redesign, "Red Sea coast —
 * choose your airport"). Turquoise CSS hero (no stock photo: we have no
 * Umluj photo of our own) with the four airport cards as the main choice,
 * then the form, the coast and an Al Wajh day trip, multi-day hire, stays,
 * fleet, tips and FAQs. No confirmed fare: everything is priced on WhatsApp,
 * no Offer. All copy comes from UM_EN / UM_AR.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const COAST_ICON = [Sailboat, Anchor, Umbrella];

export default function UmlujPage({ locale = "en" }: { locale?: "en" | "ar" }) {
  const c = locale === "ar" ? UM_AR : UM_EN;
  const Fwd = locale === "ar" ? ArrowLeft : ArrowRight;
  const CLASSES = fleetClasses(["mpv", "premium", "van"], locale);
  const schemas = [
    serviceSchema({
      name: c.schema.name,
      description: c.sub,
      url: c.path,
      areaServed: c.schema.areaServed,
      airportsServed: [
        { name: "Red Sea International Airport", iataCode: "RSI" },
        { name: "Prince Abdulmohsin bin Abdulaziz Airport", iataCode: "YNB" },
        { name: "Prince Mohammad bin Abdulaziz International Airport", iataCode: "MED" },
        { name: "King Abdulaziz International Airport", iataCode: "JED" },
      ],
    }),
    faqSchema(c.faq.items.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];

  return (
    <main data-page-template="city" data-city="umluj" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: sea-coloured band, airport choice up front ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroInner}`}>
          <Breadcrumbs crumbs={c.crumbs} lang={locale} className={s.crumbs} listClassName="" />
          <p className={s.tag}><Sun {...I} size={14} /> {c.tag}</p>
          <h1 className={s.h1}>{c.h1}</h1>
          <p className={s.sub}>{c.sub}</p>

          <h2 className={s.pickTitle} id="um-air"><Plane {...I} size={18} /> {c.pickTitle}</h2>
          <ul className={s.airports} aria-labelledby="um-air">
            {c.airports.map((a) => (
              <li key={a.code} className={s.airport}>
                <p className={s.code}>{a.code}</p>
                <p className={s.apCity}>{a.city}</p>
                <p className={s.apName}>{a.name}</p>
                <p className={s.apTime}><Clock {...I} size={14} /> {a.time} <span>· {a.km}</span></p>
                <p className={s.apNote}>{a.note}{a.href && <> {rich(`[${a.anchor}](${a.href})`)}</>}</p>
                <div className={s.apBtns}>
                  <Wa text={c.airportWa(a.city, a.code)} cta="airport-card" label={c.price} className={s.waSm} />
                  <a href="#book" data-booking-fill data-fill-from={a.fill} data-fill-to={c.cityValue} className={s.ghostSm}>{c.select}</a>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.heroFoot}>{c.heroFoot}</p>
        </div>
      </section>

      {/* ── Form ── */}
      <section id="book" className={s.book} aria-label={c.book.aria}>
        <div className="container">
          <div className={s.bookBox}>
            <p className={s.bookHead}><Car {...I} /> {c.book.head}</p>
            <HeroSearchBar
              locale={locale}
              fixedMode="transfers"
              initialFrom={c.rsiValue}
              initialTo={c.cityValue}
              vehicles={formVehicles(CLASSES, () => c.quote)}
              formLocation={locale === "ar" ? "umluj_page_ar" : "umluj_page"}
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Coast ── */}
      <section className={s.sec} aria-labelledby="um-coast">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>{c.coastHead.kicker}</p>
            <h2 id="um-coast">{c.coastHead.title}</h2>
            <p className={s.lede}>{c.coastHead.lede}</p>
          </header>
          <div className={s.coastGrid}>
            <ul className={s.coast}>
              {c.coast.map((p, i) => {
                const Icon = COAST_ICON[i % COAST_ICON.length];
                return (
                  <li key={p.name}>
                    <a href="#book" data-booking-fill data-fill-to={p.fill} className={s.coastCard}>
                      <span className={s.coastIco}><Icon {...I} /></span>
                      <span className={s.coastTag}>{p.tag}</span>
                      <strong>{p.name}</strong>
                      <small>{p.line}</small>
                      <span className={s.go}>{c.coastHead.go} <Fwd {...I} size={14} /></span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <article className={s.daytrip}>
              <p className={s.kickerLight}>{c.daytrip.kicker}</p>
              <h3><Navigation {...I} /> {c.daytrip.name}</h3>
              <p className={s.dtTime}>{c.daytrip.time}</p>
              <p>{c.daytrip.line}</p>
              <Wa text={c.daytrip.waText} cta="day-trip" label={c.daytrip.wa} className={s.wa} />
            </article>
          </div>
        </div>
      </section>

      {/* ── Multi-day ── */}
      <section className={s.multiSec} aria-labelledby="um-multi">
        <div className="container">
          <div className={s.multi}>
            <span className={s.multiIco}><CalendarDays {...I} size={28} /></span>
            <div>
              <h2 id="um-multi">{c.multi.title}</h2>
              <p>{rich(c.multi.text)}</p>
            </div>
            <Wa text={c.multi.waText} cta="multi-day" label={c.multi.wa} className={s.wa} />
          </div>
        </div>
      </section>

      {/* ── Stays + fleet ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="um-stay">
        <div className="container">
          <div className={s.split}>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>{c.stays.kicker}</p>
                <h2 id="um-stay">{c.stays.title}</h2>
              </header>
              <ul className={s.stays}>
                {c.stays.items.map((h) => (
                  <li key={h.name}>
                    <a href="#book" data-booking-fill data-fill-to={h.fill} className={s.stay}>
                      <BedDouble {...I} />
                      <span><strong>{h.name}</strong><small>{h.line}</small></span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className={s.small}><Info {...I} size={15} /> {c.stays.note}</p>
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
                      <img src={cl.image.set[0].src} srcSet={srcSet(cl.image)} sizes="(max-width: 640px) 100vw, 220px" width={cl.image.w} height={cl.image.h} alt={cl.image.alt[locale]} loading="lazy" decoding="async" style={{ objectPosition: cl.image.pos }} />
                    </span>
                    <strong>{cl.label}</strong>
                    <small>{modelNames(cl)}</small>
                    <small className={s.seats}><Users {...I} size={13} /> {seatsText(cl)}</small>
                    <a href="#book" data-booking-fill data-fill-vehicle={cl.fill} className={s.ghostSm}>{c.select}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tips + FAQ ── */}
      <section className={s.sec} aria-labelledby="um-faq">
        <div className="container">
          <div className={s.split}>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>{c.tips.kicker}</p>
                <h2>{c.tips.title}</h2>
              </header>
              <ul className={s.tips}>
                {c.tips.items.map((t) => (
                  <li key={t.title}><strong>{t.title}</strong> {t.text}</li>
                ))}
              </ul>
              <p className={s.text}>{rich(c.tips.text)}</p>
            </div>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>{c.faq.kicker}</p>
                <h2 id="um-faq">{c.faq.title}</h2>
              </header>
              <dl className={s.faqs}>
                {c.faq.items.map((f) => (
                  <div key={f.q}><dt>{f.q}</dt><dd>{rich(f.a)}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="um-final">
        <div className="container">
          <div className={s.finalBox}>
            <div>
              <h2 id="um-final">{c.final.title}</h2>
              <p>{c.final.text}</p>
              <p className={s.updated}><CalendarClock {...I} size={14} /> {c.final.updated} {c.updated}</p>
            </div>
            <div className={s.finalBtns}>
              <Wa text={c.waMain} cta="final-cta" label={c.final.wa} className={s.wa} />
              <a href="#book" className={s.ghostLight}><MapPin {...I} size={16} /> {c.final.quote}</a>
            </div>
          </div>
        </div>
      </section>

      <RouteCtaBar waText={c.waMain} locale={locale} />
    </main>
  );
}
