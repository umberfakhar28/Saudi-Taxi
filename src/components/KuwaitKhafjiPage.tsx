import Link from "@/components/IntentLink";
import {
  ArrowRight, BadgeCheck, Banknote, BedDouble, Building2, Car, CircleCheck, Clock, CreditCard, FileCheck,
  Flag, Headset, Home, IdCard, Info, Landmark, Languages, Luggage, MapPin, Navigation, Plane, Receipt,
  Route, ShieldCheck, Sun, Users, CalendarClock, Fish, Waves, Trees, FerrisWheel, Sunset,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/contact";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import {
  KK_FACTS, KK_FAQS, KK_FROM, KK_FROM_VALUE, KK_HOTELS, KK_PATH, KK_PLACES, KK_SIGHTS, KK_TO_VALUE, KK_VEHICLES, KK_CURRENCY, fare,
  type KkVehicle,
} from "@/lib/kuwaitKhafji";
import s from "./KuwaitKhafjiPage.module.css";
import HubBackLink from "@/components/hub/HubBackLink";

/**
 * /kuwait-to-khafji-taxi-service (redesign brief, 12 Dec 2026). Static
 * apart from the booking form: every "Select in form", "Ride to …" and
 * hotel button is a plain link to #book with data-booking-fill
 * (+ data-fill-to / data-fill-vehicle), which the form reads. Data and
 * sources: lib/kuwaitKhafji.ts.
 */

export const KK_H1 = "Kuwait to Khafji Taxi: Private Car Across the Nuwaiseeb Border, 24/7";
export const KK_SUB = "One private car and driver from your door in Kuwait to your address in Al Khafji, through the Al Nuwaiseeb border in the same car.";

const ICON = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const SIGHT_ICONS = [Sunset, Waves, Trees, FerrisWheel, Fish];

/* ── Inline text: **bold** and [anchor](/path) ── */
const INLINE = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((\/[^)\s]*)\)/g;
function rich(text: string): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    out.push(m[1] !== undefined ? <strong key={at}>{m[1]}</strong> : <Link key={at} href={m[3]}>{m[2]}</Link>);
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
const plain = (text: string) => text.replace(INLINE, (_, bold, anchor) => bold ?? anchor);

function Wa({ text, cta, className, children }: { text: string; cta: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={waLink(text)} data-wa-cta={cta} target="_blank" rel="noopener noreferrer" className={`${s.btn} ${s.btnWa} ${className ?? ""}`}>
      <WhatsAppIcon size={17} /> {children}
    </a>
  );
}

const vehicleWa = (v: KkVehicle) =>
  v.amount == null
    ? `Hi, I'd like a quote for Kuwait to Khafji in a ${v.name}`
    : `Hi, I want to book Kuwait to Khafji in a ${v.name} (from ${fare(v.amount)})`;

function Head({ eyebrow, title, intro, id }: { eyebrow: string; title: string; intro?: React.ReactNode; id: string }) {
  return (
    <div className={s.head}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 id={id} className={s.h2}>{title}</h2>
      {intro && <p className={s.intro}>{intro}</p>}
    </div>
  );
}

/* ── Route map: Kuwait City → Fahaheel/Ahmadi → Al Nuwaiseeb → Khafji ──
   A static SVG in the GCC map's style; real lon/lat through
   x = 20 + (lon − 47.45) × 385, y = 20 + (29.55 − lat) × 440. */
