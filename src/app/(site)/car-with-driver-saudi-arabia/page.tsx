import Image from "next/image";
import Link from "@/components/IntentLink";
import {
  Clock, CalendarCheck, CalendarDays, Plane, Route as RouteIcon, MessageCircle, BadgeCheck, MapPin, Banknote,
  Briefcase, Users, Landmark, Ticket, Camera, Building2, Languages, Receipt, CircleCheck, ChevronDown,
  ArrowRight, Info, Luggage, type LucideIcon,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import HeroSearchBar from "@/components/HeroSearchBar";
import { generatePageMetadata } from "@/lib/seo";
import { serviceSchema, faqSchema, breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { waLink } from "@/lib/contact";
import { FLEET_VEHICLES } from "@/lib/fleetVehicles";
import { routeFare } from "@/lib/distanceFare";
import s from "@/components/RouteLanding.module.css";

/*
 * /car-with-driver-saudi-arabia (Dec 2026 GSC recovery brief, Phase 4A).
 *
 * The transactional owner of the "rent a car with driver" cluster. Roles:
 *  · this page: hire a car with driver (hourly, daily, multi-day, intercity);
 *  · /private-taxi: "private taxi" searches;
 *  · /guides/rent-a-car-vs-private-driver: the informational comparison,
 *    which links here.
 *
 * Facts only from the site's own data: hourly options from the booking form
 * (searchBarConfig), waiting times and payment terms from the FAQs, seats
 * and bags from FLEET_VEHICLES. No hourly or daily price is published, so
 * every price reads "Get a quote" and the schema carries no Offer.
 *
 * Intercity starting fares (Dec 2026 GSC review, "rent a car with driver"
 * cluster): read with routeFare() from each route page's own price data,
 * so this table can never quote a different number. Routes without a
 * confirmed fare are left out.
 * Server component; the only client JavaScript is the booking form.
 */

const PATH = "/car-with-driver-saudi-arabia";
const TITLE = "Rent a Car with Driver in Saudi Arabia | Hourly & Daily";
const DESCRIPTION = "Rent a car with driver in Saudi Arabia by the hour, day or trip: sedan, SUV or van, English or Arabic speaking driver, fuel included. Book on WhatsApp.";

export const metadata = generatePageMetadata({
  title: TITLE,
  brandSuffix: false,
  description: DESCRIPTION,
  path: PATH,
  ogImage: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp",
  ogImageAlt: "Chauffeur loading a guest's suitcase into an SUV in Saudi Arabia",
  keywords: ["rent a car with driver Saudi Arabia", "car with driver", "car rental with driver", "chauffeur service Saudi Arabia", "hourly car with driver"],
});

const WA_GENERIC = "Hi, I'd like to rent a car with driver in Saudi Arabia.";

function Icon({ icon: Svg, size = 20, chip }: { icon: LucideIcon; size?: number; chip?: boolean }) {
  return (
    <span className={chip ? s.chip : s.icon} aria-hidden="true">
      <Svg size={size} strokeWidth={2} aria-hidden="true" focusable="false" />
    </span>
  );
}

function Head({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: React.ReactNode }) {
  return (
    <div className={`${s.head} ${s.headCenter}`}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 className={s.title}>{title}</h2>
      {intro && <p className={`${s.sub} ${s.inlineLink}`}>{intro}</p>}
    </div>
  );
}

function WhatsApp({ message, cta, label, className = "" }: { message: string; cta: string; label: React.ReactNode; className?: string }) {
  return (
    <a href={waLink(message)} className={`btn btn-whatsapp ${className}`} target="_blank" rel="noopener noreferrer" data-wa-cta={cta}>
      <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={16} /></span> {label}
    </a>
  );
}

const STEPS: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: MessageCircle, title: "Tell us the plan", body: "On WhatsApp or the form: city, date, start time, and the hours or the stops." },
  { icon: BadgeCheck, title: "Get a fixed price", body: "We confirm the car and the price before you book. Nothing is paid in advance." },
  { icon: MapPin, title: "Meet your driver", body: "At your door, your hotel lobby or the airport arrivals hall, at the agreed time." },
  { icon: Banknote, title: "Ride, then pay", body: "Cash to the driver after drop-off, a bank transfer after pickup, or a card or payment link." },
];

