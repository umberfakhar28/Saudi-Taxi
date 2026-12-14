import {
  ArrowRight, BedDouble, Building2, CalendarClock, Car, CircleCheck, Clock, FileCheck2, Flag, Hotel, Info,
  Landmark, Luggage, MapPin, Plane, Route, ShieldCheck, Users, Waves,
} from "lucide-react";
import HeroSearchBar from "@/components/HeroSearchBar";
import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import RouteCtaBar from "@/components/RouteCtaBar";
import VisualTabs from "@/components/VisualTabs";
import { Wa, plain, rich } from "@/components/pageKit";
import { faqSchema, jsonLd, serviceSchema } from "@/lib/jsonld";
import { fleetClasses, formVehicles, modelNames, srcSet, type FleetClass } from "@/lib/pageFleet";
import {
  DAMMAM_HOTELS, DAMMAM_SIGHTS, HOTEL_NOTE, KHOBAR_HOTELS, KHOBAR_SIGHTS, type Place,
} from "@/lib/easternProvincePlaces";
import {
  BD_DOCUMENTS, BD_FACTS, BD_FAQS, BD_FROM_VALUE, BD_H1, BD_PATH, BD_PICKUPS, BD_SEDAN_FROM, BD_STEPS, BD_SUB,
  BD_TO_VALUE, BD_UPDATED,
} from "@/lib/bahrainDammam";
import s from "./BahrainDammamPage.module.css";

