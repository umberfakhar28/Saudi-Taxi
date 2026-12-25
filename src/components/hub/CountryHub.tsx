import {
  ArrowRight, BadgeCheck, Banknote, Building, Building2, CalendarClock, Castle, CircleCheck, Clock, Coffee, Croissant,
  Fish, Flag, Flame, FerrisWheel, Hotel, IdCard, Info, Landmark, Luggage, Mail, MapPin, Mountain, Plane, Route, ShoppingBag, Soup,
  Sun, Trees, Users, Waves, Wheat, Candy,
} from "lucide-react";
import Link from "@/components/IntentLink";
import RouteCtaBar from "@/components/RouteCtaBar";
import TravelGuidesBlock from "@/components/TravelGuidesBlock";
import { Wa, plain, rich } from "@/components/pageKit";
import UaeBookForm from "@/components/uae/UaeBookForm";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { srcSetOf } from "@/lib/uae/fleet";
import { ENTRY_RULES, HOTEL_NOTE, HUB_VEHICLES, PRICE_INCLUDES, TIMES_VARY, vehicleWaText } from "@/lib/hubs/common";
import type { FoodIcon, GlanceIcon, HubPage, HubPlace, HubSection, RouteRow, SightIcon } from "@/lib/hubs/types";
import HubHero from "./HubHero";
import HubMap from "./HubMap";
import s from "@/components/uae/UaeRoutePage.module.css";
import c from "./CountryHub.module.css";

