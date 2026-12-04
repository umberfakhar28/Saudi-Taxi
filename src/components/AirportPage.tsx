import Link from "@/components/IntentLink";
import TravelGuidesBlock from "@/components/TravelGuidesBlock";
import Image from "next/image";
import { serviceSchema, faqSchema, breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { waLink } from "@/lib/contact";
import { AIRPORTS, AIRPORT_ROUTES, type AirportPageInfo } from "@/lib/airportRoutesData";
import { AIRPORT_FAQS } from "@/lib/airportFaqs";
import { AIRPORT_WAIT_TIMES } from "@/lib/airportTransferConfig";
import { FLEET_TIERS } from "@/lib/fleetConfig";
import { allCities } from "@/lib/cityData3";
import AirportFaqAccordion from "@/components/AirportFaqAccordion";
import QuickBookForm from "@/components/QuickBookForm";
import { getDestination } from "@/lib/destinationData";
import { hotelsForCity } from "@/lib/hotelData";
import {
  PlaneIcon, ChevronRightIcon, WhatsAppIcon, CheckCircleIcon, PackageIcon,
  TimerIcon, ClockIcon, MapPinIcon, HotelIcon, BriefcaseIcon, MoonIcon, CompassIcon,
} from "@/components/Icons";
import { renderInline } from "@/components/RoutePage";
import styles from "./AirportPage.module.css";

/** Use-case chips computed from data already on every airport (routes,
 * relatedServices, religiousTravel/businessInfo presence) rather than
 * hand-written near-duplicate lists. */
function useCasesFor(data: AirportPageInfo, routeCount: number): string[] {
  const cases: string[] = ["Hotel & door-to-door transfers", "Family & group travel"];
  if (routeCount > 0) cases.push("City & intercity transfers");
  if (data.businessInfo) cases.push("Business & corporate travel");
  if (data.religiousTravel) cases.push("Umrah & religious travel");
  return cases;
}

/** Related /services/[slug] city pages for this airport — the airport's own
 * city plus its real, existing nearby-city relationships, never a guessed
 * slug (matched against the live CityData list by city name). */
/**
 * `relatedLinks` was previously rendered only by /airport-transfers, never by
 * the individual airport pages this template drives — so curated per-airport
 * cross-links sat unused in airportRoutesData.ts on all nine of them.
 *
 * Rendering them raw would duplicate links the page already shows elsewhere
 * (Related Services, Related Cities, the Tour block, the terminal-guide link
 * in the intro) and, on several airports, link the page to itself: every
 * entry lists its own `pageHref` among its relatedLinks. This filters all of
 * that out, so what's left is genuinely additional.
 *
 * Returns [] when there is nothing new to show, and the caller renders
 * nothing — the field is optional in practice even though the type requires
 * it, and an airport whose relatedLinks are wholly covered elsewhere simply
 * gets no extra block.
 */
function extraRelatedLinks(data: AirportPageInfo): { href: string; label: string }[] {
  const alreadyShown = new Set<string>([
    data.pageHref,
    ...data.relatedServices.map((s) => s.href),
    ...relatedCitiesFor(data).map((c) => `/services/${c.slug}`),
    ...(data.tourLinks ?? []).map((l) => l.href),
    ...(data.guidePageHref ? [data.guidePageHref] : []),
  ]);
  const seen = new Set<string>();
  return (data.relatedLinks ?? []).filter((l) => {
    if (alreadyShown.has(l.href) || seen.has(l.href)) return false;
    seen.add(l.href);
    return true;
  });
}

function relatedCitiesFor(data: AirportPageInfo): { slug: string; city: string }[] {
  const ownCity = allCities.find((c) => c.city.toLowerCase() === data.city.toLowerCase());
  if (!ownCity) return [];
  const cities = [{ slug: ownCity.slug, city: ownCity.city }];
  for (const n of ownCity.nearbyCities) {
    if (!cities.some((c) => c.slug === n.slug)) cities.push({ slug: n.slug, city: n.city });
  }
  return cities;
}

/**
 * Shared template for every airport page (Airport Page Spec addendum to
 * Execution Brief v3 §W2). One template, all six current + seven future
 * (W7) airport pages render through it — see docs/page-inventory.md D1/D4
 * on why this isn't a one-off Jeddah component.
 *
 * Section order is fixed (spec: "never reordered per page"); §7 collapses
 * to a single pickup-point block when `data.terminals` is empty, controlled
 * by that data flag rather than a second component.
 */
export default function AirportPage({ data }: { data: AirportPageInfo }) {
  const routes = AIRPORT_ROUTES.filter((r) => r.airportCode === data.code);
  // Data-driven — automatically picks up any hotel added for this airport's
  // city later (Phase 19 internal-linking pass), no per-airport hardcoding.
  const airportCityMatch = allCities.find((c) => c.city.toLowerCase() === data.city.toLowerCase());
  const airportCityHotels = airportCityMatch ? hotelsForCity(airportCityMatch.slug) : [];
  const otherAirports = AIRPORTS.filter((a) => a.code !== data.code);
  const relatedDestinations = (data.relatedDestinationSlugs ?? [])
    .map((slug) => getDestination(slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const specificFaqs = AIRPORT_FAQS.filter((f) => f.airports?.includes(data.code));
  const genericFaqs = AIRPORT_FAQS.filter((f) => !f.airports);
  // 8 rather than 7 so an airport with several tagged questions of its own
  // (Jeddah, Riyadh) still shows a useful spread of the generic ones too,
  // instead of airport-specific entries pushing them all out.
  // Generic questions only fill up to six, with at least two, so an
  // airport with its own questions is not padded with the same answers
  // every other airport page shows (GSC Part 2, duplicate-content pass).
  const faqs = [...specificFaqs, ...genericFaqs.slice(0, Math.max(2, 6 - specificFaqs.length))];
  const hiddenRoutes = new Set((data.localDistances ?? []).map((l) => l.replaces).filter(Boolean));
  const intercity = routes.filter((r) => !hiddenRoutes.has(r.id));

  const whatsappHref = waLink(`Hi, I'd like to book a ${data.name} (${data.code}) transfer.`);

  const schemas = [
    serviceSchema({
      name: `${data.name} (${data.code}) Taxi & Private Transfer`,
      description: `Private taxi and meet-and-greet transfer service from ${data.fullName} (${data.code}) to ${data.city} and beyond.`,
      url: data.pageHref,
      areaServed: [data.city, ...routes.map((r) => r.to.replace(/\s*Hotels?$/, ""))],
    }),
    faqSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Airport Transfers", path: "/airport-transfers" },
      { name: data.name, path: data.pageHref },
    ]),
  ];

  return (
    <main data-page-template="airport">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

      {/* §1 — Hero */}
      <section style={{ position: "relative", padding: "9rem 0 5rem", overflow: "hidden", color: "var(--white)", textAlign: "center" }}>
        <Image
          src={data.heroImage}
          alt={`${data.fullName} arrivals — meet-and-greet pickup point`}
          fill
          style={{ objectFit: "cover", zIndex: 0 }}
          sizes="100vw"
          priority
        />
        {/* Flat navy scrim, no gradient — the brief's prescribed image-scrim value. */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(8, 24, 39, 0.72)", zIndex: 1 }} />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="badge" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid var(--line-dark)", color: "var(--on-dark)" }}>
            {data.city.toUpperCase()} AIRPORT TRANSFERS
          </span>
          {/* "Airport Transfer" leads the H1 deliberately: Search Console
              shows transfer-phrased queries consistently outranking taxi-
              phrased ones for the same page (Jeddah pos ~65 vs ~85, Madinah
              pos ~64), and the H1 previously omitted the word entirely.
              "Private Taxi" and "Chauffeur Service" are both retained. */}
          <h1 style={{ color: "var(--on-dark)", marginTop: "var(--space-4)" }}>
            Airport Transfer, Private Taxi &amp; Chauffeur Service
            <br />
            <span style={{ color: "var(--brass-bright)" }}>from {data.name} ({data.code})</span>
          </h1>
          <p style={{ color: "var(--on-dark)", maxWidth: 620, margin: "var(--space-4) auto 0", fontSize: "var(--text-lg)" }}>
            <strong style={{ color: "var(--on-dark)" }}>{data.fullName}</strong> meet-and-greet pickup{" "}
            {data.terminals && data.terminals.length > 1 ? <><strong style={{ color: "var(--on-dark)" }}>at every terminal</strong>, with{" "}</> : ""}
            <strong style={{ color: "var(--on-dark)" }}>24/7 availability</strong> and real-time flight tracking for delays.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap", marginTop: "var(--space-8)" }}>
            <a data-wa-cta="hero" href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
              <WhatsAppIcon size={18} /> Book via WhatsApp <ChevronRightIcon size={16} />
            </a>
            <Link href={`/book-online?from=${encodeURIComponent(data.name)}&service=airport-transfer`} className="btn btn-outline btn-lg">
              Book Now
            </Link>
          </div>
          <div className="breadcrumb" style={{ color: "var(--on-dark-muted)", marginTop: "var(--space-6)" }}>
            <Link href="/" style={{ color: "var(--on-dark-muted)" }}>Home</Link>{" "}
            <ChevronRightIcon size={12} style={{ display: "inline", verticalAlign: "middle" }} />{" "}
            <Link href="/airport-transfers" style={{ color: "var(--on-dark-muted)" }}>Airport Transfers</Link>{" "}
            <ChevronRightIcon size={12} style={{ display: "inline", verticalAlign: "middle" }} />{" "}
            <span>{data.name}</span>
          </div>
        </div>
      </section>

      {/* Quick Facts strip — verified data only, nothing invented. */}
      <section className={styles.quickFacts}>
        <div className="container">
          <div className={styles.factRow}>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>Airport</span>
              <span className={styles.factValue}>{data.fullName}</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>IATA Code</span>
              <span className={styles.factValue}>{data.code}</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>Location</span>
              <span className={styles.factValue}>{data.distanceFromCity}</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>Terminals</span>
              <span className={styles.factValue}>{data.terminals && data.terminals.length > 1 ? data.terminals.length : "Single arrivals hall"}</span>
            </div>
            <div className={styles.factItem}>
              <span className={styles.factLabel}>Transfer Types</span>
              <span className={styles.factValue}>Private, door-to-door</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick booking form — pickup pre-filled with this airport, still
          editable (booking-flow revision brief §2/§3). */}
      <section className="section-lg">
        <div className="container">
          <QuickBookForm
            defaultFrom={data.name}
            service="airport-transfer"
            heading={`Book Your ${data.name} Transfer`}
            subheading="Pickup is already set to this airport — just add where you're headed."
          />
        </div>
      </section>

      {/* §3 — Arrivals */}
      <section className="section-lg" style={{ background: "var(--bg-subtle)" }}>
        <div className="container" style={{ maxWidth: 760, margin: "0 auto" }}>
          <h2 className="section-title">Arrivals at {data.fullName}</h2>
          {data.arrivalGuide ? (
            data.arrivalGuide.map((para, i) => (
              <p key={i} style={{ lineHeight: 1.8, color: "var(--text-body)" }}>{para}</p>
            ))
          ) : (<>
          <p style={{ lineHeight: 1.8, color: "var(--text-body)" }}>
            {data.fullName} sits {data.distanceFromCity}
            {data.annualPassengers ? `, handling ${data.annualPassengers}` : ""}
            {data.terminals && data.terminals.length > 1
              ? ` across ${data.terminals.length} separate terminals. Each terminal has its own meeting point and procedure — arriving at the wrong one and not knowing where your driver is waiting is one of the most common first-day frustrations for travelers here, which is why we brief every driver on the terminal you land at rather than a generic "arrivals hall."`
              : "."}
          </p>
          <p style={{ lineHeight: 1.8, color: "var(--text-body)" }}>
            {data.intro} See our <Link href="/airport-transfer-for-umrah" style={{ color: "var(--accent)", fontWeight: 600 }}>airport transfer for Umrah</Link> page for pilgrim-specific pickup details{data.guidePageHref && (
              <>, or our <Link href={data.guidePageHref} style={{ color: "var(--accent)", fontWeight: 600 }}>{data.fullName} guide</Link> for terminal maps and facilities</>
            )}.
          </p>
          </>)}
          {data.arrivalGuide && data.guidePageHref && (
            <p style={{ lineHeight: 1.8, color: "var(--text-body)" }}>
              Terminal maps and facilities: <Link href={data.guidePageHref} style={{ color: "var(--accent)", fontWeight: 600 }}>{data.fullName} guide</Link>.
            </p>
          )}
          {/* The generic intro above carried this link; pages with their own
              arrival guide lost it (Dec 2026 GSC review found 8 fewer links
              to the Umrah page). Restored here for those pages. */}
          {data.arrivalGuide && !data.relatedServices?.some((r) => r.href === "/airport-transfer-for-umrah") && (
            <p style={{ lineHeight: 1.8, color: "var(--text-body)" }}>
              Flying in for Umrah? Our <Link href="/airport-transfer-for-umrah" style={{ color: "var(--accent)", fontWeight: 600 }}>Umrah airport transfer</Link> page covers pilgrim pickups and the drive to Makkah or Madinah.
            </p>
          )}
          <ul style={{ listStyle: "none", padding: 0, margin: "1.5rem 0 0", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              `Meet & Greet at ${data.terminals && data.terminals.length > 1 ? `all ${data.terminals.length} terminals` : "arrivals"}`,
              `${AIRPORT_WAIT_TIMES.airportFreeWaitMinutes} minutes of complimentary wait time built in`,
              "Real-time flight tracking for delays",
            ].map((item) => (
              <li key={item} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem" }}>
                <CheckCircleIcon size={18} style={{ color: "var(--success)", flexShrink: 0, marginTop: 2 }} /> {item}
              </li>
            ))}
          </ul>
          <div className={styles.useCaseRow}>
            {useCasesFor(data, routes.length).map((label) => (
              <span key={label} className={styles.useCaseChip}>
                <CheckCircleIcon size={14} /> {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* §4 — Estimated Travel Times */}
      {(intercity.length > 0 || data.localDistances) && (
        <section className="section-lg">
          <div className="container" style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
            <h2 className="section-title" style={{ textAlign: "center" }}>
              {data.localDistances ? `Distances and Drive Times from ${data.name}` : `Estimated Travel Times from ${data.name}`}
            </h2>
            <table className="price-table" style={{ marginTop: "var(--space-8)" }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left" }}>Destination</th>
                  {data.localDistances && <th className="center">By road</th>}
                  <th className="center">Duration</th>
                </tr>
              </thead>
              <tbody>
                {(data.localDistances ?? []).map((l) => (
                  <tr key={l.place}>
                    <td style={{ textAlign: "left" }}>
                      {l.href ? <Link href={l.href} style={{ color: "var(--accent)", fontWeight: 600 }}>{l.place}</Link> : l.place}
                    </td>
                    <td className="center">{l.km}</td>
                    <td className="center" style={{ fontWeight: 700 }}>{l.time}</td>
                  </tr>
                ))}
                {intercity.map((r) => (
                  <tr key={r.id}>
                    <td style={{ textAlign: "left" }}>
                      {r.href ? <Link href={r.href} style={{ color: "var(--accent)", fontWeight: 600 }}>{r.to}</Link> : r.to}
                    </td>
                    {data.localDistances && <td className="center">{r.distance}</td>}
                    <td className="center" style={{ fontWeight: 700 }}>{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ marginTop: "var(--space-4)", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>
              {data.trafficNote ?? "Times assume normal traffic. Allow extra during Ramadan evenings and the weeks around Hajj, when routes to Makkah and Madinah see the heaviest congestion."}
            </p>
            <a data-wa-cta="travel-times" href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ marginTop: "var(--space-6)" }}>
              <WhatsAppIcon size={16} /> Get an Exact Pickup Time
            </a>
          </div>
        </section>
      )}

      {/* §5 — Meet & Greet, Step by Step */}
      <section className="section-lg" style={{ background: "var(--bg-subtle)" }}>
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Meet & Greet</span>
            <h2 className="section-title">{data.arrivalSteps ? `Arriving at ${data.name}, Step by Step` : "Meet & Greet, Step by Step"}</h2>
          </div>
          <div className="grid-4">
            {(data.arrivalSteps ?? [
              { label: "Arrival", text: "Clear immigration and customs, then collect your luggage from baggage claim." },
              { label: "Find your driver", text: "Exit to the arrival hall and look for the name board with your name." },
              { label: "Verify your booking", text: "Your driver confirms your destination and booking reference." },
              { label: "Transfer begins", text: "Your driver assists with luggage and walks you to the vehicle." },
            ]).map((step, i) => ({ ...step, n: String(i + 1) })).map((step) => (
              <div key={step.n} style={{ textAlign: "center" }}>
                <div style={{
                  width: 56, height: 56, borderRadius: "50%", background: "var(--white)", color: "var(--navy)",
                  display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto var(--space-4)",
                  fontWeight: 800, fontSize: "var(--text-xl)", fontFamily: "var(--font-heading)", border: "1px solid var(--line)",
                }}>{step.n}</div>
                <h3 style={{ fontSize: "var(--text-base)", marginBottom: "var(--space-2)" }}>{step.label}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}>{step.text}</p>
              </div>
            ))}
          </div>
          <div className={styles.cantFindDriver}>
            <MapPinIcon size={20} style={{ color: "var(--navy)", flexShrink: 0 }} />
            <p style={{ margin: 0, color: "var(--text-body)", fontSize: "var(--text-sm)" }}>
              <strong>Can&apos;t find your driver?</strong> Message the WhatsApp number from your booking confirmation — a real person replies immediately during your pickup window, not an automated queue.
            </p>
          </div>
        </div>
      </section>

      {/* §6 — Flight-Delay Policy */}
      <section className="section-lg">
        <div className="container" style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <TimerIcon size={32} style={{ color: "var(--navy)", marginBottom: "var(--space-4)" }} />
          <h2 className="section-title" style={{ textAlign: "center" }}>Flight-Delay Policy</h2>
          <p style={{ color: "var(--text-body)", lineHeight: 1.8 }}>
            We follow your flight number, so the pickup moves with a delay. {AIRPORT_WAIT_TIMES.airportFreeWaitMinutes} minutes of waiting after the actual landing are free.
          </p>
          <a data-wa-cta="flight-delay" href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ marginTop: "var(--space-6)" }}>
            <WhatsAppIcon size={16} /> Message Us About a Delayed Flight
          </a>
        </div>
      </section>

      {/* §7 — Terminal Guide (collapses to a single pickup-point block when data.terminals is empty) */}
      <section className="section-lg" style={{ background: "var(--bg-subtle)" }}>
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Terminal Guide</span>
            <h2 className="section-title">
              {data.terminals && data.terminals.length > 1 ? "Where to Meet Your Driver, by Terminal" : "Where to Meet Your Driver"}
            </h2>
          </div>
          {data.terminals && data.terminals.length > 1 ? (
            // auto-fit rather than the fixed 3-column .grid-3 — RUH now has
            // 4 terminal entries (Terminal 5, 1, 3, 4), which would leave an
            // orphaned card alone on a second row in a strict 3-column grid.
            <div className="grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
              {data.terminals.map((t) => (
                <div key={t.name} className="card">
                  <span className="badge badge-gold" style={{ marginBottom: "1rem", display: "inline-flex" }}>{t.type}</span>
                  <h3>{t.name}</h3>
                  {t.flights && (
                    <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}><strong>Flights:</strong> {t.flights}</p>
                  )}
                  <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}><strong>Meeting point:</strong> {t.meeting}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", marginBottom: "0.5rem" }}><strong>Facilities:</strong></p>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    {t.facilities.map((f) => (
                      <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", fontSize: "var(--text-sm)", color: "var(--text-muted)" }}>
                        <CheckCircleIcon size={14} style={{ marginTop: 3, flexShrink: 0, color: "var(--success)" }} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="card" style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
              <p style={{ color: "var(--text-muted)", marginBottom: 0 }}>
                {data.name} has a single arrivals hall — your driver waits at the exit with a name board, regardless of which flight or airline you land with.
              </p>
            </div>
          )}
          {data.lastReviewed && (
            <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: "var(--text-xs)", marginTop: "var(--space-6)" }}>
              Terminal and pickup information last reviewed: {data.lastReviewed}.
            </p>
          )}
        </div>
      </section>

      {/* One terminal with its own pickup section (JED's Hajj and Umrah Terminal). */}
      {data.terminalSpotlight && (
        <section className="section-lg" id="hajj-terminal">
          <div className="container" style={{ maxWidth: 960 }}>
            <div className="section-header centered">
              <span className="section-eyebrow">{data.terminalSpotlight.eyebrow}</span>
              <h2 className="section-title">{data.terminalSpotlight.heading}</h2>
              <p className="section-subtitle">{data.terminalSpotlight.intro}</p>
            </div>
            <ol style={{ listStyle: "none", padding: 0, margin: "0 0 var(--space-8)", display: "grid", gap: "var(--space-4)", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
              {data.terminalSpotlight.points.map((p, i) => (
                <li key={p.title} className="card" style={{ display: "flex", gap: "var(--space-4)", alignItems: "flex-start" }}>
                  <span aria-hidden="true" style={{ flexShrink: 0, width: 32, height: 32, borderRadius: "50%", background: "var(--navy)", color: "var(--navy-text)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{i + 1}</span>
                  <div>
                    <h3 style={{ fontSize: "var(--text-base)", marginBottom: "var(--space-2)" }}>{p.title}</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", marginBottom: 0 }}>{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p style={{ textAlign: "center", color: "var(--text-body)", marginBottom: "var(--space-6)" }}>{renderInline(data.terminalSpotlight.note)}</p>
            <div style={{ textAlign: "center" }}>
              <a href={waLink(data.terminalSpotlight.whatsappMessage)} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer" data-wa-cta="airport-block">
                <WhatsAppIcon size={16} /> {data.terminalSpotlight.ctaLabel}
              </a>
            </div>
          </div>
        </section>
      )}

      {data.dropOffs && data.dropOffs.length > 0 && (
        <section className="section-lg">
          <div className="container">
            <div className="section-header centered">
              <span className="section-eyebrow">Drop-off</span>
              <h2 className="section-title">Where We Drop You Off from {data.name}</h2>
            </div>
            <div className="grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
              {data.dropOffs.map((d) => (
                <div key={d.name} className="card">
                  <div className="card-icon"><MapPinIcon size={22} /></div>
                  <h3 style={{ fontSize: "var(--text-base)" }}>{d.name}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", lineHeight: 1.7 }}>{renderInline(d.note)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hotel Transfer Zones — district-level, not named-property
          partnership claims that can't be verified. */}
      {data.hotelZones && data.hotelZones.length > 0 && (
        <section className="section-lg">
          <div className="container">
            <div className="section-header centered">
              <span className="section-eyebrow">Hotel Transfers</span>
              <h2 className="section-title">Popular Hotel Transfer Destinations from {data.name}</h2>
            </div>
            <div className="grid-3">
              {data.hotelZones.map((zone) => (
                <div key={zone.name} className="card">
                  <div className="card-icon"><HotelIcon size={22} /></div>
                  <h3>{zone.name}</h3>
                  <p>{zone.note}</p>
                </div>
              ))}
            </div>
            {airportCityHotels.length > 0 && (
              <div style={{ textAlign: "center", marginTop: "var(--space-8)" }}>
                <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", marginBottom: "var(--space-4)" }}>Featured hotel transfer page:</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", justifyContent: "center" }}>
                  {airportCityHotels.map((h) => (
                    <Link key={h.slug} href={`/hotels/${h.citySlug}/${h.slug}`} className="btn btn-outline-gold btn-sm">{h.hotelName}</Link>
                  ))}
                </div>
              </div>
            )}
            <div style={{ textAlign: "center", marginTop: "var(--space-8)" }}>
              <Link href="/hotel-transfers" className="btn btn-outline-gold">All Hotel Transfer Services</Link>
            </div>
          </div>
        </section>
      )}

      {/* Tours & Local Highlights — only rendered where a genuine Tour-family
          page exists for this airport's city. */}
      {data.tourLinks && data.tourLinks.length > 0 && (
        <section className="section-lg">
          <div className="container">
            <div className="section-header centered">
              <span className="section-eyebrow">Tours & Experiences</span>
              <h2 className="section-title">Explore {data.city} from {data.name}</h2>
            </div>
            <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
              {data.tourLinks.map((l) => (
                <Link key={l.href} href={l.href} className="btn btn-outline-gold">
                  <CompassIcon size={16} /> {l.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Destinations — only rendered where this airport genuinely
          serves as a cross-border entry point to a Destination-family page. */}
      {relatedDestinations.length > 0 && (
        <section className="section-lg" style={{ background: "var(--bg-subtle)" }}>
          <div className="container">
            <div className="section-header centered">
              <span className="section-eyebrow">Cross-Border Travel</span>
              <h2 className="section-title">Destinations Reachable from {data.name}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--space-6)", maxWidth: 760, margin: "0 auto" }}>
              {relatedDestinations.map((d) => (
                <Link key={d.slug} href={d.href} className="card" style={{ textAlign: "center" }}>
                  <div className="card-icon" style={{ margin: "0 auto var(--space-3)" }}><MapPinIcon size={22} /></div>
                  <h3 style={{ fontSize: "var(--text-base)" }}>{d.name}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", marginBottom: 0 }}>{d.blurb}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Business Travel — only rendered where genuinely relevant. */}
      {data.businessInfo && (
        <section className="section-lg" style={{ background: "var(--bg-subtle)" }}>
          <div className="container">
            <div className="section-header centered">
              <span className="section-eyebrow">Business Travel</span>
              <h2 className="section-title">{data.name} for Business Travelers</h2>
            </div>
            <p style={{ color: "var(--text-body)", lineHeight: 1.8, maxWidth: 760, margin: "0 auto var(--space-8)", textAlign: "center" }}>
              {data.businessInfo.intro}
            </p>
            <div className="grid-3">
              {data.businessInfo.areas.map((area) => (
                <div key={area.name} className="card">
                  <div className="card-icon"><BriefcaseIcon size={22} /></div>
                  <h3>{area.name}</h3>
                  <p>{area.note}</p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "var(--space-8)" }}>
              <Link href="/corporate-transportation-services" className="btn btn-outline-gold">Corporate Transportation Services</Link>
            </div>
          </div>
        </section>
      )}

      {/* Religious Travel — only rendered where genuinely relevant (JED, MED);
          links to the dedicated Umrah/Ziyarat pages rather than duplicating
          their content. */}
      {data.religiousTravel && (
        <section className="section-lg">
          <div className="container" style={{ maxWidth: 780, margin: "0 auto", textAlign: "center" }}>
            <MoonIcon size={32} style={{ color: "var(--navy)", marginBottom: "var(--space-4)" }} />
            <span className="section-eyebrow">Religious Travel</span>
            <h2 className="section-title" style={{ textAlign: "center" }}>Umrah &amp; Ziyarat Transport from {data.name}</h2>
            <p style={{ color: "var(--text-body)", lineHeight: 1.8, marginBottom: "var(--space-6)" }}>{data.religiousTravel.intro}</p>
            <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
              {data.religiousTravel.links.map((l) => (
                <Link key={l.href} href={l.href} className="btn btn-secondary">{l.label}</Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Vehicle Options — shared fleet data (FLEET_TIERS), real images and
          capacities already used by the booking widget elsewhere. */}
      <section className="section-lg" style={{ background: "var(--bg-subtle)" }}>
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">Fleet</span>
            <h2 className="section-title">Vehicle Options from {data.name}</h2>
          </div>
          <div className="grid-4">
            {FLEET_TIERS.map((tier) => (
              <div key={tier.id} className="card" style={{ textAlign: "center", padding: 0, overflow: "hidden" }}>
                <div style={{ position: "relative", width: "100%", height: 160 }}>
                  <Image
                    src={tier.image}
                    alt={`${tier.name} — ${tier.models}`}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div style={{ padding: "var(--space-6)" }}>
                  <h3 style={{ fontSize: "var(--text-lg)" }}>{tier.name}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "var(--text-xs)", marginBottom: "var(--space-2)" }}>{tier.models}</p>
                  <p style={{ color: "var(--navy)", fontWeight: 700, fontSize: "var(--text-sm)", marginBottom: "var(--space-2)" }}>
                    Up to {tier.maxPassengers} passengers · {tier.maxLuggage} bags
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Airport Travel Tips */}
      {data.practicalInfo && data.practicalInfo.length > 0 && (
        <section className="section-lg">
          <div className="container">
            <div className="section-header centered">
              <span className="section-eyebrow">Good to Know</span>
              <h2 className="section-title">Practical Tips for {data.name}</h2>
            </div>
            <div className="grid-3">
              {data.practicalInfo.map((item) => (
                <div key={item.title} className="card">
                  <h3 style={{ fontSize: "var(--text-base)" }}>{item.title}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)", lineHeight: 1.7 }}>{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Reviews — only rendered where genuine, airport-specific reviews
          exist; never padded with a generic quote. */}
      {data.reviews && data.reviews.length > 0 && (
        <section className="section-lg" style={{ background: "var(--bg-subtle)" }}>
          <div className="container">
            <div className="section-header centered">
              <span className="section-eyebrow">Customer Reviews</span>
              <h2 className="section-title">What Travelers Say About {data.name}</h2>
            </div>
            <div className={styles.reviewGrid}>
              {data.reviews.map((r, i) => (
                <div key={i} className="card">
                  <div style={{ display: "flex", gap: "var(--space-1)", marginBottom: "var(--space-3)", color: "var(--gold)" }}>★★★★★</div>
                  <p style={{ color: "var(--text-body)", fontStyle: "italic", lineHeight: 1.75, marginBottom: "var(--space-4)" }}>&ldquo;{r.text}&rdquo;</p>
                  <p style={{ color: "var(--text-main)", fontWeight: 600 }}>{r.name}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: "var(--text-sm)" }}>{r.origin} · {data.name} Transfer</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* §8 — FAQs */}
      <section className="section-lg">
        <div className="container">
          <div className="section-header centered">
            <span className="section-eyebrow">FAQ</span>
            <h2 className="section-title">{data.name} Taxi — Frequently Asked Questions</h2>
          </div>
          <AirportFaqAccordion faqs={faqs} />
        </div>
      </section>

      {/* §9 — Related links module */}
      <section className="section-lg" style={{ background: "var(--bg-subtle)" }}>
        <div className="container">
          <div className="grid-3">
            <div>
              <div className="card-icon" style={{ marginBottom: "var(--space-4)" }}><PlaneIcon size={22} /></div>
              <h3>Popular Airport Routes</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "0.75rem 0 1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {routes.slice(0, 5).map((r) => (
                  <li key={r.id}>
                    {r.href ? (
                      <Link href={r.href} style={{ color: "var(--text-body)" }}>{data.name} → {r.to}</Link>
                    ) : (
                      <span style={{ color: "var(--text-body)" }}>{data.name} → {r.to}</span>
                    )}
                  </li>
                ))}
              </ul>
              <Link href="/routes" style={{ color: "var(--accent)", fontWeight: 700, fontSize: "var(--text-base)" }}>View all routes →</Link>
            </div>
            <div>
              <div className="card-icon" style={{ marginBottom: "var(--space-4)" }}><PackageIcon size={22} /></div>
              <h3>Other Airports We Cover</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "0.75rem 0 1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {otherAirports.map((a) => (
                  <li key={a.code}>
                    <Link href={a.pageHref} style={{ color: "var(--text-body)" }}>{a.name} ({a.code})</Link>
                  </li>
                ))}
              </ul>
              <Link href="/airport-transfers" style={{ color: "var(--accent)", fontWeight: 700, fontSize: "var(--text-base)" }}>All airport transfers →</Link>
            </div>
            <div>
              <div className="card-icon" style={{ marginBottom: "var(--space-4)" }}><ClockIcon size={22} /></div>
              <h3>Related Services</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "0.75rem 0 1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                {data.relatedServices.map((s) => (
                  <li key={s.href}><Link href={s.href} style={{ color: "var(--text-body)" }}>{s.label}</Link></li>
                ))}
              </ul>
              <Link href="/our-services" style={{ color: "var(--accent)", fontWeight: 700, fontSize: "var(--text-base)" }}>All services →</Link>
            </div>
          </div>
          {relatedCitiesFor(data).length > 0 && (
            <div style={{ marginTop: "var(--space-10)", paddingTop: "var(--space-10)", borderTop: "1px solid var(--line)" }}>
              <h3 style={{ marginBottom: "var(--space-4)" }}>Related Cities</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
                {relatedCitiesFor(data).map((c) => (
                  <Link key={c.slug} href={`/services/${c.slug}`} className="btn btn-outline-gold btn-sm">{c.city}</Link>
                ))}
              </div>
            </div>
          )}
          {extraRelatedLinks(data).length > 0 && (
            <div style={{ marginTop: "var(--space-10)", paddingTop: "var(--space-10)", borderTop: "1px solid var(--line)" }}>
              <h3 style={{ marginBottom: "var(--space-4)" }}>Explore More</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
                {extraRelatedLinks(data).map((l) => (
                  <Link key={l.href} href={l.href} className="btn btn-outline-gold btn-sm">{l.label}</Link>
                ))}
              </div>
            </div>
          )}
          {/* No separate "Travel Guide" cross-link for this family — the one
              guide that used to exist (/jeddah-airport-taxi-guide) is a
              permanent 301 into this exact page (see next.config.ts), so
              its content already lives here rather than on a linkable
              second page. */}
        </div>
      </section>

      <TravelGuidesBlock path={data.pageHref} />

      {/* §10 — Closing CTA */}
      <section style={{ background: "var(--bg-dark)", padding: "5rem 0", textAlign: "center" }}>
        <div className="container">
          <h2 style={{ color: "var(--on-dark)", marginBottom: "1rem" }}>Ready to book your {data.name} transfer?</h2>
          <p style={{ color: "var(--on-dark-muted)", fontSize: "var(--text-lg)", maxWidth: 560, margin: "0 auto var(--space-8)" }}>
            Meet-and-greet pickup, 24/7 availability, and a fixed quote before you travel.
          </p>
          <div style={{ display: "flex", gap: "var(--space-4)", justifyContent: "center", flexWrap: "wrap" }}>
            {/* Primary (navy) leads, WhatsApp (green, functional channel)
                follows as secondary — matching every other page family's
                closing CTA. This page previously had no primary CTA at all. */}
            <Link href={`/book-online?from=${encodeURIComponent(data.name)}&service=airport-transfer`} className="btn btn-primary btn-lg">Book Now</Link>
            <a data-wa-cta="closing-cta" href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg">
              <WhatsAppIcon size={18} /> Book via WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
