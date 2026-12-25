import Link from "@/components/IntentLink";
import {
  ArrowRight, ArrowLeftRight, BadgeCheck, BedDouble, Briefcase, Building2, Car, Castle, ChevronDown, CircleCheck,
  Clock, Coffee, ExternalLink, FerrisWheel, Flag, Gem, Info, Landmark, Luggage, MapPin, Mountain, Navigation,
  Plane, PlaneTakeoff, Route, ShieldCheck, Tag, Users,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import RouteMap from "@/components/RouteMap";
import { WhatsAppIcon } from "@/components/Icons";
import { rich, plain } from "@/components/ArticlePage";
import { waLink } from "@/lib/contact";
import { breadcrumbSchema, faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { RD_CATEGORIES, RD_FROM_PRICE, RD_VEHICLES, rdVehicle, sar, type Lang, type RdVehicle } from "@/lib/riyadhDoha";
import {
  DR_FAQS, DR_HOTEL_GROUPS, DR_MAP_ROUTE, DR_PATH, DR_PLACES, DR_STOPS, KKIA_GMAPS, KKIA_MAP_ROUTE, NADEC_FILL,
  NADEC_GMAPS, NADEC_MAP_ROUTE, NADEC_PRICE, NADEC_VEHICLE, ROUTE_GMAPS, drExtraPlaces, drMapStops, kkiaMapStops,
  nadecMapStops, type DrPlace,
} from "@/lib/dohaRiyadh";
import { DR_COPY } from "@/lib/dohaRiyadhCopy";
import ReviewsSection from "./ReviewsSection";
import s from "./DohaRiyadhPage.module.css";
import HubBackLink from "@/components/hub/HubBackLink";

/**
 * /qatar-to-riyadh-taxi-service and /ar/qatar-to-riyadh-taxi-service
 * (redesign brief, 7 Dec 2026). Same theme and building blocks as the
 * Riyadh → Doha page (booking form, route map, vehicle data) but its own
 * layout: split hero, vertical journey timeline with stat cards, the NADEC
 * ↔ Doha feature, category rows of photo cards, a KKIA stat strip, hotel
 * carousels, image-led place cards and an accordion FAQ.
 *
 * Static: the only client code is the booking form and the map animation.
 * Every "Select …", "Ride to …" and hotel button is a plain link to #book
 * with data-booking-fill (+ data-fill-from / -to / -vehicle) that the form
 * reads.
 */

const ICON = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const STOP_ICONS = [MapPin, Flag, ShieldCheck, Coffee, Building2];
const PLACE_ICONS: Record<DrPlace["icon"], typeof Car> = {
  heritage: Castle, fort: Castle, museum: Landmark, palace: Landmark, tower: Building2, lights: FerrisWheel, cliff: Mountain, city: Building2,
};
const GROUP_ICONS: Record<string, typeof Car> = { luxury: Gem, business: Briefcase, value: BedDouble };

function WaLink({ text, cta, className, children }: { text: string; cta: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={waLink(text)} data-wa-cta={cta} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

function vehicleWa(v: RdVehicle, lang: Lang): string {
  if (lang === "ar") {
    return v.amount == null
      ? `مرحباً، أريد عرض سعر لرحلة من الدوحة إلى الرياض بسيارة ${v.name.ar}`
      : `مرحباً، أريد حجز رحلة من الدوحة إلى الرياض بسيارة ${v.name.ar} (من ${sar(v.amount, "ar")})`;
  }
  return v.amount == null
    ? `Hi, I'd like a quote for Doha to Riyadh in a ${v.name.en}`
    : `Hi, I want to book Doha to Riyadh in a ${v.name.en} (from ${v.amount.toLocaleString("en-US")} SAR)`;
}

function MapsLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer nofollow" className={s.mapsLink}>
      <Navigation size={15} strokeWidth={2} aria-hidden="true" />{label}<ExternalLink size={13} strokeWidth={2} aria-hidden="true" />
    </a>
  );
}

export default function DohaRiyadhPage({ lang }: { lang: Lang }) {
  const c = DR_COPY[lang];
  const ar = lang === "ar";
  const path = ar ? `/ar${DR_PATH}` : DR_PATH;
  const faqs = DR_FAQS[lang];
  const ertiga = rdVehicle(NADEC_VEHICLE);
  const fill = NADEC_FILL[lang];
  const mapProps = { sea: c.mapSea, countries: c.mapCountries };

  const schemas = [
    serviceSchema({
      name: ar ? "تاكسي من الدوحة إلى الرياض" : "Taxi from Doha to Riyadh",
      description: plain(c.sub),
      url: path,
      areaServed: ["Doha", "Riyadh"],
      airportsServed: [
        { name: "Hamad International Airport", iataCode: "DOH" },
        { name: "King Khalid International Airport", iataCode: "RUH" },
      ],
      offers: [
        ...RD_VEHICLES.flatMap((v) => (v.amount == null ? [] : [{ name: v.name[lang], price: v.amount, priceCurrency: "SAR" }])),
        { name: ar ? "نادك (الرياض) ↔ الدوحة، سوزوكي إرتيغا" : "NADEC (Riyadh) ↔ Doha, Suzuki Ertiga", price: NADEC_PRICE, priceCurrency: "SAR" },
      ],
      startingPrice: true,
      image: "/images/home/routes/qatar-to-riyadh-route.webp",
    }),
    breadcrumbSchema([
      { name: c.breadcrumb[0], path: c.breadcrumbHrefs[0] },
      { name: c.breadcrumb[1], path: c.breadcrumbHrefs[1] },
      { name: c.breadcrumb[2], path },
    ]),
    faqSchema(faqs.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];

  return (
    <main className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: text + photo card ─────────────────────── */}
      <section className={s.hero}>
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <nav aria-label={ar ? "مسار التنقل" : "Breadcrumb"} className={s.crumbs}>
              <Link href={c.breadcrumbHrefs[0]}>{c.breadcrumb[0]}</Link>
              <span aria-hidden="true">/</span>
              <Link href={c.breadcrumbHrefs[1]}>{c.breadcrumb[1]}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{c.breadcrumb[2]}</span>
            </nav>
            <p className={s.eyebrow}><Route size={15} strokeWidth={2} aria-hidden="true" />{c.eyebrow}</p>
            <h1 className={s.h1}>{c.h1}</h1>
            <p className={s.sub}>{c.sub}</p>
            <p className={s.priceBadge}><Tag size={16} strokeWidth={2} aria-hidden="true" />{c.fromBadge(sar(RD_FROM_PRICE, lang))}</p>
            <ul className={s.chips}>
              {c.chips.map((chip) => (
                <li key={chip}><BadgeCheck size={15} strokeWidth={2} aria-hidden="true" />{chip}</li>
              ))}
            </ul>
          </div>
          <figure className={s.heroCard}>
            {/* Desktop only (hidden under 1024px, so phones never fetch it). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/home/routes/qatar-to-riyadh-route.webp"
              srcSet="/images/home/routes/qatar-to-riyadh-route-400.webp 400w, /images/home/routes/qatar-to-riyadh-route.webp 800w"
              sizes="(min-width: 1280px) 520px, 40vw"
              width={800}
              height={600}
              alt={c.heroAlt}
              loading="lazy"
              decoding="async"
              className={s.heroImg}
            />
            <ul className={s.heroStats}>
              {c.heroStats.map((st) => (
                <li key={st.label}><strong>{st.value}</strong><span>{st.label}</span></li>
              ))}
            </ul>
          </figure>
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
            formLocation="doha_riyadh_page"
            listenForFill
            extraPlaces={drExtraPlaces(lang)}
          />
        </div>
      </section>

      {/* ── Intro: split ────────────────────────────────── */}
      <section className={s.section}>
        <div className={`container ${s.introGrid}`}>
          <div>
            <h2 className={s.h2}>{c.introTitle}</h2>
            {c.intro.map((p, i) => <p key={i} className={s.lead}>{rich(p)}</p>)}
          </div>
          <aside className={s.whyCard}>
            <h3 className={s.whyTitle}>{c.whyTitle}</h3>
            <ul className={s.whyList}>
              {c.why.map((w) => <li key={w}><CircleCheck size={18} strokeWidth={2} aria-hidden="true" />{w}</li>)}
            </ul>
          </aside>
        </div>
      </section>

      {/* ── The road: timeline + stats + map ────────────── */}
      <section className={`${s.section} ${s.sand}`}>
        <div className="container">
          <h2 className={s.h2}>{c.routeTitle}</h2>
          <p className={s.sectionIntro}>{c.routeIntro}</p>
          <div className={s.routeGrid}>
            <ol className={s.timeline}>
              {DR_STOPS.map((st, i) => {
                const Icon = STOP_ICONS[i];
                return (
                  <li key={st.id} className={s.tlItem}>
                    {st.leg && <p className={s.tlLeg}><Car size={14} strokeWidth={2} aria-hidden="true" />{st.leg[lang]}</p>}
                    <div className={s.tlStop}>
                      <span className={s.tlNode}><Icon {...ICON} /></span>
                      <div>
                        <h3 className={s.tlName}>{st.name[lang]}</h3>
                        <p className={s.tlText}>{st.text[lang]}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className={s.routeSide}>
              <ul className={s.statGrid}>
                {c.routeStats.map((st) => (
                  <li key={st.label} className={s.statCard}><strong>{st.value}</strong><span>{st.label}</span></li>
                ))}
              </ul>
              <RouteMap label={c.mapLabel} route={{ d: DR_MAP_ROUTE, stops: drMapStops(lang) }} {...mapProps} className={s.mapFrame} />
              <MapsLink href={ROUTE_GMAPS} label={c.openMaps} />
            </div>
          </div>
          <p className={s.callout}><ShieldCheck size={20} strokeWidth={2} aria-hidden="true" /><span>{rich(c.borderNote)}</span></p>
        </div>
      </section>

      {/* ── NADEC ↔ Doha (highlighted) ──────────────────── */}
      <section id="nadec" className={s.nadecSection} aria-labelledby="nadec-title">
        <div className="container">
          <div className={s.nadec}>
            <div className={s.nadecBody}>
              <p className={s.nadecKicker}><ArrowLeftRight size={15} strokeWidth={2} aria-hidden="true" />{c.nadecKicker}</p>
              <h2 id="nadec-title" className={s.nadecTitle}>{c.nadecTitle}</h2>
              <p className={s.nadecLead}>{c.nadecLead}</p>
              <dl className={s.nadecFacts}>
                {c.nadecFacts.map((f) => (
                  <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
                ))}
              </dl>
              <div className={s.nadecOffer}>
                <div className={s.nadecPrice}>
                  <span>{c.nadecPriceLabel}</span>
                  <strong>{sar(NADEC_PRICE, lang)}</strong>
                  <span>{c.nadecPriceNote}</span>
                </div>
                <div className={s.nadecCar}>
                  {ertiga.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`${ertiga.image}-400.webp`} width={400} height={300} alt={ertiga.alt[lang]} loading="lazy" decoding="async" />
                  )}
                  <div>
                    <p className={s.nadecCarName}>{ertiga.name[lang]}</p>
                    <p className={s.nadecCarTag}>{c.nadecVehicleTag}</p>
                  </div>
                </div>
              </div>
              <div className={s.nadecActions}>
                <WaLink text={c.nadecWa} cta="nadec-doha" className={s.waBtn}>
                  <WhatsAppIcon size={18} /> {c.nadecWaCta}
                </WaLink>
                <a href="#book" data-booking-fill data-fill-from={fill.nadec} data-fill-to={fill.doh} data-fill-vehicle={NADEC_VEHICLE} className={s.goldBtn}>
                  {c.nadecSelect}
                </a>
              </div>
              <a href="#book" data-booking-fill data-fill-from={fill.doh} data-fill-to={fill.nadec} data-fill-vehicle={NADEC_VEHICLE} className={s.nadecReverse}>
                {c.nadecReverse}
              </a>
            </div>
            <div className={s.nadecMap}>
              <RouteMap label={c.nadecMapLabel} route={{ d: NADEC_MAP_ROUTE, stops: nadecMapStops(lang) }} {...mapProps} className={s.mapFrameDark} />
              <MapsLink href={NADEC_GMAPS} label={c.openMaps} />
            </div>
          </div>
          <p className={s.nadecNote}><Info size={15} strokeWidth={2} aria-hidden="true" />{c.nadecNote}</p>
        </div>
      </section>

      {/* ── Vehicles & prices: one row per class ────────── */}
      <section className={s.section} id="prices">
        <div className="container">
          <h2 className={s.h2}>{c.pricesTitle}</h2>
          <p className={s.sectionIntro}>{c.pricesIntro}</p>
          <div className={s.classRows}>
            {RD_CATEGORIES.map((cat) => {
              const vs = cat.vehicles.map(rdVehicle);
              const priced = vs.flatMap((v) => (v.amount == null ? [] : [v.amount]));
              return (
                <div key={cat.id} className={s.classRow}>
                  <header className={s.classHead}>
                    <h3 className={s.classTitle}>{cat.title[lang]}</h3>
                    <p className={s.classTag}>{cat.tag[lang]}</p>
                    {priced.length > 0 && <p className={s.classFrom}>{c.fromPrice(sar(Math.min(...priced), lang))}</p>}
                  </header>
                  <ul className={s.vehicleGrid}>
                    {vs.map((v) => (
                      <li key={v.slug} className={s.vehicleCard}>
                        <div className={s.vehicleImg}>
                          {v.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={`${v.image}-400.webp`}
                              srcSet={`${v.image}-400.webp 400w, ${v.image}.webp 800w`}
                              sizes="(max-width: 767px) 90vw, 280px"
                              width={400}
                              height={300}
                              alt={v.alt[lang]}
                              loading="lazy"
                              decoding="async"
                            />
                          ) : (
                            <span className={s.imgEmpty} role="img" aria-label={v.alt[lang]}>
                              <Car size={26} strokeWidth={1.6} aria-hidden="true" /><span>{c.photoSoon}</span>
                            </span>
                          )}
                        </div>
                        <div className={s.vehicleBody}>
                          <h4 className={s.vehicleName}>{v.name[lang]}</h4>
                          {(v.seats || v.bags != null) && (
                            <p className={s.specs}>
                              {v.seats && <span><Users size={14} strokeWidth={2} aria-hidden="true" />{v.seats[lang]}</span>}
                              {v.bags != null && <span><Luggage size={14} strokeWidth={2} aria-hidden="true" />{c.bagsLabel(v.bags)}</span>}
                            </p>
                          )}
                          <p className={s.vehiclePrice}>
                            {v.amount == null ? c.onRequest : <><strong>{c.fromPrice(sar(v.amount, lang))}</strong><span>{c.perCar}</span></>}
                          </p>
                          <div className={s.vehicleActions}>
                            <WaLink text={vehicleWa(v, lang)} cta="vehicle-card" className={s.waBtnSm}>
                              <WhatsAppIcon size={15} /> {v.amount == null ? c.quoteWa : c.bookWa}
                            </WaLink>
                            <a href="#book" data-booking-fill data-fill-vehicle={v.slug} className={s.textBtn}>{c.select}</a>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <ul className={s.noteGrid}>
            {c.priceNotes.map((n) => <li key={n}><Info size={16} strokeWidth={2} aria-hidden="true" /><span>{rich(n)}</span></li>)}
          </ul>
        </div>
      </section>

      {/* ── Customer reviews (Duncan's Doha → Riyadh review first) ── */}
      <ReviewsSection lang={lang} pinFirst="doha-riyadh" />

      {/* ── Doha → KKIA ─────────────────────────────────── */}
      <section className={`${s.section} ${s.navyBand}`}>
        <div className="container">
          <h2 className={s.h2Light}>{c.kkiaTitle}</h2>
          <p className={s.introLight}>{c.kkiaIntro}</p>
          <ul className={s.strip}>
            {c.kkiaStats.map((st) => (
              <li key={st.label}><strong>{st.value}</strong><span>{st.label}</span></li>
            ))}
          </ul>
          <div className={s.kkiaGrid}>
            <div>
              <RouteMap label={c.kkiaMapLabel} route={{ d: KKIA_MAP_ROUTE, stops: kkiaMapStops(lang) }} {...mapProps} className={s.mapFrameDark} />
              <MapsLink href={KKIA_GMAPS} label={c.openMaps} />
            </div>
            <div className={s.kkiaText}>
              <p className={s.kkiaAdvice}><PlaneTakeoff size={22} strokeWidth={2} aria-hidden="true" /><span>{rich(c.kkiaAdvice)}</span></p>
              <div className={s.kkiaActions}>
                <a href="#book" data-booking-fill data-fill-to={c.kkiaFill} className={s.goldBtn}>
                  <Plane size={17} strokeWidth={2} aria-hidden="true" />{c.kkiaCta}
                </a>
                <WaLink text={c.kkiaWa} cta="kkia" className={s.waBtn}>
                  <WhatsAppIcon size={17} /> {c.ctaWa}
                </WaLink>
              </div>
              {c.kkiaMore && <p className={s.kkiaMore}>{rich(c.kkiaMore)}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* ── Hotels: one carousel per group ──────────────── */}
      <section className={`${s.section} ${s.sand}`}>
        <div className="container">
          <h2 className={s.h2}>{c.hotelsTitle}</h2>
          <p className={s.sectionIntro}>{c.hotelsIntro}</p>
          {DR_HOTEL_GROUPS.map((g) => {
            const GIcon = GROUP_ICONS[g.id];
            return (
              <div key={g.id} className={s.hotelGroup}>
                <h3 className={s.groupTitle}><GIcon size={18} strokeWidth={2} aria-hidden="true" />{g.title[lang]}</h3>
                <ul className={s.carousel} aria-label={g.title[lang]}>
                  {g.hotels.map((h) => (
                    <li key={h.id} className={s.hotelCard}>
                      <div className={s.hotelSlot} aria-hidden="true">
                        <GIcon size={22} strokeWidth={1.6} />
                        <span className={s.hotelTag}>{g.tag[lang]}</span>
                      </div>
                      <h4 className={s.hotelName}>{h.name[lang]}</h4>
                      <p className={s.hotelArea}><MapPin size={13} strokeWidth={2} aria-hidden="true" />{h.area[lang]}</p>
                      <div className={s.hotelActions}>
                        <a href="#book" data-booking-fill data-fill-to={c.hotelFill(h.name[lang])} className={s.outlineBtn}>
                          {c.rideHotel(h.name[lang])}
                        </a>
                        <WaLink text={c.hotelWa(h.name[lang])} cta="hotel-card" className={s.waText}>
                          <WhatsAppIcon size={14} /> {c.orWa}
                        </WaLink>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          {c.hotelsMore && <p className={s.note}>{rich(c.hotelsMore)}</p>}
        </div>
      </section>

      {/* ── Places: image-led cards ─────────────────────── */}
      <section className={s.section}>
        <div className="container">
          <h2 className={s.h2}>{c.placesTitle}</h2>
          <p className={s.sectionIntro}>{c.placesIntro}</p>
          <ul className={s.placeGrid}>
            {DR_PLACES.map((pl) => {
              const PIcon = PLACE_ICONS[pl.icon];
              return (
                <li key={pl.id} className={s.placeCard}>
                  <div className={s.placeMedia}>
                    {pl.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`/images/doha-to-riyadh/${pl.image}-400.webp`}
                        srcSet={`/images/doha-to-riyadh/${pl.image}-400.webp 400w, /images/doha-to-riyadh/${pl.image}.webp 800w`}
                        sizes="(max-width: 767px) 90vw, (max-width: 1199px) 45vw, 290px"
                        width={400}
                        height={300}
                        alt={pl.alt?.[lang] ?? ""}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className={s.placeArt} aria-hidden="true"><PIcon size={40} strokeWidth={1.3} /></span>
                    )}
                    <span className={s.placeArea}><MapPin size={12} strokeWidth={2} aria-hidden="true" />{pl.area[lang]}</span>
                  </div>
                  <div className={s.placeBody}>
                    <h3 className={s.placeName}>{pl.name[lang]}</h3>
                    <p className={s.placeText}>{pl.text[lang]}</p>
                    <p className={s.bestFor}>{c.bestFor}: <strong>{pl.bestFor[lang]}</strong></p>
                    <div className={s.placeActions}>
                      <a href="#book" data-booking-fill data-fill-to={pl.fillTo[lang]} className={s.outlineBtn}>{c.rideTo(pl.name[lang])}</a>
                      <WaLink text={c.placeWa(pl.fillTo[lang])} cta="place-card" className={s.waText}>
                        <WhatsAppIcon size={14} /> {c.orWa}
                      </WaLink>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          {c.placesMore && <p className={s.note}>{rich(c.placesMore)}</p>}
        </div>
      </section>

      {/* ── Visa & entry + exit / re-entry ──────────────── */}
      <section className={`${s.section} ${s.sand}`}>
        <div className="container">
          <h2 className={s.h2}>{c.visaTitle}</h2>
          <p className={s.sectionIntro}>{c.visaIntro}</p>
          <div className={s.visaGrid}>
            <div>
              <ul className={s.visaCards}>
                {c.visaCards.map((v) => (
                  <li key={v.title} className={s.visaCard}>
                    <h3 className={s.visaTitle}>{v.title}</h3>
                    <p>{rich(v.text)}</p>
                  </li>
                ))}
              </ul>
              <ul className={s.sourceList}>
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer nofollow">{l.label} <ExternalLink size={13} strokeWidth={2} aria-hidden="true" /></a>
                    <span>{l.note}</span>
                  </li>
                ))}
              </ul>
              <p className={s.sourceNote}>{c.linksNote}</p>
            </div>
            <aside className={s.exitCard}>
              <h3 className={s.exitTitle}>{c.exitTitle}</h3>
              {c.exitText.map((p, i) => <p key={i}>{rich(p)}</p>)}
              <WaLink text={c.exitWa} cta="exit-reentry" className={s.waBtn}>
                <WhatsAppIcon size={17} /> {c.exitCta}
              </WaLink>
            </aside>
          </div>
          <p className={s.disclaimer} role="note"><Info size={18} strokeWidth={2} aria-hidden="true" />{c.disclaimer}</p>
        </div>
      </section>

      {/* ── FAQ: accordion ──────────────────────────────── */}
      <section className={s.section}>
        <div className={`container ${s.faqWrap}`}>
          <h2 className={s.h2}>{c.faqTitle}</h2>
          <div className={s.faqList}>
            {faqs.map((f) => (
              <details key={f.q} className={s.faq}>
                <summary><span>{f.q}</span><ChevronDown size={18} strokeWidth={2} aria-hidden="true" /></summary>
                <p>{rich(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Return + related ────────────────────────────── */}
      <section className={`${s.section} ${s.sand}`}>
        <div className="container">
          <div className={s.returnBanner}>
            <ArrowLeftRight size={26} strokeWidth={2} aria-hidden="true" />
            <div>
              <h2 className={s.returnTitle}>{c.returnTitle}</h2>
              <p>{rich(c.returnText)}</p>
            </div>
          </div>
          <h2 className={s.h2}>{c.relatedTitle}</h2>
          <ul className={s.relatedList}>
            {c.related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className={s.relatedPill}>{r.label}<ArrowRight size={15} strokeWidth={2} aria-hidden="true" className={s.flip} /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Final CTA ───────────────────────────────────── */}
      <section className={s.finalCta}>
        <div className={`container ${s.finalGrid}`}>
          <div>
            <h2 className={s.finalTitle}>{c.ctaTitle}</h2>
            <p className={s.finalText}><Clock size={17} strokeWidth={2} aria-hidden="true" />{c.ctaText}</p>
          </div>
          <div className={s.finalActions}>
            <a href="#book" className={s.goldBtn}>{c.ctaBook}</a>
            <WaLink text={c.ctaWaMessage} cta="final-cta" className={s.waBtn}>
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