const HIRE_OPTIONS: { icon: LucideIcon; title: string; body: string; includes: string[]; message: string }[] = [
  {
    icon: Clock, title: "By the hour", body: "Meetings, shopping, clinic visits or an evening out. Booked from 2 hours.",
    includes: ["Car, driver and fuel", "The driver waits between stops", "Choose 2, 4, 6, 8 or 12 hours"],
    message: "Hi, I'd like a car with driver by the hour.",
  },
  {
    icon: CalendarCheck, title: "Half day or full day", body: "One car and driver on call for the day: sightseeing, a day of meetings, a family day out.",
    includes: ["Your own order of stops", "Change plans as you go", "Sedan, SUV or van"],
    message: "Hi, I'd like a car with driver for a full day.",
  },
  {
    icon: CalendarDays, title: "Several days", body: "Business trips, family holidays and event weeks, with the same driver where we can.",
    includes: ["One booking for the whole trip", "Same driver on request", "Invoice issued"],
    message: "Hi, I'd like a car with driver for several days.",
  },
  {
    icon: Plane, title: "Airport plus city", body: "Met at arrivals, then straight on to meetings, the hotel or the Haram.",
    includes: ["Flight tracking", "60 minutes' free waiting after landing", "Help with luggage"],
    message: "Hi, I'd like a car with driver from the airport.",
  },
  {
    icon: RouteIcon, title: "City to city", body: "Door to door by road: Riyadh to Dammam, Jeddah to Makkah and Madinah, or across a border.",
    includes: ["One car the whole way", "Rest stops when you want them", "Bahrain, Qatar, UAE and Kuwait too"],
    message: "Hi, I'd like a car with driver between cities.",
  },
];

/** Cards from the fleet list, so seats and bags match the Fleet page. */
const VEHICLE_CARDS = [
  { slug: "toyota-camry", label: "Sedan", photo: "toyota-camry" },
  { slug: "toyota-land-cruiser-prado", label: "SUV", photo: "toyota-land-cruiser-prado" },
  { slug: "gmc-yukon", label: "Large SUV", photo: "gmc-yukon" },
  { slug: "toyota-hiace", label: "Van", photo: "toyota-hiace" },
].map((c) => {
  const v = FLEET_VEHICLES.find((x) => x.slug === c.slug);
  if (!v) throw new Error(`car-with-driver: no fleet vehicle ${c.slug}`);
  return { ...c, name: v.name, passengers: v.passengers, luggage: v.luggage, bestFor: v.bestFor };
});

const CITIES: { name: string; blurb: string; href: string; anchor: string }[] = [
  { name: "Riyadh", blurb: "KAFD, Olaya and the Diplomatic Quarter, Riyadh Season venues and King Khalid Airport.", href: "/services/riyadh", anchor: "Chauffeur service in Riyadh" },
  { name: "Jeddah", blurb: "The Corniche, Al Balad, business districts and King Abdulaziz Airport.", href: "/services/jeddah", anchor: "Car and driver in Jeddah" },
  { name: "Makkah", blurb: "Hotels near the Haram, Ziyarat stops and the road to Jeddah Airport.", href: "/services/makkah", anchor: "Driver in Makkah" },
  { name: "Madinah", blurb: "Hotels near Masjid an-Nabawi, Quba, Uhud and Madinah Airport.", href: "/services/madinah", anchor: "Driver in Madinah" },
  { name: "Dammam & Al Khobar", blurb: "Offices, compounds, Dhahran and the King Fahd Causeway to Bahrain.", href: "/services/dammam", anchor: "Car with driver in Dammam" },
  { name: "Taif", blurb: "Mountain roads, rose farms and summer days out from Makkah or Jeddah.", href: "/services/taif", anchor: "Driver in Taif" },
  { name: "AlUla", blurb: "Hegra, the old town and the canyon viewpoints, with a driver who waits.", href: "/services/alula", anchor: "Car with driver in AlUla" },
];

