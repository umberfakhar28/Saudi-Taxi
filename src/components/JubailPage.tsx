import {
  ArrowLeft, ArrowRight, BedDouble, Briefcase, CalendarClock, Car, Clock, Factory, Info, MapPin, Palmtree, Plane, Users,
  type LucideIcon,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import VisualTabs from "@/components/VisualTabs";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, seatsText, srcSet } from "@/lib/pageFleet";
import { JB_EN, type JPlace } from "@/lib/jubailPage";
import { JB_AR } from "@/lib/ar/jubailPageAr";
import s from "./JubailPage.module.css";

/**
 * /services/jubail and /ar/services/jubail (Dec 2026 redesign, "Business |
 * leisure split"). Photo hero with the form beside the copy, then a big
 * Business | Leisure switch (both panels in the HTML), a route strip from
 * Jubail, fleet, FAQs and the onward links. No confirmed fare: all prices on
 * WhatsApp, no Offer.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const IMG = "/images/jubail/jubail-coastal-road-industrial-skyline";

function Places({ items, kind, Fwd }: { items: JPlace[]; kind: "hotel" | "place"; Fwd: LucideIcon }) {
  return (
    <ul className={s.places}>
      {items.map((p) => (
        <li key={p.name}>
          <a href="#book" data-booking-fill data-fill-to={p.fill} className={s.place}>
            <span className={s.placeIco}>{kind === "hotel" ? <BedDouble {...I} size={16} /> : <MapPin {...I} size={16} />}</span>
            <span><strong>{p.name}</strong><small>{p.line}</small></span>
            <Fwd {...I} size={16} className={s.placeGo} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function JubailPage({ locale = "en" }: { locale?: "en" | "ar" }) {
  const c = locale === "ar" ? JB_AR : JB_EN;
  const Fwd = locale === "ar" ? ArrowLeft : ArrowRight;
  const CLASSES = fleetClasses(["sedan", "mpv", "premium", "van"], locale);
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

  const business = (
    <div className={s.panelGrid}>
      <div>
        <h3 className={s.panelTitle}><Factory {...I} /> {c.business.title}</h3>
        <ul className={s.points}>
          {c.business.points.map((p) => (
            <li key={p.title}><strong>{p.title}</strong><span>{p.text}</span></li>
          ))}
        </ul>
        <p className={s.panelText}>{rich(c.business.text)}</p>
      </div>
      <div className={s.panelSide}>
        <h3 className={s.panelTitle}><BedDouble {...I} /> {c.business.hotelsTitle}</h3>
        <Places items={c.business.hotels} kind="hotel" Fwd={Fwd} />
        <p className={s.note}><Info {...I} size={14} /> {c.hotelNote}</p>
        <Wa text={c.business.waText} cta="business-tab" label={c.business.wa} className={s.wa} />
      </div>
    </div>
  );

  const leisure = (
    <div className={s.panelGrid}>
      <div>
        <h3 className={s.panelTitle}><Palmtree {...I} /> {c.leisure.title}</h3>
        <Places items={c.leisure.places} kind="place" Fwd={Fwd} />
      </div>
      <div className={s.panelSide}>
        <h3 className={s.panelTitle}><BedDouble {...I} /> {c.leisure.hotelsTitle}</h3>
        <Places items={c.leisure.hotels} kind="hotel" Fwd={Fwd} />
        <p className={s.note}><Info {...I} size={14} /> {c.hotelNote}</p>
        <Wa text={c.leisure.waText} cta="leisure-tab" label={c.leisure.wa} className={s.wa} />
      </div>
    </div>
  );

  return (
    <main data-page-template="city" data-city="jubail" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: photo, copy then form ── */}
      <section className={s.hero}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.heroImg} src={`${IMG}-1200.webp`} srcSet={`${IMG}-800.webp 800w, ${IMG}-1200.webp 1200w, ${IMG}.webp 1600w`} sizes="100vw" width={1600} height={900} alt={c.heroAlt} fetchPriority="high" decoding="async" />
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Breadcrumbs crumbs={c.crumbs} lang={locale} className={s.crumbs} listClassName="" />
            <h1 className={s.h1}>{c.h1}</h1>
            <p className={s.sub}>{c.sub}</p>
            <ul className={s.heroFacts}>
              <li><Plane {...I} size={16} /> {c.heroFacts[0]}</li>
              <li><Clock {...I} size={16} /> {c.heroFacts[1]}</li>
              <li><Car {...I} size={16} /> {c.heroFacts[2]}</li>
            </ul>
          </div>
          <div id="book" className={s.bookCard} aria-label={c.book.aria}>
            <p className={s.bookHead}><Car {...I} /> {c.book.head}</p>
            <HeroSearchBar
              locale={locale}
              fixedMode="transfers"
              initialFrom={c.cityValue}
              vehicles={formVehicles(CLASSES, () => c.quote)}
              formLocation={locale === "ar" ? "jubail_page_ar" : "jubail_page"}
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Business | Leisure switch ── */}
      <section className={s.switchSec} aria-labelledby="jb-switch">
        <div className="container">
          <div className={s.switchBox}>
            <h2 id="jb-switch" className={s.switchTitle}>{c.switch.title}</h2>
            <VisualTabs
              label={c.switch.label}
              cls={{ list: s.tabs, tab: s.tab, active: s.tabOn, panel: s.panel }}
              tabs={[
                { id: "business", label: <><Briefcase {...I} size={17} /> {c.switch.business}</> },
                { id: "leisure", label: <><Palmtree {...I} size={17} /> {c.switch.leisure}</> },
              ]}
              panels={[business, leisure]}
            />
            <p className={s.tapHint}>{c.switch.hint}</p>
          </div>
        </div>
      </section>

      {/* ── Route strip ── */}
      <section className={s.routesSec} aria-labelledby="jb-routes">
        <div className="container">
          <header className={s.head}>
            <p className={s.kickerLight}>{c.routesHead.kicker}</p>
            <h2 id="jb-routes" className={s.h2Light}>{c.routesHead.title}</h2>
            <p className={s.ledeLight}>{c.routesHead.lede}</p>
          </header>
          <ol className={s.routes}>
            {c.routes.map((r) => (
              <li key={r.to} className={s.route}>
                <span className={s.routeIco}>{r.airport ? <Plane {...I} /> : <MapPin {...I} />}</span>
                <h3>{r.to}</h3>
                <p className={s.routeTime}>{r.time}</p>
                <p className={s.routeKm}>{r.km}</p>
                {r.href && <p className={s.routeLink}>{rich(`[${r.anchor}](${r.href})`)}</p>}
                <div className={s.routeBtns}>
                  <Wa text={c.routeWa(r.to)} cta="route-strip" label={c.price} className={s.waSm} />
                  <a href="#book" data-booking-fill data-fill-to={r.fill} className={s.lightSm}>{c.select}</a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Fleet ── */}
      <section className={s.sec} aria-labelledby="jb-fleet">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>{c.fleet.kicker}</p>
            <h2 id="jb-fleet">{c.fleet.title}</h2>
          </header>
          <ul className={s.fleet}>
            {CLASSES.map((cl) => (
              <li key={cl.key} data-vehicle={cl.label} className={s.car}>
                <span className={s.carImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cl.image.set[0].src} srcSet={srcSet(cl.image)} sizes="(max-width: 640px) 100vw, 280px" width={cl.image.w} height={cl.image.h} alt={cl.image.alt[locale]} loading="lazy" decoding="async" style={{ objectPosition: cl.image.pos }} />
                </span>
                <span className={s.carBody}>
                  <strong>{cl.label}</strong>
                  <small>{modelNames(cl)}</small>
                  <small className={s.seats}><Users {...I} size={13} /> {seatsText(cl)}</small>
                </span>
                <a href="#book" data-booking-fill data-fill-vehicle={cl.fill} className={s.ghostSm}>{c.select}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="jb-faq">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>{c.faq.kicker}</p>
            <h2 id="jb-faq">{c.faq.title}</h2>
          </header>
          <div className={s.faqs}>
            {c.faq.items.map((f, i) => (
              <details key={f.q} className={s.faq} open={i < 2}>
                <summary>{f.q}</summary>
                <p>{rich(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Onward + final ── */}
      <section className={s.sec} aria-labelledby="jb-final">
        <div className="container">
          <div className={s.finalGrid}>
            <div>
              <p className={s.kicker}>{c.onward.kicker}</p>
              <p className={s.text}>{rich(c.onward.text)}</p>
            </div>
            <div className={s.finalBox}>
              <h2 id="jb-final">{c.final.title}</h2>
              <p>{c.final.text}</p>
              <div className={s.finalBtns}>
                <Wa text={c.waMain} cta="final-cta" label={c.final.wa} className={s.wa} />
                <a href="#book" className={s.lightSm}>{c.final.quote}</a>
              </div>
              <p className={s.updated}><CalendarClock {...I} size={14} /> {c.final.updated} {c.updated}</p>
            </div>
          </div>
        </div>
      </section>

      <RouteCtaBar waText={c.waMain} locale={locale} />
    </main>
  );
}
