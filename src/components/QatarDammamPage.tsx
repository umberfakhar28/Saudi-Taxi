import {
  ArrowDown, ArrowLeft, ArrowRight, BadgeCheck, CalendarClock, Car, CircleCheck, Flag, Hotel, IdCard, Info, MapPin,
  Mountain, Plane, Route, ShieldCheck, Store, TreePalm, Users,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, seatsText, srcSet } from "@/lib/pageFleet";
import { QD_EN } from "@/lib/qatarDammam";
import { QD_AR } from "@/lib/ar/qatarDammamAr";
import s from "./QatarDammamPage.module.css";
import HubBackLink from "@/components/hub/HubBackLink";

/**
 * /qatar-to-dammam-taxi-service and its Arabic twin (Dec 2026 redesign,
 * "Vertical route map + stopover"). Split hero: copy on one side, the route
 * drawn top to bottom on the other (Doha → Abu Samra → Salwa → optional
 * Al-Ahsa → Dammam). The booking form sits directly under it. No confirmed
 * fare: every price reads "Fixed price on WhatsApp" and the schema has no
 * Offer. All copy comes from QD_EN / QD_AR.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;

export default function QatarDammamPage({ locale = "en" }: { locale?: "en" | "ar" }) {
  const c = locale === "ar" ? QD_AR : QD_EN;
  const Fwd = locale === "ar" ? ArrowLeft : ArrowRight;
  const CLASSES = fleetClasses(["mpv", "premium", "van"], locale);
  const schemas = [
    serviceSchema({
      name: c.schema.name,
      description: c.schema.description,
      url: c.path,
      areaServed: c.schema.areaServed,
      airportsServed: [
        { name: "Hamad International Airport", iataCode: "DOH" },
        { name: "King Fahd International Airport", iataCode: "DMM" },
      ],
      image: "/images/qatar-to-dammam/border-checkpoint-golden-hour.webp",
    }),
    faqSchema(c.faq.items.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];

  return (
    <main data-page-template="route" data-route="Qatar-Dammam" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Split hero: copy | vertical route ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Breadcrumbs crumbs={c.crumbs} lang={locale} className={s.crumbs} listClassName="" />
            <p className={s.flags}><span>{c.flags[0]}</span><Fwd {...I} size={14} /><span>{c.flags[1]}</span></p>
            <h1 className={s.h1}>{c.h1}</h1>
            <p className={s.sub}>{c.sub}</p>
            <ul className={s.ticks}>
              {c.ticks.map((t) => <li key={t}><CircleCheck {...I} size={17} /> {t}</li>)}
            </ul>
            <div className={s.heroBtns}>
              <Wa text={c.waMain} cta="hero" label={c.heroWa} className={s.wa} />
              <a href="#book" className={s.ghost}>{c.heroBook} <ArrowDown {...I} size={16} /></a>
            </div>
          </div>

          <div className={s.mapCard} aria-labelledby="qd-route">
            <p id="qd-route" className={s.mapTitle}><Route {...I} size={16} /> {c.map.title}</p>
            <ol className={s.route}>
              {c.route.map((r, i) => (
                <li key={r.place} className={`${s.stop} ${r.branch ? s.branch : ""} ${s[r.kind]}`} style={{ "--i": i } as React.CSSProperties}>
                  <span className={s.dot}>{r.kind === "border" ? <Flag {...I} size={13} /> : r.kind === "stop" ? <TreePalm {...I} size={13} /> : <MapPin {...I} size={13} />}</span>
                  <div>
                    <strong data-opt={r.branch ? c.map.optional : undefined}>{r.place}</strong>
                    <small>{r.note}</small>
                    {r.leg && <span className={s.leg}>{r.leg}</span>}
                  </div>
                </li>
              ))}
            </ol>
            <p className={s.mapFoot}>{c.map.foot}</p>
          </div>
        </div>
      </section>

      {/* ── Booking form, directly under the route ── */}
      <section id="book" className={s.book} aria-label={c.book.aria}>
        <div className="container">
          <div className={s.bookPanel}>
            <p className={s.bookHead}><Car {...I} /> {c.book.head}</p>
            <HeroSearchBar
              locale={locale}
              fixedMode="transfers"
              initialFrom={c.fromValue}
              initialTo={c.toValue}
              vehicles={formVehicles(CLASSES, () => c.quote)}
              formLocation={locale === "ar" ? "qatar_dammam_page_ar" : "qatar_dammam_page"}
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Price + cars ── */}
      <section className={s.sec} aria-labelledby="qd-price">
        <div className="container">
          <div className={s.priceRow}>
            <div className={s.priceCard}>
              <p className={s.kicker}>{c.price.kicker}</p>
              <h2 id="qd-price">{c.price.title}</h2>
              <p className={s.priceBig}>{c.price.big}</p>
              <ul className={s.priceList}>
                {c.price.list.map((t) => <li key={t}><BadgeCheck {...I} size={16} /> {t}</li>)}
              </ul>
              <Wa text={c.waMain} cta="price-block" label={c.price.wa} className={s.wa} />
            </div>
            <ul className={s.cars}>
              {CLASSES.map((cl) => (
                <li key={cl.key} className={s.car} data-vehicle={cl.label}>
                  <div className={s.carImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={cl.image.set[Math.min(1, cl.image.set.length - 1)].src} srcSet={srcSet(cl.image)} sizes="(max-width: 767px) 100vw, 300px" width={cl.image.w} height={cl.image.h} alt={cl.image.alt[locale]} loading="lazy" decoding="async" style={{ objectPosition: cl.image.pos }} />
                  </div>
                  <div className={s.carBody}>
                    <p className={s.carCat}>{cl.label}</p>
                    <h3>{modelNames(cl)}</h3>
                    <p className={s.carFor}>{c.best[cl.key]}</p>
                    <p className={s.carSeats}><Users {...I} size={15} /> {seatsText(cl)}</p>
                    <div className={s.carBtns}>
                      <Wa text={c.carWa(cl.label, modelNames(cl))} cta="vehicle-card" label={c.carBtnWa} className={s.waSm} />
                      <a href="#book" data-booking-fill data-fill-vehicle={cl.fill} className={s.ghostSm}>{c.select}</a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className={s.small}><Info {...I} size={15} /> {c.small}</p>
        </div>
      </section>

      {/* ── Both ends of the trip ── */}
      <section className={`${s.sec} ${s.mist}`} aria-labelledby="qd-ends">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>{c.ends.kicker}</p>
            <h2 id="qd-ends">{c.ends.title}</h2>
            <p className={s.lede}>{rich(c.ends.lede)}</p>
          </header>
          <div className={s.ends}>
            <div className={s.endCol}>
              <h3><MapPin {...I} /> {c.ends.pickupTitle}</h3>
              <ul className={s.chips}>
                {c.pickups.map((p) => (
                  <li key={p.name}>
                    <a href="#book" data-booking-fill data-fill-from={p.fill} className={s.chip}>
                      {p.airport ? <Plane {...I} size={15} /> : <MapPin {...I} size={15} />} {p.name}
                    </a>
                  </li>
                ))}
              </ul>
              <p className={s.endNote}>{rich(c.ends.pickupNote)}</p>
            </div>
            <div className={s.endCol}>
              <h3><Hotel {...I} /> {c.ends.dropTitle}</h3>
              {c.dropGroups.map((g) => (
                <div key={g.label} className={s.hotelGroup}>
                  <p className={s.cityTag}>{g.label}</p>
                  <ul className={s.chips}>
                    {g.items.map((h) => (
                      <li key={h.name}><a href="#book" data-booking-fill data-fill-to={h.fill} className={s.chip}>{h.name}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className={s.endNote}>{c.hotelNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Al-Ahsa stopover ── */}
      <section className={s.sec} aria-labelledby="qd-stop">
        <div className="container">
          <div className={s.stopover}>
            <div className={s.stopText}>
              <p className={s.kicker}>{c.stop.kicker}</p>
              <h2 id="qd-stop">{c.stop.title}</h2>
              <p>{rich(c.stop.text)}</p>
              <p className={s.stopPrice}>{c.stop.price}</p>
              <Wa text={c.stop.waText} cta="stopover" label={c.stop.wa} className={s.wa} />
            </div>
            <ul className={s.stopCards}>
              {c.stopover.map((p, i) => (
                <li key={p.name}>
                  <span className={s.stopIco}>{i === 0 ? <TreePalm {...I} /> : i === 1 ? <Mountain {...I} /> : <Store {...I} />}</span>
                  <div><strong>{p.name}</strong><small>{p.line}</small></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Border ── */}
      <section className={`${s.sec} ${s.navyBand}`} aria-labelledby="qd-border">
        <div className="container">
          <div className={s.borderGrid}>
            <figure className={s.borderImg}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/qatar-to-dammam/border-checkpoint-golden-hour-800.webp" srcSet="/images/qatar-to-dammam/border-checkpoint-golden-hour-800.webp 800w, /images/qatar-to-dammam/border-checkpoint-golden-hour-1200.webp 1200w" sizes="(max-width: 899px) calc(100vw - 32px), 460px" width={1448} height={1086} alt={c.border.alt} loading="lazy" decoding="async" />
            </figure>
            <div>
              <p className={s.kickerLight}>{c.border.kicker}</p>
              <h2 id="qd-border" className={s.h2Light}>{c.border.title}</h2>
              <ol className={s.bsteps}>
                {c.border.steps.map((b, i) => (
                  <li key={b.title}><span>{i + 1}</span><div><strong>{b.title}</strong><p>{b.text}</p></div></li>
                ))}
              </ol>
              <h3 className={s.docHead}><IdCard {...I} /> {c.border.docHead}</h3>
              <ul className={s.docs}>
                {c.border.docs.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <p className={s.warn}><ShieldCheck {...I} size={16} /> {c.border.warn}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={s.sec} aria-labelledby="qd-faq">
        <div className="container">
          <div className={s.faqGrid}>
            <header className={s.faqHead}>
              <p className={s.kicker}>{c.faq.kicker}</p>
              <h2 id="qd-faq">{c.faq.title}</h2>
              <p className={s.lede}>{rich(c.faq.lede)}</p>
            </header>
            <dl className={s.faqs}>
              {c.faq.items.map((f) => (
                <div key={f.q}><dt>{f.q}</dt><dd>{rich(f.a)}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── More routes ── */}
      <section className={`${s.sec} ${s.mist}`} aria-labelledby="qd-more">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>{c.more.kicker}</p>
            <h2 id="qd-more">{c.more.title}</h2>
          </header>
          <p className={s.text}>{rich(c.more.text)}</p>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="qd-final">
        <div className="container">
          <div className={s.finalBox}>
            <h2 id="qd-final">{c.final.title}</h2>
            <p>{c.final.text}</p>
            <div className={s.finalBtns}>
              <Wa text={c.waMain} cta="final-cta" label={c.final.wa} className={s.wa} />
              <a href="#book" className={s.light}>{c.final.quote}</a>
            </div>
            <p className={s.updated}><CalendarClock {...I} size={14} /> {c.final.updated} {c.updated}</p>
          </div>
        </div>
      </section>

      {/* Back to the country hub (Dec 2026); renders nothing on Arabic paths. */}
      {locale === "en" && <HubBackLink path="/qatar-to-dammam-taxi-service" />}
      <RouteCtaBar waText={c.waMain} locale={locale} />
    </main>
  );
}
