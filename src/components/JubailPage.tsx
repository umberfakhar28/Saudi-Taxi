import {
  ArrowRight, BedDouble, Briefcase, CalendarClock, Car, Clock, Factory, Info, MapPin, Palmtree, Plane, Users,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import VisualTabs from "@/components/VisualTabs";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, srcSet } from "@/lib/pageFleet";
import {
  JB_BUSINESS_HOTELS, JB_BUSINESS_POINTS, JB_CITY_VALUE, JB_FAQS, JB_H1, JB_LEISURE, JB_LEISURE_HOTELS, JB_PATH,
  JB_ROUTES, JB_SUB, JB_UPDATED, type JPlace,
} from "@/lib/jubailPage";
import s from "./JubailPage.module.css";

/**
 * /services/jubail (Dec 2026 redesign, "Business | leisure split"). Photo
 * hero with the form beside the copy, then a big Business | Leisure switch
 * (both panels in the HTML), a route strip from Jubail, fleet, FAQs and the
 * onward links. No confirmed fare: all prices on WhatsApp, no Offer.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const CLASSES = fleetClasses(["sedan", "mpv", "premium", "van"]);
const IMG = "/images/jubail/jubail-coastal-road-industrial-skyline";

function Places({ items, kind }: { items: JPlace[]; kind: "hotel" | "place" }) {
  return (
    <ul className={s.places}>
      {items.map((p) => (
        <li key={p.name}>
          <a href="#book" data-booking-fill data-fill-to={p.fill} className={s.place}>
            <span className={s.placeIco}>{kind === "hotel" ? <BedDouble {...I} size={16} /> : <MapPin {...I} size={16} />}</span>
            <span><strong>{p.name}</strong><small>{p.line}</small></span>
            <ArrowRight {...I} size={16} className={s.placeGo} />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function JubailPage() {
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/our-services" },
    { name: "Jubail Taxi Service", path: JB_PATH },
  ];
  const schemas = [
    serviceSchema({
      name: "Jubail Taxi Service",
      description: JB_SUB,
      url: JB_PATH,
      areaServed: ["Jubail", "Jubail Industrial City", "Dammam", "Al Khobar", "Eastern Province"],
      airportsServed: [{ name: "King Fahd International Airport", iataCode: "DMM" }],
      image: `${IMG}.webp`,
    }),
    faqSchema(JB_FAQS.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];
  const waMain = "Hi, I need a taxi in Jubail. Please send the price.";
  const note = "Hotel names are for pickup/drop-off reference; we are not affiliated with these hotels.";

  const business = (
    <div className={s.panelGrid}>
      <div>
        <h3 className={s.panelTitle}><Factory {...I} /> For work in the Industrial City</h3>
        <ul className={s.points}>
          {JB_BUSINESS_POINTS.map((p) => (
            <li key={p.title}><strong>{p.title}</strong><span>{p.text}</span></li>
          ))}
        </ul>
        <p className={s.panelText}>{rich("Moving a team every day? Our [corporate transportation](/corporate-transportation-services) service runs regular staff transfers, and the [business travel guide](/guides/business-travel) covers planning a work trip in Saudi Arabia.")}</p>
      </div>
      <div className={s.panelSide}>
        <h3 className={s.panelTitle}><BedDouble {...I} /> Business hotels</h3>
        <Places items={JB_BUSINESS_HOTELS} kind="hotel" />
        <p className={s.note}><Info {...I} size={14} /> {note}</p>
        <Wa text="Hi, I need a car for a business trip in Jubail Industrial City. Please send the price." cta="business-tab" label="Business booking on WhatsApp" className={s.wa} />
      </div>
    </div>
  );

  const leisure = (
    <div className={s.panelGrid}>
      <div>
        <h3 className={s.panelTitle}><Palmtree {...I} /> Beaches, parks and the mall</h3>
        <Places items={JB_LEISURE} kind="place" />
      </div>
      <div className={s.panelSide}>
        <h3 className={s.panelTitle}><BedDouble {...I} /> Seafront stay</h3>
        <Places items={JB_LEISURE_HOTELS} kind="hotel" />
        <p className={s.note}><Info {...I} size={14} /> {note}</p>
        <Wa text="Hi, I need a car in Jubail for a family day out. Please send the price." cta="leisure-tab" label="Family trip on WhatsApp" className={s.wa} />
      </div>
    </div>
  );

  return (
    <main data-page-template="city" data-city="jubail" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: photo, copy left, form right ── */}
      <section className={s.hero}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.heroImg} src={`${IMG}-1200.webp`} srcSet={`${IMG}-800.webp 800w, ${IMG}-1200.webp 1200w, ${IMG}.webp 1600w`} sizes="100vw" width={1600} height={900} alt="Coastal highway at sunset with the Jubail Industrial City skyline across the water" fetchPriority="high" decoding="async" />
        <div className={`container ${s.heroGrid}`}>
          <div className={s.heroText}>
            <Breadcrumbs crumbs={crumbs} className={s.crumbs} listClassName="" />
            <h1 className={s.h1}>{JB_H1}</h1>
            <p className={s.sub}>{JB_SUB}</p>
            <ul className={s.heroFacts}>
              <li><Plane {...I} size={16} /> KFIA about 1–1.25 h</li>
              <li><Clock {...I} size={16} /> 24/7, plant shifts included</li>
              <li><Car {...I} size={16} /> Fixed price per car</li>
            </ul>
          </div>
          <div id="book" className={s.bookCard} aria-label="Booking form: Jubail">
            <p className={s.bookHead}><Car {...I} /> Book a Jubail ride</p>
            <HeroSearchBar
              fixedMode="transfers"
              initialFrom={JB_CITY_VALUE}
              vehicles={formVehicles(CLASSES, () => "price on WhatsApp")}
              formLocation="jubail_page"
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Business | Leisure switch ── */}
      <section className={s.switchSec} aria-labelledby="jb-switch">
        <div className="container">
          <div className={s.switchBox}>
            <h2 id="jb-switch" className={s.switchTitle}>What brings you to Jubail?</h2>
            <VisualTabs
              label="Trip type"
              cls={{ list: s.tabs, tab: s.tab, active: s.tabOn, panel: s.panel }}
              tabs={[
                { id: "business", label: <><Briefcase {...I} size={17} /> Business</> },
                { id: "leisure", label: <><Palmtree {...I} size={17} /> Leisure</> },
              ]}
              panels={[business, leisure]}
            />
            <p className={s.tapHint}>Tap any hotel or place to set it as your drop-off in the form.</p>
          </div>
        </div>
      </section>

      {/* ── Route strip ── */}
      <section className={s.routesSec} aria-labelledby="jb-routes">
        <div className="container">
          <header className={s.head}>
            <p className={s.kickerLight}>From Jubail</p>
            <h2 id="jb-routes" className={s.h2Light}>Airport & Intercity Rides from Jubail</h2>
            <p className={s.ledeLight}>Road times from OpenStreetMap routing ({JB_UPDATED}). Price per car on WhatsApp.</p>
          </header>
          <ol className={s.routes}>
            {JB_ROUTES.map((r) => (
              <li key={r.to} className={s.route}>
                <span className={s.routeIco}>{r.airport ? <Plane {...I} /> : <MapPin {...I} />}</span>
                <h3>{r.to}</h3>
                <p className={s.routeTime}>{r.time}</p>
                <p className={s.routeKm}>{r.km}</p>
                {r.href && <p className={s.routeLink}>{rich(`[${r.anchor}](${r.href})`)}</p>}
                <div className={s.routeBtns}>
                  <Wa text={`Hi, I need a private car from Jubail to ${r.to}. Please send the price.`} cta="route-strip" label="Price" className={s.waSm} />
                  <a href="#book" data-booking-fill data-fill-to={r.fill} className={s.lightSm}>Select</a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Fleet ── */}
      <section className={s.sec} aria-labelledby="jb-fleet">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>Fleet</p>
            <h2 id="jb-fleet">Choose Your Car</h2>
          </header>
          <ul className={s.fleet}>
            {CLASSES.map((c) => (
              <li key={c.key} data-vehicle={c.label} className={s.car}>
                <span className={s.carImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.image.set[0].src} srcSet={srcSet(c.image)} sizes="(max-width: 640px) 100vw, 280px" width={c.image.w} height={c.image.h} alt={c.image.alt.en} loading="lazy" decoding="async" style={{ objectPosition: c.image.pos }} />
                </span>
                <span className={s.carBody}>
                  <strong>{c.label}</strong>
                  <small>{modelNames(c)}</small>
                  <small className={s.seats}><Users {...I} size={13} /> {c.maxSeats ? `Up to ${c.maxSeats} passengers` : "Seats on request"}</small>
                </span>
                <a href="#book" data-booking-fill data-fill-vehicle={c.fill} className={s.ghostSm}>Select</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="jb-faq">
        <div className="container">
          <header className={s.head}>
            <p className={s.kicker}>FAQ</p>
            <h2 id="jb-faq">Jubail Taxi: Quick Answers</h2>
          </header>
          <div className={s.faqs}>
            {JB_FAQS.map((f, i) => (
              <details key={f.q} className={s.faq} open={i < 2}>
                <summary>{f.q}</summary>
                <p>{rich(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Onward + final ── */}
      <section className={s.sec} aria-labelledby="jb-final">
        <div className="container">
          <div className={s.finalGrid}>
            <div>
              <p className={s.kicker}>Coming from Bahrain?</p>
              <p className={s.text}>{rich(
                "We drive across the causeway straight to your gate with the [Bahrain to Jubail taxi](/bahrain-to-jubail-taxi-service); the [Bahrain to Jubail distance guide](/distance/bahrain-to-jubail) has the kilometres. Staying in Dammam or Khobar instead? Book the [Bahrain to Dammam taxi](/bahrain-to-dammam-taxi-service).",
              )}</p>
            </div>
            <div className={s.finalBox}>
              <h2 id="jb-final">Need a Car in Jubail Today?</h2>
              <p>Send your pickup, time and destination; we reply with a fixed price per car.</p>
              <div className={s.finalBtns}>
                <Wa text={waMain} cta="final-cta" label="Book on WhatsApp" className={s.wa} />
                <a href="#book" className={s.lightSm}>Get a quote</a>
              </div>
              <p className={s.updated}><CalendarClock {...I} size={14} /> Last updated {JB_UPDATED}</p>
            </div>
          </div>
        </div>
      </section>

      <RouteCtaBar waText={waMain} />
    </main>
  );
}
