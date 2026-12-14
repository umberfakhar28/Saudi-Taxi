import {
  ArrowRight, BedDouble, CalendarClock, Car, Clock, Compass, Info, Landmark, MapPin, Plane, Sun, Users,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, srcSet } from "@/lib/pageFleet";
import {
  AA_CITY_VALUE, AA_CONNECTIONS, AA_FAQS, AA_H1, AA_HOTELS, AA_PATH, AA_PLANS, AA_PRACTICAL, AA_SIGHTS, AA_SUB,
  AA_UPDATED,
} from "@/lib/alAhsaPage";
import s from "./AlAhsaPage.module.css";

/**
 * /services/al-ahsa (Dec 2026 redesign, "Heritage day planner"). Oasis photo
 * with an overlay card for the hero, the form below it, half-day and full-day
 * plans as timed itineraries, a 9-place attractions grid, onward connections,
 * hotels, fleet, short practical notes and FAQs. No confirmed fare: hourly,
 * daily and transfer prices are all "on WhatsApp", no Offer in the schema.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const CLASSES = fleetClasses(["sedan", "mpv", "suv", "van"]);
const IMG = "/images/al-ahsa/al-ahsa-oasis-palms-golden-hour";

export default function AlAhsaPage() {
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/our-services" },
    { name: "Al-Ahsa Taxi Service", path: AA_PATH },
  ];
  const schemas = [
    serviceSchema({
      name: "Al-Ahsa Taxi & Private Driver",
      description: AA_SUB,
      url: AA_PATH,
      areaServed: ["Al-Ahsa", "Hofuf", "Mubarraz", "Eastern Province"],
      airportsServed: [{ name: "King Fahd International Airport", iataCode: "DMM" }],
      image: `${IMG}.webp`,
    }),
    faqSchema(AA_FAQS.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];
  const waMain = "Hi, I need a car with driver in Al-Ahsa. Please send the price.";

  return (
    <main data-page-template="city" data-city="al-ahsa" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: oasis photo with an overlay card ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroWrap}`}>
          <figure className={s.heroImg}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}-800.webp`} srcSet={`${IMG}-480.webp 480w, ${IMG}-800.webp 800w, ${IMG}.webp 861w`} sizes="(max-width: 899px) 100vw, 640px" width={861} height={941} alt="Rows of date palms in the Al-Ahsa oasis at golden hour, a private car on the road between them" fetchPriority="high" decoding="async" />
          </figure>
          <div className={s.heroCard}>
            <Breadcrumbs crumbs={crumbs} className={s.crumbs} listClassName="" />
            <p className={s.badge}><Landmark {...I} size={14} /> UNESCO World Heritage oasis</p>
            <h1 className={s.h1}>{AA_H1}</h1>
            <p className={s.sub}>{AA_SUB}</p>
            <ul className={s.facts}>
              <li><Clock {...I} size={16} /><span><strong>Half or full day</strong> car with driver</span></li>
              <li><Plane {...I} size={16} /><span><strong>KFIA</strong> about 1.5–2 h</span></li>
              <li><Compass {...I} size={16} /><span><strong>Riyadh, Doha, Bahrain</strong> door to door</span></li>
            </ul>
            <div className={s.heroBtns}>
              <Wa text={waMain} cta="hero" label="Price on WhatsApp" className={s.wa} />
              <a href="#book" className={s.ghost}>Book online</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Form ── */}
      <section id="book" className={s.book} aria-label="Booking form: Al-Ahsa">
        <div className="container">
          <div className={s.bookBox}>
            <p className={s.bookHead}><Car {...I} /> Book a ride in Al-Ahsa <span>· pickup in Hofuf or Mubarraz</span></p>
            <HeroSearchBar
              fixedMode="transfers"
              initialFrom={AA_CITY_VALUE}
              vehicles={formVehicles(CLASSES, () => "price on WhatsApp")}
              formLocation="al_ahsa_page"
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Day planner ── */}
      <section className={s.sec} aria-labelledby="aa-plan">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>Day planner</p>
            <h2 id="aa-plan">Plan Your Day in Al-Ahsa</h2>
            <p className={s.lede}>Two ready-made plans; your driver adjusts the order to the heat, prayer times and opening hours. Car with driver by the hour or day: price on WhatsApp.</p>
          </header>
          <div className={s.plans}>
            {AA_PLANS.map((p) => (
              <article key={p.id} className={s.plan}>
                <header className={s.planHead}>
                  <h3>{p.title}</h3>
                  <span><Clock {...I} size={14} /> {p.hours}</span>
                </header>
                <ol className={s.slots}>
                  {p.slots.map((t) => (
                    <li key={t.time + t.place}>
                      <time>{t.time}</time>
                      <div><strong>{t.place}</strong><small>{t.note}</small></div>
                    </li>
                  ))}
                </ol>
                <Wa text={`Hi, I'd like the "${p.title}" plan in Al-Ahsa with a car and driver. Please send the price.`} cta="day-plan" label="Book this plan" className={s.wa} />
              </article>
            ))}
          </div>
          <p className={s.small}><Info {...I} size={15} /> Times are a guide. Opening hours change, especially on Fridays and in Ramadan; check before you go.</p>
        </div>
      </section>

      {/* ── Attractions ── */}
      <section className={`${s.sec} ${s.palm}`} aria-labelledby="aa-sights">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>What to see</p>
            <h2 id="aa-sights">9 Places Worth the Drive</h2>
            <p className={s.lede}>Tap a place and we set it as your drop-off in the form.</p>
          </header>
          <ul className={s.sights}>
            {AA_SIGHTS.map((p, i) => (
              <li key={p.name}>
                <a href="#book" data-booking-fill data-fill-to={p.fill} className={s.sight}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{p.name}</strong>
                  <small>{p.line}</small>
                  <span className={s.go}>Take me here <ArrowRight {...I} size={14} /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Connections ── */}
      <section className={s.sec} aria-labelledby="aa-conn">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>Getting in and out</p>
            <h2 id="aa-conn">Al-Ahsa Airport & Intercity Transfers</h2>
            <p className={s.lede}>Driving times from central Hofuf, from OpenStreetMap road routing ({AA_UPDATED}). Prices on WhatsApp.</p>
          </header>
          <ul className={s.conns}>
            {AA_CONNECTIONS.map((c) => (
              <li key={c.to} className={s.conn}>
                <span className={s.connIco}>{c.airport ? <Plane {...I} /> : <MapPin {...I} />}</span>
                <div className={s.connBody}>
                  <h3>Al-Ahsa → {c.to}</h3>
                  <p className={s.connTime}>{c.time}</p>
                  <p className={s.connNote}>{c.note}{c.href && <> {rich(`See the [${c.anchor}](${c.href}).`)}</>}</p>
                </div>
                <div className={s.connBtns}>
                  <Wa text={`Hi, I need a private car from Al-Ahsa to ${c.to}. Please send the price.`} cta="connection" label="Price" className={s.waSm} />
                  <a href="#book" data-booking-fill data-fill-to={c.fill} className={s.ghostSm}>Select</a>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.text}>{rich(
            "Crossing to Qatar from the capital? The [Riyadh to Qatar taxi](/riyadh-to-qatar-taxi-service) passes through Al-Ahsa, and the [Qatar to Riyadh taxi](/qatar-to-riyadh-taxi-service) runs the other way; either can include a stop here. From any other Saudi city, see [Saudi Arabia to Qatar by taxi](/saudi-arabia-to-qatar-taxi-service). On the coast, our [Dammam taxi service](/services/dammam) covers the city and Khobar.",
          )}</p>
        </div>
      </section>

      {/* ── Hotels + fleet ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="aa-stay">
        <div className="container">
          <div className={s.split}>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>Where to stay</p>
                <h2 id="aa-stay">Hotels for Pickup</h2>
              </header>
              <ul className={s.hotels}>
                {AA_HOTELS.map((h) => (
                  <li key={h.name}>
                    <a href="#book" data-booking-fill data-fill-from={h.fill} className={s.hotel}>
                      <BedDouble {...I} />
                      <span><strong>{h.name}</strong><small>{h.line}</small></span>
                      <span className={s.go}>Pick me up</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className={s.small}><Info {...I} size={15} /> Hotel names are for pickup/drop-off reference; we are not affiliated with these hotels.</p>
            </div>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>Fleet</p>
                <h2>Cars for Al-Ahsa</h2>
              </header>
              <ul className={s.fleet}>
                {CLASSES.map((c) => (
                  <li key={c.key} data-vehicle={c.label}>
                    <span className={s.fleetImg}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.image.set[0].src} srcSet={srcSet(c.image)} sizes="120px" width={c.image.w} height={c.image.h} alt={c.image.alt.en} loading="lazy" decoding="async" style={{ objectPosition: c.image.pos }} />
                    </span>
                    <span className={s.fleetText}>
                      <strong>{c.label}</strong>
                      <small>{modelNames(c)}</small>
                      <small><Users {...I} size={13} /> {c.maxSeats ? `Up to ${c.maxSeats} passengers` : "Seats on request"}</small>
                    </span>
                    <a href="#book" data-booking-fill data-fill-vehicle={c.fill} className={s.ghostSm}>Select</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Practical + FAQ ── */}
      <section className={s.sec} aria-labelledby="aa-faq">
        <div className="container">
          <div className={s.split}>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>Good to know</p>
                <h2>Practical Tips</h2>
              </header>
              <dl className={s.tips}>
                {AA_PRACTICAL.map((t) => (
                  <div key={t.title}><dt><Sun {...I} size={15} /> {t.title}</dt><dd>{t.text}</dd></div>
                ))}
              </dl>
              <p className={s.text}>{rich("Need a driver for several days or other cities? See [car with driver in Saudi Arabia](/car-with-driver-saudi-arabia).")}</p>
            </div>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>FAQ</p>
                <h2 id="aa-faq">Al-Ahsa Taxi: Quick Answers</h2>
              </header>
              <div className={s.faqs}>
                {AA_FAQS.map((f, i) => (
                  <details key={f.q} className={s.faq} open={i === 0}>
                    <summary>{f.q}</summary>
                    <p>{rich(f.a)}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="aa-final">
        <div className="container">
          <div className={s.finalBox}>
            <h2 id="aa-final">See the Oasis with Your Own Driver</h2>
            <p>Send your dates and hotel; we reply with a fixed price per car.</p>
            <div className={s.finalBtns}>
              <Wa text={waMain} cta="final-cta" label="Book on WhatsApp" className={s.wa} />
              <a href="#book" className={s.ghostLight}>Get a quote</a>
            </div>
            <p className={s.updated}><CalendarClock {...I} size={14} /> Last updated {AA_UPDATED}</p>
          </div>
        </div>
      </section>

      <RouteCtaBar waText={waMain} />
    </main>
  );
}
