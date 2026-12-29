import {
  ArrowLeft, ArrowRight, BedDouble, Building2, CalendarClock, Car, CircleCheck, Clock, FileCheck2, Flag, Hotel, Info,
  Landmark, Luggage, MapPin, Plane, Route, ShieldCheck, Users, Waves,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import VisualTabs from "@/components/VisualTabs";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, srcSet, type FleetClass } from "@/lib/pageFleet";
import type { Place } from "@/lib/easternProvincePlaces";
import { BD_EN, BD_SEDAN_FROM, type BDCity, type BDContent } from "@/lib/bahrainDammam";
import { BD_AR } from "@/lib/ar/bahrainDammamAr";
import s from "./BahrainDammamPage.module.css";
import HubBackLink from "@/components/hub/HubBackLink";

/**
 * /bahrain-to-dammam-taxi-service and its Arabic twin (Dec 2026 redesign,
 * "Causeway timeline"). Photo hero with the booking form overlapping its
 * foot, the crossing as an animated timeline, a real fare table (sedan
 * priced, the rest on WhatsApp), Bahrain pickup chips, a Dammam | Al Khobar
 * arrival guide in tabs, documents, one-line FAQs. Every chip and "Select"
 * link fills the form. All copy comes from BD_EN / BD_AR.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;

const priceOf = (cl: FleetClass) => (cl.key === "sedan" ? BD_SEDAN_FROM : null);

function Head({ id, kicker, title, intro, dark }: { id: string; kicker: string; title: string; intro?: React.ReactNode; dark?: boolean }) {
  return (
    <header className={`${s.head} ${dark ? s.headDark : ""}`}>
      <p className={s.kicker}>{kicker}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className={s.intro}>{intro}</p>}
    </header>
  );
}

function PlaceList({ items, icon, go, Fwd }: { items: Place[]; icon: "sight" | "hotel"; go: string; Fwd: typeof ArrowRight }) {
  return (
    <ul className={s.placeList}>
      {items.map((p) => (
        <li key={p.name}>
          <a href="#book" data-booking-fill data-fill-to={p.fill} className={s.placeBtn}>
            <span className={s.placeIco}>{icon === "hotel" ? <Hotel {...I} size={16} /> : <MapPin {...I} size={16} />}</span>
            <span className={s.placeText}><strong>{p.name}</strong><small>{p.line}</small></span>
            <span className={s.placeGo}>{go} <Fwd {...I} size={14} /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function CityPanel({ c, data, img, Fwd }: {
  c: BDContent;
  data: BDCity;
  img: { src: string; srcSet: string; w: number; h: number };
  Fwd: typeof ArrowRight;
}) {
  return (
    <div className={s.city}>
      <figure className={s.cityImg}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 899px) calc(100vw - 32px), 380px" width={img.w} height={img.h} alt={data.alt} loading="lazy" decoding="async" />
        <figcaption><MapPin {...I} size={14} /> {data.extra}</figcaption>
      </figure>
      <div className={s.cityCols}>
        <div>
          <h3 className={s.colTitle}><Landmark {...I} /> {c.guide.sightsTitle(data.city)}</h3>
          <PlaceList items={data.sights} icon="sight" go={c.guide.dropHere} Fwd={Fwd} />
        </div>
        <div>
          <h3 className={s.colTitle}><BedDouble {...I} /> {c.guide.hotelsTitle(data.city)}</h3>
          <PlaceList items={data.hotels} icon="hotel" go={c.guide.dropHere} Fwd={Fwd} />
        </div>
      </div>
    </div>
  );
}

export default function BahrainDammamPage({ locale = "en" }: { locale?: "en" | "ar" }) {
  const c = locale === "ar" ? BD_AR : BD_EN;
  const Fwd = locale === "ar" ? ArrowLeft : ArrowRight;
  const CLASSES = fleetClasses(["sedan", "mpv", "suv", "premium", "van"], locale);
  const from = c.sar(BD_SEDAN_FROM);
  const schemas = [
    serviceSchema({
      name: c.schema.name,
      description: c.schema.description(from),
      url: c.path,
      areaServed: c.schema.areaServed,
      airportsServed: [
        { name: "Bahrain International Airport", iataCode: "BAH" },
        { name: "King Fahd International Airport", iataCode: "DMM" },
      ],
      offers: [{ name: c.schema.offerName, price: BD_SEDAN_FROM, priceCurrency: "SAR" }],
      startingPrice: true,
      image: "/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset.webp",
    }),
    faqSchema(c.faq.items.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];
  const waMain = c.waMain(from);

  return (
    <main data-page-template="route" data-route="Bahrain-Dammam" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: full photo, text at the foot ── */}
      <section className={s.hero}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.heroImg}
          src="/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset-1200.webp"
          srcSet="/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset-800.webp 800w, /images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset-1200.webp 1200w, /images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset.webp 1600w"
          sizes="100vw"
          width={1600}
          height={900}
          alt={c.heroAlt}
          fetchPriority="high"
          decoding="async"
        />
        <div className={`container ${s.heroInner}`}>
          <Breadcrumbs crumbs={c.crumbs} lang={locale} className={s.crumbs} listClassName="" />
          <p className={s.eyebrow}><Flag {...I} size={14} /> {c.eyebrow.from} <Fwd {...I} size={14} /> {c.eyebrow.to}</p>
          <h1 className={s.h1}>{c.h1}</h1>
          <p className={s.sub}>{c.sub}</p>
          <ul className={s.chips}>
            {c.chips.map((t) => <li key={t}><CircleCheck {...I} size={16} /> {t}</li>)}
          </ul>
          <p className={s.heroPrice}><span>{c.heroPrice.label}</span> <strong>{from}</strong> <small>{c.heroPrice.small}</small></p>
        </div>
      </section>

      {/* ── Compact booking form, overlapping the hero ── */}
      <section id="book" className={s.book} aria-label={c.book.aria}>
        <div className="container">
          <div className={s.bookCard}>
            <p className={s.bookHead}><Car {...I} /> {c.book.head} <span>{c.book.note}</span></p>
            <HeroSearchBar
              locale={locale}
              fixedMode="transfers"
              initialFrom={c.fromValue}
              initialTo={c.toValue}
              vehicles={formVehicles(CLASSES, (cl) => (priceOf(cl) == null ? c.quoteWord.wa : c.quoteWord.from(c.sar(priceOf(cl)!))))}
              formLocation={locale === "ar" ? "bahrain_dammam_page_ar" : "bahrain_dammam_page"}
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Signature: the crossing timeline ── */}
      <section className={s.timelineSec} aria-labelledby="bd-cross">
        <div className="container">
          <Head id="bd-cross" kicker={c.cross.kicker} title={c.cross.title} dark intro={rich(c.cross.intro)} />
          <ol className={s.timeline}>
            {c.steps.map((st, i) => (
              <li key={st.title} className={s.step} style={{ "--i": i } as React.CSSProperties}>
                <span className={s.node}>{i === 0 ? <MapPin {...I} size={16} /> : i === c.steps.length - 1 ? <Building2 {...I} size={16} /> : i === 2 ? <Waves {...I} size={16} /> : <Flag {...I} size={16} />}</span>
                <p className={s.stepNo}>{String(i + 1).padStart(2, "0")} · {st.title}</p>
                <h3>{st.place}</h3>
                <p className={s.stepNote}>{st.note}</p>
                {st.leg && <p className={s.leg}><Clock {...I} size={13} /> {st.leg}</p>}
              </li>
            ))}
          </ol>
          <p className={s.timeNote}><Info {...I} size={15} /> {c.cross.timeNote}</p>
        </div>
      </section>

      {/* ── Distance by road (Dec 2026 GSC review) ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="bd-distance">
        <div className="container">
          <Head id="bd-distance" kicker={c.distance.kicker} title={c.distance.title} intro={rich(c.distance.intro)} />
          <div className={s.tableWrap}>
            <table className={s.distTable}>
              <thead><tr><th scope="col">{c.distance.cols[0]}</th><th scope="col">{c.distance.cols[1]}</th></tr></thead>
              <tbody>
                {c.distance.rows.map(([place, km]) => <tr key={place}><th scope="row">{place}</th><td>{km}</td></tr>)}
              </tbody>
            </table>
          </div>
          <p className={s.small}><Clock {...I} size={15} /> <span>{rich(c.distance.note)}</span></p>
        </div>
      </section>

      {/* ── Fare table ── */}
      <section className={s.sec} aria-labelledby="bd-fares">
        <div className="container">
          <Head id="bd-fares" kicker={c.fares.kicker} title={c.fares.title} intro={rich(c.fares.intro)} />
          <div className={s.tableWrap}>
            <table className={s.fares}>
              <caption className="sr-only">{c.fares.caption}</caption>
              <thead>
                <tr><th scope="col">{c.fares.cols[0]}</th><th scope="col">{c.fares.cols[1]}</th><th scope="col">{c.fares.cols[2]}</th><th scope="col"><span className="sr-only">{c.fares.cols[3]}</span></th></tr>
              </thead>
              <tbody>
                {CLASSES.map((cl) => {
                  const p = priceOf(cl);
                  return (
                    <tr key={cl.key} data-vehicle={cl.label}>
                      <th scope="row">
                        <span className={s.carThumb}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={cl.image.set[0].src} srcSet={srcSet(cl.image)} sizes="96px" width={cl.image.w} height={cl.image.h} alt={cl.image.alt[locale]} loading="lazy" decoding="async" style={{ objectPosition: cl.image.pos }} />
                        </span>
                        <span className={s.carName}><strong>{cl.label}</strong><small>{modelNames(cl)}</small></span>
                      </th>
                      <td data-label={c.fares.paxLabel}><span className={s.pax}><Users {...I} size={15} /> {cl.maxSeats ? c.fares.paxUpTo(cl.maxSeats) : c.fares.paxAsk}</span></td>
                      <td data-label={c.fares.fareLabel}>{p == null ? <span className={s.onWa}>{c.fares.onWa}</span> : <span className={s.fare}><small>{c.fares.from}</small> {c.sar(p)}</span>}</td>
                      <td className={s.rowBtns}>
                        <Wa text={c.rowWa(cl.label, modelNames(cl), p == null ? null : c.sar(p))} cta="fare-table" label={p == null ? c.fares.getPrice : c.fares.book} className={s.wa} />
                        <a href="#book" data-booking-fill data-fill-vehicle={cl.fill} className={s.ghost}>{c.fares.select}</a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className={s.small}><Luggage {...I} size={15} /> {c.fares.small}</p>
        </div>
      </section>

      {/* ── Pickup chips ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="bd-pickup">
        <div className="container">
          <div className={s.pickupGrid}>
            <Head id="bd-pickup" kicker={c.pickup.kicker} title={c.pickup.title} intro={c.pickup.intro} />
            <ul className={s.chipList}>
              {c.pickups.map((p) => (
                <li key={p.name}>
                  <a href="#book" data-booking-fill data-fill-from={p.fill} className={s.chip}>
                    {p.kind === "airport" ? <Plane {...I} size={15} /> : p.kind === "hotel" ? <Hotel {...I} size={15} /> : <MapPin {...I} size={15} />} {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className={s.note}><Info {...I} size={15} /> {c.hotelNote}</p>
        </div>
      </section>

      {/* ── Arrival guide: Dammam | Al Khobar ── */}
      <section className={s.sec} aria-labelledby="bd-guide">
        <div className="container">
          <Head id="bd-guide" kicker={c.guide.kicker} title={c.guide.title} intro={rich(c.guide.intro)} />
          <VisualTabs
            label={c.guide.tabLabel}
            cls={{ list: s.tabs, tab: s.tab, active: s.tabOn, panel: s.panel }}
            tabs={[{ id: "dammam", label: c.guide.dammam.tab }, { id: "khobar", label: c.guide.khobar.tab }]}
            panels={[
              <CityPanel key="d" c={c} data={c.guide.dammam} Fwd={Fwd}
                img={{ src: "/images/distance/dammam-800.webp", srcSet: "/images/distance/dammam-800.webp 800w, /images/distance/dammam.webp 1536w", w: 1536, h: 1024 }} />,
              <CityPanel key="k" c={c} data={c.guide.khobar} Fwd={Fwd}
                img={{ src: "/images/bahrain-to-dammam/al-khobar-water-tower-promenade-800.webp", srcSet: "/images/bahrain-to-dammam/al-khobar-water-tower-promenade-800.webp 800w, /images/bahrain-to-dammam/al-khobar-water-tower-promenade-1200.webp 1200w", w: 1448, h: 1086 }} />,
            ]}
          />
          <p className={s.note}><Info {...I} size={15} /> {c.hotelNote}</p>
        </div>
      </section>

      {/* ── Documents ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="bd-docs">
        <div className="container">
          <div className={s.docs}>
            <div>
              <Head id="bd-docs" kicker={c.docs.kicker} title={c.docs.title} />
              <p className={s.text}>{c.docs.text}</p>
            </div>
            <ul className={s.checklist}>
              {c.docs.items.map((d) => <li key={d}><FileCheck2 {...I} size={17} /> {d}</li>)}
              <li className={s.checkWarn}><ShieldCheck {...I} size={17} /> {c.docs.warn}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={s.sec} aria-labelledby="bd-faq">
        <div className="container">
          <Head id="bd-faq" kicker={c.faq.kicker} title={c.faq.title} />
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

      {/* ── Onward ── */}
      <section className={`${s.sec} ${s.navyBand}`} aria-labelledby="bd-more">
        <div className="container">
          <Head id="bd-more" kicker={c.more.kicker} title={c.more.title} dark />
          <p className={s.textDark}>{rich(c.more.text)}</p>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="bd-final">
        <div className="container">
          <div className={s.finalBox}>
            <div>
              <h2 id="bd-final">{c.final.title}</h2>
              <p>{c.final.text(from)}</p>
              <p className={s.updated}><CalendarClock {...I} size={14} /> {c.final.updated} {c.updated}</p>
            </div>
            <div className={s.finalBtns}>
              <Wa text={waMain} cta="final-cta" label={c.final.wa} className={s.waBig} />
              <a href="#book" className={s.solid}><Route {...I} size={16} /> {c.final.quote}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Back to the country hub (Dec 2026); renders nothing on Arabic paths. */}
      {locale === "en" && <HubBackLink path="/bahrain-to-dammam-taxi-service" />}
      <RouteCtaBar waText={waMain} locale={locale} />
    </main>
  );
}