const COMPARE: { row: string; driver: string; selfDrive: string }[] = [
  { row: "Driving licence", driver: "Not needed", selfDrive: "Needed, valid in Saudi Arabia" },
  { row: "Fuel", driver: "Included", selfDrive: "You fill up and pay" },
  { row: "Navigation and parking", driver: "The driver's job", selfDrive: "Yours, in unfamiliar traffic" },
  { row: "Arriving after a flight", driver: "Met at arrivals", selfDrive: "Rental desk, then drive" },
  { row: "Work or rest on the way", driver: "Yes", selfDrive: "No" },
  { row: "Best for", driver: "Business days, families, Umrah, intercity trips", selfDrive: "A week exploring on your own" },
];

const AUDIENCES: { icon: LucideIcon; tag: string; title: string; body: string; href: string }[] = [
  { icon: Briefcase, tag: "Business", title: "Meetings and site visits", body: "One driver for the whole day of meetings, with an invoice for your company.", href: "/corporate-transportation-services" },
  { icon: Users, tag: "Families", title: "Room for everyone", body: "SUVs and vans sized to your group and bags, child seats on request.", href: "/fleet" },
  { icon: Landmark, tag: "Umrah", title: "Umrah and Ziyarat", body: "Airport to hotel, Makkah to Madinah, and the Ziyarat sites at your pace.", href: "/umrah-taxi-services" },
  { icon: Ticket, tag: "Events", title: "Events and Riyadh Season", body: "Drop-off at the gate and a pickup when you are ready to leave.", href: "/blog/upcoming-events-in-saudi-arabia" },
  { icon: Camera, tag: "Tourists", title: "Sightseeing days", body: "Old Jeddah, Diriyah or AlUla without renting a car or waiting for rides.", href: "/jeddah-city-tour-services-in-saudi-arabia" },
];

/** One-line answers; between them they cover the cluster's searches. */
/** Intercity trips by car with driver, with the route page's own "from" fare. */
const INTERCITY = [
  { slug: "dammam-to-bahrain-taxi-service", label: "Dammam to Bahrain" },
  { slug: "riyadh-to-bahrain-taxi-service", label: "Riyadh to Bahrain" },
  { slug: "riyadh-to-qatar-taxi-service", label: "Riyadh to Doha" },
  { slug: "riyadh-to-kuwait-taxi-service", label: "Riyadh to Kuwait" },
  { slug: "riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai" },
  { slug: "doha-to-dubai-taxi-service", label: "Doha to Dubai" },
].flatMap((r) => {
  const fare = routeFare(r.slug);
  return fare ? [{ ...r, fare: fare.en }] : [];
});

