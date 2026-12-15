import Image from "next/image";
import Link from "@/components/IntentLink";
import {
  ArrowRight, BadgeCheck, Car, Clock, Languages, MapPinned, MessageCircle, Route, ShieldCheck, Users,
} from "lucide-react";
import { generatePageMetadata } from "@/lib/seo";
import { LinkedInIcon } from "@/components/Icons";
import CompanyHero from "@/components/company/CompanyHero";
import ReviewsSection from "@/components/ReviewsSection";
import { Wa } from "@/components/pageKit";
import { PANEL_ROUTES, CITIES_SERVED } from "@/content/gcc-map";
import ExpansionMap from "./ExpansionMap";
import co from "@/components/company/company.module.css";
import s from "./about.module.css";

/**
 * /about-us (Dec 2026 redesign). Owner's brief, 15 Dec 2026: a warm,
 * personal page — short founder note, then how the company grew from
 * Riyadh: Riyadh → Doha → Kuwait → Dubai → the whole GCC, plus Saudi
 * intercity. No dates are shown because none were given; the old
 * 2014–2025 Makkah timeline was removed (the company started in Riyadh).
 * Distances and times on the steps come from the homepage route map
 * (content/gcc-map.ts), so the two never disagree.
 */

export const metadata = generatePageMetadata({
  title: "About Us | From Riyadh Across the GCC",
  description: "Gulf Trip Service started in Riyadh, then opened routes to Doha, Kuwait and Dubai. Today: private cars with drivers across the GCC and Saudi intercity.",
  path: "/about-us",
  keywords: ["about Gulf Trip Service", "Riyadh private driver company", "GCC cross-border taxi company", "Saudi intercity car with driver"],
  ogImage: "/images/doha-to-riyadh/kingdom-centre-riyadh.webp",
  ogImageAlt: "Kingdom Centre in Riyadh, where Gulf Trip Service started",
});

const I = { size: 20, strokeWidth: 2, "aria-hidden": true } as const;
const route = (id: string) => PANEL_ROUTES.en.find((r) => r.id === id)!;