/**
 * /bahrain-to-dammam-taxi-service (Dec 2026 redesign, "Causeway timeline").
 * Photo hero with the booking form overlapping its foot, the crossing as an
 * animated left-to-right timeline, a real fare table (sedan priced, the rest
 * on WhatsApp), Bahrain pickup chips, a Dammam | Al Khobar arrival guide in
 * tabs, documents, one-line FAQs. Static apart from the form, the tabs and
 * the phone action bar; every chip and "Select" link fills the form.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const SAR = (n: number) => `${n.toLocaleString("en-US")} SAR`;

const CLASSES = fleetClasses(["sedan", "mpv", "suv", "premium", "van"]);
const priceOf = (c: FleetClass) => (c.key === "sedan" ? BD_SEDAN_FROM : null);

const rowWa = (c: FleetClass) => {
  const p = priceOf(c);
  return p == null
    ? `Hi, I'd like the fixed price for Bahrain to Dammam in a ${c.label} (${modelNames(c)}).`
    : `Hi, I want to book Bahrain to Dammam in a ${c.label} (${modelNames(c)}), from ${SAR(p)} per car.`;
};

function Head({ id, kicker, title, intro, dark }: { id: string; kicker: string; title: string; intro?: React.ReactNode; dark?: boolean }) {
  return (
    <header className={`${s.head} ${dark ? s.headDark : ""}`}>
      <p className={s.kicker}>{kicker}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className={s.intro}>{intro}</p>}
    </header>
  );
}

function PlaceList({ items, icon }: { items: Place[]; icon: "sight" | "hotel" }) {
  return (
    <ul className={s.placeList}>
      {items.map((p) => (
        <li key={p.name}>
          <a href="#book" data-booking-fill data-fill-to={p.fill} className={s.placeBtn}>
            <span className={s.placeIco}>{icon === "hotel" ? <Hotel {...I} size={16} /> : <MapPin {...I} size={16} />}</span>
            <span className={s.placeText}><strong>{p.name}</strong><small>{p.line}</small></span>
            <span className={s.placeGo}>Drop me here <ArrowRight {...I} size={14} /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function CityPanel({ city, img, sights, hotels, extra }: {
  city: string;
  img: { src: string; srcSet: string; w: number; h: number; alt: string };
  sights: Place[];
  hotels: Place[];
  extra: React.ReactNode;
}) {
  return (
    <div className={s.city}>
      <figure className={s.cityImg}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} srcSet={img.srcSet} sizes="(max-width: 899px) calc(100vw - 32px), 380px" width={img.w} height={img.h} alt={img.alt} loading="lazy" decoding="async" />
        <figcaption>{extra}</figcaption>
      </figure>
      <div className={s.cityCols}>
        <div>
          <h3 className={s.colTitle}><Landmark {...I} /> Places to see in {city}</h3>
          <PlaceList items={sights} icon="sight" />
        </div>
        <div>
          <h3 className={s.colTitle}><BedDouble {...I} /> Hotels in {city}</h3>
          <PlaceList items={hotels} icon="hotel" />
        </div>
      </div>
    </div>
  );
}

export default function BahrainDammamPage() {
  const from = SAR(BD_SEDAN_FROM);
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Border Crossing", path: "/border-crossing" },
    { name: "Bahrain → Dammam", path: BD_PATH },
  ];
  const schemas = [
    serviceSchema({
      name: "Bahrain to Dammam Taxi",
      description: `${BD_SUB} Sedan starting from ${from} per car, one way.`,
      url: BD_PATH,
      areaServed: ["Manama", "Dammam", "Al Khobar", "Dhahran", "Bahrain", "Saudi Arabia"],
      airportsServed: [
        { name: "Bahrain International Airport", iataCode: "BAH" },
        { name: "King Fahd International Airport", iataCode: "DMM" },
      ],
      offers: [{ name: "Bahrain to Dammam: Sedan, one way, per car", price: BD_SEDAN_FROM, priceCurrency: "SAR" }],
      startingPrice: true,
      image: "/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset.webp",
    }),
    faqSchema(BD_FAQS.map((f) => ({ question: f.q, answer: plain(f.a) }))),
  ];
  const waMain = `Hi, I want to book a private car from Bahrain to Dammam (sedan from ${from} per car).`;

  return (
    <main data-page-template="route" data-route="Bahrain-Dammam" className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* ── Hero: full photo, text bottom-left ── */}
      <section className={s.hero}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.heroImg}
          src="/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset-1200.webp"
          srcSet="/images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset-800.webp 800w, /images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset-1200.webp 1200w, /images/bahrain-to-dammam/bahrain-to-dammam-causeway-sunset.webp 1600w"
          sizes="100vw"
          width={1600}
          height={900}
          alt="Private black SUV on a coastal road at sunset, with the Bahrain skyline across the water, on the way to the King Fahd Causeway"
          fetchPriority="high"
          decoding="async"
        />
        <div className={`container ${s.heroInner}`}>
          <Breadcrumbs crumbs={crumbs} className={s.crumbs} listClassName="" />
          <p className={s.eyebrow}><Flag {...I} size={14} /> Bahrain <ArrowRight {...I} size={14} /> Saudi Arabia · King Fahd Causeway</p>
          <h1 className={s.h1}>{BD_H1}</h1>
          <p className={s.sub}>{BD_SUB}</p>
          <ul className={s.chips}>
            <li><CircleCheck {...I} size={16} /> Door to door</li>
            <li><CircleCheck {...I} size={16} /> Same car across the border</li>
            <li><CircleCheck {...I} size={16} /> 24/7</li>
          </ul>
          <p className={s.heroPrice}><span>Sedan from</span> <strong>{from}</strong> <small>per car, not per person · one way</small></p>
        </div>
      </section>

      {/* ── Compact booking form, overlapping the hero ── */}
      <section id="book" className={s.book} aria-label="Booking form: Bahrain to Dammam">
        <div className="container">
          <div className={s.bookCard}>
            <p className={s.bookHead}><Car {...I} /> Book Bahrain → Dammam <span>· reply on WhatsApp, usually within minutes</span></p>
            <HeroSearchBar
              fixedMode="transfers"
              initialFrom={BD_FROM_VALUE}
              initialTo={BD_TO_VALUE}
              vehicles={formVehicles(CLASSES, (c) => (priceOf(c) == null ? "price on WhatsApp" : `from ${SAR(priceOf(c)!)}`))}
              formLocation="bahrain_dammam_page"
              listenForFill
            />
          </div>
        </div>
      </section>

      {/* ── Signature: the crossing timeline ── */}
      <section className={s.timelineSec} aria-labelledby="bd-cross">
        <div className="container">
          <Head id="bd-cross" kicker="The crossing" title="Manama to Dammam, Step by Step" dark
            intro={rich(`**${BD_FACTS.distance}** by road, of which **${BD_FACTS.causeway}** is the causeway. Door to door takes ${BD_FACTS.total} to Dammam, Khobar or Dhahran, and ${BD_FACTS.totalAirport}. Step-by-step figures are in the [Bahrain to Dammam distance guide](/distance/bahrain-to-dammam).`)} />
          <ol className={s.timeline}>
            {BD_STEPS.map((st, i) => (
              <li key={st.title} className={s.step} style={{ "--i": i } as React.CSSProperties}>
                <span className={s.node}>{i === 0 ? <MapPin {...I} size={16} /> : i === BD_STEPS.length - 1 ? <Building2 {...I} size={16} /> : i === 2 ? <Waves {...I} size={16} /> : <Flag {...I} size={16} />}</span>
                <p className={s.stepNo}>{String(i + 1).padStart(2, "0")} · {st.title}</p>
                <h3>{st.place}</h3>
                <p className={s.stepNote}>{st.note}</p>
                {st.leg && <p className={s.leg}><Clock {...I} size={13} /> {st.leg}</p>}
              </li>
            ))}
          </ol>
          <p className={s.timeNote}><Info {...I} size={15} /> Driving times from OpenStreetMap road routing, checked {BD_UPDATED}. Border time varies with the day and hour; Thursday and Friday evenings are the busiest.</p>
        </div>
      </section>

      {/* ── Fare table ── */}
      <section className={s.sec} aria-labelledby="bd-fares">
        <div className="container">
          <Head id="bd-fares" kicker="Fares" title="Bahrain to Dammam Taxi Price"
            intro={rich(`Prices are **per car, not per person**, one way. Fuel, the causeway toll and border fees are included. The return trip is the [Dammam to Bahrain taxi](/dammam-to-bahrain-taxi-service).`)} />
          <div className={s.tableWrap}>
            <table className={s.fares}>
              <caption className="sr-only">Bahrain to Dammam fares by vehicle class, per car, one way</caption>
              <thead>
                <tr><th scope="col">Vehicle</th><th scope="col">Passengers</th><th scope="col">Fare, one way</th><th scope="col"><span className="sr-only">Book</span></th></tr>
              </thead>
              <tbody>
                {CLASSES.map((c) => {
                  const p = priceOf(c);
                  return (
                    <tr key={c.key} data-vehicle={c.label}>
                      <th scope="row">
                        <span className={s.carThumb}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={c.image.set[0].src} srcSet={srcSet(c.image)} sizes="96px" width={c.image.w} height={c.image.h} alt={c.image.alt.en} loading="lazy" decoding="async" style={{ objectPosition: c.image.pos }} />
                        </span>
                        <span className={s.carName}><strong>{c.label}</strong><small>{modelNames(c)}</small></span>
                      </th>
                      <td data-label="Passengers"><span className={s.pax}><Users {...I} size={15} /> {c.maxSeats ? `up to ${c.maxSeats}` : "ask us"}</span></td>
                      <td data-label="Fare">{p == null ? <span className={s.onWa}>Fixed price on WhatsApp</span> : <span className={s.fare}><small>from</small> {SAR(p)}</span>}</td>
                      <td className={s.rowBtns}>
                        <Wa text={rowWa(c)} cta="fare-table" label={p == null ? "Get price" : "Book"} className={s.wa} />
                        <a href="#book" data-booking-fill data-fill-vehicle={c.fill} className={s.ghost}>Select</a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className={s.small}><Luggage {...I} size={15} /> Big shopping haul or extra suitcases? Tell us and we send a larger car. Prices may vary by date and availability.</p>
        </div>
      </section>

      {/* ── Pickup chips ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="bd-pickup">
        <div className="container">
          <div className={s.pickupGrid}>
            <Head id="bd-pickup" kicker="Pickup" title="Pickup Anywhere in Bahrain"
              intro="Tap a hotel or area and we put it in the form as your pickup. Any other address in Bahrain works too." />
            <ul className={s.chipList}>
              {BD_PICKUPS.map((p) => (
                <li key={p.name}>
                  <a href="#book" data-booking-fill data-fill-from={p.fill} className={s.chip}>
                    {p.kind === "airport" ? <Plane {...I} size={15} /> : p.kind === "hotel" ? <Hotel {...I} size={15} /> : <MapPin {...I} size={15} />} {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className={s.note}><Info {...I} size={15} /> {HOTEL_NOTE}</p>
        </div>
      </section>

      {/* ── Arrival guide: Dammam | Al Khobar ── */}
      <section className={s.sec} aria-labelledby="bd-guide">
        <div className="container">
          <Head id="bd-guide" kicker="Arrival guide" title="Arriving in Dammam & Al Khobar"
            intro={rich(`Where our passengers head after the causeway. Tap a place or hotel and we set it as your drop-off. Flying out instead? See the [Dammam Airport taxi](/dammam-airport-taxi-service).`)} />
          <VisualTabs
            label="Arrival city"
            cls={{ list: s.tabs, tab: s.tab, active: s.tabOn, panel: s.panel }}
            tabs={[{ id: "dammam", label: "Dammam" }, { id: "khobar", label: "Al Khobar" }]}
            panels={[
              <CityPanel key="d" city="Dammam" sights={DAMMAM_SIGHTS} hotels={DAMMAM_HOTELS}
                img={{ src: "/images/distance/dammam-800.webp", srcSet: "/images/distance/dammam-800.webp 800w, /images/distance/dammam.webp 1536w", w: 1536, h: 1024, alt: "Palm-lined seafront promenade in the Eastern Province with towers and a water tower on the skyline" }}
                extra={<><MapPin {...I} size={14} /> Dammam is ~25–35 min from the causeway&apos;s Saudi side</>} />,
              <CityPanel key="k" city="Al Khobar" sights={KHOBAR_SIGHTS} hotels={KHOBAR_HOTELS}
                img={{ src: "/images/bahrain-to-dammam/al-khobar-water-tower-promenade-800.webp", srcSet: "/images/bahrain-to-dammam/al-khobar-water-tower-promenade-800.webp 800w, /images/bahrain-to-dammam/al-khobar-water-tower-promenade-1200.webp 1200w", w: 1448, h: 1086, alt: "Black SUV with its door open on the Al Khobar corniche at sunset, the water tower behind" }}
                extra={<><MapPin {...I} size={14} /> Al Khobar is the first city off the causeway, ~15–20 min</>} />,
            ]}
          />
          <p className={s.note}><Info {...I} size={15} /> {HOTEL_NOTE}</p>
        </div>
      </section>

      {/* ── Documents ── */}
      <section className={`${s.sec} ${s.sand}`} aria-labelledby="bd-docs">
        <div className="container">
          <div className={s.docs}>
            <div>
              <Head id="bd-docs" kicker="Before you go" title="Documents for the Causeway" />
              <p className={s.text}>Your driver handles the car&apos;s papers, insurance and the toll. Each passenger needs their own documents at both posts.</p>
            </div>
            <ul className={s.checklist}>
              {BD_DOCUMENTS.map((d) => <li key={d}><FileCheck2 {...I} size={17} /> {d}</li>)}
              <li className={s.checkWarn}><ShieldCheck {...I} size={17} /> Entry rules change: check the current requirements with the Saudi authorities or your embassy before you travel.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={s.sec} aria-labelledby="bd-faq">
        <div className="container">
          <Head id="bd-faq" kicker="FAQ" title="Bahrain to Dammam: Quick Answers" />
          <div className={s.faqs}>
            {BD_FAQS.map((f, i) => (
              <details key={f.q} className={s.faq} open={i < 2}>
                <summary>{f.q}</summary>
                <p>{rich(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Onward ── */}
      <section className={`${s.sec} ${s.navyBand}`} aria-labelledby="bd-more">
        <div className="container">
          <Head id="bd-more" kicker="Beyond Dammam" title="Going Further from the Causeway" dark />
          <p className={s.textDark}>{rich(
            "Heading on past Dammam? We drive up the coast with the [Bahrain to Jubail taxi](/bahrain-to-jubail-taxi-service), and the [Jubail taxi service](/services/jubail) covers the Industrial City once you are there. Inland, our [Al-Ahsa private driver](/services/al-ahsa) runs oasis day trips from Hofuf. Coming back from the Saudi side, book the [Khobar to Bahrain taxi](/khobar-to-bahrain-taxi-service); travelling from further away, there is the [Qatar to Dammam taxi](/qatar-to-dammam-taxi-service) via Salwa and the [Riyadh to Bahrain taxi](/riyadh-to-bahrain-taxi-service).",
          )}</p>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className={s.final} aria-labelledby="bd-final">
        <div className="container">
          <div className={s.finalBox}>
            <div>
              <h2 id="bd-final">Ready to Cross the Causeway?</h2>
              <p>Sedan from {from} per car, door to door, day or night.</p>
              <p className={s.updated}><CalendarClock {...I} size={14} /> Last updated {BD_UPDATED}</p>
            </div>
            <div className={s.finalBtns}>
              <Wa text={waMain} cta="final-cta" label="Book on WhatsApp" className={s.waBig} />
              <a href="#book" className={s.solid}><Route {...I} size={16} /> Get a quote</a>
            </div>
          </div>
        </div>
      </section>

      <RouteCtaBar waText={waMain} />
    </main>
  );
}