const FAQS: { q: string; a: React.ReactNode; plain: string }[] = [
  { q: "Can I rent a car with driver in Saudi Arabia?", plain: "Yes. Your own car and driver by the hour, the day, several days or one journey, with fuel included.", a: "Yes. Your own car and driver by the hour, the day, several days or one journey, with fuel included." },
  { q: "What does rent a car with driver mean in Saudi Arabia?", plain: "A private car that comes with its own professional driver, booked by the hour, the day or the trip; you never drive it yourself.", a: "A private car that comes with its own professional driver, booked by the hour, the day or the trip; you never drive it yourself." },
  { q: "How is car rental with driver different from self-drive?", plain: "You need no licence, and fuel, navigation and parking are the driver's job; you only choose the stops.", a: "You need no licence, and fuel, navigation and parking are the driver's job; you only choose the stops." },
  { q: "How much is a car with driver per hour?", plain: "It depends on the car, the city and the hours. Send your plan on WhatsApp and we confirm a fixed price before you book.", a: "It depends on the car, the city and the hours. Send your plan on WhatsApp and we confirm a fixed price before you book." },
  { q: "What is the minimum booking for hourly hire?", plain: "Hourly hire starts at 2 hours; 4, 6, 8 and 12 hours and full days are also available.", a: "Hourly hire starts at 2 hours; 4, 6, 8 and 12 hours and full days are also available." },
  { q: "Is waiting time included?", plain: "On hourly and daily hire the driver waits between your stops. On one-way transfers waiting is free for 60 minutes after landing at the airport and 15 minutes elsewhere.", a: "On hourly and daily hire the driver waits between your stops. On one-way transfers waiting is free for 60 minutes after landing at the airport and 15 minutes elsewhere." },
  { q: "Can the driver meet me at the airport?", plain: "Yes, at arrivals, with your flight tracked. See airport transfers for each airport.", a: <>Yes, at arrivals, with your flight tracked. See <Link href="/airport-transfers">airport transfers</Link> for each airport.</> },
  { q: "Can I hire a car with driver for an intercity trip?", plain: "Yes, door to door between Saudi cities, and across the borders to Bahrain, Qatar, the UAE and Kuwait.", a: <>Yes, door to door between Saudi cities, and across the borders to <Link href="/border-crossing">Bahrain, Qatar, the UAE and Kuwait</Link>.</> },
  { q: "Do the drivers speak English?", plain: "Yes. We have English and Arabic speaking drivers; tell us your language when you book.", a: "Yes. We have English and Arabic speaking drivers; tell us your language when you book." },
  { q: "Can I keep the same driver for several days?", plain: "Yes, subject to availability. Ask for it when you book.", a: "Yes, subject to availability. Ask for it when you book." },
  { q: "How do I pay?", plain: "Cash to your driver after drop-off, bank transfer after pickup, or card or payment link (+15% card / payment link fee). No advance payment, and an invoice is issued.", a: "Cash to your driver after drop-off, bank transfer after pickup, or card or payment link (+15% card / payment link fee). No advance payment, and an invoice is issued." },
  { q: "Are child seats available?", plain: "Yes, on request when you book.", a: "Yes, on request when you book." },
  { q: "How do I book a car with driver for rent?", plain: "Send the city, date, hours and passengers on WhatsApp or use the booking form; we confirm a fixed price before you book.", a: <>Send the city, date, hours and passengers on WhatsApp or use the <a href="#booking">booking form</a>; we confirm a fixed price before you book.</> },
];

const RELATED_ROUTES = [
  { href: "/riyadh-to-dammam-guide", from: "Riyadh", to: "Dammam", tag: "Intercity" },
  { href: "/jeddah-to-makkah-taxi-service", from: "Jeddah", to: "Makkah", tag: "Intercity" },
  { href: "/makkah-to-madinah-taxi-service", from: "Makkah", to: "Madinah", tag: "Intercity" },
  { href: "/riyadh-to-bahrain-taxi-service", from: "Riyadh", to: "Bahrain", tag: "Cross-border" },
  { href: "/riyadh-to-qatar-taxi-service", from: "Riyadh", to: "Doha", tag: "Cross-border" },
  { href: "/riyadh-to-dubai-taxi-service", from: "Riyadh", to: "Dubai", tag: "Cross-border" },
];

const RELATED_GUIDES = [
  { href: "/guides/rent-a-car-vs-private-driver", label: "Rent a car, taxi or driver? Compared" },
  { href: "/guides/long-distance-private-transfers", label: "Long-distance private transfers" },
  { href: "/guides/business-travel", label: "Business travel in Saudi Arabia" },
  { href: "/blog/getting-around-riyadh", label: "Getting around Riyadh" },
];

