import {
  ArrowDown, ArrowRight, BadgeCheck, CalendarClock, Car, CircleCheck, Flag, Hotel, IdCard, Info, MapPin, Mountain,
  Plane, Route, ShieldCheck, Store, TreePalm, Users,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, srcSet, type FleetClass } from "@/lib/pageFleet";
import { HOTEL_NOTE } from "@/lib/easternProvincePlaces";
import {
  QD_BORDER_STEPS, QD_DOCUMENTS, QD_DROP_HOTELS, QD_FACTS, QD_FAQS, QD_FROM_VALUE, QD_H1, QD_PATH, QD_PICKUPS,
  QD_ROUTE, QD_STOPOVER, QD_SUB, QD_TO_VALUE, QD_UPDATED,
} from "@/lib/qatarDammam";
import s from "./QatarDammamPage.module.css";

/**
 * /qatar-to-dammam-taxi-service (Dec 2026 redesign, "Vertical route map +
 * stopover"). Split hero: copy on the left, the route drawn top to bottom on
 * the right (Doha → Abu Samra → Salwa → optional Al-Ahsa → Dammam). The
 * booking form sits directly under it. No confirmed fare: every price reads
 * "Fixed price on WhatsApp" and the schema has no Offer.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const CLASSES = fleetClasses(["mpv", "premium", "van"]);
const BEST: Record<string, string> = {
  mpv: "Families and small groups with luggage",
  premium: "Business travel and the most room for a long drive",
  van: "Groups of up to 15 travelling together",
};
const carWa = (c: FleetClass) => `Hi, I'd like the fixed price for Doha to Dammam in a ${c.label} (${modelNames(c)}).`;

export default function QatarDammamPage() {
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Border Crossing", path: "/border-crossing" },
    { name: "Qatar → Dammam", path: QD_PATH },
  ];
  const schemas = [
    serviceSchema({
      name: "Qatar to Dammam Taxi",
      description: `${QD_SUB} ${QD_FACTS.distance} by road, ${QD_FACTS.total}.`,
      url: QD_PATH,
      areaServed: ["Doha", "Dammam", "Al Khobar", "Dhahran", "Qatar", "Saudi Arabia"],
      airportsServed: [
        { name: "Hamad International Airport", iataCode: "DOH" },
        { name: "King Fahd International Airport", iataCode: "DMM" },
      ],
      image: "/images/qatar-to-dammam/border-checkpoint-golden-hour.webp",
    }),
    faqSchema(QD_FAQS.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];
  const waMain = "Hi, I'd like the fixed price for a private car from Doha to Dammam.";

  return (
    <main data-page-template="route" data-route="Qatar-Dammam" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Split hero: copy | vertical route ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Breadcrumbs crumbs={crumbs} className={s.crumbs} listClassName="" />
            <p className={s.flags}><span>Qatar</span><ArrowRight {...I} size={14} /><span>Saudi Arabia</span></p>
            <h1 className={s.h1}>{QD_H1}</h1>
            <p className={s.sub}>{QD_SUB}</p>
            <ul className={s.ticks}>
              <li><CircleCheck {...I} size={17} /> One car and driver, no change at the border</li>
              <li><CircleCheck {...I} size={17} /> {QD_FACTS.distance} · {QD_FACTS.total}</li>
              <li><CircleCheck {...I} size={17} /> Fixed price per car, agreed before you travel</li>
            </ul>
            <div className={s.heroBtns}>
              <Wa text={waMain} cta="hero" label="Get the price on WhatsApp" className={s.wa} />
              <a href="#book" className={s.ghost}>Book online <ArrowDown {...I} size={16} /></a>
            </div>
          </div>

          <div className={s.mapCard} aria-labelledby="qd-route">
            <p id="qd-route" className={s.mapTitle}><Route {...I} size={16} /> Doha → Dammam by road</p>
            <ol className={s.route}>
              {QD_ROUTE.map((r, i) => (
                <li key={r.place} className={`${s.stop} ${r.branch ? s.branch : ""} ${s[r.kind]}`} style={{ "--i": i } as React.CSSProperties}>
                  <span className={s.dot}>{r.kind === "border" ? <Flag {...I} size={13} /> : r.kind === "stop" ? <TreePalm {...I} size={13} /> : <MapPin {...I} size={13} />}</span>
                  <div>
                    <strong>{r.place}</strong>
                    <small>{r.note}</small>
                    {r.leg && <span className={s.leg}>{r.leg}</span>}
                  </div>
                </li>
              ))}
            </ol>
            <p className={s.mapFoot}>Road routing (OpenStreetMap), {QD_UPDATED}. Border times vary.</p>
          </div>
        </div>
      </section>

      {/* ── Booking form, directly under the route ── */}
      <section id="book" className={s.book} aria-label="Booking form: Qatar to Dammam">
        <div className="container">
          <div className={s.bookPanel}>
            <p className={s.bookHead}><Car {...I} /> Book Doha → Dammam</p>
            <HeroSearchBar
              fixedMode="transfers"
              initialFrom={QD_FROM_VALUE}
              initialTo={QD_TO_VALUE}
              vehicles={formVehicles(CLASSES, () => "price on WhatsApp")}
              formLocation="qatar_dammam_page"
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
              <p className={s.kicker}>Price</p>
              <h2 id="qd-price">Doha to Dammam Taxi Price</h2>
              <p className={s.priceBig}>Fixed price on WhatsApp</p>
              <ul className={s.priceList}>
                <li><BadgeCheck {...I} size={16} /> Per car, not per person</li>
                <li><BadgeCheck {...I} size={16} /> Fuel, tolls and border fees included</li>
                <li><BadgeCheck {...I} size={16} /> Agreed before you book, no surprises</li>
              </ul>
              <Wa text={waMain} cta="price-block" label="Ask for today's price" className={s.wa} />
            </div>
            <ul className={s.cars}>
              {CLASSES.map((c) => (
                <li key={c.key} className={s.car} data-vehicle={c.label}>
                  <div className={s.carImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image.set[Math.min(1, c.image.set.length - 1)].src} srcSet={srcSet(c.image)} sizes="(max-width: 767px) 100vw, 300px" width={c.image.w} height={c.image.h} alt={c.image.alt.en} loading="lazy" decoding="async" style={{ objectPosition: c.image.pos }} />
                  </div>
                  <div className={s.carBody}>
                    <p className={s.carCat}>{c.label}</p>
                    <h3>{modelNames(c)}</h3>
                    <p className={s.carFor}>{BEST[c.key]}</p>
                    <p className={s.carSeats}><Users {...I} size={15} /> {c.maxSeats ? `Up to ${c.maxSeats} passengers` : "Seats on request"}</p>
                    <div className={s.carBtns}>
                      <Wa text={carWa(c)} cta="vehicle-card" label="Price on WhatsApp" className={s.waSm} />
                      <a href="#book" data-booking-fill data-fill-vehicle={c.fill} className={s.ghostSm}>Select</a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <p className={s.small}><Info {...I} size={15} /> Travelling with a big group? The Force Urbania van seats up to 15; tell us your headcount and bags.</p>
        </div>
      </section>

      {/* ── Both ends of the trip ── */}
      <section className={`${s.sec} ${s.mist}`} aria-labelledby="qd-ends">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>Pickup & drop-off</p>
            <h2 id="qd-ends">From Your Door in Qatar to Your Hotel in Dammam</h2>
            <p className={s.lede}>{rich("Tap a pickup or a hotel and we fill it in the form. Starting from the Saudi side instead? See the [Dammam Airport to Qatar taxi](/dammam-airport-to-qatar-taxi-service).")}</p>
          </header>
          <div className={s.ends}>
            <div className={s.endCol}>
              <h3><MapPin {...I} /> Pickup in Qatar</h3>
              <ul className={s.chips}>
                {QD_PICKUPS.map((p) => (
                  <li key={p.name}>
                    <a href="#book" data-booking-fill data-fill-from={p.fill} className={s.chip}>
                      {p.airport ? <Plane {...I} size={15} /> : <MapPin {...I} size={15} />} {p.name}
                    </a>
                  </li>
                ))}
              </ul>
              <p className={s.endNote}>{rich("New to the city? Our [Doha destination guide](/destinations/doha) covers the districts.")}</p>
            </div>
            <div className={s.endCol}>
              <h3><Hotel {...I} /> Drop-off hotels in Dammam & Al Khobar</h3>
              {(["Dammam", "Al Khobar"] as const).map((city) => (
                <div key={city} className={s.hotelGroup}>
                  <p className={s.cityTag}>{city}</p>
                  <ul className={s.chips}>
                    {QD_DROP_HOTELS.filter((h) => h.city === city).map((h) => (
                      <li key={h.name}><a href="#book" data-booking-fill data-fill-to={h.fill} className={s.chip}>{h.name}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className={s.endNote}>{HOTEL_NOTE}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Al-Ahsa stopover ── */}
      <section className={s.sec} aria-labelledby="qd-stop">
        <div className="container">
          <div className={s.stopover}>
            <div className={s.stopText}>
              <p className={s.kicker}>Optional</p>
              <h2 id="qd-stop">Break the Journey in Al-Ahsa</h2>
              <p>{rich(`After Salwa you can take the road through Hofuf instead of the direct one: about 80 km more, and a chance to stretch your legs at one of the Gulf's great oases. We plan the stop around your arrival time; see our [Al-Ahsa private driver page](/services/al-ahsa) for a full day there.`)}</p>
              <p className={s.stopPrice}>Stopover priced on WhatsApp</p>
              <Wa text="Hi, I want Doha to Dammam with a stop in Al-Ahsa. Please send the price." cta="stopover" label="Add an Al-Ahsa stop" className={s.wa} />
            </div>
            <ul className={s.stopCards}>
              {QD_STOPOVER.map((p, i) => (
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
              <img src="/images/qatar-to-dammam/border-checkpoint-golden-hour-800.webp" srcSet="/images/qatar-to-dammam/border-checkpoint-golden-hour-800.webp 800w, /images/qatar-to-dammam/border-checkpoint-golden-hour-1200.webp 1200w" sizes="(max-width: 899px) calc(100vw - 32px), 460px" width={1448} height={1086} alt="Private SUV in the lane of a land border checkpoint at golden hour" loading="lazy" decoding="async" />
            </figure>
            <div>
              <p className={s.kickerLight}>Border guide</p>
              <h2 id="qd-border" className={s.h2Light}>Crossing at Abu Samra and Salwa</h2>
              <ol className={s.bsteps}>
                {QD_BORDER_STEPS.map((b, i) => (
                  <li key={b.title}><span>{i + 1}</span><div><strong>{b.title}</strong><p>{b.text}</p></div></li>
                ))}
              </ol>
              <h3 className={s.docHead}><IdCard {...I} /> What each passenger brings</h3>
              <ul className={s.docs}>
                {QD_DOCUMENTS.map((d) => <li key={d}>{d}</li>)}
              </ul>
              <p className={s.warn}><ShieldCheck {...I} size={16} /> Times at the border vary by day and hour, and entry rules change: check the current requirements with the Saudi authorities or your embassy before you travel.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={s.sec} aria-labelledby="qd-faq">
        <div className="container">
          <div className={s.faqGrid}>
            <header className={s.faqHead}>
              <p className={s.kicker}>FAQ</p>
              <h2 id="qd-faq">Doha to Dammam: Quick Answers</h2>
              <p className={s.lede}>{rich("The full kilometre breakdown is in the [Doha to Dammam distance guide](/distance/doha-to-dammam).")}</p>
            </header>
            <dl className={s.faqs}>
              {QD_FAQS.map((f) => (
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
            <p className={s.kicker}>More from Qatar</p>
            <h2 id="qd-more">Other Trips Across the Salwa Border</h2>
          </header>
          <p className={s.text}>{rich(
            "Going to the capital instead? The [Qatar to Riyadh taxi](/qatar-to-riyadh-taxi-service) uses the same border, and the [Riyadh to Qatar taxi](/riyadh-to-qatar-taxi-service) brings you back. For any Saudi city to Doha, see [Saudi Arabia to Qatar by taxi](/saudi-arabia-to-qatar-taxi-service). Once in the Eastern Province, the [Dammam Airport taxi](/dammam-airport-taxi-service) covers flights, and the [Bahrain to Dammam taxi](/bahrain-to-dammam-taxi-service) links you to Bahrain over the causeway.",
          )}</p>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="qd-final">
        <div className="container">
          <div className={s.finalBox}>
            <h2 id="qd-final">Doha to Dammam, One Car All the Way</h2>
            <p>Tell us your date and pickup; we reply with a fixed price per car.</p>
            <div className={s.finalBtns}>
              <Wa text={waMain} cta="final-cta" label="Book on WhatsApp" className={s.wa} />
              <a href="#book" className={s.light}>Get a quote</a>
            </div>
            <p className={s.updated}><CalendarClock {...I} size={14} /> Last updated {QD_UPDATED}</p>
          </div>
        </div>
      </section>

      <RouteCtaBar waText={waMain} />
    </main>
  );
}