const P = (lon: number, lat: number) => [20 + (lon - 47.45) * 385, 20 + (29.55 - lat) * 440] as const;
const poly = (pts: [number, number][]) => pts.map(([lo, la]) => P(lo, la).map((n) => n.toFixed(1)).join(",")).join(" ");
const SEA = poly([
  [49.2, 29.6], [48.1, 29.6], [48.0, 29.5], [47.8, 29.45], [47.72, 29.38], [47.8, 29.355], [47.95, 29.375], [48.0, 29.39],
  [48.05, 29.37], [48.09, 29.35], [48.1, 29.3], [48.12, 29.2], [48.13, 29.1], [48.16, 29.02], [48.2, 28.92], [48.27, 28.75],
  [48.33, 28.62], [48.4, 28.54], [48.47, 28.45], [48.52, 28.38], [48.58, 28.28], [48.62, 28.2], [49.2, 28.2],
]);
const BORDER = poly([[48.41, 28.533], [47.7, 28.53], [47.55, 28.62], [47.45, 28.85]]);
const ROUTE = poly([[47.978, 29.37], [48.0, 29.28], [48.062, 29.2], [48.1, 29.08], [48.22, 28.9], [48.293, 28.7], [48.334, 28.6], [48.399, 28.533], [48.45, 28.47], [48.49, 28.43]]);
const STOPS = [
  { name: "Kuwait City", lon: 47.978, lat: 29.37, dx: -14, dy: -4, anchor: "end", main: true },
  { name: "Kuwait Airport", lon: 47.969, lat: 29.24, dx: -12, dy: 7, anchor: "end" },
  { name: "Fahaheel / Ahmadi", lon: 48.1, lat: 29.08, dx: -12, dy: 7, anchor: "end" },
  { name: "Al Nuwaiseeb border", lon: 48.399, lat: 28.533, dx: -18, dy: -12, anchor: "end", border: true },
  { name: "Al Khafji", lon: 48.49, lat: 28.43, dx: -14, dy: 24, anchor: "end", main: true },
] as const;

function RouteMapSvg() {
  return (
    <svg viewBox="0 0 600 600" className={s.map} role="img" aria-labelledby="kk-map-t">
      <title id="kk-map-t">Map: Kuwait City to Al Khafji, about 125 km via the Al Nuwaiseeb border on the Gulf coast road</title>
      <rect width="600" height="600" className={s.mapLand} />
      <polygon points={SEA} className={s.mapSea} />
      <polyline points={BORDER} className={s.mapBorder} />
      <text x="60" y="300" className={s.mapCountry}>KUWAIT</text>
      <text x="40" y="530" className={s.mapCountry}>SAUDI ARABIA</text>
      <text x="455" y="250" className={s.mapSeaLabel}>ARABIAN</text>
      <text x="455" y="274" className={s.mapSeaLabel}>GULF</text>
      <polyline points={ROUTE} className={s.mapRouteBg} />
      <polyline points={ROUTE} className={s.mapRoute} />
      {STOPS.map((st) => {
        const [x, y] = P(st.lon, st.lat);
        return (
          <g key={st.name}>
            {"border" in st ? (
              <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
                <rect x="-11" y="-11" width="22" height="22" rx="5" className={s.mapBorderPin} />
                <path d="M-5 5V-4M-5-4h9l-2 3 2 3h-9" className={s.mapFlag} />
              </g>
            ) : (
              <circle cx={x} cy={y} r={"main" in st ? 9 : 6} className={"main" in st ? s.mapCity : s.mapTown} />
            )}
            <text x={x + st.dx} y={y + st.dy} textAnchor={st.anchor} className={"main" in st ? s.mapLabelMain : s.mapLabel}>{st.name}</text>
          </g>
        );
      })}
      <text x="300" y="585" textAnchor="middle" className={s.mapNote}>~125 km · ~1 h 25 min driving + border</text>
    </svg>
  );
}

