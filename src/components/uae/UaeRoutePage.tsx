import {
  ArrowLeft, ArrowRight, BadgeCheck, Building, Building2, CalendarClock, Car, Castle, CircleCheck, CircleX, Clock, FerrisWheel,
  Flag, Hotel, IdCard, Info, Landmark, Luggage, Mail, MapPin, Mountain, Plane, Route, ShieldCheck, ShoppingBag, Trees,
  Users, Waves,
} from "lucide-react";
import Link from "@/components/IntentLink";
import RouteCtaBar from "@/components/RouteCtaBar";
import TravelGuidesBlock from "@/components/TravelGuidesBlock";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { HOTEL_NOTE_AR } from "@/lib/ar/easternProvincePlacesAr";
import {
  BORDER_TIMES_NOTE, BORDER_TIMES_NOTE_AR, EXCLUDED, EXCLUDED_AR, HOW_STEPS, HOW_STEPS_AR, INCLUDED, INCLUDED_AR, borderSteps, documents,
} from "@/lib/uae/common";
import { UAE_VEHICLES, bagsLine, fareText, seatsLine, srcSetOf, vName, vehicleWa, type UaeVehicle } from "@/lib/uae/fleet";
import { HOTEL_NOTE, type SightIcon, type UPlace } from "@/lib/uae/places";
import type { Section, UaePage } from "@/lib/uae/types";
import { UAE_UI, type UaeUi } from "@/lib/uae/ui";
import UaeBookForm from "./UaeBookForm";
import UaeHero from "./UaeHero";
import s from "./UaeRoutePage.module.css";
import HubBackLink from "@/components/hub/HubBackLink";

/**
 * One component, ten different pages (UAE brief, Dec 2026). The page's
 * data decides the hero concept, the order of the sections and each
 * section's variant, so no two pages share a layout. Static: the only
 * client code is the compact form and the phone CTA bar.
 *
 * Schema: Service (TaxiService) with an Offer only for fares the owner
 * confirmed, FAQPage for the visible FAQ, BreadcrumbList from the hero's
 * breadcrumb. No Review or AggregateRating.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;

const SIGHT_ICON: Record<SightIcon, React.ReactNode> = {
  mosque: <Landmark {...I} />, museum: <Building2 {...I} />, palace: <Castle {...I} />, park: <Trees {...I} />,
  beach: <Waves {...I} />, tower: <Building {...I} />, city: <Building2 {...I} />, heritage: <Landmark {...I} />,
  cliff: <Mountain {...I} />, shopping: <ShoppingBag {...I} />, fair: <FerrisWheel {...I} />, road: <Route {...I} />,
};

/** A place that fills the form's drop-off and scrolls up to it. */
function Fill({ place, className, children, t }: { place: { fill: string; name: string }; className?: string; children?: React.ReactNode; t: UaeUi }) {
  return (
    <a href="#book" data-booking-fill data-fill-to={place.fill} className={className}>
      {children ?? place.name}
      <span className="sr-only">{t.setDropoff}</span>
    </a>
  );
}

const uiOf = (p: UaePage) => UAE_UI[p.locale ?? "en"];

function Head({ kicker, title, lead, id, light }: { kicker?: string; title: string; lead?: string; id: string; light?: boolean }) {
  return (
    <header className={s.head}>
      {kicker && <p className={light ? s.kickerLight : s.kicker}>{kicker}</p>}
      <h2 id={id} className={light ? s.h2Light : undefined}>{title}</h2>
      {lead && <p className={light ? s.ledeLight : s.lede}>{rich(lead)}</p>}
    </header>
  );
}

