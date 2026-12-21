import {
  ArrowRight, BadgeCheck, Building, Building2, CalendarClock, Car, Castle, CircleCheck, CircleX, Clock, FerrisWheel,
  Flag, Hotel, IdCard, Info, Landmark, Luggage, Mail, MapPin, Mountain, Plane, Route, ShieldCheck, ShoppingBag, Trees,
  Users, Waves,
} from "lucide-react";
import Link from "@/components/IntentLink";
import RouteCtaBar from "@/components/RouteCtaBar";
import TravelGuidesBlock from "@/components/TravelGuidesBlock";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { BORDER_TIMES_NOTE, EXCLUDED, HOW_STEPS, INCLUDED, borderSteps, documents } from "@/lib/uae/common";
import { UAE_VEHICLES, bagsLine, fareText, seatsLine, srcSetOf, vehicleWa, type UaeVehicle } from "@/lib/uae/fleet";
import { HOTEL_NOTE, type SightIcon, type UPlace } from "@/lib/uae/places";
import type { Section, UaePage } from "@/lib/uae/types";
import UaeBookForm from "./UaeBookForm";
import UaeHero from "./UaeHero";
import s from "./UaeRoutePage.module.css";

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
function Fill({ place, className, children }: { place: { fill: string; name: string }; className?: string; children?: React.ReactNode }) {
  return (
    <a href="#book" data-booking-fill data-fill-to={place.fill} className={className}>
      {children ?? place.name}
      <span className="sr-only"> (set as drop-off)</span>
    </a>
  );
}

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
  const fareOf = (v: UaeVehicle) => p.fares[v.key];
  const offers = UAE_VEHICLES.flatMap((v) => {
    const f = fareOf(v);
    return f ? [{ name: `${p.route} in ${v.name}`, price: f.amount, priceCurrency: "SAR" }] : [];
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
    faqSchema(p.faqs.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];

  const waMain = (() => {
    const e = fareText(p.fares.ertiga);
    return e ? `Hi, I want to book ${p.route} (Suzuki Ertiga, ${e})` : `Hi, I want a price for ${p.route}`;
  })();

  const darkHero = ["skylineSplit", "darkCinematic", "premiumDark", "sunrise", "oasisSplit", "journeyTimeline"].includes(p.hero.kind);
  const form = (
    <UaeBookForm
      route={p.route}
      from={p.origin}
      to={p.destination}
      vehicles={UAE_VEHICLES.map((v) => ({ value: v.key, name: v.name, price: fareText(fareOf(v)) }))}
      suggestions={[
        ...p.pickups.map((x) => x.fill),
        ...p.dest.airports.map((x) => x.fill),
        ...p.dest.areas.map((x) => x.fill),
        ...p.dest.hotels.map((x) => x.fill),
      ]}
      tone={darkHero ? "dark" : "light"}
      layout={["skylineSplit", "sunrise", "journeyTimeline"].includes(p.hero.kind) ? "bar" : "stack"}
      title={`Get your ${p.route} price`}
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
              <Head kicker="One fare per car" title="What's included, and what isn't" id={id} />
              <div className={sec.v === "split" ? s.inclSplit : s.inclTicks}>
                <div>
                  <h3 className={s.h3}><BadgeCheck {...I} /> Included</h3>
                  <ul className={s.tickList}>{INCLUDED.map((t) => <li key={t}><CircleCheck {...I} size={16} /> {t}</li>)}</ul>
                </div>
                <div>
                  <h3 className={s.h3}><CircleX {...I} /> Not included</h3>
                  <ul className={`${s.tickList} ${s.crossList}`}>{EXCLUDED.map((t) => <li key={t}><CircleX {...I} size={16} /> {t}</li>)}</ul>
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
              <Head kicker="Pickup" title={`Pickup in ${p.origin}`} lead={p.pickupNote} id={id} />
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
              <Head kicker="Fly or drive?" title={p.flyDrive.title} lead={p.flyDrive.lead} id={id} />
              <div className={s.fdCard}>
                <div className={s.fdGrid} role="table" aria-label={p.flyDrive.title}>
                  <div className={s.fdRow} role="row">
                    <span role="columnheader" />
                    <span role="columnheader" className={s.fdHead}><Plane {...I} /> Fly</span>
                    <span role="columnheader" className={`${s.fdHead} ${s.fdHeadDrive}`}><Car {...I} /> Drive with us</span>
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
              <Head kicker="How booking works" title="Four steps, all on WhatsApp" id={id} />
              <ol className={sec.v === "row" ? s.howRow : s.howCol}>
                {HOW_STEPS.map((st, k) => (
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
              <Head kicker="FAQ" title={p.faqTitle} lead="Anything else? Ask on WhatsApp or email info@gulftripservice.com." id={id} />
              <dl className={sec.v === "cards" ? s.faqCards : s.faqList}>
                {p.faqs.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{rich(f.a)}</dd></div>)}
              </dl>
            </div>
          </section>
        );

      case "related":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className="container">
              <Head kicker="Other popular routes" title="More UAE and Saudi routes" id={id} />
              <ul className={s.related}>
                {p.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className={s.relCard}>
                      <strong>{r.label}</strong><small>{r.line}</small><ArrowRight {...I} size={16} />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className={s.small}>All Saudi–UAE routes: <Link href="/saudi-arabia-to-uae-taxi-service">Saudi Arabia to UAE taxi</Link> · <Link href="/routes">every route we drive</Link></p>
            </div>
          </section>
        );

      case "guides":
        return <TravelGuidesBlock key={id} path={p.path} />;

      case "final":
        return (
          <section key={id} className={`${s.final} ${s[`final_${sec.v}`]}`} aria-labelledby={id}>
            <div className="container">
              <div className={s.finalBox}>
                <h2 id={id}>{p.final.title}</h2>
                <p>{p.final.text}</p>
                <div className={s.finalBtns}>
                  <Wa text={waMain} cta="final-cta" label="Book on WhatsApp" className={s.wa} />
                  <a href="#book" className={s.ghost}>Get a quote</a>
                  <a href="mailto:info@gulftripservice.com" className={s.mail}><Mail {...I} size={16} /> info@gulftripservice.com</a>
                </div>
                <p className={s.updated}><CalendarClock {...I} size={14} /> Prices and details checked {p.updated}</p>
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
      <RouteCtaBar waText={waMain} />
    </main>
  );
}

/* ───────────────────────── Distance ───────────────────────── */

function DistanceSection({ p, v, id, cls }: { p: UaePage; v: "block" | "strip" | "table"; id: string; cls: string }) {
  const f = p.facts;
  const rows = p.distanceRows ?? [
    ...f.checkpoints.flatMap((c, j) => (c.leg && j > 0 ? [{ label: `${f.checkpoints[j - 1].name} to ${c.name}`, value: c.leg, note: c.role }] : [])),
    { label: `${p.origin} to ${p.destination}, total`, value: f.km, note: `${f.drive} of driving ${f.plusBorder}` },
  ];
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        {v === "block" && (
          <div className={s.distBlock}>
            <div>
              <Head kicker="Distance by road" title={p.distanceTitle} lead={p.distanceLead} id={id} />
              <p className={s.distBig}><strong>{f.km}</strong><span>{f.drive} driving<br /><em>{f.plusBorder}</em></span></p>
            </div>
            <dl className={s.distRows}>
              {rows.map((r) => <div key={r.label}><dt>{r.label}</dt><dd><strong>{r.value}</strong>{r.note && <small>{r.note}</small>}</dd></div>)}
            </dl>
          </div>
        )}
        {v === "strip" && (
          <>
            <Head kicker="Distance and time" title={p.distanceTitle} lead={p.distanceLead} id={id} />
            <ul className={s.distStrip}>
              <li><Route {...I} /><small>Distance</small><strong>{f.km}</strong></li>
              <li><Clock {...I} /><small>Driving</small><strong>{f.drive}</strong></li>
              <li><Flag {...I} /><small>Border</small><strong>{f.checkpoints.filter((c) => c.kind === "border").map((c) => c.name).join(" · ")}</strong></li>
              <li><Info {...I} /><small>On top</small><strong>{f.plusBorder.replace(/^\+\s*/, "")}</strong></li>
            </ul>
          </>
        )}
        {v === "table" && (
          <>
            <Head kicker="Road facts" title={p.distanceTitle} lead={p.distanceLead} id={id} />
            <div className={s.tableWrap}>
              <table className={s.table}>
                <thead><tr><th scope="col">Stretch</th><th scope="col">Distance</th><th scope="col">Notes</th></tr></thead>
                <tbody>
                  {f.checkpoints.slice(1).map((c, k) => (
                    <tr key={c.name}>
                      <th scope="row">{f.checkpoints[k].name} → {c.name}</th>
                      <td>{c.leg ?? "Next post, a short drive"}</td>
                      <td>{c.role}</td>
                    </tr>
                  ))}
                  <tr className={s.tableTotal}><th scope="row">Total, door to door</th><td>{f.km}</td><td>{f.drive} driving {f.plusBorder}</td></tr>
                </tbody>
              </table>
            </div>
          </>
        )}
        <p className={s.source}>Distances: {f.source}. Driving times are typical and change with traffic; border time is extra and varies.</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Vehicles ───────────────────────── */

function VehiclesSection({ p, v, id, cls }: { p: UaePage; v: "cards" | "rows" | "compare"; id: string; cls: string }) {
  const card = (veh: UaeVehicle, layout: string) => {
    const f = p.fares[veh.key];
    const price = fareText(f);
    return (
      <li key={veh.key} className={layout} data-vehicle={veh.name}>
        <div className={s.carImg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={veh.image.set[Math.min(1, veh.image.set.length - 1)].src} srcSet={srcSetOf(veh.image)} sizes="(max-width: 767px) 100vw, 360px" width={veh.image.w} height={veh.image.h} alt={veh.image.alt.en} loading="lazy" decoding="async" style={{ objectPosition: veh.image.pos }} />
          <span className={veh.badge === "Budget friendly" ? s.badgeBudget : s.badgePremium}>{veh.badge}</span>
        </div>
        <div className={s.carBody}>
          <p className={s.carCls}>{veh.cls}</p>
          <h3>{veh.name}</h3>
          <p className={s.carLine}>{veh.line}</p>
          <p className={s.carSpecs}><span><Users {...I} size={15} /> {seatsLine(veh)}</span><span><Luggage {...I} size={15} /> {bagsLine(veh)}</span></p>
          <p className={s.carPrice}>{price ? <><strong>{price}</strong> <small>per car, one way</small></> : <strong className={s.quote}>Quote on WhatsApp</strong>}</p>
          <div className={s.carBtns}>
            <Wa text={vehicleWa(p.route, veh, f)} cta="vehicle-card" label={price ? `Book the ${veh.name.split(" ").pop()}` : "Ask for a quote"} className={s.waSm} />
            <a href="#book" data-booking-fill data-fill-vehicle={veh.key} className={s.ghostSm}>Select</a>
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
        <Head kicker="Our cars" title={p.vehiclesTitle} lead={p.vehiclesLead} id={id} />
        {v === "cards" && <ul className={s.carCards}>{UAE_VEHICLES.map((x) => card(x, s.car))}</ul>}
        {v === "rows" && <ul className={s.carRows}>{UAE_VEHICLES.map((x) => card(x, `${s.car} ${s.carRow}`))}</ul>}
        {v === "compare" && (
          <div className={s.compare}>
            <div className={s.compareCol}>
              <p className={s.compareHead}>Budget friendly</p>
              <ul className={s.carCards1}>{budget.map((x) => card(x, s.car))}</ul>
            </div>
            <div className={`${s.compareCol} ${s.comparePremium}`}>
              <p className={s.compareHead}>Premium service</p>
              <ul className={s.carCards2}>{premium.map((x) => card(x, s.car))}</ul>
            </div>
          </div>
        )}
        <p className={s.small}><Info {...I} size={15} /> Fares are per car, not per person, one way. Seats and luggage from our fleet list; tell us your bags and we confirm the right car.{p.faresPending ? " Fares for this direction are being confirmed; ask on WhatsApp." : ""}</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Border ───────────────────────── */

function BorderSection({ p, v, id, cls }: { p: UaePage; v: "steps" | "checkpoints" | "navy"; id: string; cls: string }) {
  const steps = borderSteps(p);
  const docs = documents(p);
  const light = v === "navy";
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker={p.borderKind === "qatarToUae" ? "Through Saudi Arabia" : "Al Batha – Al Ghuwaifat"} title={p.borderTitle} lead={p.borderLead} id={id} light={light} />
        {p.borderKind === "qatarToUae" && (
          <p className={s.alert}><ShieldCheck {...I} /> Passengers need to be eligible to enter/transit Saudi Arabia. Check current visa rules before booking.</p>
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
          <h3 className={s.h3}><IdCard {...I} /> Documents checklist</h3>
          <ul>{docs.map((d) => <li key={d}>{d}</li>)}</ul>
          <p className={s.docNote}><Clock {...I} size={15} /> {BORDER_TIMES_NOTE}</p>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Route graphic ───────────────────────── */

function RouteMapSection({ p, v, id, cls }: { p: UaePage; v: "horizontal" | "vertical"; id: string; cls: string }) {
  const cps = p.facts.checkpoints;
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="The route" title={`${p.origin} to ${p.destination}, drawn out`} lead={`${p.facts.km}, ${p.facts.drive} of driving ${p.facts.plusBorder}.`} id={id} />
        <ol className={v === "horizontal" ? s.rmH : s.rmV} aria-label={`Route from ${p.origin} to ${p.destination}`}>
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

function HotelLinks({ hotels, className }: { hotels: UPlace[]; className?: string }) {
  return (
    <ul className={className ?? s.chips}>
      {hotels.map((x) => <li key={x.name}><Fill place={x} className={s.chip}><Hotel {...I} size={15} /> {x.name}</Fill></li>)}
    </ul>
  );
}

function DestinationSection({ p, id, cls }: { p: UaePage; id: string; cls: string }) {
  const d = p.dest;
  const note = <p className={s.hotelNote}><Info {...I} size={14} /> {HOTEL_NOTE}{d.hotelExtra ? ` ${d.hotelExtra}` : ""}</p>;
  const airports = (
    <ul className={s.airports}>
      {d.airports.map((a) => (
        <li key={a.code}>
          <Fill place={a} className={s.airport}>
            <span className={s.code}>{a.code}</span>
            <span className={s.airportText}><strong>{a.name}</strong><small>{a.line}</small><em>We can pick up / drop off here</em></span>
          </Fill>
        </li>
      ))}
    </ul>
  );
  const areas = (
    <ul className={s.chips}>
      {d.areas.map((a) => <li key={a.name}><Fill place={a} className={`${s.chip} ${s.chipArea}`}><MapPin {...I} size={14} /> {a.name}</Fill></li>)}
    </ul>
  );
  const linkLine = d.destinationHref ? <p className={s.small}>More on the city: <Link href={d.destinationHref}>{d.name} private transfers</Link></p> : null;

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
            <label htmlFor={`${name}1`}><Plane {...I} size={16} /> Airport</label>
            <label htmlFor={`${name}2`}><Landmark {...I} size={16} /> Sights</label>
            <label htmlFor={`${name}3`}><Hotel {...I} size={16} /> Hotels &amp; areas</label>
          </div>
          <div className={s.tabPanel}>{airports}</div>
          <div className={s.tabPanel}>
            <ul className={s.sightList}>{d.sights.map((x) => <li key={x.name}><Fill place={x} className={s.sightRow}>{SIGHT_ICON[x.icon ?? "city"]}<span><strong>{x.name}</strong><small>{x.line}</small></span></Fill></li>)}</ul>
          </div>
          <div className={s.tabPanel}><HotelLinks hotels={d.hotels} />{areas}{note}</div>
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
            <ol className={s.pinList}>{d.sights.map((x) => <li key={x.name}><Fill place={x}><strong>{x.name}</strong></Fill><small>{x.line}</small></li>)}</ol>
          </div>
          <div className={s.pinsSide}>
            <h3 className={s.h3}><Plane {...I} /> Airport</h3>{airports}
            <h3 className={s.h3}><Hotel {...I} /> Hotels &amp; areas</h3><HotelLinks hotels={d.hotels} />{areas}{note}
          </div>
        </div>
      );
      break;
    case "timeline":
      body = (
        <ol className={s.dTimeline}>
          <li><span className={s.dtStep}>Arrive</span><div><h3 className={s.h3}><Plane {...I} /> Airport</h3>{airports}</div></li>
          <li><span className={s.dtStep}>Explore</span><div><h3 className={s.h3}><Landmark {...I} /> Sights</h3>
            <ul className={s.sightList}>{d.sights.map((x) => <li key={x.name}><Fill place={x} className={s.sightRow}>{SIGHT_ICON[x.icon ?? "city"]}<span><strong>{x.name}</strong><small>{x.line}</small></span></Fill></li>)}</ul></div></li>
          <li><span className={s.dtStep}>Stay</span><div><h3 className={s.h3}><Hotel {...I} /> Hotels &amp; areas</h3><HotelLinks hotels={d.hotels} />{areas}{note}</div></li>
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
                <p className={s.miniHead}>See</p>
                <ul className={s.plain}>{d.sights.filter((x) => x.tag === g).map((x) => <li key={x.name}><Fill place={x}><strong>{x.name}</strong></Fill> <small>{x.line}</small></li>)}</ul>
                <p className={s.miniHead}>Stay</p>
                <HotelLinks hotels={d.hotels.filter((x) => x.tag === g)} />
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
              <li key={x.name}><Fill place={x} className={s.sightCard}><span className={s.sightIco}>{SIGHT_ICON[x.icon ?? "city"]}</span>{x.tag && <em>{x.tag}</em>}<strong>{x.name}</strong><small>{x.line}</small></Fill></li>
            ))}
          </ul>
          <h3 className={s.h3}><Hotel {...I} /> Hotels &amp; areas</h3>
          <HotelLinks hotels={d.hotels} />{areas}{note}
        </>
      );
      break;
    case "mosaic":
      body = (
        <div className={s.mosaic}>
          {d.sights.map((x, k) => (
            <Fill key={x.name} place={x} className={`${s.tile} ${k === 0 ? s.tileBig : ""}`}>
              <span className={s.sightIco}>{SIGHT_ICON[x.icon ?? "city"]}</span>
              <strong>{x.name}</strong><small>{x.line}</small>
            </Fill>
          ))}
          <div className={s.tileSide}>
            <h3 className={s.h3}><Plane {...I} /> Airport</h3>{airports}
            <h3 className={s.h3}><Hotel {...I} /> Hotels &amp; areas</h3><HotelLinks hotels={d.hotels} />{areas}{note}
          </div>
        </div>
      );
      break;
    case "ledger":
      body = (
        <div className={s.ledger}>
          {[
            { title: "Airport", items: d.airports.map((a) => ({ name: `${a.name} (${a.code})`, line: `${a.line} We can pick up / drop off here.`, fill: a.fill })) },
            { title: "Sights", items: d.sights },
            { title: "Hotels", items: d.hotels.map((x) => ({ ...x, line: `${x.tag ? `${x.tag}. ` : ""}${x.line}` })) },
          ].map((g) => (
            <div key={g.title} className={s.ledgerGroup}>
              <h3 className={s.ledgerHead}>{g.title}</h3>
              <ul>
                {g.items.map((x) => (
                  <li key={x.name}><span><strong>{x.name}</strong><small>{x.line}</small></span><Fill place={x} className={s.ledgerBtn}>Set as drop-off</Fill></li>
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
          <details open><summary><Plane {...I} /> Airport</summary>{airports}</details>
          {groups.map((g) => (
            <details key={g}><summary><Landmark {...I} /> Places in {g}</summary>
              <ul className={s.sightList}>{d.sights.filter((x) => x.tag === g).map((x) => <li key={x.name}><Fill place={x} className={s.sightRow}>{SIGHT_ICON[x.icon ?? "city"]}<span><strong>{x.name}</strong><small>{x.line}</small></span></Fill></li>)}</ul>
            </details>
          ))}
          {groups.map((g) => (
            <details key={`h-${g}`}><summary><Hotel {...I} /> Hotels in {g}</summary><HotelLinks hotels={d.hotels.filter((x) => x.tag === g)} /></details>
          ))}
          <details><summary><MapPin {...I} /> Areas</summary>{areas}</details>
          {note}
        </div>
      );
      break;
    }
  }

  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker={`Destination: ${d.name}`} title={p.destTitle} lead={p.destLead} id={id} />
        {body}
        {linkLine}
      </div>
    </section>
  );
}