export default function KuwaitKhafjiPage() {
  const from = fare(KK_FROM);
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Border Crossing", path: "/border-crossing" },
    { name: "Kuwait → Khafji", path: KK_PATH },
  ];
  const priced = KK_VEHICLES.filter((v) => v.amount != null);
  const schemas = [
    serviceSchema({
      name: "Kuwait to Khafji Taxi",
      description: `${KK_SUB} About 125 km, starting from ${from} per car.`,
      url: KK_PATH,
      areaServed: ["Kuwait City", "Al Khafji", "Kuwait", "Saudi Arabia"],
      airportsServed: [{ name: "Kuwait International Airport", iataCode: "KWI" }],
      offers: priced.map((v) => ({ name: `Kuwait to Khafji: ${v.name}`, price: v.amount as number, priceCurrency: KK_CURRENCY })),
      startingPrice: true,
      image: "/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing.webp",
    }),
    { ...faqSchema(KK_FAQS.map((f) => ({ question: f.q, answer: plain(f.a) }))) },
  ];
  const genericWa = "Hi, I want a quote for a private car from Kuwait to Khafji";

  return (
    <main data-page-template="route" data-route="Kuwait-Khafji" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Breadcrumbs crumbs={crumbs} className={s.crumbs} listClassName="" />
            <span className={s.pill}>Border crossing transfer</span>
            <h1 className={s.h1}>{KK_H1}</h1>
            <p className={s.lead}>{KK_SUB}</p>
            <ul className={s.chips}>
              <li><Home {...ICON} size={15} /> Private car, door to door</li>
              <li><FileCheck {...ICON} size={15} /> Driver handles vehicle paperwork at the border</li>
              <li><Clock {...ICON} size={15} /> 24/7</li>
              <li><Plane {...ICON} size={15} /> Flight tracking for KWI pickups</li>
            </ul>
            <div className={s.priceRow}>
              <span className={s.priceBadge}>Starting from <strong>{from}</strong></span>
              <span className={s.priceMeta}>per car, one way · {KK_FACTS.distance} · {KK_FACTS.total} with the border</span>
            </div>
          </div>
          <figure className={s.heroFigure}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing.webp"
              srcSet="/images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing-768.webp 768w, /images/routes/riyadh-to-kuwait/al-khafji-nuwaiseeb-border-crossing.webp 1200w"
              sizes="(max-width: 1023px) calc(100vw - 32px), 540px"
              width={1200}
              height={900}
              alt="Private SUV at the Al Nuwaiseeb–Al Khafji border post on the Kuwait–Saudi coast road"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>
      </section>

      {/* ── Booking form, directly under the hero ── */}
      <section id="book" className={s.bookStage} aria-label="Booking form: Kuwait to Khafji">
        <div className="container">
          <HeroSearchBar
            fixedMode="transfers"
            initialFrom={KK_FROM_VALUE}
            initialTo={KK_TO_VALUE}
            vehicles={KK_VEHICLES.map((v) => ({ value: v.slug, label: `${v.name} – ${v.amount == null ? "quote" : `from ${fare(v.amount)}`}` }))}
            formLocation="kuwait_khafji_page"
            listenForFill
            extraPlaces={KK_PLACES}
          />
        </div>
      </section>

      {/* ── Route at a glance ── */}
      <section className={s.section} aria-labelledby="kk-glance">
        <div className="container">
          <Head id="kk-glance" eyebrow="Route at a glance" title="The Shortest Land Route from Kuwait into Saudi Arabia"
            intro={rich("Al Nuwaiseeb is the main land gateway between Kuwait and Saudi Arabia, and **Al Khafji**, Saudi Arabia's northernmost Gulf coast city, is a short drive past the post. The [Kuwait to Khafji distance](/distance/khafji-to-kuwait) is about **125 km**.")} />
          <ul className={s.stats}>
            <li><span className={s.statIcon}><Route {...ICON} /></span><span className={s.statLabel}>Distance</span><span className={s.statValue}>{KK_FACTS.distance} from Kuwait City</span></li>
            <li><span className={s.statIcon}><Clock {...ICON} /></span><span className={s.statLabel}>Driving time</span><span className={s.statValue}>{KK_FACTS.drive}</span></li>
            <li><span className={s.statIcon}><Landmark {...ICON} /></span><span className={s.statLabel}>Border wait</span><span className={s.statValue}>Usually {KK_FACTS.borderWait}</span></li>
            <li><span className={s.statIcon}><CalendarClock {...ICON} /></span><span className={s.statLabel}>Door to door</span><span className={s.statValue}>{KK_FACTS.total}</span></li>
            <li><span className={s.statIcon}><Plane {...ICON} /></span><span className={s.statLabel}>From Kuwait Airport</span><span className={s.statValue}>{KK_FACTS.airport}</span></li>
            <li><span className={s.statIcon}><Flag {...ICON} /></span><span className={s.statLabel}>Border hours</span><span className={s.statValue}>Open 24 hours</span></li>
          </ul>
          <div className={s.glanceGrid}>
            <div>
              <h3 className={s.h3}>Pickup in Kuwait</h3>
              <ul className={s.pills}>
                {["Kuwait City hotels", "Kuwait International Airport (KWI)", "Salmiya", "Fahaheel", "Ahmadi", "Corporate offices"].map((p) => <li key={p}><MapPin {...ICON} size={14} /> {p}</li>)}
              </ul>
            </div>
            <div>
              <h3 className={s.h3}>Drop-off in Al Khafji</h3>
              <p className={s.text}>Direct drop-off in Al Khafji city centre, the Khafji Joint Operations (KJO) compound, or your hotel.</p>
            </div>
          </div>
          <div className={s.overview}>
            <p>Our drivers collect you in Kuwait City, take you through the Kuwaiti exit and Saudi entry formalities at the border, and drive the short final leg into Khafji.</p>
            <p>The route is popular with GCC nationals, cross-border commuters working in the joint Neutral Zone oil fields, and families with connections on both sides of the border.</p>
            <p className={s.fine}>Map routing, Dec 2026: Kuwait City to the border is about 106 km (about 1 h 10 min); the border post is about 15 km from Khafji. Border time comes on top.</p>
          </div>
        </div>
      </section>

      {/* ── Vehicles & prices ── */}
      <section className={`${s.section} ${s.alt}`} aria-labelledby="kk-prices">
        <div className="container">
          <Head id="kk-prices" eyebrow="Vehicles & prices" title="Kuwait to Khafji Taxi Price"
            intro={rich(`**Per car, not per person**, one way. Starting from **${from}**; your final fare is confirmed before you book.`)} />
          <ul className={s.vehicles}>
            {KK_VEHICLES.map((v) => (
              <li key={v.slug} className={s.vehicle} data-vehicle={v.name}>
                <div className={s.vehicleMedia}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.image.src} srcSet={v.image.srcSet} sizes="(max-width: 767px) 100vw, 380px" width={v.image.width} height={v.image.height} alt={v.image.alt} loading="lazy" decoding="async" />
                  <span className={s.vehicleTag}>{v.category}</span>
                </div>
                <div className={s.vehicleBody}>
                  <h3 className={s.vehicleName}>{v.name}</h3>
                  <ul className={s.specs}>
                    <li><Users {...ICON} size={16} /> {v.passengers} passengers</li>
                    {v.bags && <li><Luggage {...ICON} size={16} /> {v.bags} bags</li>}
                  </ul>
                  <p className={s.vehiclePrice}>{v.amount == null ? "Quote on WhatsApp" : <>Starting from <strong>{fare(v.amount)}</strong></>}</p>
                  <p className={s.vehicleUnit}>Per car, not per person · one way</p>
                  <div className={s.vehicleBtns}>
                    <Wa text={vehicleWa(v)} cta="vehicle-card">Book on WhatsApp</Wa>
                    <a href="#book" data-booking-fill data-fill-vehicle={v.slug} className={`${s.btn} ${s.btnLine}`}>Select in form</a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.note}><Info {...ICON} size={16} /> Prices may vary by date and availability. Fuel, tolls and the vehicle&apos;s border fees are part of the fare.</p>
        </div>
      </section>

      {/* ── Border ── */}
      <section className={s.section} aria-labelledby="kk-border">
        <div className="container">
          <Head id="kk-border" eyebrow="The crossing" title="Kuwait Border with Saudi Arabia: Al Nuwaiseeb ↔ Al Khafji"
            intro="You pass two posts in the same car: the Kuwaiti exit at Al Nuwaiseeb, then the Saudi entry at Al Khafji." />
          <div className={s.borderGrid}>
            <div>
              <ul className={s.cards3}>
                <li><MapPin {...ICON} /><strong>Where it is</strong><span>On the Gulf coast road, about 106 km south of Kuwait City and about 15 km from Khafji.</span></li>
                <li><Clock {...ICON} /><strong>Open 24 hours</strong><span>Day and night departures; we plan pickup times around the busy windows.</span></li>
                <li><CalendarClock {...ICON} /><strong>Typical wait</strong><span>Usually 30–90 minutes; longer on Thursday and Friday evenings and public holidays.</span></li>
              </ul>
              <ol className={s.steps}>
                <li><span>1</span><div><strong>Kuwait exit</strong><small>Al Nuwaiseeb: passports or GCC ID, vehicle documents</small></div></li>
                <li><span>2</span><div><strong>Saudi entry</strong><small>Al Khafji: entry check for each passenger</small></div></li>
                <li><span>3</span><div><strong>Into Khafji</strong><small>About 15 km to the town and your drop-off</small></div></li>
              </ol>
              <div className={s.roles}>
                <div>
                  <h3><ShieldCheck {...ICON} /> Your driver handles</h3>
                  <ul>
                    <li>The vehicle&apos;s registration, insurance and border paperwork</li>
                    <li>The vehicle&apos;s border fees and tolls, already in your fare</li>
                    <li>The right lanes at the Kuwaiti exit and the Saudi entry</li>
                  </ul>
                </div>
                <div>
                  <h3><IdCard {...ICON} /> You handle</h3>
                  <ul>
                    <li>Your own passport or GCC ID at both posts</li>
                    <li>Your Saudi visa or Iqama, if you need one</li>
                    <li>Answering immigration questions yourself</li>
                  </ul>
                </div>
              </div>
              <p className={s.text}>{rich("The other land crossing is inland: **Al Salmi** (Kuwait) to **Al Ruqi'i** (Saudi Arabia), near Hafar Al Batin. Travellers use it for the north of Saudi Arabia; for Khafji and the coast, Al Nuwaiseeb is the direct way. Our [Saudi Arabia to Kuwait by road guide](/guides/saudi-arabia-to-kuwait-by-road) covers both, and [every border we cross](/border-crossing) is on one page.")}</p>
            </div>
            <figure className={s.mapWrap}>
              <RouteMapSvg />
            </figure>
          </div>
        </div>
      </section>

      {/* ── Documents ── */}
      <section className={`${s.section} ${s.alt}`} aria-labelledby="kk-docs">
        <div className="container">
          <Head id="kk-docs" eyebrow="Checklist" title="Documents for Saudi Entry" intro="What each passenger should carry. Your driver carries the vehicle's papers." />
          <ul className={s.docs}>
            {[
              ["Passport", "Valid for at least 6 months, checked at both posts."],
              ["Saudi visa or Iqama", "Non-GCC nationals need a valid Saudi visa (such as a tourist eVisa) or, if returning as residents, a valid Iqama."],
              ["GCC national ID", "GCC nationals usually cross on their national ID card."],
              ["Every passenger named", "Tell us everyone travelling; border records are per person."],
              ["Khafji drop-off address", "The full address, hotel or KJO gate you are going to."],
            ].map(([t, d]) => (
              <li key={t}><span className={s.check}><CircleCheck {...ICON} size={16} /></span><div><strong>{t}</strong><span>{d}</span></div></li>
            ))}
          </ul>
          <p className={s.callout}><Info {...ICON} /> Rules change, check with official sources (the Saudi and Kuwaiti authorities or embassies) before you travel.</p>
        </div>
      </section>

      {/* ── Places in Khafji ── */}
      <section className={s.section} aria-labelledby="kk-sights">
        <div className="container">
          <Head id="kk-sights" eyebrow="Things to do" title="Top Places to Visit in Khafji" intro="Where our passengers head once they arrive. Pick one and we fill it in as your drop-off." />
          <ul className={s.sights}>
            {KK_SIGHTS.map((p, i) => {
              const Ico = SIGHT_ICONS[i] ?? MapPin;
              return (
                <li key={p.name} className={s.sight}>
                  <div className={s.slot} role="img" aria-label={p.alt}><Ico size={34} strokeWidth={1.6} aria-hidden="true" /></div>
                  <div className={s.sightBody}>
                    <span className={s.tag}>Best for: {p.tag}</span>
                    <h3>{p.name}</h3>
                    <p>{p.blurb}</p>
                    <div className={s.rowBtns}>
                      <a href="#book" data-booking-fill data-fill-to={p.fill} className={`${s.btn} ${s.btnNavy}`}>Ride to {p.name}</a>
                      <Wa text={`Hi, I want a private car from Kuwait to ${p.name}`} cta="place-card" className={s.btnIcon}><span className="sr-only">WhatsApp</span></Wa>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── Hotels ── */}
      <section className={`${s.section} ${s.alt}`} aria-labelledby="kk-hotels">
        <div className="container">
          <Head id="kk-hotels" eyebrow="Where to stay" title="Hotels in Khafji" intro="Hotels and serviced apartments our passengers travel to. We drop you at the door; we are not affiliated with any of them." />
          <ul className={s.hotels}>
            {KK_HOTELS.map((h) => (
              <li key={h.name} className={s.hotel}>
                <span className={s.hotelIcon}><BedDouble {...ICON} /></span>
                <div>
                  <h3>{h.name}</h3>
                  <p>{h.type} · {h.area}</p>
                </div>
                <div className={s.rowBtns}>
                  <a href="#book" data-booking-fill data-fill-to={`${h.name}, Al Khafji`} className={`${s.btn} ${s.btnLine}`}>Kuwait to this hotel</a>
                  <Wa text={`Hi, I want a private car from Kuwait to ${h.name}, Al Khafji`} cta="hotel-card" className={s.btnIcon}><span className="sr-only">WhatsApp</span></Wa>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.note}><Info {...ICON} size={16} /> Staying somewhere else? We drop off at any address in Al Khafji.</p>
        </div>
      </section>

      {/* ── Included + payment ── */}
      <section className={s.section} aria-labelledby="kk-included">
        <div className="container">
          <Head id="kk-included" eyebrow="Every booking" title="What Your Booking Includes" />
          <ul className={s.icons}>
            {[
              [Car, "Private vehicle", "The car is yours alone, never shared."],
              [BadgeCheck, "Licensed driver", "Professional drivers who know the Nuwaiseeb crossing."],
              [Home, "Door to door", "From your address in Kuwait to your address in Khafji."],
              [Plane, "Flight tracking", "KWI pickups follow your flight; the first hour of waiting is free."],
              [Luggage, "Luggage help", "Your driver loads and unloads your bags."],
              [Landmark, "Border support", "Vehicle papers and lanes handled at both posts."],
              [Languages, "English & Arabic", "Drivers who speak both, at home and at the border."],
              [Headset, "24/7 on WhatsApp", "A team on WhatsApp day and night."],
            ].map(([I, t, d]) => {
              const Ico = I as typeof Car;
              return <li key={t as string}><span className={s.icon}><Ico {...ICON} /></span><strong>{t as string}</strong><span>{d as string}</span></li>;
            })}
          </ul>
          <div className={s.pay}>
            <h3 className={s.h3}>Payment</h3>
            <ul>
              <li><Banknote {...ICON} /> Cash to the driver</li>
              <li><Building2 {...ICON} /> Bank transfer</li>
              <li><CreditCard {...ICON} /> Card or payment link (+15% card / payment link fee)</li>
              <li><Receipt {...ICON} /> Invoice issued for every booking</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── Before you travel ── */}
      <section className={`${s.section} ${s.alt}`} aria-labelledby="kk-tips">
        <div className="container">
          <Head id="kk-tips" eyebrow="Good to know" title="Before You Travel" />
          <ul className={s.tips}>
            <li><Sun {...ICON} /><div><strong>Avoid the peaks</strong><span>Thursday and Friday evenings and public holidays bring the longest queues.</span></div></li>
            <li><IdCard {...ICON} /><div><strong>Documents in the cabin</strong><span>Keep passports and IDs with you, not packed in the boot.</span></div></li>
            <li><Navigation {...ICON} /><div><strong>Share the exact address</strong><span>A pin or full address in Khafji saves time on arrival.</span></div></li>
            <li><Plane {...ICON} /><div><strong>Flying in?</strong><span>Send your flight number; we track it for the KWI pickup.</span></div></li>
            <li><Users {...ICON} /><div><strong>Name everyone</strong><span>Tell us every passenger when you book.</span></div></li>
          </ul>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className={s.section} aria-labelledby="kk-how">
        <div className="container">
          <Head id="kk-how" eyebrow="How it works" title="Book in Five Steps" />
          <ol className={s.how}>
            {[
              ["Send your trip", "Use the form above or WhatsApp: date, pickup and passengers."],
              ["Get your fare", "We confirm the car and the price before you book."],
              ["Pickup in Kuwait", "Your driver meets you at your door or at KWI arrivals."],
              ["Cross at Al Nuwaiseeb", "Kuwaiti exit and Saudi entry in the same car."],
              ["Drop-off in Khafji", "At your hotel, home, office or the KJO compound."],
            ].map(([t, d], i) => <li key={t}><span>{i + 1}</span><strong>{t}</strong><small>{d}</small></li>)}
          </ol>
        </div>
      </section>

      {/* ── Onward trips ── */}
      <section className={`${s.section} ${s.alt}`} aria-labelledby="kk-onward">
        <div className="container">
          <Head id="kk-onward" eyebrow="Onward & return" title="Onward Trips from Khafji and Kuwait" />
          <ul className={s.onward}>
            {[
              ["/khafji-to-dammam-airport-taxi-service", "Khafji → Dammam Airport", "Continue south to King Fahd International Airport."],
              ["/khafji-to-kuwait-taxi-service", "Khafji → Kuwait", "The return trip, back across Al Nuwaiseeb."],
              ["/kuwait-to-dammam-taxi-service", "Kuwait → Dammam", "Straight through to the Eastern Province, about 410 km."],
              ["/kuwait-to-riyadh-taxi-service", "Kuwait → Riyadh", "To the capital, about 648 km via Al Khafji."],
              ["/riyadh-to-kuwait-taxi-service", "Riyadh → Kuwait", "Coming the other way from Riyadh."],
            ].map(([href, t, d]) => (
              <li key={href}><Link href={href} className={s.onwardCard}><strong>{t}</strong><span>{d}</span><ArrowRight {...ICON} className={s.arrow} /></Link></li>
            ))}
          </ul>
          <p className={s.text}>{rich("Starting in Saudi Arabia? Book [Dammam Airport to Khafji](/dammam-airport-to-khafji-taxi-service). Staying on in Kuwait? See our [chauffeur service in Kuwait City](/destinations/kuwait-city).")}</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={s.section} aria-labelledby="kk-faq">
        <div className="container">
          <Head id="kk-faq" eyebrow="FAQ" title="Kuwait to Khafji Taxi: Questions" />
          <div className={s.faqs}>
            {KK_FAQS.map((f, i) => (
              <details key={f.q} className={s.faq} open={i === 0}>
                <summary><h3>{f.q}</h3></summary>
                <p>{rich(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="kk-final">
        <div className="container">
          <h2 id="kk-final">Book Your Kuwait to Khafji Taxi</h2>
          <p>Starting from {from} per car, private and door to door. Message us on WhatsApp or book above, 24/7.</p>
          <div className={s.finalBtns}>
            <Wa text={genericWa} cta="final-cta">Book on WhatsApp</Wa>
            <a href="#book" className={`${s.btn} ${s.btnGold}`}>Book online</a>
          </div>
        </div>
      </section>
    {/* Back to the country hub (Dec 2026); renders nothing on Arabic paths. */}
    <HubBackLink path={KK_PATH} />
    </main>
  );
}
