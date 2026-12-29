import Link from "@/components/IntentLink";
import {
  BadgeCheck, Building2, Car, Clock, Coffee, ExternalLink, Flag, Fuel, Hotel, Info, Landmark, Luggage,
  MapPin, Plane, ShieldCheck, Tag, User, Users, Wallet,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import RouteMap from "@/components/RouteMap";
import InView from "@/components/InView";
import { WhatsAppIcon } from "@/components/Icons";
import { rich, plain } from "@/components/ArticlePage";
import { waLink } from "@/lib/contact";
import { breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import {
  RD_CATEGORIES, RD_FAQS, RD_FROM_PRICE, RD_HOTELS, RD_PATH, RD_PLACES, RD_STOPS, RD_VEHICLES,
  rdVehicle, sar, vehicleWa, type Lang,
} from "@/lib/riyadhDoha";
import { RD_COPY } from "@/lib/riyadhDohaCopy";
import ReviewsSection from "./ReviewsSection";
import s from "./RiyadhDohaPage.module.css";
import HubBackLink from "@/components/hub/HubBackLink";

/**
 * /riyadh-to-qatar-taxi-service and /ar/riyadh-to-qatar-taxi-service
 * (redesign brief, 4 Dec 2026). Static: the only client code is the booking
 * form (HeroSearchBar, which saves the booking on this page) and the route
 * map animation. "Select this vehicle", "Ride to …" and the hotel buttons
 * are plain links to #book carrying data-booking-fill, which the form reads.
 */

const ICON = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const STOP_ICONS = [MapPin, Coffee, Flag, ShieldCheck, Building2];
const INCLUDED_ICONS: Record<string, typeof Car> = { car: Car, user: User, fuel: Fuel, shield: ShieldCheck, clock: Clock, coffee: Coffee };

function WaLink({ text, cta, className, children }: { text: string; cta: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={waLink(text)} data-wa-cta={cta} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function RiyadhDohaPage({ lang }: { lang: Lang }) {
  const c = RD_COPY[lang];
  const ar = lang === "ar";
  const path = ar ? `/ar${RD_PATH}` : RD_PATH;
  const faqs = RD_FAQS[lang];

  const schemas = [
    serviceSchema({
      name: ar ? "تاكسي من الرياض إلى الدوحة" : "Riyadh to Doha Taxi",
      description: plain(c.sub),
      url: path,
      areaServed: ["Riyadh", "Doha"],
      airportsServed: [
        { name: "King Khalid International Airport", iataCode: "RUH" },
        { name: "Hamad International Airport", iataCode: "DOH" },
      ],
      offers: RD_VEHICLES.flatMap((v) => (v.amount == null ? [] : [{ name: v.name[lang], price: v.amount, priceCurrency: "SAR" }])),
      startingPrice: true,
      image: "/og/riyadh-to-qatar-taxi.webp",
    }),
    breadcrumbSchema([
      { name: c.breadcrumb[0], path: c.breadcrumbHrefs[0] },
      { name: c.breadcrumb[1], path: c.breadcrumbHrefs[1] },
      { name: c.breadcrumb[2], path },
    ]),
    faqSchema(faqs.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];

  const stopNames = Object.fromEntries(RD_STOPS.map((st) => [st.id, st.name[lang]]));

  return (
    <main className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={s.hero}>
        <div className="container">
          <nav aria-label={ar ? "مسار التنقل" : "Breadcrumb"} className={s.crumbs}>
            <Link href={c.breadcrumbHrefs[0]}>{c.breadcrumb[0]}</Link>
            <span aria-hidden="true">/</span>
            <Link href={c.breadcrumbHrefs[1]}>{c.breadcrumb[1]}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{c.breadcrumb[2]}</span>
          </nav>
          <p className={s.eyebrow}>{c.eyebrow}</p>
          <h1 className={s.h1}>{c.h1}</h1>
          <p className={s.sub}>{c.sub}</p>
          <div className={s.heroRow}>
            <ul className={s.chips}>
              {c.chips.map((chip) => (
                <li key={chip} className={s.chip}><BadgeCheck size={15} strokeWidth={2} aria-hidden="true" />{chip}</li>
              ))}
            </ul>
            <p className={s.priceBadge}><Tag size={16} strokeWidth={2} aria-hidden="true" />{c.fromBadge(sar(RD_FROM_PRICE, lang))}</p>
          </div>
        </div>
      </section>

      <section id="book" className={s.bookStage} aria-label={c.bookHeading}>
        <div className="container">
          <HeroSearchBar
            locale={lang}
            fixedMode="transfers"
            initialFrom={c.from}
            initialTo={c.to}
            vehicles={RD_VEHICLES.map((v) => ({ value: v.slug, label: v.name[lang] }))}
            formLocation="riyadh_doha_page"
            listenForFill
          />
        </div>
      </section>

      {/* ── Intro ────────────────────────────────────────── */}
      <section className={s.section}>
        <div className={`container ${s.narrow}`}>
          <h2 className={s.h2}>{c.introTitle}</h2>
          {c.intro.map((p, i) => <p key={i} className={s.lead}>{rich(p)}</p>)}
        </div>
      </section>

      {/* ── The road ─────────────────────────────────────── */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <h2 className={s.h2}>{c.routeTitle}</h2>
          <p className={s.sectionIntro}>{c.routeIntro}</p>
          <InView className={s.stepsWrap}>
          <span className={s.stepsLine} aria-hidden="true"><span className={s.stepsDots} /></span>
          <ol className={s.steps}>
            {RD_STOPS.map((st, i) => {
              const Icon = STOP_ICONS[i];
              return (
                <li key={st.id} className={s.step}>
                  <span className={s.stepIcon}><Icon {...ICON} /></span>
                  <div className={s.stepBody}>
                    <h3 className={s.stepName}>{st.name[lang]}</h3>
                    {st.leg && <p className={s.stepLeg}>{st.leg[lang]}</p>}
                    <p className={s.stepText}>{st.text[lang]}</p>
                  </div>
                </li>
              );
            })}
          </ol>
          </InView>
          <RouteMap
            label={c.mapLabel}
            names={{ riyadh: stopNames.riyadh, ahsa: stopNames.ahsa.replace(/ \(.*\)$/, ""), border: c.mapBorder, doha: stopNames.doha }}
            sea={c.mapSea}
            countries={c.mapCountries}
          />
          <p className={s.routeTotal}><Clock size={18} strokeWidth={2} aria-hidden="true" /><span>{rich(c.routeTotal)}</span></p>
          <p className={s.note}>{rich(c.routeNote)}</p>

          <div className={s.compare} id="distance">
            <h2 className={s.h2}>{c.timeTitle}</h2>
            <p className={s.sectionIntro}>{c.timeIntro}</p>
            <div className={s.tableWrap} role="region" aria-label={c.timeTitle} tabIndex={0}>
              <table className={s.table}>
                <thead><tr>{c.timeHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {c.timeRows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}
                </tbody>
              </table>
            </div>
            {c.timeMore && <p className={s.note}>{rich(c.timeMore)}</p>}

            <h2 className={`${s.h2} ${s.compareH2}`}>{c.vsTitle}</h2>
            <p className={s.sectionIntro}>{c.vsIntro}</p>
            <div className={s.tableWrap} role="region" aria-label={c.vsTitle} tabIndex={0}>
              <table className={s.table}>
                <thead><tr>{c.vsHead.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {c.vsRows.map(([k, a, b]) => <tr key={k}><th scope="row">{k}</th><td>{a}</td><td>{b}</td></tr>)}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── Vehicles & prices ────────────────────────────── */}
      <section className={s.section} id="prices">
        <div className="container">
          <h2 className={s.h2}>{c.pricesTitle}</h2>
          <p className={s.sectionIntro}>{c.pricesIntro}</p>
          <div className={s.catGrid}>
            {RD_CATEGORIES.map((cat) => (
              <article key={cat.id} className={s.catCard}>
                <header className={s.catHead}>
                  <h3 className={s.catTitle}>{cat.title[lang]}</h3>
                  <span className={s.catTag}>{cat.tag[lang]}</span>
                </header>
                <ul className={s.vehicleList}>
                  {cat.vehicles.map((slug) => {
                    const v = rdVehicle(slug);
                    return (
                      <li key={slug} className={s.vehicle}>
                        <div className={s.thumb}>
                          {v.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={`${v.image}-400.webp`}
                              srcSet={`${v.image}-400.webp 400w, ${v.image}.webp 800w`}
                              sizes="(max-width: 767px) 112px, 128px"
                              width={400}
                              height={300}
                              alt={v.alt[lang]}
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <span className={s.thumbEmpty} role="img" aria-label={v.alt[lang]}>
                              <Car size={26} strokeWidth={1.6} aria-hidden="true" />
                              <span>{c.photoSoon}</span>
                            </span>
                          )}
                        </div>
                        <div className={s.vehicleInfo}>
                          <h4 className={s.vehicleName}>{v.name[lang]}</h4>
                          {(v.seats || v.bags != null) && (
                            <p className={s.specs}>
                              {v.seats && <span><Users size={14} strokeWidth={2} aria-hidden="true" />{v.seats[lang]}</span>}
                              {v.bags != null && <span><Luggage size={14} strokeWidth={2} aria-hidden="true" />{c.bagsLabel(v.bags)}</span>}
                            </p>
                          )}
                          <p className={s.price}>{v.amount == null ? c.onRequest : <strong>{c.fromPrice(sar(v.amount, lang))}</strong>}</p>
                        </div>
                        <div className={s.vehicleActions}>
                          <WaLink text={vehicleWa(v, lang)} cta="vehicle-card" className={s.waBtn}>
                            <WhatsAppIcon size={16} /> {v.amount == null ? c.quoteWa : c.bookWa}
                          </WaLink>
                          <a href="#book" data-booking-fill data-fill-vehicle={v.slug} className={s.selectLink}>{c.select}</a>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
          <ul className={s.priceNotes}>
            {c.priceNotes.map((n) => <li key={n}><Info size={15} strokeWidth={2} aria-hidden="true" />{n}</li>)}
          </ul>
          <Link href={c.nadecTeaser.href} className={s.teaser}>
            <MapPin size={16} strokeWidth={2} aria-hidden="true" />{c.nadecTeaser.text}<span aria-hidden="true" className={s.teaserArrow}>→</span>
          </Link>
        </div>
      </section>

      {/* ── Customer reviews (Mike's Riyadh → Doha review first) ── */}
      <ReviewsSection lang={lang} pinFirst="riyadh-doha" />

      {/* ── Included & payment ───────────────────────────── */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <h2 className={s.h2}>{c.includedTitle}</h2>
          <ul className={s.iconGrid}>
            {c.included.map((it) => {
              const Icon = INCLUDED_ICONS[it.icon];
              return (
                <li key={it.title} className={s.iconItem}>
                  <span className={s.iconBadge}><Icon {...ICON} /></span>
                  <div>
                    <h3 className={s.iconTitle}>{it.title}</h3>
                    <p className={s.iconText}>{it.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className={s.payGrid}>
            <div className={s.payCard}>
              <h3 className={s.payTitle}><Wallet {...ICON} />{c.payTitle}</h3>
              <ul className={s.payList}>{c.pay.map((p) => <li key={p}>{rich(p)}</li>)}</ul>
              <p className={s.payNote}>{rich(c.payNote)}</p>
            </div>
            <div className={s.payCard}>
              <h3 className={s.payTitle}><Plane {...ICON} />{c.airportTitle}</h3>
              <p className={s.payNote}>{rich(c.airport)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Places ───────────────────────────────────────── */}
      <section className={s.section}>
        <div className="container">
          <h2 className={s.h2}>{c.placesTitle}</h2>
          <p className={s.sectionIntro}>{c.placesIntro}</p>
          <ul className={s.cardGrid}>
            {RD_PLACES.map((pl) => (
              <li key={pl.id} className={s.placeCard}>
                <div className={s.slot} aria-hidden="true"><Landmark size={28} strokeWidth={1.5} /></div>
                <div className={s.cardBody}>
                  <p className={s.cardArea}><MapPin size={13} strokeWidth={2} aria-hidden="true" />{pl.area[lang]}</p>
                  <h3 className={s.cardTitle}>{pl.name[lang]}</h3>
                  <p className={s.cardText}>{pl.text[lang]}</p>
                  <p className={s.bestFor}><span>{c.bestFor}</span> {pl.bestFor[lang]}</p>
                  <div className={s.cardActions}>
                    <a href="#book" data-booking-fill data-fill-to={pl.fillTo[lang]} className={s.rideBtn}>{c.rideTo(pl.name[lang])}</a>
                    <WaLink text={c.placeWa(pl.fillTo[lang])} cta="place-card" className={s.waText}>
                      <WhatsAppIcon size={14} /> {c.orWa}
                    </WaLink>
                    {!ar && pl.href && <Link href={pl.href} className={s.guideLink}>{c.guideLink}<span className="sr-only">: {pl.name[lang]}</span></Link>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.tip}><Info size={16} strokeWidth={2} aria-hidden="true" />{rich(c.placesTip)}</p>
          {c.placesMore && <p className={s.note}>{rich(c.placesMore)}</p>}
        </div>
      </section>

      {/* ── Hotels ───────────────────────────────────────── */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <h2 className={s.h2}>{c.hotelsTitle}</h2>
          <p className={s.sectionIntro}>{c.hotelsIntro}</p>
          <ul className={s.hotelGrid}>
            {RD_HOTELS.map((h) => (
              <li key={h.id} className={s.hotelCard}>
                <div className={s.slotSmall} aria-hidden="true"><Hotel size={22} strokeWidth={1.6} /></div>
                <div className={s.cardBody}>
                  <h3 className={s.cardTitle}>{h.name[lang]}</h3>
                  <p className={s.cardArea}><MapPin size={13} strokeWidth={2} aria-hidden="true" />{h.area[lang]} · {h.type[lang]}</p>
                  <div className={s.cardActions}>
                    <a href="#book" data-booking-fill data-fill-to={c.hotelFill(h.name[lang])} className={s.rideBtn}>{c.rideHotel(h.name[lang])}</a>
                    <WaLink text={c.hotelWa(h.name[lang])} cta="hotel-card" className={s.waText}>
                      <WhatsAppIcon size={14} /> {c.orWa}
                    </WaLink>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Visa & entry ─────────────────────────────────── */}
      <section className={s.section}>
        <div className="container">
          <h2 className={s.h2}>{c.visaTitle}</h2>
          <p className={s.sectionIntro}>{c.visaIntro}</p>
          <ul className={s.infoGrid}>
            {c.visaCards.map((v) => (
              <li key={v.title} className={s.infoCard}>
                <h3 className={s.infoTitle}>{v.title}</h3>
                <p className={s.cardText}>{rich(v.text)}</p>
              </li>
            ))}
          </ul>
          <div className={s.sources}>
            <h3 className={s.sourcesTitle}>{c.linksTitle}</h3>
            <ul className={s.sourceList}>
              {c.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer nofollow" className={s.sourceLink}>
                    {l.label} <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <span className={s.sourceNote}>{l.note}</span>
                </li>
              ))}
            </ul>
            <p className={s.sourceNote}>{c.linksNote}</p>
          </div>
          <p className={s.disclaimer} role="note"><Info size={18} strokeWidth={2} aria-hidden="true" />{c.disclaimer}</p>
        </div>
      </section>

      {/* ── Exit & re-entry ──────────────────────────────── */}
      <section className={`${s.section} ${s.tint}`}>
        <div className={`container ${s.narrow}`}>
          <h2 className={s.h2}>{c.exitTitle}</h2>
          {c.exitText.map((p, i) => <p key={i} className={s.lead}>{rich(p)}</p>)}
          <WaLink text={c.exitWa} cta="exit-reentry" className={s.waBtnLg}>
            <WhatsAppIcon size={18} /> {c.exitCta}
          </WaLink>
          <p className={s.disclaimer} role="note"><Info size={18} strokeWidth={2} aria-hidden="true" />{c.disclaimer}</p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section className={s.section}>
        <div className="container">
          <h2 className={s.h2}>{c.faqTitle}</h2>
          <dl className={s.faqGrid}>
            {faqs.map((f) => (
              <div key={f.q} className={s.faqItem}>
                <dt className={s.faqQ}>{f.q}</dt>
                <dd className={s.faqA}>{rich(f.a)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Return + related ─────────────────────────────── */}
      <section className={`${s.section} ${s.tint}`}>
        <div className="container">
          <div className={s.returnStrip}>
            <h2 className={s.returnTitle}>{c.returnTitle}</h2>
            <p>{rich(c.returnText)}</p>
          </div>
          <h2 className={s.h2}>{c.relatedTitle}</h2>
          <ul className={s.relatedGrid}>
            {c.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className={s.relatedLink}><Car size={16} strokeWidth={2} aria-hidden="true" />{r.label}</Link>
              </li>
            ))}
          </ul>
          {c.alsoUseful && <p className={s.note}>{rich(c.alsoUseful)}</p>}
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────── */}
      <section className={s.finalCta}>
        <div className={`container ${s.narrow}`}>
          <h2 className={s.finalTitle}>{c.ctaTitle}</h2>
          <p className={s.finalText}>{c.ctaText}</p>
          <div className={s.finalActions}>
            <a href="#book" className={s.finalBook}>{c.ctaBook}</a>
            <WaLink text={c.ctaWaMessage} cta="final-cta" className={s.finalWa}>
              <WhatsAppIcon size={18} /> {c.ctaWa}
            </WaLink>
          </div>
        </div>
      </section>
    {/* Back to the country hub (Dec 2026); renders nothing on Arabic paths. */}
    <HubBackLink path={path} />
    </main>
  );
}