/**
 * One component, five country hubs (Dec 2026 brief). The hub's data sets
 * the hero concept, the order of the sections and each one's variant.
 * Static: the only client code is the booking form and the phone CTA bar.
 *
 * Schema: Service (TaxiService) with the country as areaServed and an
 * Offer only for fares the route pages confirm; ItemList of the route
 * grid; FAQPage for the visible FAQ; BreadcrumbList from the hero's
 * breadcrumb. No Review or AggregateRating.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const BASE = "https://gulftripservice.com";

const SIGHT_ICON: Record<SightIcon, React.ReactNode> = {
  mosque: <Landmark {...I} />, museum: <Building2 {...I} />, palace: <Castle {...I} />, park: <Trees {...I} />,
  beach: <Waves {...I} />, tower: <Building {...I} />, city: <Building2 {...I} />, heritage: <Landmark {...I} />,
  cliff: <Mountain {...I} />, shopping: <ShoppingBag {...I} />, fair: <FerrisWheel {...I} />, road: <Route {...I} />,
};
const GLANCE_ICON: Record<GlanceIcon, React.ReactNode> = {
  capital: <Landmark {...I} />, airport: <Plane {...I} />, border: <Flag {...I} />, clock: <Clock {...I} />, currency: <Banknote {...I} />, sun: <Sun {...I} />,
};
const FOOD_ICON: Record<FoodIcon, React.ReactNode> = {
  rice: <Wheat {...I} />, sweet: <Candy {...I} />, coffee: <Coffee {...I} />, bread: <Croissant {...I} />, soup: <Soup {...I} />, fish: <Fish {...I} />, grill: <Flame {...I} />,
};
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** A place that fills the form's drop-off and scrolls up to it. */
function Fill({ fill, className, children }: { fill: string; className?: string; children: React.ReactNode }) {
  return (
    <a href="#book" data-booking-fill data-fill-to={fill} className={className}>
      {children}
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

const waFor = (r: RouteRow) => `Hi, I want a price for ${r.from} to ${r.to}`;

/** Fare cell: the route page's fare, or a WhatsApp quote. */
function Fare({ r, className }: { r: RouteRow; className?: string }) {
  return r.fare ? <strong className={className ?? c.fare}>{r.fare}</strong> : <strong className={`${className ?? c.fare} ${c.quote}`}>Quote on WhatsApp</strong>;
}

function RouteLink({ r, className }: { r: RouteRow; className?: string }) {
  return r.href ? (
    <Link href={r.href} className={className ?? c.go}>View route <ArrowRight {...I} size={15} /></Link>
  ) : (
    <Wa text={waFor(r)} cta="hub-route" label="Get a quote" className={className ?? c.goWa} />
  );
}

export default function CountryHub({ p }: { p: HubPage }) {
  const faqs = [...p.faqs, { q: "What does the price include?", a: PRICE_INCLUDES }];
  const allRows = [...p.routes.out, ...p.routes.back];
  const offers = p.routes.out.filter((r) => r.amount != null).map((r) => ({ name: `${r.from} to ${r.to} taxi`, price: r.amount!, priceCurrency: "SAR" }));
  const service = serviceSchema({
    name: p.schema.name,
    description: p.meta,
    url: p.path,
    areaServed: [],
    countries: p.schema.areaServed,
    airportsServed: p.schema.airports,
    offers: offers.length ? offers : undefined,
    startingPrice: true,
    image: p.ogImage,
  });
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${p.route} taxi routes`,
    itemListElement: allRows.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${r.from} to ${r.to}`,
      ...(r.href && { url: `${BASE}${r.href}` }),
    })),
  };
  const schemas = [service, itemList, faqSchema(faqs.map((f) => ({ question: f.q, answer: plain(f.a) })))];

  const waMain = `Hi, I want a price for ${p.route}`;
  const form = (layout: "bar" | "stack", tone: "dark" | "light") => (
    <UaeBookForm
      route={p.route}
      from={p.form.from}
      to={p.form.to}
      vehicles={HUB_VEHICLES.map((v) => ({ value: v.key, name: v.name, price: null }))}
      suggestions={[
        ...p.airports.map((x) => x.fill),
        ...p.hotels.map((x) => x.fill),
        ...p.cities.groups.flatMap((g) => g.items.map((x) => x.fill)),
      ]}
      tone={tone}
      layout={layout}
      title={`Get your ${p.route} price`}
    />
  );

  let band = 0;
  const bg = () => (band++ % 2 === 0 ? s.white : s.mist);

  const render = (sec: HubSection, i: number) => {
    const id = `h-${sec.k}-${i}`;
    switch (sec.k) {
      case "glance": return <Glance key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "routes": return <Routes key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "border": return <Border key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "map": return <MapSection key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "airports": return <Airports key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "hotels": return <Places key={id} id={id} kind="hotels" p={p} v={sec.v} cls={bg()} />;
      case "sights": return <Places key={id} id={id} kind="sights" p={p} v={sec.v} cls={bg()} />;
      case "cities": return <Cities key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "weather": return <Weather key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "food": return <Food key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "vehicles": return <Vehicles key={id} id={id} p={p} v={sec.v} cls={bg()} />;
      case "weekend": return p.weekend ? <Weekend key={id} id={id} p={p} /> : null;
      case "flyDrive": return p.flyDrive ? <FlyDrive key={id} id={id} p={p} cls={bg()} /> : null;
      case "faq":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className={`container ${sec.v === "split" ? s.faqSplit : ""}`}>
              <Head kicker="FAQ" title={p.faqTitle} lead="Short answers; ask us on WhatsApp for anything else." id={id} />
              {sec.v === "accordion" ? (
                <div className={s.acc}>
                  {faqs.map((f, k) => (
                    <details key={f.q} open={k < 2}><summary>{f.q}</summary><p className={c.accAnswer}>{rich(f.a)}</p></details>
                  ))}
                </div>
              ) : (
                <dl className={sec.v === "cards" ? s.faqCards : s.faqList}>
                  {faqs.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{rich(f.a)}</dd></div>)}
                </dl>
              )}
            </div>
          </section>
        );
      case "related":
        return (
          <section key={id} className={`${s.sec} ${bg()}`} aria-labelledby={id}>
            <div className="container">
              <Head kicker="Keep planning" title="Related Guides and Routes" id={id} />
              <ul className={s.related}>
                {p.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className={s.relCard}><strong>{r.label}</strong><small>{r.line}</small><ArrowRight {...I} size={16} /></Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      case "final":
        return (
          <section key={id} className={`${s.final} ${s[`final_${sec.v}`]}`} aria-labelledby={id}>
            <div className="container">
              <div className={s.finalBox}>
                <h2 id={id}>{p.final.title}</h2>
                <p>{p.final.text}</p>
                <div className={s.finalBtns}>
                  <Wa text={waMain} cta="final-cta" label="Book on WhatsApp" className={s.wa} />
                  <a href="#book" className={s.ghost}>Use the form</a>
                  <a href="mailto:info@gulftripservice.com" className={s.mail}><Mail {...I} size={16} /> info@gulftripservice.com</a>
                </div>
                <p className={s.updated}><CalendarClock {...I} size={14} /> Checked {p.updated}</p>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <main data-page-template="country-hub" data-hero={p.hero.kind} className={`${s.page} ${c.page}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <HubHero p={p} form={form} />
      {p.order.map(render)}
      <TravelGuidesBlock path={p.path} />
      <RouteCtaBar waText={waMain} />
    </main>
  );
}

/* ───────────────────────── At a glance ───────────────────────── */

function Glance({ p, v, id, cls }: { p: HubPage; v: "strip" | "table" | "cards" | "compare"; id: string; cls: string }) {
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="At a glance" title={`${p.country} at a Glance`} id={id} />
        {v === "table" ? (
          <dl className={c.glanceTable}>
            {p.glance.map((g) => <div key={g.label}><dt>{GLANCE_ICON[g.icon]} {g.label}</dt><dd>{g.value}</dd></div>)}
          </dl>
        ) : (
          <ul className={v === "strip" ? c.glanceStrip : c.glanceCards}>
            {p.glance.map((g) => (
              <li key={g.label}><span className={c.gIco}>{GLANCE_ICON[g.icon]}</span><small>{g.label}</small><strong>{g.value}</strong></li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Route grid ───────────────────────── */

function RouteRows({ rows, v, caption }: { rows: RouteRow[]; v: "cards" | "table" | "list" | "scroll"; caption: string }) {
  if (v === "table") {
    return (
      <div className={`${s.tableWrap} ${c.contain}`}>
        <table className={s.table}>
          <caption className="sr-only">{caption}</caption>
          <thead><tr><th scope="col">Route</th><th scope="col">Distance</th><th scope="col">Drive time</th><th scope="col">Fare per car</th><th scope="col"><span className="sr-only">Link</span></th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.from}-${r.to}`}>
                <th scope="row">{r.from} → {r.to}{r.via && <small className={c.via}>via {r.via}</small>}</th>
                <td>{r.km}</td>
                <td>{r.time}</td>
                <td><Fare r={r} /></td>
                <td><RouteLink r={r} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (v === "list") {
    return (
      <ol className={c.rList}>
        {rows.map((r) => (
          <li key={`${r.from}-${r.to}`}>
            <span className={c.rListRoute}><strong>{r.from} <ArrowRight {...I} size={16} /> {r.to}</strong><small>{r.km} · {r.time}{r.via ? ` · via ${r.via}` : ""}</small></span>
            <Fare r={r} className={c.rListFare} />
            <RouteLink r={r} />
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className={v === "scroll" ? c.rScroll : c.rCards}>
      {rows.map((r) => (
        <li key={`${r.from}-${r.to}`} className={c.rCard}>
          <p className={c.rFrom}>{r.from}</p>
          <p className={c.rTo}><ArrowRight {...I} size={16} /> {r.to}</p>
          {r.via && <p className={c.via}>{r.via}</p>}
          <p className={c.rMeta}><span><Route {...I} size={15} /> {r.km}</span><span><Clock {...I} size={15} /> {r.time}</span></p>
          <Fare r={r} />
          <RouteLink r={r} />
        </li>
      ))}
    </ul>
  );
}

function Routes({ p, v, id, cls }: { p: HubPage; v: "cards" | "table" | "list" | "scroll"; id: string; cls: string }) {
  const r = p.routes;
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id} id="routes">
      <div className="container">
        <Head kicker={r.kicker} title={r.title} lead={r.lead} id={id} />
        <RouteRows rows={r.out} v={v} caption={r.title} />
        <p className={s.priceIncl}><BadgeCheck {...I} /> {PRICE_INCLUDES}</p>
        <div className={c.back}>
          <h3 className={s.h3}><ArrowRight {...I} className={c.flip} /> {r.backTitle}</h3>
          <p className={c.backLead}>{r.backLead}</p>
          <RouteRows rows={r.back} v={v === "scroll" ? "cards" : v} caption={r.backTitle} />
        </div>
        {r.note && <p className={s.small}><Info {...I} size={15} /> {rich(r.note)}</p>}
        <p className={s.small}><Info {...I} size={15} /> Prices may vary by date, vehicle and availability; your fare is confirmed before you book.</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Border ───────────────────────── */

function Docs({ p }: { p: HubPage }) {
  return (
    <div className={s.docs}>
      <h3 className={s.h3}><IdCard {...I} /> Documents checklist</h3>
      <ul>{p.border.docs.map((d) => <li key={d}>{d}</li>)}</ul>
      <p className={s.docNote}><Clock {...I} size={15} /> {TIMES_VARY} {ENTRY_RULES}</p>
    </div>
  );
}

function Border({ p, v, id, cls }: { p: HubPage; v: "timeline" | "steps" | "split" | "accordion"; id: string; cls: string }) {
  const b = p.border;
  const crossing = b.crossings[0];
  let body: React.ReactNode;
  if (v === "timeline") {
    body = (
      <div className={c.bTimelineGrid}>
        <ol className={c.bTimeline}>
          {crossing.steps.map((st, k) => <li key={st.title}><span>{k + 1}</span><div><strong>{st.title}</strong><p>{st.text}</p></div></li>)}
        </ol>
        <Docs p={p} />
      </div>
    );
  } else if (v === "steps") {
    body = (
      <>
        <ol className={crossing.steps.length === 4 ? `${s.bSteps} ${c.steps4}` : s.bSteps}>
          {crossing.steps.map((st, k) => <li key={st.title}><span>{k + 1}</span><div><strong>{st.title}</strong><p>{st.text}</p></div></li>)}
        </ol>
        <Docs p={p} />
      </>
    );
  } else if (v === "split") {
    body = (
      <>
        <div className={b.crossings.length > 1 ? c.bSplit2 : c.bSplit1}>
          {b.crossings.map((x) => (
            <article key={x.name} className={c.bCard}>
              <p className={c.bPosts}><span>{x.saudi}</span><Flag {...I} size={16} /><span>{x.other}</span></p>
              <h3>{x.name}</h3>
              <p className={c.bLine}>{x.line}</p>
              <ol className={c.bMini}>{x.steps.map((st) => <li key={st.title}><strong>{st.title}</strong> {st.text}</li>)}</ol>
            </article>
          ))}
          {b.crossings.length === 1 && <Docs p={p} />}
        </div>
        {b.crossings.length > 1 && <Docs p={p} />}
      </>
    );
  } else {
    body = (
      <>
        <div className={s.acc}>
          {b.crossings.map((x, k) => (
            <details key={x.name} open={k === 0}>
              <summary><Flag {...I} /> {x.name}</summary>
              <p className={c.bLine}>{x.line}</p>
              <ol className={c.bMini}>{x.steps.map((st) => <li key={st.title}><strong>{st.title}</strong> {st.text}</li>)}</ol>
            </details>
          ))}
        </div>
        <div className={c.gapTop}><Docs p={p} /></div>
      </>
    );
  }
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="Border crossing" title={b.title} lead={b.lead} id={id} />
        {body}
        <p className={s.small}><Info {...I} size={15} /> More on every crossing: <Link href="/border-crossing">GCC border crossings</Link></p>
      </div>
    </section>
  );
}

/* ───────────────────────── Map ───────────────────────── */

function MapSection({ p, v, id, cls }: { p: HubPage; v: "side" | "wide"; id: string; cls: string }) {
  const m = p.map;
  const stats = (
    <ul className={v === "side" ? c.mapStatsCol : c.mapStatsRow}>
      {m.stats.map((x) => <li key={x.label}><small>{x.label}</small><strong>{x.value}</strong></li>)}
    </ul>
  );
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        {v === "side" ? (
          <div className={c.mapSide}>
            <div className={c.mapFrame}><HubMap map={m} label={`${m.title}. ${m.lead}`} /></div>
            <div>
              <Head kicker="Map & distance" title={m.title} lead={m.lead} id={id} />
              {stats}
              <p className={s.source}>{m.source}</p>
            </div>
          </div>
        ) : (
          <>
            <Head kicker="Map & distance" title={m.title} lead={m.lead} id={id} />
            <div className={`${c.mapFrame} ${c.mapFrameWide}`}><HubMap map={m} label={`${m.title}. ${m.lead}`} /></div>
            {stats}
            <p className={s.source}>{m.source}</p>
          </>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Airports ───────────────────────── */

function Airports({ p, v, id, cls }: { p: HubPage; v: "cards" | "row"; id: string; cls: string }) {
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="Airports" title={p.airportsTitle} lead={p.airportsLead} id={id} />
        {v === "cards" ? (
          <ul className={s.airports}>
            {p.airports.map((a) => (
              <li key={a.code}>
                <Fill fill={a.fill} className={s.airport}>
                  <span className={s.code}>{a.code}</span>
                  <span className={s.airportText}><strong>{a.name}</strong><small>{a.line}</small><em>Set as drop-off</em></span>
                </Fill>
              </li>
            ))}
          </ul>
        ) : (
          <ul className={c.apRow}>
            {p.airports.map((a) => (
              <li key={a.code}>
                <Fill fill={a.fill} className={c.apItem}><span className={c.apCode}>{a.code}</span><span><strong>{a.name}</strong><small>{a.line}</small></span></Fill>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Hotels & sights ───────────────────────── */

function PlaceCard({ x, kind }: { x: HubPlace; kind: "hotels" | "sights" }) {
  return (
    <Fill fill={x.fill} className={s.sightCard}>
      <span className={s.sightIco}>{kind === "hotels" ? <Hotel {...I} /> : SIGHT_ICON[x.icon ?? "city"]}</span>
      {x.tag && <em>{x.tag}</em>}
      <strong>{x.name}</strong>
      <small>{x.line}</small>
    </Fill>
  );
}

function PlaceBody({ list, kind, v, name }: { list: HubPlace[]; kind: "hotels" | "sights"; v: string; name: string }) {
  switch (v) {
    case "list":
      return (
        <ul className={c.ledger}>
          {list.map((x) => (
            <li key={x.name}>
              <span><strong>{x.name}</strong><small>{x.tag ? `${x.tag}. ` : ""}{x.line}</small></span>
              <Fill fill={x.fill} className={s.ledgerBtn}>Set as drop-off</Fill>
            </li>
          ))}
        </ul>
      );
    case "chips":
      return (
        <ul className={s.chips}>
          {list.map((x) => <li key={x.name}><Fill fill={x.fill} className={s.chip}><Hotel {...I} size={15} /> {x.name}{x.tag ? <small className={c.chipTag}>{x.tag}</small> : null}</Fill></li>)}
        </ul>
      );
    case "numbered":
      return (
        <ol className={c.numbered}>
          {list.map((x, k) => (
            <li key={x.name}><span className={c.num}>{String(k + 1).padStart(2, "0")}</span><span><Fill fill={x.fill} className={c.numLink}>{x.name}</Fill><small>{x.line}</small></span></li>
          ))}
        </ol>
      );
    case "scroll":
      return <ul className={c.hScroll}>{list.map((x) => <li key={x.name}><PlaceCard x={x} kind={kind} /></li>)}</ul>;
    case "mosaic":
      return (
        <div className={s.mosaic}>
          {list.map((x, k) => (
            <Fill key={x.name} fill={x.fill} className={`${s.tile} ${k === 0 ? s.tileBig : ""}`}>
              <span className={s.sightIco}>{SIGHT_ICON[x.icon ?? "city"]}</span>
              <strong>{x.name}</strong><small>{x.line}</small>
            </Fill>
          ))}
        </div>
      );
    case "tabs": {
      const cities = Array.from(new Set(list.map((x) => x.city ?? "")));
      return (
        <div className={s.tabs}>
          {cities.map((ct, k) => <input key={ct} type="radio" name={name} id={`${name}${k}`} defaultChecked={k === 0} className={s.tabIn} />)}
          <div className={s.tabBar} role="presentation">
            {cities.map((ct, k) => <label key={ct} htmlFor={`${name}${k}`}><MapPin {...I} size={16} /> {ct}</label>)}
          </div>
          {cities.map((ct) => {
            const sub = list.filter((x) => x.city === ct);
            return (
              <div key={ct} className={s.tabPanel}>
                <ul className={kind === "hotels" ? (sub.length % 4 === 0 && sub.length % 3 !== 0 ? c.cards4 : c.cards3) : s.sightCards}>
                  {sub.map((x) => <li key={x.name}><PlaceCard x={x} kind={kind} /></li>)}
                </ul>
              </div>
            );
          })}
        </div>
      );
    }
    default:
      // 9 or 6 sights fill a 3-column grid with no orphan card.
      return <ul className={kind === "hotels" ? (list.length % 4 === 0 && list.length % 3 !== 0 ? c.cards4 : c.cards3) : list.length % 3 === 0 && list.length % 4 !== 0 ? `${s.sightCards} ${c.sights3}` : s.sightCards}>{list.map((x) => <li key={x.name}><PlaceCard x={x} kind={kind} /></li>)}</ul>;
  }
}

function Places({ p, v, id, cls, kind }: { p: HubPage; v: string; id: string; cls: string; kind: "hotels" | "sights" }) {
  const hotels = kind === "hotels";
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker={hotels ? "Hotels" : "Sightseeing"} title={hotels ? p.hotelsTitle : p.sightsTitle} lead={hotels ? p.hotelsLead : p.sightsLead} id={id} />
        <PlaceBody list={hotels ? p.hotels : p.sights} kind={kind} v={v} name={`${id}-t`} />
        {hotels && <p className={s.hotelNote}><Info {...I} size={14} /> {HOTEL_NOTE}{p.hotelExtra ? ` ${p.hotelExtra}` : ""}</p>}
      </div>
    </section>
  );
}

/* ───────────────────────── Cities & day trips ───────────────────────── */

function Cities({ p, v, id, cls }: { p: HubPage; v: "chips" | "columns" | "cards"; id: string; cls: string }) {
  const g = p.cities;
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="Where we drive" title={g.title} lead={g.lead} id={id} />
        {v === "chips" && (
          <ul className={s.chips}>
            {g.groups.flatMap((gr) => gr.items).map((x) => <li key={x.name}><Fill fill={x.fill} className={`${s.chip} ${s.chipArea}`}><MapPin {...I} size={14} /> {x.name}</Fill></li>)}
          </ul>
        )}
        {v === "columns" && (
          <div className={s.splitCols}>
            {g.groups.map((gr) => (
              <div key={gr.label} className={s.splitCol}>
                <h3 className={s.splitHead}>{gr.label}</h3>
                <ul className={s.plain}>{gr.items.map((x) => <li key={x.name}><Fill fill={x.fill}><strong>{x.name}</strong></Fill> <small>{x.line}</small></li>)}</ul>
              </div>
            ))}
          </div>
        )}
        {v === "cards" && (
          <ul className={c.cards4}>
            {g.groups.flatMap((gr) => gr.items).map((x) => (
              <li key={x.name}><Fill fill={x.fill} className={s.sightCard}><span className={s.sightIco}><MapPin {...I} /></span><strong>{x.name}</strong><small>{x.line}</small></Fill></li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── Weather ───────────────────────── */

const heat = (t: number) => (t >= 40 ? c.t5 : t >= 35 ? c.t4 : t >= 30 ? c.t3 : t >= 25 ? c.t2 : t >= 20 ? c.t1 : c.t0);

function Weather({ p, v, id, cls }: { p: HubPage; v: "strip" | "bars" | "seasons"; id: string; cls: string }) {
  const w = p.weather;
  const max = Math.max(...w.cities.flatMap((x) => x.highs));
  const strip = (city: { name: string; highs: number[] }) => (
    <div key={city.name} className={c.wStripWrap}>
      {w.cities.length > 1 && <p className={c.wCity}>{city.name}</p>}
      <ol className={c.wStrip} aria-label={`${city.name}: average daily high by month`}>
        {city.highs.map((t, k) => <li key={MONTHS[k]} className={heat(t)}><small>{MONTHS[k]}</small><strong>{t}°</strong></li>)}
      </ol>
    </div>
  );
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="Weather" title={w.title} lead={w.lead} id={id} />
        {v === "strip" && w.cities.map(strip)}
        {v === "bars" && (
          <div className={c.wBars} role="table" aria-label="Average daily high by month, °C">
            {MONTHS.map((m, k) => (
              <div key={m} className={c.wBarCol} role="row">
                <div className={c.wBarStack}>
                  {w.cities.map((city, j) => (
                    <span key={city.name} role="cell" className={`${c.wBar} ${j ? c.wBar2 : ""}`} style={{ height: `${Math.round((city.highs[k] / max) * 100)}%` }} title={`${city.name} ${m}: ${city.highs[k]} °C`}>
                      <em>{city.highs[k]}°</em>
                    </span>
                  ))}
                </div>
                <small role="rowheader">{m}</small>
              </div>
            ))}
          </div>
        )}
        {v === "bars" && w.cities.length > 1 && (
          <p className={c.wLegend}>{w.cities.map((city, j) => <span key={city.name}><i className={j ? c.wKey2 : c.wKey} /> {city.name}</span>)}</p>
        )}
        {v === "seasons" && (
          <>
            <ul className={c.seasons}>
              {w.seasons?.map((x) => <li key={x.name}><small>{x.months}</small><strong>{x.name}</strong><p>{x.text}</p></li>)}
            </ul>
            {w.cities.map(strip)}
          </>
        )}
        <p className={c.wBest}><Sun {...I} size={16} /> {w.best}</p>
        <p className={s.source}>{w.source}</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Food ───────────────────────── */

function Food({ p, v, id, cls }: { p: HubPage; v: "cards" | "row" | "list"; id: string; cls: string }) {
  const f = p.food;
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="Food" title={f.title} lead={f.lead} id={id} />
        <ul className={v === "cards" ? c.foodCards : v === "row" ? c.foodRow : c.foodList}>
          {f.items.map((x) => <li key={x.name}><span className={c.foodIco}>{FOOD_ICON[x.icon]}</span><span><strong>{x.name}</strong><small>{x.line}</small></span></li>)}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── Vehicles ───────────────────────── */

function Vehicles({ p, v, id, cls }: { p: HubPage; v: "cards" | "rows"; id: string; cls: string }) {
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="Our fleet" title={p.vehiclesTitle} lead={p.vehiclesLead} id={id} />
        <ul className={`${v === "rows" ? s.carRows : c.carCards4} ${c.rowsFix}`}>
          {HUB_VEHICLES.map((veh) => (
            <li key={veh.key} className={v === "rows" ? `${s.car} ${s.carRow}` : s.car} data-vehicle={veh.name}>
              <div className={s.carImg}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={veh.image.set[Math.min(1, veh.image.set.length - 1)].src} srcSet={srcSetOf(veh.image)} sizes="(max-width: 767px) 100vw, 320px" width={veh.image.w} height={veh.image.h} alt={veh.image.alt.en} loading="lazy" decoding="async" style={{ objectPosition: veh.image.pos }} />
                <span className={veh.premium ? s.badgePremium : s.badgeBudget}>{veh.cls}</span>
              </div>
              <div className={s.carBody}>
                <h3>{veh.name}</h3>
                <p className={s.carLine}>{veh.line}</p>
                <p className={s.carSpecs}>
                  <span><Users {...I} size={15} /> {veh.seats ? `Up to ${veh.seats} passengers` : "Seats: ask us"}</span>
                  <span><Luggage {...I} size={15} /> {veh.bags != null ? `${veh.bags} large bags` : "Luggage: ask us"}</span>
                </p>
                <p className={s.carPrice}><strong className={s.quote}>Price per car on WhatsApp</strong></p>
                <div className={s.carBtns}>
                  <Wa text={vehicleWaText(p.route, veh)} cta="vehicle-card" label="Ask for this car" className={s.waSm} />
                  <a href="#book" data-booking-fill data-fill-vehicle={veh.key} className={s.ghostSm}>Select</a>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className={s.priceIncl}><BadgeCheck {...I} size={18} /> {PRICE_INCLUDES}</p>
        <p className={s.small}><Info {...I} size={15} /> Route fares are in the route list above; prices are per car, never per person.</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Bahrain extras ───────────────────────── */

function Weekend({ p, id }: { p: HubPage; id: string }) {
  const w = p.weekend!;
  return (
    <section className={`${s.sec} ${s.navyBand}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker={w.kicker} title={w.title} lead={w.lead} id={id} light />
        <ol className={c.weekend}>
          {w.days.map((d) => <li key={d.day}><small>{d.day}</small><p>{d.plan}</p></li>)}
        </ol>
        <ul className={c.weekendTips}>{w.tips.map((t) => <li key={t}><CircleCheck {...I} size={16} /> {rich(t)}</li>)}</ul>
      </div>
    </section>
  );
}

function FlyDrive({ p, id, cls }: { p: HubPage; id: string; cls: string }) {
  const f = p.flyDrive!;
  return (
    <section className={`${s.sec} ${cls}`} aria-labelledby={id}>
      <div className="container">
        <Head kicker="Fly or drive" title={f.title} lead={f.lead} id={id} />
        <div className={s.fdCard}>
          <div className={s.fdGrid} role="table" aria-label={f.title}>
            <div className={s.fdRow} role="row">
              <span role="columnheader" />
              <span role="columnheader" className={s.fdHead}><Plane {...I} /> Fly into Bahrain (BAH)</span>
              <span role="columnheader" className={`${s.fdHead} ${s.fdHeadDrive}`}><Plane {...I} /> Fly into Dammam (DMM)</span>
            </div>
            {f.rows.map((r) => (
              <div key={r.label} className={s.fdRow} role="row">
                <span role="rowheader" className={s.fdLabel}>{r.label}</span>
                <span role="cell">{r.fly}</span>
                <span role="cell" className={s.fdDrive}>{r.drive}</span>
              </div>
            ))}
          </div>
          <p className={s.fdVerdict}><Info {...I} /> {f.verdict}</p>
        </div>
      </div>
    </section>
  );
}
