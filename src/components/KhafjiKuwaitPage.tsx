import Link from "@/components/IntentLink";
import {
  ArrowRight, Banknote, BedDouble, Building2, CircleCheck, Clock, CreditCard, Flag, Headset, Home, IdCard, Info,
  Landmark, Languages, Luggage, MapPin, Plane, Receipt, Route, ShieldCheck, Timer, Users, Car,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/contact";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { KUWAIT_HOTELS } from "@/lib/kuwaitHotels";
import { KK_CURRENCY, KK_FROM, KK_VEHICLES, fare, type KkVehicle } from "@/lib/kuwaitKhafji";
import { KQ_AREAS, KQ_FACTS, KQ_FAQS, KQ_FROM_VALUE, KQ_PATH, KQ_PLACES, KQ_SIGHTS, KQ_TO_VALUE } from "@/lib/khafjiKuwait";
import s from "./KhafjiKuwaitPage.module.css";
import HubBackLink from "@/components/hub/HubBackLink";

/**
 * /khafji-to-kuwait-taxi-service (Dec 2026). Same vehicles and fares as
 * Kuwait → Khafji (KK_VEHICLES), its own layout: light hero, route strip,
 * vehicle rows, the border in two posts, Kuwait drop-off areas,
 * destinations and hotels. Static apart from the booking form; every
 * "Ride to …" / "Select" button is a link to #book with data-booking-fill.
 */

export const KQ_H1 = "Khafji to Kuwait Taxi: Door to Door Across the Al Nuwaiseeb Border";
export const KQ_SUB = "One private car from your address in Al Khafji, the KJO compound or your hotel to your door anywhere in Kuwait, through the border in the same car. 24/7.";

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;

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
const plain = (text: string) => text.replace(INLINE, (_, b, a) => b ?? a);

function Wa({ text, cta, label, compact }: { text: string; cta: string; label: string; compact?: boolean }) {
  return (
    <a href={waLink(text)} data-wa-cta={cta} target="_blank" rel="noopener noreferrer" className={compact ? s.waIcon : s.wa}>
      <WhatsAppIcon size={17} />{compact ? <span className="sr-only">{label}</span> : ` ${label}`}
    </a>
  );
}

const vehicleWa = (v: KkVehicle) =>
  v.amount == null
    ? `Hi, I'd like a quote for Khafji to Kuwait in a ${v.name}`
    : `Hi, I want to book Khafji to Kuwait in a ${v.name} (from ${fare(v.amount)})`;

function Title({ id, kicker, title, intro, light }: { id: string; kicker: string; title: string; intro?: React.ReactNode; light?: boolean }) {
  return (
    <header className={`${s.title} ${light ? s.titleLight : ""}`}>
      <p className={s.kicker}>{kicker}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className={s.lede}>{intro}</p>}
    </header>
  );
}