const STEPS = [
  {
    no: 1, tag: "Where it started", title: "Riyadh",
    text: "Gulf Trip Service began in Riyadh: private rides with a driver you could rely on, booked with one message. Riyadh is still our home and our hub.",
    link: { href: "/services/riyadh", label: "Car with driver in Riyadh" },
  },
  {
    no: 2, tag: "First border", title: "Riyadh → Doha, Qatar", r: route("qatar"),
    text: "Our first cross-border route. Travellers wanted to stay in one car from their door in Riyadh to their hotel in Doha, so we started doing exactly that.",
    link: { href: "/riyadh-to-qatar-taxi-service", label: "Riyadh to Doha" },
  },
  {
    no: 3, tag: "Then north", title: "Riyadh → Kuwait", r: route("kuwait"),
    text: "Next came Kuwait: the long drive north along the coast and through Al Khafji, door to door.",
    link: { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait" },
  },
  {
    no: 4, tag: "Then east", title: "Riyadh → Dubai", r: route("uae"),
    text: "Then the UAE: Abu Dhabi and Dubai, through the Al Batha crossing.",
    link: { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai" },
  },
];

const NOW_LINKS = [
  { href: "/riyadh-to-bahrain-taxi-service", label: "Riyadh → Bahrain" },
  { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain → Dammam" },
  { href: "/dammam-to-dubai-taxi-service", label: "Dammam → Dubai" },
  { href: "/kuwait-to-dammam-taxi-service", label: "Kuwait → Dammam" },
  { href: "/riyadh-to-makkah-taxi-service", label: "Riyadh → Makkah" },
  { href: "/makkah-to-madinah-taxi-service", label: "Makkah → Madinah" },
  { href: "/dammam-to-riyadh-taxi-service", label: "Dammam → Riyadh" },
];

const SERVICES = [
  { href: "/border-crossing", img: "/hero-slider/gulf-cross-border-chauffeur-service.webp", title: "Cross-border trips", line: "Saudi Arabia to Bahrain, Qatar, the UAE and Kuwait, and back. One car and one driver for the whole trip." },
  { href: "/routes", img: "/images/home/routes/riyadh-to-kuwait-route-600.webp", title: "City to city in Saudi Arabia", line: "Riyadh, Dammam, Jeddah, Makkah, Madinah and more, door to door." },
  { href: "/airport-transfers", img: "/images/home/routes/riyadh-airport-taxi-600.webp", title: "Airport transfers", line: "Pickups and drop-offs at Riyadh, Dammam, Jeddah, Madinah and other airports." },
  { href: "/umrah-taxi-services", img: "/images/home/routes/makkah-to-madinah-route-600.webp", title: "Umrah and Ziyarat", line: "Makkah, Madinah, Jeddah and Taif for pilgrims and families." },
  { href: "/services", img: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp", title: "Car with driver by the hour or day", line: "Meetings, shopping, sightseeing or family visits, in your city." },
  { href: "/corporate-transportation-services", img: "/images/fleet/chevrolet-tahoe-gmc-yukon-lineup-800.webp", title: "Business and groups", line: "Company travel, events and groups, from sedans to vans and buses." },
];

const PROMISES = [
  { Icon: BadgeCheck, title: "Price agreed first", text: "You know the fare before the trip starts. No meter, no surprises at the end." },
  { Icon: Route, title: "Door to door", text: "One car and one driver from your pickup to your drop-off, across the border too." },
  { Icon: MessageCircle, title: "A real person on WhatsApp", text: "Book, change or ask anything by message. Any time, day or night." },
  { Icon: Car, title: "The right car", text: "Sedans, family cars, SUVs, vans and buses, matched to your group and luggage." },
  { Icon: ShieldCheck, title: "We know the crossings", text: "King Fahd Causeway, Salwa, Al Batha and Al Khafji: we plan the trip around them." },
  { Icon: Languages, title: "Your language", text: "Arabic, English, Urdu and Hindi." },
];

const WA_TEXT = "Hi Gulf Trip Service, I read your About page and would like to plan a trip.";

export default function AboutUs() {
  return (
    <main className={co.page}>
      <CompanyHero
        crumbs={[{ name: "Home", path: "/" }, { name: "About Us", path: "/about-us" }]}
        badge={<><MapPinned {...I} size={14} /> Riyadh · Across the GCC</>}
        title={<>From Riyadh to the <em>whole Gulf</em>, one trip at a time</>}
        sub="We are Gulf Trip Service: private cars with drivers across Saudi Arabia and the GCC. We started in Riyadh, and every route we added came from travellers asking us to take them a little further."
        stats={[["10+", "Years on the road"], ["5", "GCC countries"], [`${CITIES_SERVED}+`, "Cities served"], ["24/7", "On WhatsApp"]]}
        image={{
          src: "/images/doha-to-riyadh/kingdom-centre-riyadh.webp",
          srcSet: "/images/doha-to-riyadh/kingdom-centre-riyadh-400.webp 400w, /images/doha-to-riyadh/kingdom-centre-riyadh.webp 800w",
          alt: "Kingdom Centre tower on the Riyadh skyline at dusk",
          caption: <><MapPinned {...I} size={14} /> Riyadh: where it all started</>,
        }}
      >
        <Wa text={WA_TEXT} cta="about-hero" label="Talk to us on WhatsApp" className={co.wa} />
        <a href="#our-journey" className={co.ghostLight}>See how we grew</a>
      </CompanyHero>

      {/* ── Founder note ── */}
      <section className={`${co.sec} ${co.ivory}`} aria-labelledby="about-note">
        <div className={`container ${s.founder}`}>
          <figure className={s.portrait}>
            <div className={s.portraitImg}>
              <Image src="/images/gulftripservice-ceo.png" alt="Umber Fakhar, CEO of Gulf Trip Service" fill sizes="(max-width: 899px) 280px, 300px" style={{ objectFit: "cover", objectPosition: "center 20%" }} />
            </div>
            <figcaption>
              <strong>Umber Fakhar</strong>
              <span>CEO, Gulf Trip Service</span>
              <a className={s.linkedin} href="https://www.linkedin.com/in/umber-fakhar-sqa/" target="_blank" rel="noopener noreferrer">
                <LinkedInIcon size={15} /> LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </figcaption>
          </figure>

          <div className={s.note}>
            <span className={s.quoteMark} aria-hidden="true">&ldquo;</span>
            <p className={co.kicker}>A note from our CEO</p>
            <h2 id="about-note">Travel should feel easy, even across borders</h2>
            <p className={s.lead}>
              When we started in Riyadh, the idea was simple: before your trip begins, you should know who is driving, which car is coming and what it will cost.
            </p>
            <p>
              Then our passengers started asking for more. Could we drive them to Doha? To Kuwait? To Dubai? We said yes, one route at a time, and today we cover the whole GCC and the long roads between Saudi cities.
            </p>
            <p>
              We have grown, but the way we work has not changed: one car, one driver, a price agreed first, and a real person answering your WhatsApp. If something on your trip isn&apos;t right, tell us. We read every message.
            </p>
            <div className={s.sign}>
              <div>
                <strong>Umber Fakhar</strong>
                <span> · CEO, Gulf Trip Service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Journey ── */}
      <section id="our-journey" className={`${co.sec} ${co.dark}`} aria-labelledby="about-journey">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>How we grew</p>
            <h2 id="about-journey">From one city to the whole GCC</h2>
            <p className={co.lede}>Every new route started with a traveller asking &ldquo;can you take us there?&rdquo; Here is the road so far.</p>
          </header>

          <div className={s.journey}>
            <ExpansionMap label="Map of how Gulf Trip Service grew: 1 Riyadh, 2 Riyadh to Doha, 3 Riyadh to Kuwait, 4 Riyadh to Dubai, 5 the rest of the GCC and Saudi intercity routes. The same steps are listed beside the map." />

            <ol className={s.steps}>
              {STEPS.map((st) => (
                <li key={st.no} className={s.step}>
                  <span className={s.stepNo} aria-hidden="true">{st.no}</span>
                  <div className={s.stepCard}>
                    <span className={s.stepTag}>Step {st.no} · {st.tag}</span>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                    {st.r && (
                      <ul className={s.stepFacts}>
                        <li><Route {...I} size={15} /> {st.r.distance}</li>
                        <li><Clock {...I} size={15} /> {st.r.time}</li>
                      </ul>
                    )}
                    <Link href={st.link.href} className={s.stepLink}>{st.link.label} <ArrowRight {...I} size={15} /></Link>
                  </div>
                </li>
              ))}
              <li className={`${s.step} ${s.stepNow}`}>
                <span className={s.stepNo} aria-hidden="true">5</span>
                <div className={s.stepCard}>
                  <span className={s.stepTag}>Step 5 · Today</span>
                  <h3>All over the GCC, and city to city in Saudi Arabia</h3>
                  <p>Bahrain, Qatar, the UAE and Kuwait from Riyadh, Dammam and Al Khobar, plus the long intercity roads: Riyadh, Dammam, Jeddah, Makkah, Madinah and more.</p>
                  <ul className={s.chips}>
                    {NOW_LINKS.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
                  </ul>
                </div>
              </li>
            </ol>
          </div>
          <p className={s.mapNote}>Distances and times are approximate and depend on traffic and border queues.</p>
        </div>
      </section>

      {/* ── What we do today ── */}
      <section className={co.sec} aria-labelledby="about-today">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>What we do today</p>
            <h2 id="about-today">Private cars with drivers, wherever you are going</h2>
            <p className={co.lede}>From a short airport run to a two-country road trip.</p>
          </header>
          <ul className={s.services}>
            {SERVICES.map((sv) => (
              <li key={sv.href}>
                <Link href={sv.href} className={s.service}>
                  <span className={s.serviceImg}>
                    <Image src={sv.img} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 380px" style={{ objectFit: "cover" }} />
                  </span>
                  <span className={s.serviceBody}>
                    <strong>{sv.title}</strong>
                    <small>{sv.line}</small>
                    <span className={s.go}>Learn more <ArrowRight {...I} size={14} /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── How every trip works ── */}
      <section className={`${co.sec} ${co.ivory}`} aria-labelledby="about-promise">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>How every trip works</p>
            <h2 id="about-promise">What you can count on</h2>
          </header>
          <ul className={s.promises}>
            {PROMISES.map(({ Icon, title, text }) => (
              <li key={title} className={s.promise}>
                <span className={s.promiseIco}><Icon {...I} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ReviewsSection id="about-reviews" />

      {/* ── Final ── */}
      <section className={co.final}>
        <div className="container">
          <div className={co.finalBox}>
            <h2>Where would you like to go?</h2>
            <p>Tell us your route, date and number of passengers. We&apos;ll reply on WhatsApp with the car and the price.</p>
            <div className={co.btns}>
              <Wa text={WA_TEXT} cta="closing-cta" label="Plan my trip on WhatsApp" className={co.wa} />
              <Link href="/fleet" className={co.ghostLight}><Users {...I} size={17} /> See our fleet</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