export default function CarWithDriverPage() {
  const schemas = [
    serviceSchema({
      name: "Car with Driver in Saudi Arabia",
      description: DESCRIPTION,
      url: PATH,
      areaServed: ["Riyadh", "Jeddah", "Makkah", "Madinah", "Dammam", "Al Khobar", "Taif", "AlUla"],
      image: "/images/private-chauffeur-luggage-assistance-saudi-arabia.webp",
    }),
    faqSchema(FAQS.map((f) => ({ question: f.q, answer: f.plain }))),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/our-services" },
      { name: "Car with Driver", path: PATH },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <main data-page-template="car-with-driver" className={s.page}>
        {/* 1. Hero, then the booking form on the Hourly Drive tab. */}
        <section className={s.hero}>
          <div className="container">
            <nav aria-label="Breadcrumb" className={`breadcrumb ${s.breadcrumb}`}>
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/our-services">Services</Link></li>
                <li aria-current="page">Car with Driver</li>
              </ol>
            </nav>
            <div className={s.heroGrid}>
              <div>
                <span className={s.heroEyebrow}>Hourly, daily or per trip</span>
                <h1 className={s.heroTitle}>Rent a Car with Driver in Saudi Arabia</h1>
                <p className={s.heroLead}>
                  Your own car and professional driver for as long as you need them: a car with driver for rent by the hour,
                  the day or the trip. No licence, deposit or fuel to sort out, and no parking to find: in Riyadh, Jeddah,
                  Makkah, Madinah, Dammam and between cities.
                </p>
                <ul className={s.heroChips}>
                  <li className={s.heroChip}><Icon icon={Clock} size={16} /> 24/7</li>
                  <li className={s.heroChip}><Icon icon={Languages} size={16} /> English & Arabic drivers</li>
                  <li className={s.heroChip}><Icon icon={CircleCheck} size={16} /> Fuel included</li>
                  <li className={s.heroChip}><Icon icon={Banknote} size={16} /> Pay after the ride</li>
                  <li className={s.heroChip}><Icon icon={Receipt} size={16} /> Invoice issued</li>
                </ul>
                <div className={s.priceRow}>
                  <span className={s.priceBadge}>Fixed price before you book</span>
                  <span className={s.priceNote}>Sedan, SUV or van · from 2 hours · any city</span>
                </div>
                <div className={s.ctaRow}>
                  <WhatsApp message={WA_GENERIC} cta="hero" label="Book on WhatsApp" className="btn-lg" />
                  <a href="#booking" className={`btn btn-lg ${s.btnOnDark}`}>Book online</a>
                </div>
              </div>
              <figure className={s.heroFigure}>
                <Image
                  src="/images/private-chauffeur-luggage-assistance-saudi-arabia.webp"
                  alt="Chauffeur loading a guest's suitcase into an SUV outside a hotel in Saudi Arabia"
                  width={1600}
                  height={900}
                  priority
                  sizes="(max-width: 960px) calc(100vw - 32px), 560px"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* As on the homepage hero: HeroSearchBar's tab strip is styled for
            navy and its trust row for a light surface, so the navy band
            stops partway down the white card (top padding + 50px tabs +
            ~60px into the card). */}
        <section
          id="booking"
          className={s.formSection}
          style={{ background: "linear-gradient(var(--navy) 0 calc(var(--space-10) + 110px), var(--rl-surface) 0)" }}
        >
          <div className="container">
            <h2 className="sr-only">Book a car with driver</h2>
            <HeroSearchBar defaultMode="hourly" />
          </div>
        </section>

        {/* 2. How it works */}
        <section className={`section ${s.tint}`}>
          <div className="container">
            <Head eyebrow="How it works" title="How Hiring a Car with Driver Works" />
            <ol className={s.steps}>
              {STEPS.map((st, i) => (
                <li key={st.title} className={s.step}>
                  <span className={s.stepNumber} aria-hidden="true">{i + 1}</span>
                  <Icon icon={st.icon} chip />
                  <h3>{st.title}</h3>
                  <p>{st.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Hire options */}
        <section className={`section ${s.surface}`}>
          <div className="container">
            <Head
              eyebrow="Hire options"
              title="Car with Driver by the Hour, Day or Trip"
              intro="Every option is a private car with its own driver. Prices depend on the car, the city and the time, so each one is quoted before you book."
            />
            <div className={s.methodGrid}>
              {HIRE_OPTIONS.map((o) => (
                <div key={o.title} className={s.method}>
                  <Icon icon={o.icon} chip />
                  <h3>{o.title}</h3>
                  <p>{o.body}</p>
                  <ul className={s.checkList}>
                    {o.includes.map((x) => (
                      <li key={x}><span className={s.icon} aria-hidden="true"><CircleCheck size={18} aria-hidden="true" /></span> {x}</li>
                    ))}
                  </ul>
                  <WhatsApp message={o.message} cta="hire-option" label={<>Get a quote<span className="sr-only">: {o.title}</span></>} className="btn-sm" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Vehicles */}
        <section className={`section ${s.tint}`}>
          <div className="container">
            <Head eyebrow="Vehicles" title="Choose Your Car" intro={<>Seats and bags as on our <Link href="/fleet">fleet page</Link>. Need more room? Ask for a larger van.</>} />
            <div className={s.carGrid}>
              {VEHICLE_CARDS.map((v) => (
                <article key={v.slug} className={s.car}>
                  <div className={s.carMedia}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/routes/riyadh-to-bahrain/${v.photo}-riyadh-to-bahrain.webp`}
                      srcSet={`/images/routes/riyadh-to-bahrain/${v.photo}-riyadh-to-bahrain-400.webp 400w, /images/routes/riyadh-to-bahrain/${v.photo}-riyadh-to-bahrain.webp 800w`}
                      sizes="(max-width: 640px) 140px, (max-width: 1024px) 50vw, 300px"
                      width={800}
                      height={640}
                      alt={`${v.name}, ${v.label.toLowerCase()} with driver`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className={s.carBadge}>{v.label}</span>
                  </div>
                  <div className={s.carBody}>
                    <h3 className={s.carName}>{v.name}</h3>
                    <ul className={s.carSpecs}>
                      <li><Icon icon={Users} size={16} /> Up to {v.passengers} passengers</li>
                      <li><Icon icon={Luggage} size={16} /> {v.luggage ? `${v.luggage} bags` : "Bags: ask us"}</li>
                    </ul>
                    <p className={s.carPrice}><strong>Get a quote</strong></p>
                    <WhatsApp message={`Hi, I'd like to rent a ${v.name} with driver.`} cta="vehicle-card" label={<>Ask for this car<span className="sr-only">: {v.name}</span></>} className={s.carCta} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Cities */}
        <section className={`section ${s.surface}`}>
          <div className="container">
            <Head eyebrow="Where" title="Cities We Cover with a Car and Driver" intro="Pickups at any address, hotel or airport in these cities, and on the roads between them." />
            <ul className={s.cityGrid}>
              {CITIES.map((c) => (
                <li key={c.name} className={s.cityCard}>
                  <Icon icon={Building2} chip />
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <Link href={c.href} className={s.guideLink}>
                    {c.anchor} <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            {INTERCITY.length > 0 && (
              <div style={{ marginTop: "var(--space-12)" }}>
                <Head
                  eyebrow="Intercity"
                  title="Intercity Car with Driver: Starting Fares"
                  intro="Per car, not per person, one way: the same starting fares as on each route page. Other routes, and hourly or daily hire, are quoted on WhatsApp."
                />
                <div className={s.tableWrap}>
                  <table className={s.dataTable}>
                    <thead>
                      <tr><th scope="col">Route</th><th scope="col">Starting from</th><th scope="col">Route page</th></tr>
                    </thead>
                    <tbody>
                      {INTERCITY.map((r) => (
                        <tr key={r.slug}>
                          <th scope="row">{r.label}</th>
                          <td><strong className={s.em}>{r.fare}</strong></td>
                          <td><Link className={s.tableLink} href={`/${r.slug}`}>{r.label} taxi<span className="sr-only">: prices and booking</span></Link></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 6. Car with driver vs self-drive */}
        <section className={`section ${s.tint}`}>
          <div className="container">
            <Head eyebrow="Compare" title="Car with Driver or Self-Drive Rental?" />
            <div className={s.tableWrap}>
              <table className={s.dataTable}>
                <thead>
                  <tr><th scope="col"></th><th scope="col">Car with driver</th><th scope="col">Self-drive rental</th></tr>
                </thead>
                <tbody>
                  {COMPARE.map((r) => (
                    <tr key={r.row}>
                      <th scope="row">{r.row}</th>
                      <td><strong className={s.em}>{r.driver}</strong></td>
                      <td>{r.selfDrive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`${s.sectionNote} ${s.inlineLink}`}>
              Taxis and ride-hailing too: see <Link href="/guides/rent-a-car-vs-private-driver">rent a car, taxi or private driver compared</Link>, trip by trip.
            </p>
          </div>
        </section>

        {/* 7. Who it suits */}
        <section className={`section ${s.surface}`}>
          <div className="container">
            <Head eyebrow="Who books it" title="Who Hires a Car with Driver" />
            <ul className={s.ideaGrid}>
              {AUDIENCES.map((a) => (
                <li key={a.title}>
                  <Link href={a.href} className={`${s.idea} ${s.ideaLink}`}>
                    <Icon icon={a.icon} chip />
                    <span className={s.ideaTag}>{a.tag}</span>
                    <h3>{a.title}</h3>
                    <p>{a.body}</p>
                    <span className={s.viewLink}>Read more <ArrowRight size={14} aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Payment, hours, languages */}
        <section className={`section ${s.tint}`}>
          <div className="container">
            <Head eyebrow="Good to know" title="Payment, Invoices and Drivers" />
            <div className={s.methodGrid}>
              <div className={s.method}>
                <Icon icon={Banknote} chip />
                <h3>Pay after the ride</h3>
                <p>Cash to your driver after drop-off, a bank transfer after pickup, or a card or payment link (+15% card / payment link fee). No advance payment.</p>
              </div>
              <div className={s.method}>
                <Icon icon={Receipt} chip />
                <h3>Invoice issued</h3>
                <p>An invoice for every booking, so business trips are easy to claim.</p>
              </div>
              <div className={s.method}>
                <Icon icon={Clock} chip />
                <h3>24/7, any day</h3>
                <p>Early flights, late meetings and Friday trips. Book ahead for Ramadan, Hajj and event weeks.</p>
              </div>
              <div className={s.method}>
                <Icon icon={Languages} chip />
                <h3>English & Arabic drivers</h3>
                <p>Licensed drivers who know the cities. Tell us the language you prefer when you book.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className={`section ${s.surface}`}>
          <div className="container">
            <Head eyebrow="FAQ" title="Car with Driver: Your Questions Answered" />
            <div className={s.faqList}>
              {FAQS.map((f, i) => (
                <details key={f.q} className={s.faq} open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className={`${s.icon} ${s.faqChevron}`} aria-hidden="true"><ChevronDown size={18} aria-hidden="true" /></span>
                  </summary>
                  <p className={s.inlineLink}>{f.a}</p>
                </details>
              ))}
            </div>
            <p className={s.callout} role="note">
              <span className={s.icon} aria-hidden="true"><Info size={20} aria-hidden="true" /></span>
              Only need one ride, not a driver on call? A <Link href="/private-taxi">private taxi</Link> from door to door may be all you need.
            </p>
          </div>
        </section>

        {/* 10. Related routes and guides, then the closing CTA. */}
        <section className={`section ${s.tint}`}>
          <div className="container">
            <Head eyebrow="More" title="Popular Trips with a Driver" />
            <div className={s.routeGrid}>
              {RELATED_ROUTES.map((r) => (
                <Link key={r.href} href={r.href} className={s.routeCard}>
                  <span className={s.routeTag}>{r.tag}</span>
                  <h3 className={s.routeName}>
                    {r.from} <ArrowRight size={16} aria-hidden="true" className={s.routeArrow} /><span className="sr-only">to</span> {r.to}
                  </h3>
                  <span className={s.viewLink}>View route <ArrowRight size={14} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
            <div className={s.servicesRow}>
              <h3>Guides</h3>
              {RELATED_GUIDES.map((g) => <Link key={g.href} href={g.href} className="btn btn-outline-gold btn-sm">{g.label}</Link>)}
            </div>
          </div>
        </section>

        <section className={s.finalCta}>
          <div className="container">
            <div className={s.finalInner}>
              <span className={s.heroEyebrow}>Car with driver</span>
              <h2 className={s.finalTitle}>Book Your Car with Driver</h2>
              <p className={s.finalBody}>Send the city, the date and the hours or stops. We reply with the car and a fixed price.</p>
              <div className={`${s.ctaRow} ${s.finalButtons}`}>
                <WhatsApp message={WA_GENERIC} cta="final-cta" label="Book on WhatsApp" className="btn-lg" />
                <a href="#booking" className={`btn btn-lg ${s.btnOnDark}`}>Book online</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