export default function KhafjiKuwaitPage() {
  const from = fare(KK_FROM);
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Border Crossing", path: "/border-crossing" },
    { name: "Khafji → Kuwait", path: KQ_PATH },
  ];
  const schemas = [
    serviceSchema({
      name: "Khafji to Kuwait Taxi",
      description: `${KQ_SUB} About 125 km, starting from ${from} per car.`,
      url: KQ_PATH,
      areaServed: ["Al Khafji", "Kuwait City", "Saudi Arabia", "Kuwait"],
      airportsServed: [{ name: "Kuwait International Airport", iataCode: "KWI" }],
      offers: KK_VEHICLES.filter((v) => v.amount != null).map((v) => ({ name: `Khafji to Kuwait: ${v.name}`, price: v.amount as number, priceCurrency: KK_CURRENCY })),
      startingPrice: true,
      image: "/destinations/kuwait-city-towers-skyline.webp",
    }),
    faqSchema(KQ_FAQS.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];
  const genericWa = "Hi, I want a quote for a private car from Khafji to Kuwait";

  return (
    <main data-page-template="route" data-route="Khafji-Kuwait" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: light, photo framed on the side ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Breadcrumbs crumbs={crumbs} className={s.crumbs} listClassName="" />
            <p className={s.flag}><span>Saudi Arabia</span><ArrowRight size={14} aria-hidden="true" /><span>Kuwait</span></p>
            <h1 className={s.h1}>{KQ_H1}</h1>
            <p className={s.sub}>{KQ_SUB}</p>
            <ul className={s.ticks}>
              <li><CircleCheck {...I} size={17} /> Private car, door to door</li>
              <li><CircleCheck {...I} size={17} /> Driver handles the car&apos;s insurance and papers</li>
              <li><CircleCheck {...I} size={17} /> Drop-off anywhere in Kuwait, incl. KWI</li>
              <li><CircleCheck {...I} size={17} /> English &amp; Arabic drivers</li>
            </ul>
            <div className={s.priceLine}>
              <p className={s.badge}><span>Starting from</span> <strong>{from}</strong></p>
              <p className={s.badgeNote}>per car, not per person · one way</p>
            </div>
          </div>
          <figure className={s.heroPhoto}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/destinations/kuwait-city-towers-skyline-1200.webp"
              srcSet="/destinations/kuwait-city-towers-skyline-800.webp 800w, /destinations/kuwait-city-towers-skyline-1200.webp 1200w, /destinations/kuwait-city-towers-skyline.webp 1600w"
              sizes="(max-width: 1023px) calc(100vw - 32px), 520px"
              width={1600}
              height={900}
              alt="Kuwait Towers and the Kuwait City skyline at dusk, the end of the drive from Khafji"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption><MapPin {...I} size={15} /> Kuwait City · {KQ_FACTS.distance} from Khafji</figcaption>
          </figure>
        </div>
      </section>

      {/* ── Booking form ── */}
      <section id="book" className={s.book} aria-label="Booking form: Khafji to Kuwait">
        <div className="container">
          <div className={s.bookPanel}>
            <p className={s.bookHead}><Car {...I} /> Book your Khafji to Kuwait car</p>
            <HeroSearchBar
              fixedMode="transfers"
              initialFrom={KQ_FROM_VALUE}
              initialTo={KQ_TO_VALUE}
              vehicles={KK_VEHICLES.map((v) => ({ value: v.slug, label: `${v.name} – ${v.amount == null ? "quote" : `from ${fare(v.amount)}`}` }))}
              formLocation="khafji_kuwait_page"
              listenForFill
              extraPlaces={KQ_PLACES}
            />
          </div>
        </div>
      </section>

      {/* ── Route strip ── */}
      <section className={s.strip} aria-labelledby="kq-route">
        <div className="container">
          <Title id="kq-route" kicker="The route" title="Khafji to Kuwait in One Car" light
            intro={rich(`The [Khafji to Kuwait distance](/distance/khafji-to-kuwait) is about **125 km**. The border comes first, just outside Khafji; the rest is Route 40 north through Kuwait.`)} />
          <ol className={s.ribbon}>
            <li><span className={s.dot} /><strong>Al Khafji</strong><small>Pickup: town, KJO, hotels</small></li>
            <li className={s.leg}><span>{KQ_FACTS.toBorder} · ~15 min</span></li>
            <li><span className={`${s.dot} ${s.dotBorder}`}><Flag size={13} aria-hidden="true" /></span><strong>Al Nuwaiseeb border</strong><small>Saudi exit, then Kuwait entry</small></li>
            <li className={s.leg}><span>{KQ_FACTS.borderToCity} · Route 40</span></li>
            <li><span className={s.dot} /><strong>Kuwait</strong><small>City, Salmiya, KWI, Ahmadi…</small></li>
          </ol>
          <dl className={s.figures}>
            <div><dt><Route {...I} /> Distance</dt><dd>{KQ_FACTS.distance}</dd></div>
            <div><dt><Clock {...I} /> Driving</dt><dd>{KQ_FACTS.drive}</dd></div>
            <div><dt><Timer {...I} /> Border wait</dt><dd>Usually {KQ_FACTS.borderWait}</dd></div>
            <div><dt><Home {...I} /> Door to door</dt><dd>{KQ_FACTS.total}</dd></div>
          </dl>
          <p className={s.stripNote}>Map routing, Dec 2026, from central Khafji. The border is open 24 hours; Thursday and Friday evenings and public holidays are the busiest.</p>
        </div>
      </section>

      {/* ── Vehicles: rows ── */}
      <section className={s.sec} aria-labelledby="kq-cars">
        <div className="container">
          <Title id="kq-cars" kicker="Cars & fares" title="Khafji to Kuwait Taxi Price"
            intro={rich(`**Per car, not per person**, one way. Starting from **${from}**; fuel, tolls and the car's border insurance are in the fare.`)} />
          <ul className={s.rows}>
            {KK_VEHICLES.map((v) => (
              <li key={v.slug} className={s.row} data-vehicle={v.name}>
                <div className={s.rowImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.image.src} srcSet={v.image.srcSet} sizes="(max-width: 767px) 100vw, 240px" width={v.image.width} height={v.image.height} alt={v.image.alt.replace("Kuwait to Khafji", "Khafji to Kuwait")} loading="lazy" decoding="async" />
                </div>
                <div className={s.rowInfo}>
                  <p className={s.rowCat}>{v.category}</p>
                  <h3>{v.name}</h3>
                  <p className={s.rowSpecs}><span><Users {...I} size={15} /> {v.passengers} passengers</span>{v.bags && <span><Luggage {...I} size={15} /> {v.bags} bags</span>}</p>
                </div>
                <div className={s.rowFare}>
                  <p className={s.rowPrice}>{v.amount == null ? <strong className={s.quote}>Quote on WhatsApp</strong> : <><small>from</small> <strong>{fare(v.amount)}</strong></>}</p>
                  <p className={s.rowUnit}>per car · one way</p>
                  <div className={s.rowBtns}>
                    <Wa text={vehicleWa(v)} cta="vehicle-card" label="Book on WhatsApp" />
                    <a href="#book" data-booking-fill data-fill-vehicle={v.slug} className={s.ghost}>Select in form</a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.small}><Info {...I} size={15} /> Prices may vary by date and availability.</p>
        </div>
      </section>

      {/* ── Border ── */}
      <section className={`${s.sec} ${s.ivory}`} aria-labelledby="kq-border">
        <div className="container">
          <Title id="kq-border" kicker="Border guide" title="The Al Khafji–Al Nuwaiseeb Border Crossing (Khafji Border, Kuwait)"
            intro="The coastal land border between Saudi Arabia and Kuwait, on the Gulf road. You pass two posts without changing cars." />
          <div className={s.posts}>
            <article className={s.post}>
              <p className={s.postNo}>1 · Saudi exit</p>
              <h3>Al Khafji <span lang="ar">(منفذ الخفجي)</span></h3>
              <p>About 15 km from Khafji town, 15–20 minutes. Each passenger shows a passport or GCC ID; your driver clears the car.</p>
            </article>
            <span className={s.postArrow} aria-hidden="true"><ArrowRight size={22} /></span>
            <article className={s.post}>
              <p className={s.postNo}>2 · Kuwait entry</p>
              <h3>Al Nuwaiseeb <span lang="ar">(منفذ النويصيب)</span></h3>
              <p>Passport or GCC ID and, if your nationality needs one, a Kuwait visa or eVisa. Kuwaiti car insurance and the toll are bought here.</p>
            </article>
          </div>
          <div className={s.split}>
            <div className={s.panel}>
              <h3><ShieldCheck {...I} /> Your driver handles</h3>
              <ul>
                <li>Kuwaiti vehicle insurance and the road toll, in your fare</li>
                <li>The car&apos;s registration and border papers</li>
                <li>The right lanes at both posts</li>
              </ul>
            </div>
            <div className={s.panel}>
              <h3><IdCard {...I} /> You bring</h3>
              <ul>
                <li>Passport valid 6+ months, or GCC national ID</li>
                <li>Kuwait visa or eVisa (non-GCC nationals)</li>
                <li>Iqama if you live in Saudi Arabia</li>
                <li>Your drop-off address in Kuwait</li>
              </ul>
            </div>
          </div>
          <p className={s.warn}><Info {...I} /> Rules change, check entry requirements with the Kuwaiti authorities or your embassy before you travel.</p>
          <p className={s.text}>{rich("Coming from further south? See the [Dammam to Kuwait taxi](/dammam-to-kuwait-taxi-service) and the full [Saudi Arabia to Kuwait by road guide](/guides/saudi-arabia-to-kuwait-by-road), or [every border we cross](/border-crossing).")}</p>
        </div>
      </section>

      {/* ── Drop-off areas ── */}
      <section className={s.sec} aria-labelledby="kq-areas">
        <div className="container">
          <Title id="kq-areas" kicker="Drop-off in Kuwait" title="Where in Kuwait We Drop You"
            intro="Any address in Kuwait. Driving times from central Khafji; add the border wait on top." />
          <ul className={s.areas}>
            {KQ_AREAS.map((a) => (
              <li key={a.name}>
                <div className={s.areaName}><MapPin {...I} size={16} /><div><strong>{a.name}</strong><small>{a.note}</small></div></div>
                <p className={s.areaFig}><span>{a.km}</span><span>{a.time}</span></p>
                <a href="#book" data-booking-fill data-fill-to={a.fill} className={s.ghost}>Ride to {a.name.replace(/ \(KWI\)$/, "")}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Destinations ── */}
      <section className={`${s.sec} ${s.ivory}`} aria-labelledby="kq-sights">
        <div className="container">
          <div className={s.sightsGrid}>
            <div className={s.sightsAside}>
              <Title id="kq-sights" kicker="Things to do" title="Top Destinations in Kuwait" intro="Where our passengers head once they arrive. Pick one and we fill it in as your drop-off." />
              <Link href="/destinations/kuwait-city" className={s.more}>Explore Kuwait City <ArrowRight {...I} size={16} /></Link>
            </div>
            <ol className={s.sights}>
              {KQ_SIGHTS.map((p, i) => (
                <li key={p.name}>
                  <span className={s.sightNo}>{String(i + 1).padStart(2, "0")}</span>
                  <div className={s.sightText}>
                    <p className={s.tag}>{p.tag}</p>
                    <h3>{p.href ? <Link href={p.href}>{p.name}</Link> : p.name}</h3>
                    <p>{p.blurb}</p>
                  </div>
                  <div className={s.sightBtns}>
                    <a href="#book" data-booking-fill data-fill-to={p.fill} className={s.ghost}>Ride there</a>
                    <Wa text={`Hi, I want a private car from Khafji to ${p.name}, Kuwait`} cta="place-card" label={`WhatsApp: ${p.name}`} compact />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Hotels ── */}
      <section className={s.sec} aria-labelledby="kq-hotels">
        <div className="container">
          <Title id="kq-hotels" kicker="Where to stay" title="Hotels in Kuwait" intro="Hotels our passengers travel to from Khafji. We drop you at the door; we are not affiliated with any of them." />
          <ul className={s.hotels}>
            {KUWAIT_HOTELS.map((h) => (
              <li key={h.name}>
                <span className={s.hotelType}><BedDouble {...I} size={15} /> {h.type}</span>
                <h3>{h.name}</h3>
                <p><MapPin {...I} size={14} /> {h.area}</p>
                <div className={s.hotelBtns}>
                  <a href="#book" data-booking-fill data-fill-to={`${h.name}, Kuwait`} className={s.ghost}>Khafji to this hotel</a>
                  <Wa text={`Hi, I want a private car from Khafji to ${h.name}, Kuwait`} cta="hotel-card" label={`WhatsApp: ${h.name}`} compact />
                </div>
              </li>
            ))}
          </ul>
          <p className={s.small}><Info {...I} size={15} /> Staying somewhere else? We drop off at any address in Kuwait.</p>
        </div>
      </section>

      {/* ── Included, payment, how it works ── */}
      <section className={`${s.sec} ${s.navy}`} aria-labelledby="kq-how">
        <div className="container">
          <Title id="kq-how" kicker="Booking" title="What You Get and How to Book" light />
          <div className={s.howGrid}>
            <div>
              <h3 className={s.colHead}>Included</h3>
              <ul className={s.incl}>
                {([
                  [Car, "Private car, never shared"],
                  [ShieldCheck, "Licensed driver for the whole trip"],
                  [Home, "Door to door, Khafji to Kuwait"],
                  [Landmark, "Border support at both posts"],
                  [Luggage, "Help with your luggage"],
                  [Languages, "English & Arabic drivers"],
                  [Plane, "KWI drop-offs timed to your flight"],
                  [Headset, "24/7 on WhatsApp"],
                ] as const).map(([Ico, t]) => <li key={t}><Ico {...I} size={17} /> {t}</li>)}
              </ul>
              <h3 className={s.colHead}>Payment</h3>
              <ul className={s.pay}>
                <li><Banknote {...I} size={16} /> Cash to the driver</li>
                <li><Building2 {...I} size={16} /> Bank transfer</li>
                <li><CreditCard {...I} size={16} /> Card or payment link (+15% card / payment link fee)</li>
                <li><Receipt {...I} size={16} /> Invoice for every booking</li>
              </ul>
            </div>
            <div>
              <h3 className={s.colHead}>How it works</h3>
              <ol className={s.how}>
                {[
                  ["Tell us the trip", "Form above or WhatsApp: date, pickup in Khafji, drop-off in Kuwait."],
                  ["Get your fare", "We confirm the car and the price before you book."],
                  ["Pickup in Khafji", "At your home, hotel, office or the KJO gate."],
                  ["Cross at Al Nuwaiseeb", "Saudi exit and Kuwait entry in the same car."],
                  ["Drop-off in Kuwait", "Your door, your hotel or Kuwait Airport."],
                ].map(([t, d], i) => <li key={t}><span>{i + 1}</span><div><strong>{t}</strong><small>{d}</small></div></li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── Return & onward ── */}
      <section className={s.sec} aria-labelledby="kq-more">
        <div className="container">
          <Title id="kq-more" kicker="Return & onward" title="More Trips Across the Kuwait Border" />
          <ul className={s.links}>
            {[
              ["/kuwait-to-khafji-taxi-service", "Kuwait to Khafji taxi", "The return trip"],
              ["/dammam-airport-to-khafji-taxi-service", "Dammam Airport to Khafji", "Fly into Dammam, ride north"],
              ["/khafji-to-dammam-airport-taxi-service", "Khafji to Dammam Airport", "Catch a flight from DMM"],
              ["/dammam-to-kuwait-taxi-service", "Dammam to Kuwait", "Straight up the coast"],
              ["/riyadh-to-kuwait-taxi-service", "Riyadh to Kuwait", "From the capital, ~648 km"],
              ["/kuwait-to-dammam-taxi-service", "Kuwait to Dammam", "The Eastern Province"],
              ["/destinations/kuwait-city", "Chauffeur service in Kuwait", "Airport and city rides"],
            ].map(([href, t, d]) => (
              <li key={href}><Link href={href}><strong>{t}</strong><span>{d}</span><ArrowRight {...I} size={16} /></Link></li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ: open cards ── */}
      <section className={`${s.sec} ${s.ivory}`} aria-labelledby="kq-faq">
        <div className="container">
          <Title id="kq-faq" kicker="FAQ" title="Khafji to Kuwait Taxi: Quick Answers" />
          <div className={s.faqs}>
            {KQ_FAQS.map((f) => (
              <div key={f.q} className={s.faq}>
                <h3>{f.q}</h3>
                <p>{rich(f.a)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="kq-final">
        <div className="container">
          <div className={s.finalBox}>
            <div>
              <h2 id="kq-final">Ready to Cross into Kuwait?</h2>
              <p>Private car from Khafji, starting from {from} per car. Message us or book above, day or night.</p>
            </div>
            <div className={s.finalBtns}>
              <Wa text={genericWa} cta="final-cta" label="Book on WhatsApp" />
              <a href="#book" className={s.solid}>Book online</a>
            </div>
          </div>
        </div>
      </section>
    {/* Back to the country hub (Dec 2026); renders nothing on Arabic paths. */}
    <HubBackLink path={KQ_PATH} />
    </main>
  );
}
