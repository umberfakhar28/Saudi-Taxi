import {
  Anchor, ArrowRight, BedDouble, CalendarClock, CalendarDays, Car, Clock, Info, MapPin, Navigation, Plane, Sailboat,
  Sun, Umbrella, Users,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, srcSet } from "@/lib/pageFleet";
import {
  UM_AIRPORTS, UM_CITY_VALUE, UM_COAST, UM_DAYTRIP, UM_FAQS, UM_H1, UM_PATH, UM_STAYS, UM_SUB, UM_TIPS, UM_UPDATED,
} from "@/lib/umlujPage";
import s from "./UmlujPage.module.css";

/**
 * /services/umluj (Dec 2026 redesign, "Red Sea coast — choose your
 * airport"). Turquoise CSS hero (no stock photo: we have no Umluj photo of
 * our own) with the four airport cards as the main choice, then the form,
 * the coast and an Al Wajh day trip, multi-day hire, stays, fleet, tips and
 * FAQs. No confirmed fare: everything is priced on WhatsApp, no Offer.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const CLASSES = fleetClasses(["mpv", "premium", "van"]);
const COAST_ICON = [Sailboat, Anchor, Umbrella];

export default function UmlujPage() {
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/our-services" },
    { name: "Umluj Taxi Service", path: UM_PATH },
  ];
  const schemas = [
    serviceSchema({
      name: "Umluj Taxi & Private Driver",
      description: UM_SUB,
      url: UM_PATH,
      areaServed: ["Umluj", "Al Wajh", "Yanbu", "Tabuk Province", "Red Sea coast"],
      airportsServed: [
        { name: "Red Sea International Airport", iataCode: "RSI" },
        { name: "Prince Abdulmohsin bin Abdulaziz Airport", iataCode: "YNB" },
        { name: "Prince Mohammad bin Abdulaziz International Airport", iataCode: "MED" },
        { name: "King Abdulaziz International Airport", iataCode: "JED" },
      ],
    }),
    faqSchema(UM_FAQS.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];
  const waMain = "Hi, I need a private car in Umluj. Please send the price.";

  return (
    <main data-page-template="city" data-city="umluj" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: sea-coloured band, airport choice up front ── */}
      <section className={s.hero}>
        <div className={`container ${s.heroInner}`}>
          <Breadcrumbs crumbs={crumbs} className={s.crumbs} listClassName="" />
          <p className={s.tag}><Sun {...I} size={14} /> Often called the Maldives of Saudi Arabia</p>
          <h1 className={s.h1}>{UM_H1}</h1>
          <p className={s.sub}>{UM_SUB}</p>

          <h2 className={s.pickTitle} id="um-air"><Plane {...I} size={18} /> Choose your airport</h2>
          <ul className={s.airports} aria-labelledby="um-air">
            {UM_AIRPORTS.map((a) => (
              <li key={a.code} className={s.airport}>
                <p className={s.code}>{a.code}</p>
                <p className={s.apCity}>{a.city}</p>
                <p className={s.apName}>{a.name}</p>
                <p className={s.apTime}><Clock {...I} size={14} /> {a.time} <span>· {a.km}</span></p>
                <p className={s.apNote}>{a.note}{a.href && <> {rich(`[${a.anchor}](${a.href})`)}</>}</p>
                <div className={s.apBtns}>
                  <Wa text={`Hi, I need a private car from ${a.city} airport (${a.code}) to Umluj. Please send the price.`} cta="airport-card" label="Price" className={s.waSm} />
                  <a href="#book" data-booking-fill data-fill-from={a.fill} data-fill-to={UM_CITY_VALUE} className={s.ghostSm}>Select</a>
                </div>
              </li>
            ))}
          </ul>
          <p className={s.heroFoot}>Road times from OpenStreetMap routing, {UM_UPDATED}. Prices per car on WhatsApp.</p>
        </div>
      </section>

      {/* ── Form ── */}
      <section id="book" className={s.book} aria-label="Booking form: Umluj">
        <div className="container">
          <div className={s.bookBox}>
            <p className={s.bookHead}><Car {...I} /> Book your Umluj transfer</p>
            <HeroSearchBar
              fixedMode="transfers"
              initialFrom="Red Sea International Airport (RSI)"
              initialTo={UM_CITY_VALUE}
              vehicles={formVehicles(CLASSES, () => "price on WhatsApp")}
              formLocation="umluj_page"
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Coast ── */}
      <section className={s.sec} aria-labelledby="um-coast">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>Beaches & islands</p>
            <h2 id="um-coast">The Umluj Coast by Car</h2>
            <p className={s.lede}>The beaches sit far apart along the shore, so a car is the practical way between them. Tap a stop and we set it as your drop-off.</p>
          </header>
          <div className={s.coastGrid}>
            <ul className={s.coast}>
              {UM_COAST.map((c, i) => {
                const Icon = COAST_ICON[i % COAST_ICON.length];
                return (
                  <li key={c.name}>
                    <a href="#book" data-booking-fill data-fill-to={c.fill} className={s.coastCard}>
                      <span className={s.coastIco}><Icon {...I} /></span>
                      <span className={s.coastTag}>{c.tag}</span>
                      <strong>{c.name}</strong>
                      <small>{c.line}</small>
                      <span className={s.go}>Drop me here <ArrowRight {...I} size={14} /></span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <article className={s.daytrip}>
              <p className={s.kickerLight}>Day trip</p>
              <h3><Navigation {...I} /> {UM_DAYTRIP.name}</h3>
              <p className={s.dtTime}>{UM_DAYTRIP.time} · ~170 km</p>
              <p>{UM_DAYTRIP.line}</p>
              <Wa text="Hi, I'd like a day trip from Umluj to Al Wajh with a car and driver. Please send the price." cta="day-trip" label="Price on WhatsApp" className={s.wa} />
            </article>
          </div>
        </div>
      </section>

      {/* ── Multi-day ── */}
      <section className={s.multiSec} aria-labelledby="um-multi">
        <div className="container">
          <div className={s.multi}>
            <span className={s.multiIco}><CalendarDays {...I} size={28} /></span>
            <div>
              <h2 id="um-multi">Car with Driver for Several Days</h2>
              <p>{rich("Airport pickup, the harbour each morning, a day up to Al Wajh and the drive back to your flight, with one driver throughout. Price on WhatsApp for your dates. For longer trips across the country, see [car with driver in Saudi Arabia](/car-with-driver-saudi-arabia).")}</p>
            </div>
            <Wa text="Hi, I'd like a car with driver in Umluj for several days. Dates: " cta="multi-day" label="Ask for a multi-day price" className={s.wa} />
          </div>
        </div>
      </section>

      {/* ── Stays + fleet ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="um-stay">
        <div className="container">
          <div className={s.split}>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>Stays</p>
                <h2 id="um-stay">Where Our Passengers Stay</h2>
              </header>
              <ul className={s.stays}>
                {UM_STAYS.map((h) => (
                  <li key={h.name}>
                    <a href="#book" data-booking-fill data-fill-to={h.fill} className={s.stay}>
                      <BedDouble {...I} />
                      <span><strong>{h.name}</strong><small>{h.line}</small></span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className={s.small}><Info {...I} size={15} /> Hotel names are for pickup/drop-off reference; we are not affiliated with these hotels.</p>
            </div>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>Fleet</p>
                <h2>Cars for the Coast Road</h2>
              </header>
              <ul className={s.fleet}>
                {CLASSES.map((c) => (
                  <li key={c.key} data-vehicle={c.label}>
                    <span className={s.fleetImg}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={c.image.set[0].src} srcSet={srcSet(c.image)} sizes="(max-width: 640px) 100vw, 220px" width={c.image.w} height={c.image.h} alt={c.image.alt.en} loading="lazy" decoding="async" style={{ objectPosition: c.image.pos }} />
                    </span>
                    <strong>{c.label}</strong>
                    <small>{modelNames(c)}</small>
                    <small className={s.seats}><Users {...I} size={13} /> {c.maxSeats ? `Up to ${c.maxSeats} passengers` : "Seats on request"}</small>
                    <a href="#book" data-booking-fill data-fill-vehicle={c.fill} className={s.ghostSm}>Select</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Tips + FAQ ── */}
      <section className={s.sec} aria-labelledby="um-faq">
        <div className="container">
          <div className={s.split}>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>Good to know</p>
                <h2>Before You Travel</h2>
              </header>
              <ul className={s.tips}>
                {UM_TIPS.map((t) => (
                  <li key={t.title}><strong>{t.title}</strong> {t.text}</li>
                ))}
              </ul>
              <p className={s.text}>{rich(
                "Going further? We drive south to Yanbu with the [Yanbu taxi service](/services/yanbu), north and inland with the [Tabuk taxi service](/services/tabuk), and to the desert heritage of AlUla with the [AlUla taxi service](/services/alula). Read the [Red Sea coast travel guide](/guides/red-sea-coast-travel) and our [long-distance private transfers guide](/guides/long-distance-private-transfers) before a long drive.",
              )}</p>
            </div>
            <div>
              <header className={s.head}>
                <p className={s.kicker}>FAQ</p>
                <h2 id="um-faq">Umluj Taxi: Quick Answers</h2>
              </header>
              <dl className={s.faqs}>
                {UM_FAQS.map((f) => (
                  <div key={f.q}><dt>{f.q}</dt><dd>{rich(f.a)}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="um-final">
        <div className="container">
          <div className={s.finalBox}>
            <div>
              <h2 id="um-final">Land, and We Drive You to the Coast</h2>
              <p>Tell us your airport and flight time; we reply with a fixed price per car.</p>
              <p className={s.updated}><CalendarClock {...I} size={14} /> Last updated {UM_UPDATED}</p>
            </div>
            <div className={s.finalBtns}>
              <Wa text={waMain} cta="final-cta" label="Book on WhatsApp" className={s.wa} />
              <a href="#book" className={s.ghostLight}><MapPin {...I} size={16} /> Get a quote</a>
            </div>
          </div>
        </div>
      </section>

      <RouteCtaBar waText={waMain} />
    </main>
  );
}