export default function UaeRoutePage({ p }: { p: UaePage }) {
  const loc = p.locale ?? "en";
  const t = uiOf(p);
  const ar = loc === "ar";
  const Fwd = ar ? ArrowLeft : ArrowRight;
  const fareOf = (v: UaeVehicle) => p.fares[v.key];
  // The page's own FAQs, then the owner's "what the price includes" line.
  const faqs = [...p.faqs, { q: t.priceIncludesQ, a: t.priceIncludes }];
  const offers = UAE_VEHICLES.flatMap((v) => {
    const f = fareOf(v);
    return f ? [{ name: t.offerName(p.route, vName(v, loc)), price: f.amount, priceCurrency: "SAR" }] : [];
  });
  const anyFrom = UAE_VEHICLES.some((v) => fareOf(v)?.from);
  const schemas = [
    serviceSchema({
      name: p.schema.name,
      description: p.meta,
      url: p.path,
      areaServed: p.schema.areaServed,
      airportsServed: p.schema.airports,
      offers: offers.length ? offers : undefined,
      startingPrice: anyFrom,
      image: p.ogImage,
    }),
    faqSchema(faqs.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];

  const waMain = (() => {
    const e = fareText(p.fares.ertiga, loc);
    return e ? t.waBook(p.route, vName(UAE_VEHICLES[0], loc), e) : t.waPrice(p.route);
  })();

  const darkHero = ["skylineSplit", "darkCinematic", "premiumDark", "sunrise", "oasisSplit", "journeyTimeline"].includes(p.hero.kind);
  const form = (
    <UaeBookForm
      route={p.route}
      from={p.origin}
      to={p.destination}
      vehicles={UAE_VEHICLES.map((v) => ({ value: v.key, name: vName(v, loc), price: fareText(fareOf(v), loc) }))}
      suggestions={[
        ...p.pickups.map((x) => x.fill),
        ...p.dest.airports.map((x) => x.fill),
        ...p.dest.areas.map((x) => x.fill),
        ...p.dest.hotels.map((x) => x.fill),
      ]}
      tone={darkHero ? "dark" : "light"}
      layout={["skylineSplit", "sunrise", "journeyTimeline"].includes(p.hero.kind) ? "bar" : "stack"}
      title={t.formTitle(p.route)}
      locale={loc}
    />
  );

  let band = 0;
  const bg = () => (band++ % 2 === 0 ? s.white : s.mist);

  const render = (sec: Section, i: number) => {
    const id = `u-${sec.k}-${i}`;
    switch (sec.k) {
      case "intro":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className={`container ${s.intro}`}>
              <Head kicker={p.intro.kicker} title={p.intro.title} id={id} />
              <div className={s.prose}>{p.intro.paras.map((t, k) => <p key={k}>{rich(t)}</p>)}</div>
            </div>
          </section>
        );

      case "distance":
        return <DistanceSection key={id} id={id} p={p} v={sec.v} cls={bg()} />;

      case "vehicles":
        return <VehiclesSection key={id} id={id} p={p} v={sec.v} cls={bg()} />;

      case "included":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className="container">
              <Head kicker={t.inclKicker} title={t.inclTitle} id={id} />
              <div className={sec.v === "split" ? s.inclSplit : s.inclTicks}>
                <div>
                  <h3 className={s.h3}><BadgeCheck {...I} /> {t.included}</h3>
                  <ul className={s.tickList}>{(ar ? INCLUDED_AR : INCLUDED).map((x) => <li key={x}><CircleCheck {...I} size={16} /> {x}</li>)}</ul>
                </div>
                <div>
                  <h3 className={s.h3}><CircleX {...I} /> {t.notIncluded}</h3>
                  <ul className={`${s.tickList} ${s.crossList}`}>{(ar ? EXCLUDED_AR : EXCLUDED).map((x) => <li key={x}><CircleX {...I} size={16} /> {x}</li>)}</ul>
                </div>
              </div>
            </div>
          </section>
        );

      case "border":
        return <BorderSection key={id} id={id} p={p} v={sec.v} cls={sec.v === "navy" ? s.navyBand : bg()} />;

      case "routeMap":
        return <RouteMapSection key={id} id={id} p={p} v={sec.v} cls={bg()} />;

      case "destination":
        return <DestinationSection key={id} id={id} p={p} cls={bg()} />;

      case "pickups":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className={`container ${s.pickRow}`}>
              <Head kicker={t.pickupKicker} title={t.pickupTitle(p.origin)} lead={p.pickupNote} id={id} />
              <ul className={s.chips}>
                {p.pickups.map((x) => (
                  <li key={x.name}>
                    <a href="#book" data-booking-fill data-fill-from={x.fill} className={s.chip}>
                      {x.airport ? <Plane {...I} size={15} /> : <MapPin {...I} size={15} />} {x.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );

      case "flyDrive":
        return p.flyDrive ? (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className="container">
              <Head kicker={t.flyKicker} title={p.flyDrive.title} lead={p.flyDrive.lead} id={id} />
              <div className={s.fdCard}>
                <div className={s.fdGrid} role="table" aria-label={p.flyDrive.title}>
                  <div className={s.fdRow} role="row">
                    <span role="columnheader" />
                    <span role="columnheader" className={s.fdHead}><Plane {...I} /> {t.fly}</span>
                    <span role="columnheader" className={`${s.fdHead} ${s.fdHeadDrive}`}><Car {...I} /> {t.drive}</span>
                  </div>
                  {p.flyDrive.rows.map((r) => (
                    <div key={r.label} className={s.fdRow} role="row">
                      <span role="rowheader" className={s.fdLabel}>{r.label}</span>
                      <span role="cell">{r.fly}</span>
                      <span role="cell" className={s.fdDrive}>{r.drive}</span>
                    </div>
                  ))}
                </div>
                <p className={s.fdVerdict}><Info {...I} /> {p.flyDrive.verdict}</p>
              </div>
            </div>
          </section>
        ) : null;

      case "how":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className={`container ${sec.v === "vertical" ? s.howV : ""}`}>
              <Head kicker={t.howKicker} title={t.howTitle} id={id} />
              <ol className={sec.v === "row" ? s.howRow : s.howCol}>
                {(ar ? HOW_STEPS_AR : HOW_STEPS).map((st, k) => (
                  <li key={st.title}><span className={s.howNum}>{k + 1}</span><div><strong>{st.title}</strong><p>{st.text}</p></div></li>
                ))}
              </ol>
            </div>
          </section>
        );

      case "faq":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className={`container ${sec.v === "split" ? s.faqSplit : ""}`}>
              <Head kicker={t.faqKicker} title={p.faqTitle} lead={t.faqLead} id={id} />
              <dl className={sec.v === "cards" ? s.faqCards : s.faqList}>
                {faqs.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{rich(f.a)}</dd></div>)}
              </dl>
            </div>
          </section>
        );

      case "related":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className="container">
              <Head kicker={t.relKicker} title={t.relTitle} id={id} />
              <ul className={s.related}>
                {p.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className={s.relCard}>
                      <strong>{r.label}</strong><small>{r.line}</small><Fwd {...I} size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className={s.small}>{t.relAll} <Link href={t.relHub.href}>{t.relHub.label}</Link> · <Link href={t.relRoutes.href}>{t.relRoutes.label}</Link></p>
            </div>
          </section>
        );

      case "guides":
        // The guides are English posts: the Arabic twins leave them out.
        return ar ? null : <TravelGuidesBlock key={id} path={p.path} />;

      case "final":
        return (
          <section key={id} className={`${s.final} ${s[`final_${sec.v}`]}`} aria-labelledby={id}>
            <div className="container">
              <div className={s.finalBox}>
                <h2 id={id}>{p.final.title}</h2>
                <p>{p.final.text}</p>
                <div className={s.finalBtns}>
                  <Wa text={waMain} cta="final-cta" label={t.bookWa} className={s.wa} />
                  <a href="#book" className={s.ghost}>{t.getQuote}</a>
                  <a href="mailto:info@gulftripservice.com" className={s.mail} dir="ltr"><Mail {...I} size={16} /> info@gulftripservice.com</a>
                </div>
                <p className={s.updated}><CalendarClock {...I} size={14} /> {t.checked(p.updated)}</p>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <main data-page-template="uae-route" data-hero={p.hero.kind} className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <UaeHero p={p} form={form} />
      {p.order.map(render)}
      {/* Back to the country hub (Dec 2026); renders nothing on Arabic paths. */}
      <HubBackLink path={p.path} />
      <RouteCtaBar waText={waMain} locale={loc} />
    </main>
  );
}

/* ───────────────────────── Distance ───────────────────────── */

function DistanceSection({ p, v, id, cls }: { p: UaePage; v: "block" | "strip" | "table"; id: string; cls: string }) {
  const f = p.facts;
  const t = uiOf(p);
  const rows = p.distanceRows ?? [
    ...f.checkpoints.flatMap((c, j) => (c.leg && j > 0 ? [{ label: t.legLabel(f.checkpoints[j - 1].name, c.name), value: c.leg, note: c.role }] : [])),
    { label: t.totalLabel(p.origin, p.destination), value: f.km, note: t.drivingOf(f.drive, f.plusBorder) },
  ];
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        {v === "block" && (
          <div className={s.distBlock}>
            <div>
              <Head kicker={t.distBlockKicker} title={p.distanceTitle} lead={p.distanceLead} id={id} />
              <p className={s.distBig}><strong>{f.km}</strong><span>{f.drive} {t.driving}<br /><em>{f.plusBorder}</em></span></p>
            </div>
            <dl className={s.distRows}>
              {rows.map((r) => <div key={r.label}><dt>{r.label}</dt><dd><strong>{r.value}</strong>{r.note && <small>{r.note}</small>}</dd></div>)}
            </dl>
          </div>
        )}
        {v === "strip" && (
          <>
            <Head kicker={t.distStripKicker} title={p.distanceTitle} lead={p.distanceLead} id={id} />
            <ul className={s.distStrip}>
              <li><Route {...I} /><small>{t.sDistance}</small><strong>{f.km}</strong></li>
              <li><Clock {...I} /><small>{t.sDriving}</small><strong>{f.drive}</strong></li>
              <li><Flag {...I} /><small>{t.sBorder}</small><strong>{f.checkpoints.filter((c) => c.kind === "border").map((c) => c.name).join(" · ")}</strong></li>
              <li><Info {...I} /><small>{t.sOnTop}</small><strong>{f.plusBorder.replace(/^\+\s*/, "")}</strong></li>
            </ul>
          </>
        )}
        {v === "table" && (
          <>
            <Head kicker={t.distTableKicker} title={p.distanceTitle} lead={p.distanceLead} id={id} />
            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead><tr><th scope="col">{t.tStretch}</th><th scope="col">{t.tDistance}</th><th scope="col">{t.tNotes}</th></tr></thead>
                <tbody>
                  {f.checkpoints.slice(1).map((c, k) => (
                    <tr key={c.name}>
                      <th scope="row">{f.checkpoints[k].name} {p.locale === "ar" ? "←" : "→"} {c.name}</th>
                      <td>{c.leg ?? t.tNextPost}</td>
                      <td>{c.role}</td>
                    </tr>
                  ))}
                  <tr className={s.tableTotal}><th scope="row">{t.tTotal}</th><td>{f.km}</td><td>{t.drivingOf(f.drive, f.plusBorder)}</td></tr>
                </tbody>
              </table>
            </div>
          </>
        )}
        <p className={s.source}>{t.source(f.source)}</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Vehicles ───────────────────────── */

function VehiclesSection({ p, v, id, cls }: { p: UaePage; v: "cards" | "rows" | "compare"; id: string; cls: string }) {
  const loc = p.locale ?? "en";
  const t = uiOf(p);
  const ar = loc === "ar";
  const card = (veh: UaeVehicle, layout: string) => {
    const f = p.fares[veh.key];
    const price = fareText(f, loc);
    const name = vName(veh, loc);
    return (
      <li key={veh.key} className={layout} data-vehicle={veh.name}>
        <div className={s.carImg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={veh.image.set[Math.min(1, veh.image.set.length - 1)].src} srcSet={srcSetOf(veh.image)} sizes="(max-width: 767px) 100vw, 360px" width={veh.image.w} height={veh.image.h} alt={veh.image.alt[loc]} loading="lazy" decoding="async" style={{ objectPosition: veh.image.pos }} />
          <span className={veh.badge === "Budget friendly" ? s.badgeBudget : s.badgePremium}>{veh.badge === "Budget friendly" ? t.budget : t.premium}</span>
        </div>
        <div className={s.carBody}>
          <p className={s.carCls}>{ar ? veh.ar.cls : veh.cls}</p>
          <h3>{name}</h3>
          <p className={s.carLine}>{ar ? veh.ar.line : veh.line}</p>
          <p className={s.carSpecs}><span><Users {...I} size={15} /> {seatsLine(veh, loc)}</span><span><Luggage {...I} size={15} /> {bagsLine(veh, loc)}</span></p>
          <p className={s.carPrice}>{price ? <><strong>{price}</strong> <small>{t.perCarOneWay}</small></> : <strong className={s.quote}>{t.quoteWa}</strong>}</p>
          <div className={s.carBtns}>
            <Wa text={vehicleWa(p.route, veh, f, loc)} cta="vehicle-card" label={price ? t.bookThe(name.split(" ").pop()!) : t.askQuote} className={s.waSm} />
            <a href="#book" data-booking-fill data-fill-vehicle={veh.key} className={s.ghostSm}>{t.select}</a>
          </div>
        </div>
      </li>
    );
  };
  const budget = UAE_VEHICLES.filter((x) => x.badge === "Budget friendly");
  const premium = UAE_VEHICLES.filter((x) => x.badge === "Premium service");
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker={t.carsKicker} title={p.vehiclesTitle} lead={p.vehiclesLead} id={id} />
        {v === "cards" && <ul className={s.carCards}>{UAE_VEHICLES.map((x) => card(x, s.car))}</ul>}
        {v === "rows" && <ul className={s.carRows}>{UAE_VEHICLES.map((x) => card(x, `${s.car} ${s.carRow}`))}</ul>}
        {v === "compare" && (
          <div className={s.compare}>
            <div className={s.compareCol}>
              <p className={s.compareHead}>{t.budget}</p>
              <ul className={s.carCards1}>{budget.map((x) => card(x, s.car))}</ul>
            </div>
            <div className={`${s.compareCol} ${s.comparePremium}`}>
              <p className={s.compareHead}>{t.premium}</p>
              <ul className={s.carCards2}>{premium.map((x) => card(x, s.car))}</ul>
            </div>
          </div>
        )}
        <p className={s.priceIncl}><BadgeCheck {...I} size={18} /> {t.priceIncludes}</p>
        <p className={s.small}><Info {...I} size={15} /> {t.carsNote}{p.faresPending ? t.carsPending : ""}</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Border ───────────────────────── */

function BorderSection({ p, v, id, cls }: { p: UaePage; v: "steps" | "checkpoints" | "navy"; id: string; cls: string }) {
  const steps = borderSteps(p);
  const docs = documents(p);
  const light = v === "navy";
  const t = uiOf(p);
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker={p.borderKind === "qatarToUae" ? t.borderKickerQatar : t.borderKicker} title={p.borderTitle} lead={p.borderLead} id={id} light={light} />
        {p.borderKind === "qatarToUae" && (
          <p className={s.alert}><ShieldCheck {...I} /> {t.qatarAlert}</p>
        )}
        {v === "checkpoints" ? (
          <ol className={s.checkpoints}>
            {steps.map((st, k) => (
              <li key={st.post}>
                <span className={s.cpNum}>{k + 1}</span>
                <strong>{st.post}</strong>
                <small>{st.side}</small>
                <p>{st.text}</p>
              </li>
            ))}
          </ol>
        ) : (
          <ol className={light ? s.bStepsLight : s.bSteps}>
            {steps.map((st, k) => (
              <li key={st.post}><span>{k + 1}</span><div><strong>{st.post} <small>{st.side}</small></strong><p>{st.text}</p></div></li>
            ))}
          </ol>
        )}
        <div className={light ? s.docsLight : s.docs}>
          <h3 className={s.h3}><IdCard {...I} /> {t.docsTitle}</h3>
          <ul>{docs.map((d) => <li key={d}>{d}</li>)}</ul>
          <p className={s.docNote}><Clock {...I} size={15} /> {p.locale === "ar" ? BORDER_TIMES_NOTE_AR : BORDER_TIMES_NOTE}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Route graphic ───────────────────────── */

function RouteMapSection({ p, v, id, cls }: { p: UaePage; v: "horizontal" | "vertical"; id: string; cls: string }) {
  const cps = p.facts.checkpoints;
  const t = uiOf(p);
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker={t.routeKicker} title={t.routeTitle(p.origin, p.destination)} lead={t.routeLead(p.facts.km, p.facts.drive, p.facts.plusBorder)} id={id} />
        <ol className={v === "horizontal" ? s.rmH : s.rmV} aria-label={t.routeAria(p.origin, p.destination)}>
          {cps.map((c) => (
            <li key={c.name} className={c.kind === "border" ? s.rmBorder : s.rmCity}>
              {c.leg && <span className={s.rmLeg}>{c.leg}</span>}
              <span className={s.rmDot}>{c.kind === "border" ? <Flag {...I} size={14} /> : <MapPin {...I} size={14} />}</span>
              <strong>{c.name}</strong>
              <small>{c.role}</small>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── Destination ───────────────────────── */

function HotelLinks({ hotels, className, t }: { hotels: UPlace[]; className?: string; t: UaeUi }) {
  return (
    <ul className={className ?? s.chips}>
      {hotels.map((x) => <li key={x.name}><Fill t={t} place={x} className={s.chip}><Hotel {...I} size={15} /> {x.name}</Fill></li>)}
    </ul>
  );
}

function DestinationSection({ p, id, cls }: { p: UaePage; id: string; cls: string }) {
  const d = p.dest;
  const t = uiOf(p);
  const note = <p className={s.hotelNote}><Info {...I} size={14} /> {p.locale === "ar" ? HOTEL_NOTE_AR : HOTEL_NOTE}{d.hotelExtra ? ` ${d.hotelExtra}` : ""}</p>;
  const airports = (
    <ul className={s.airports}>
      {d.airports.map((a) => (
        <li key={a.code}>
          <Fill t={t} place={a} className={s.airport}>
            <span className={s.code}>{a.code}</span>
            <span className={s.airportText}><strong>{a.name}</strong><small>{a.line}</small><em>{t.airportNote}</em></span>
          </Fill>
        </li>
      ))}
    </ul>
  );
  const areas = (
    <ul className={s.chips}>
      {d.areas.map((a) => <li key={a.name}><Fill t={t} place={a} className={`${s.chip} ${s.chipArea}`}><MapPin {...I} size={14} /> {a.name}</Fill></li>)}
    </ul>
  );
  const linkLine = d.destinationHref ? <p className={s.small}>{t.moreCity} <Link href={d.destinationHref}>{t.cityTransfers(d.name)}</Link></p> : null;

  let body: React.ReactNode;
  switch (p.destVariant) {
    case "tabs": {
      const name = `${id}-t`;
      body = (
        <div className={s.tabs}>
          <input type="radio" name={name} id={`${name}1`} defaultChecked className={s.tabIn} />
          <input type="radio" name={name} id={`${name}2`} className={s.tabIn} />
          <input type="radio" name={name} id={`${name}3`} className={s.tabIn} />
          <div className={s.tabBar} role="presentation">
            <label htmlFor={`${name}1`}><Plane {...I} size={16} /> {t.tAirport}</label>
            <label htmlFor={`${name}2`}><Landmark {...I} size={16} /> {t.tSights}</label>
            <label htmlFor={`${name}3`}><Hotel {...I} size={16} /> {t.tHotelsAreas}</label>
          </div>
          <div className={s.tabPanel}>{airports}</div>
          <div className={s.tabPanel}>
            <ul className={s.sightList}>{d.sights.map((x) => <li key={x.name}><Fill t={t} place={x} className={s.sightRow}>{SIGHT_ICON[x.icon ?? "city"]}<span><strong>{x.name}</strong><small>{x.line}</small></span></Fill></li>)}</ul>
          </div>
          <div className={s.tabPanel}><HotelLinks t={t} hotels={d.hotels} />{areas}{note}</div>
        </div>
      );
      break;
    }
    case "pins":
      body = (
        <div className={s.pinsGrid}>
          <div className={s.pinMap} aria-hidden="true">
            {d.sights.map((x, k) => (
              <span key={x.name} className={s.pin} style={{ left: `${12 + ((k * 37) % 76)}%`, top: `${14 + ((k * 23) % 70)}%` }}>{k + 1}</span>
            ))}
            <span className={s.pinCity}>{d.name}</span>
          </div>
          <div>
            <ol className={s.pinList}>{d.sights.map((x) => <li key={x.name}><Fill t={t} place={x}><strong>{x.name}</strong></Fill><small>{x.line}</small></li>)}</ol>
          </div>
          <div className={s.pinsSide}>
            <h3 className={s.h3}><Plane {...I} /> {t.tAirport}</h3>{airports}
            <h3 className={s.h3}><Hotel {...I} /> {t.tHotelsAreas}</h3><HotelLinks t={t} hotels={d.hotels} />{areas}{note}
          </div>
        </div>
      );
      break;
    case "timeline":
      body = (
        <ol className={s.dTimeline}>
          <li><span className={s.dtStep}>{t.arrive}</span><div><h3 className={s.h3}><Plane {...I} /> {t.tAirport}</h3>{airports}</div></li>
          <li><span className={s.dtStep}>{t.explore}</span><div><h3 className={s.h3}><Landmark {...I} /> {t.tSights}</h3>
            <ul className={s.sightList}>{d.sights.map((x) => <li key={x.name}><Fill t={t} place={x} className={s.sightRow}>{SIGHT_ICON[x.icon ?? "city"]}<span><strong>{x.name}</strong><small>{x.line}</small></span></Fill></li>)}</ul></div></li>
          <li><span className={s.dtStep}>{t.stay}</span><div><h3 className={s.h3}><Hotel {...I} /> {t.tHotelsAreas}</h3><HotelLinks t={t} hotels={d.hotels} />{areas}{note}</div></li>
        </ol>
      );
      break;
    case "split": {
      const groups = Array.from(new Set(d.sights.map((x) => x.tag ?? d.name)));
      body = (
        <>
          {airports}
          <div className={s.splitCols}>
            {groups.map((g) => (
              <div key={g} className={s.splitCol}>
                <h3 className={s.splitHead}>{g}</h3>
                <p className={s.miniHead}>{t.see}</p>
                <ul className={s.plain}>{d.sights.filter((x) => x.tag === g).map((x) => <li key={x.name}><Fill t={t} place={x}><strong>{x.name}</strong></Fill> <small>{x.line}</small></li>)}</ul>
                <p className={s.miniHead}>{t.stay}</p>
                <HotelLinks t={t} hotels={d.hotels.filter((x) => x.tag === g)} />
              </div>
            ))}
          </div>
          {areas}{note}
        </>
      );
      break;
    }
    case "cards":
      body = (
        <>
          {airports}
          <ul className={s.sightCards}>
            {d.sights.map((x) => (
              <li key={x.name}><Fill t={t} place={x} className={s.sightCard}><span className={s.sightIco}>{SIGHT_ICON[x.icon ?? "city"]}</span>{x.tag && <em>{x.tag}</em>}<strong>{x.name}</strong><small>{x.line}</small></Fill></li>
            ))}
          </ul>
          <h3 className={s.h3}><Hotel {...I} /> {t.tHotelsAreas}</h3>
          <HotelLinks t={t} hotels={d.hotels} />{areas}{note}
        </>
      );
      break;
    case "mosaic":
      body = (
        <div className={s.mosaic}>
          {d.sights.map((x, k) => (
            <Fill t={t} key={x.name} place={x} className={`${s.tile} ${k === 0 ? s.tileBig : ""}`}>
              <span className={s.sightIco}>{SIGHT_ICON[x.icon ?? "city"]}</span>
              <strong>{x.name}</strong><small>{x.line}</small>
            </Fill>
          ))}
          <div className={s.tileSide}>
            <h3 className={s.h3}><Plane {...I} /> {t.tAirport}</h3>{airports}
            <h3 className={s.h3}><Hotel {...I} /> {t.tHotelsAreas}</h3><HotelLinks t={t} hotels={d.hotels} />{areas}{note}
          </div>
        </div>
      );
      break;
    case "ledger":
      body = (
        <div className={s.ledger}>
          {[
            { title: t.tAirport, items: d.airports.map((a) => ({ name: `${a.name} (${a.code})`, line: t.ledgerAirportLine(a.line), fill: a.fill })) },
            { title: t.tSights, items: d.sights },
            { title: t.tHotels, items: d.hotels.map((x) => ({ ...x, line: `${x.tag ? `${x.tag}. ` : ""}${x.line}` })) },
          ].map((g) => (
            <div key={g.title} className={s.ledgerGroup}>
              <h3 className={s.ledgerHead}>{g.title}</h3>
              <ul>
                {g.items.map((x) => (
                  <li key={x.name}><span><strong>{x.name}</strong><small>{x.line}</small></span><Fill t={t} place={x} className={s.ledgerBtn}>{t.setAsDropoff}</Fill></li>
                ))}
              </ul>
            </div>
          ))}
          {areas}{note}
        </div>
      );
      break;
    case "accordion": {
      const groups = Array.from(new Set(d.sights.map((x) => x.tag ?? d.name)));
      body = (
        <div className={s.acc}>
          <details open><summary><Plane {...I} /> {t.tAirport}</summary>{airports}</details>
          {groups.map((g) => (
            <details key={g}><summary><Landmark {...I} /> {t.placesIn(g)}</summary>
              <ul className={s.sightList}>{d.sights.filter((x) => x.tag === g).map((x) => <li key={x.name}><Fill t={t} place={x} className={s.sightRow}>{SIGHT_ICON[x.icon ?? "city"]}<span><strong>{x.name}</strong><small>{x.line}</small></span></Fill></li>)}</ul>
            </details>
          ))}
          {groups.map((g) => (
            <details key={`h-${g}`}><summary><Hotel {...I} /> {t.hotelsIn(g)}</summary><HotelLinks t={t} hotels={d.hotels.filter((x) => x.tag === g)} /></details>
          ))}
          <details><summary><MapPin {...I} /> {t.tAreas}</summary>{areas}</details>
          {note}
        </div>
      );
      break;
    }
  }

  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker={t.destKicker(d.name)} title={p.destTitle} lead={p.destLead} id={id} />
        {body}
        {linkLine}
      </div>
    </section>
  );
}
