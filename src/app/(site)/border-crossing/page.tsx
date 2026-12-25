import Link from "@/components/IntentLink";
import { allDistanceRoutes, type DistanceRegion } from "@/lib/distanceRouteData";
import Image from "next/image";
import { generatePageMetadata } from "@/lib/seo";
import { CheckCircleIcon, MapPinIcon, CarIcon, ShieldIcon, ClockIcon, MessageIcon } from "@/components/Icons";
import RelatedLinks from "@/components/RelatedLinks";
import QuickBookForm from "@/components/QuickBookForm";
import { serviceSchema, faqSchema, breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { WHATSAPP_URL, PHONE_DISPLAY, waLink } from "@/lib/contact";
import { FLEET_TIERS } from "@/lib/fleetConfig";

export const metadata = generatePageMetadata({
    title: "Cross-Border Taxi: Saudi to Bahrain, Qatar, UAE & Kuwait",
    brandSuffix: false,
    description: "Private car across GCC borders: Riyadh or Dammam to Bahrain, Doha, Dubai and Kuwait. Same car and driver door to door, fare per car. Book on WhatsApp.",
    path: "/border-crossing",
    keywords: ["border crossing taxi Saudi Arabia", "Saudi border transfer", "cross border taxi", "Saudi Arabia to GCC taxi", "private cross-border transfer"],
    hreflangPath: "/border-crossing",
});

const faqs = [
    { q: "Do you offer help with visa or entry requirements?", a: "We can share general guidance, but we are a transportation provider, not an immigration authority. Visa and entry requirements vary by nationality and can change — always confirm current requirements with the relevant embassy or an official government source before you travel." },
    { q: "Do the same driver and vehicle take me all the way across the border?", a: "Yes — every crossing we cover is driven door to door. One vehicle and a licensed driver take you from your pickup address, through the border, to your destination, whether you are heading to Bahrain, Qatar, Kuwait, the UAE or Jordan." },
    { q: "How far in advance should I book a border crossing transfer?", a: "We recommend at least 48 hours ahead for most crossings, and longer for the UAE and Jordan routes given the distance involved." },
    // Border queries from the content audit (docs/seo/content/content-audit.md §4 D).
    { q: "How far is Doha from the Saudi border?", a: "About 90 km by road from central Doha to the Abu Samra post, roughly an hour. The Saudi post at Salwa is just beyond it. From the Salwa border it is about 160 km to Hofuf and about 230 km to Dammam." },
    { q: "Where is the Al Batha border crossing?", a: "On the coast road between Saudi Arabia and the UAE, at the western edge of Abu Dhabi emirate: Al Batha on the Saudi side, Al Ghuwaifat on the UAE side. It is about 350 km from Dammam and about 360 km from Abu Dhabi city." },
    { q: "Which border crossings do you cover?", a: "The King Fahd Causeway to Bahrain, the Salwa/Abu Samra crossing to Qatar, Al Batha/Ghuwaifat to the UAE, Al Khafji/Al Nuwaiseeb to Kuwait, and the Halat Ammar, Ad-Durra and Al-Haditha crossings to Jordan — see the routes below for journey-specific pages." },
];

const schemas = [
    serviceSchema({ name: "Saudi Arabia Border Crossing Taxi — Bahrain, UAE, Qatar & Kuwait", description: "Private cross-border transfers from Saudi Arabia to Bahrain, UAE, Qatar, Kuwait, Oman and Jordan. Licensed drivers, document support, executive vehicles. Book on WhatsApp 24/7.", url: "/border-crossing", areaServed: ["Saudi Arabia", "Bahrain", "Jordan", "UAE", "Kuwait", "Qatar", "Oman"] }),
    faqSchema(faqs.map((f) => ({ question: f.q, answer: f.a }))),
    breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Border Crossing", path: "/border-crossing" }]),
];

// Visa/entry notes are deliberately hedged ("may apply", "confirm current
// requirements") rather than stated as settled fact — requirements vary by
// nationality and change over time, and this business has no immigration
// authority (Phase 10 ground rule). The Yemen crossing previously listed
// here has been removed — an active conflict zone is not a journey this
// business can responsibly offer, regardless of caveats.
const borders = [
    {
        name: "King Fahd Causeway (Bahrain)",
        route: "Saudi Arabia ↔ Bahrain",
        distance: "~25 km causeway",
        note: "The most-used crossing to Bahrain. GCC ID may apply for GCC nationals; other nationalities should confirm current Bahrain visa/eVisa eligibility with an official source.",
        highlights: ["Bahrain eVisa available for many nationalities", "Typical crossing ~1–2 hrs", "Open 24 hours", "Duty-free zone at the crossing"],
    },
    {
        // "Durra / Halat Ammar" merged two separate crossings, and the
        // "~340 km from Tabuk" figure could not be verified.
        name: "Halat Ammar · Ad-Durra · Al-Haditha (Jordan)",
        route: "Saudi Arabia ↔ Jordan",
        distance: "Tabuk is the closest major city",
        note: "A key overland route for Hajj/Umrah pilgrims traveling to or from Jordan. Advance planning is recommended given the distance.",
        highlights: ["Popular Hajj/Umrah overland route", "Visa requirements vary by nationality", "Crossing hours can vary", "Daylight travel recommended"],
    },
    {
        name: "Al Batha / Ghuwaifat (UAE)",
        route: "Saudi Arabia ↔ UAE",
        // Was "~330 km from the Riyadh direction", which matched no road
        // figure. OSRM, 20 Nov 2026: Dammam–Al Batha 350 km, Al Batha–Abu
        // Dhabi 363 km.
        distance: "~350 km from Dammam / ~360 km to Abu Dhabi",
        note: "The main land route between Saudi Arabia and the UAE. GCC nationals typically cross with a national ID; other nationalities should confirm current UAE visa requirements.",
        highlights: ["GCC ID often sufficient for GCC nationals", "Entry permit may apply for others", "Well-maintained highway route", "Open 24 hours"],
    },
    // Previously labelled "Haradh / Wajir", which is not a Kuwait crossing:
    // Haradh is an inland town south-west of Hofuf, far from Kuwait, and no
    // crossing is called "Wajir". Every Eastern Province route page on this
    // site (Khafji, Dammam and Kuwait-to-Dammam) correctly names Al
    // Nuwaiseeb. The distance was also wrong: ~530 km overstated the
    // Dammam-to-Kuwait road distance by about a quarter and contradicted
    // this site's own Khafji figures. Corrected to ~410 km against
    // Rome2Rio (424.8 km), Cleartrip (409 km) and Air Miles (395 km),
    // Oct 2026. Every other fact below is taken from the route pages.
    {
        name: "Al Khafji / Al Nuwaiseeb (Kuwait)",
        route: "Saudi Arabia ↔ Kuwait",
        distance: "~15 km from Khafji / ~410 km from Dammam / ~648 km from Riyadh",
        note: "The primary land crossing between Saudi Arabia and Kuwait, on the coast just north of Khafji. Commonly used by GCC nationals and residents with a valid Kuwait entry status.",
        highlights: ["GCC ID often sufficient for GCC nationals", "Confirm work/residency visa requirements for others", "Open 24 hours — usually 30–90 min outside peak times", "Vehicle insurance is mandatory on the Kuwaiti side"],
    },
    {
        name: "Abu Samra / Salwa (Qatar)",
        route: "Saudi Arabia ↔ Qatar",
        // Was "~100 km from Hofuf / ~580 km from Riyadh" (580 km is
        // Riyadh–Doha). OSRM, 20 Nov 2026: Doha–Abu Samra 97 km, Hofuf–Salwa
        // 162 km, Dammam–Salwa 234 km.
        distance: "~90 km from Doha / ~160 km from Hofuf / ~230 km from Dammam",
        note: "The primary land border with Qatar, modernised for higher traffic volumes. Qatar's Hayya platform, a visa, or GCC ID may apply depending on nationality.",
        highlights: ["Hayya Card, visa or GCC ID entry", "Efficient, high-capacity processing", "Direct route to Doha", "Open 24 hours"],
    },
    {
        name: "Aqabat Al Hamra (Oman)",
        route: "Saudi Arabia ↔ Oman",
        distance: "~1,000 km from Riyadh",
        note: "A longer southern crossing into Oman. GCC nationals typically cross with a national ID; other nationalities should confirm current Oman visa requirements.",
        highlights: ["GCC ID often sufficient for GCC nationals", "Confirm visa requirements for others", "Scenic desert route", "Fuel stations en route"],
    },
];

const inclusions = [
    "One vehicle and one driver for the whole trip",
    "Experienced drivers familiar with border procedures",
    "Assistance with vehicle documentation at crossings",
    "Sedan, SUV and Van options for all group sizes",
    "Transparent pricing — get a custom quote",
    "Real-time WhatsApp updates throughout journey",
    "Comfortable vehicles for long-distance travel",
    "Pick-up from hotel, home or airport",
];

/** Which distance pages belong to each crossing card, by the country in its name. */
const BORDER_REGIONS: Record<string, DistanceRegion> = { Bahrain: "bahrain", Qatar: "qatar", Kuwait: "kuwait", UAE: "uae" };

export default function BorderCrossing() {
    return (
        <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
        <main>
            {/* Hero */}
            <section className="page-hero">
                <h1>Cross-Border Taxi from Saudi Arabia — Bahrain, Qatar, UAE & Kuwait</h1>
                {/* Intro moved below the form (booking-flow brief §1). */}
                <div className="breadcrumb">
                    <Link href="/">Home</Link> / <span>Border Crossing</span>
                </div>
            </section>

            {/* Quick booking form. This is the hub page for every crossing, so
                only the pickup side can be determined from it — every journey
                here starts in Saudi Arabia. Drop-off is deliberately left
                empty rather than guessed at, per the fallback rule: the
                visitor picks or types their destination country or city. */}
            <section style={{ padding: 'var(--space-8) 0 0' }}>
                <div className="container">
                    <QuickBookForm
                        defaultFrom="Saudi Arabia"
                        heading="Get a Quick Quote for Your Border Crossing"
                        subheading="Tell us where you are heading — both fields are editable, and you can type a city that isn't listed."
                    />
                </div>
            </section>

            <section style={{ padding: 'var(--space-8) 0 0' }}>
                <div className="container">
                    <p className="lead-intro">
                        Safe, reliable transfer service across Saudi Arabia&apos;s land borders.
                        Licensed drivers and full journey coordination.
                    </p>
                </div>
            </section>

            {/* Trust banner */}
            <section style={{ background: 'linear-gradient(135deg, var(--accent-dark), var(--accent))', padding: '1.75rem 0' }}>
                <div className="container">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-6)', justifyContent: 'center', alignItems: 'center' }}>
                        {["Door-to-Door Service", "Document Assistance", "Transparent Quoting", "24/7 Support"].map((item, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--accent-on-light)', fontWeight: 700, fontSize: 'var(--text-sm)' }}>
                                <ShieldIcon size={16} />
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="section-lg">
                <div className="container">
                    {/* Service scope — a statement of what we don't offer, kept
                        apart from the page copy so it reads as a notice. */}
                    <div role="note" style={{
                        display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)',
                        background: 'linear-gradient(135deg, rgba(184, 148, 91, 0.14), rgba(184, 148, 91, 0.05))',
                        border: '1px solid rgba(184, 148, 91, 0.45)',
                        borderInlineStart: '5px solid var(--gold)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--space-5) var(--space-6)',
                        marginBottom: 'var(--space-12)',
                        boxShadow: 'var(--shadow-md)',
                    }}>
                        <span aria-hidden="true" style={{
                            flexShrink: 0, width: 40, height: 40, borderRadius: '50%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: 'var(--gold)', color: 'var(--navy)',
                            fontWeight: 800, fontSize: '1.15rem', fontFamily: 'var(--font-heading)',
                        }}>i</span>
                        <div style={{ minWidth: 0 }}>
                            <p style={{ margin: '0 0 var(--space-1)', fontSize: 'var(--text-xs)', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--navy)' }}>
                                Please note
                            </p>
                            <p style={{ margin: 0, color: 'var(--text-primary)', fontWeight: 600, lineHeight: 1.6 }}>
                                We don&apos;t provide short rides just across the border, or short street-to-street
                                rides within a city. Our border service is for planned door-to-door journeys
                                between cities and countries.
                            </p>
                        </div>
                    </div>

                    <div className="grid-60-40">
                        <div>
                            <div className="section-header">
                                <span className="section-eyebrow">Cross-Border Transport</span>
                                <h2 className="section-title">Saudi Arabia Land Border Transfers</h2>
                            </div>
                            <p style={{ color: 'var(--text-body)', fontSize: 'var(--text-lg)', lineHeight: 1.8, marginBottom: 'var(--space-6)' }}>
                                Travelling overland across Saudi Arabia&apos;s borders — whether for Hajj, family visits,
                                work, or tourism — requires careful planning and a trusted transport partner.
                            </p>
                            <p style={{ color: 'var(--text-body)', lineHeight: 1.8, marginBottom: 'var(--space-8)' }}>
                                Our drivers are experienced with all major Saudi border crossings:
                                the Bahrain Causeway, the Jordanian border, UAE, Kuwait and Oman.
                                We coordinate pickup times, understand border procedures, and ensure your
                                journey is as smooth as possible from door to door.
                            </p>
                            <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
                                <a data-wa-cta="in-article" href={waLink("Hi, I need a border crossing transfer")} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
                                    💬 Request a Quote
                                </a>
                                <Link href="/contact-us" className="btn btn-secondary">
                                    Contact Us
                                </Link>
                            </div>
                        </div>

                        <div style={{
                            background: 'linear-gradient(145deg, var(--surface-1), var(--bg-tertiary))',
                            border: '1px solid rgba(20, 23, 31, 0.07)',
                            borderRadius: 'var(--radius-xl)',
                            padding: 'var(--space-10)',
                            color: 'var(--text-primary)',
                            boxShadow: 'var(--shadow-xl)',
                        }}>
                            <h3 style={{ color: 'var(--accent)', marginBottom: 'var(--space-6)', fontSize: 'var(--text-xl)' }}>
                                <ShieldIcon size={22} style={{ display: 'inline', marginRight: 8 }} />
                                What&apos;s Included
                            </h3>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                {inclusions.map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                                        <CheckCircleIcon size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Border routes */}
            <section className="section-lg" style={{ background: 'var(--bg-subtle)' }}>
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Available Routes</span>
                        <h2 className="section-title">Saudi Border Crossings We Cover</h2>
                        <p className="section-subtitle">
                            We cover all major Saudi land borders. Each crossing has different visa and
                            document requirements — our team will guide you through the specifics.
                        </p>
                    </div>

                    <div className="grid-2">
                        {borders.map((border, i) => (
                            <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                                {/* Header */}
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
                                    <div className="card-icon" style={{ flexShrink: 0 }}>
                                        <MapPinIcon size={24} />
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: 'var(--text-lg)', color: 'var(--primary)', marginBottom: 'var(--space-1)' }}>{border.name}</h3>
                                        <span style={{
                                            display: 'inline-block',
                                            background: 'var(--accent-subtle)',
                                            color: 'var(--accent-dark)',
                                            fontWeight: 700,
                                            fontSize: 'var(--text-xs)',
                                            padding: '3px 12px',
                                            borderRadius: 'var(--radius-full)',
                                            letterSpacing: '0.5px',
                                        }}>
                                            {border.route}
                                        </span>
                                    </div>
                                </div>

                                {/* Distance badge */}
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>
                                    <CarIcon size={14} />
                                    {border.distance}
                                </div>

                                {/* Note */}
                                <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)', lineHeight: 1.7, margin: 0 }}>
                                    {border.note}
                                </p>

                                {/* Highlights */}
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
                                    {border.highlights.map((h, j) => (
                                        <li key={j} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-xs)', color: 'var(--text-body)' }}>
                                            <CheckCircleIcon size={13} style={{ color: 'var(--accent-dark)', flexShrink: 0 }} />
                                            {h}
                                        </li>
                                    ))}
                                </ul>

                                {border.name.includes("Bahrain") && (
                                    <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                                        <Link href="/saudi-arabia-to-bahrain-taxi-service" className="btn btn-outline-gold btn-sm">More Details</Link>
                                        <Link href="/khobar-to-bahrain-taxi-service" className="btn btn-outline-gold btn-sm">Khobar to Bahrain taxi</Link>
                                    </div>
                                )}
                                {border.name.includes("UAE") && (
                                    <Link href="/saudi-arabia-to-uae-taxi-service" className="btn btn-outline-gold btn-sm" style={{ alignSelf: 'flex-start' }}>More Details</Link>
                                )}
                                {border.name.includes("Jordan") && (
                                    <Link href="/saudi-arabia-to-jordan-land-transfer" className="btn btn-outline-gold btn-sm" style={{ alignSelf: 'flex-start' }}>More Details</Link>
                                )}
                                {border.name.includes("Qatar") && (
                                    <Link href="/saudi-arabia-to-qatar-taxi-service" className="btn btn-outline-gold btn-sm" style={{ alignSelf: 'flex-start' }}>More Details</Link>
                                )}
                                {border.name.includes("Kuwait") && (
                                    <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                                        <Link href="/saudi-arabia-to-kuwait-taxi-service" className="btn btn-outline-gold btn-sm">More Details</Link>
                                        <Link href="/khafji-to-kuwait-taxi-service" className="btn btn-outline-gold btn-sm">Khafji to Kuwait taxi</Link>
                                        <Link href="/riyadh-to-kuwait-taxi-service" className="btn btn-outline-gold btn-sm">Riyadh to Kuwait taxi</Link>
                                    </div>
                                )}
                                {/* Distance pages for routes through this crossing. */}
                                {(() => {
                                    const region = (Object.entries(BORDER_REGIONS).find(([k]) => border.name.includes(k))?.[1]) as DistanceRegion | undefined;
                                    const guides = region ? allDistanceRoutes.filter((r) => r.region === region) : [];
                                    return guides.length > 0 && (
                                        <p style={{ margin: 'var(--space-3) 0 0', fontSize: 'var(--text-sm)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1) var(--space-3)' }}>
                                            <span style={{ color: 'var(--text-muted)' }}>Distance by road:</span>
                                            {guides.map((g) => (
                                                <Link key={g.slug} href={`/distance/${g.slug}`} style={{ color: 'var(--accent)', fontWeight: 700 }}>
                                                    {g.origin} to {g.destination}
                                                </Link>
                                            ))}
                                        </p>
                                    );
                                })()}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Qatar and UAE crossings in detail: the border queries in the
                content audit (Salwa, Abu Samra, Al Batha) belong here rather
                than in separate guides (20 Nov 2026). Figures: OSRM. */}
            <section className="section-lg">
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Crossing Details</span>
                        <h2 className="section-title">The Qatar and UAE Borders in Detail</h2>
                        <p className="section-subtitle">Distances by road, how long the crossing takes, and which of our routes use each border.</p>
                    </div>
                    <div className="grid-2">
                        {[
                            {
                                id: "salwa-abu-samra",
                                title: "Salwa / Abu Samra (Saudi Arabia – Qatar)",
                                intro: "Qatar's only land border. The Saudi post is at Salwa and the Qatari post at Abu Samra, about 90 km from Doha. Crossing both posts typically takes 30–60 minutes outside peak times.",
                                rows: [["Doha to Abu Samra", "~90 km, about 1 hour"], ["Salwa to Hofuf", "~160 km, about 2 hours"], ["Salwa to Dammam", "~230 km, about 3 hours"], ["Doha to Dammam", "~330 km, 4.5–5.5 h with the border"], ["Doha to Riyadh", "~580 km, 6.5–7.5 h with the border"]],
                                links: [{ href: "/distance/doha-to-dammam", label: "Doha to Dammam distance" }, { href: "/distance/doha-to-riyadh", label: "Doha to Riyadh distance" }, { href: "/riyadh-to-qatar-taxi-service", label: "Riyadh to Doha taxi" }, { href: "/qatar-to-dammam-taxi-service", label: "Doha to Dammam taxi" }],
                            },
                            {
                                id: "al-batha-ghuwaifat",
                                title: "Al Batha / Al Ghuwaifat (Saudi Arabia – UAE)",
                                intro: "The main land border with the UAE, on the coast road at the western edge of Abu Dhabi emirate. It is the busiest crossing on these routes, so allow extra time, especially at weekends and holidays.",
                                rows: [["Dammam to Al Batha", "~350 km, about 4 hours"], ["Al Batha to Abu Dhabi", "~360 km, about 3.5 hours"], ["Dammam to Abu Dhabi", "~700 km, 8–9.5 h with the border"], ["Dammam to Dubai", "~800 km, 9–10.5 h with the border"], ["Riyadh to Dubai", "~1,000 km, 11–12.5 h with the border"]],
                                links: [{ href: "/distance/dammam-to-abu-dhabi", label: "Dammam to Abu Dhabi distance" }, { href: "/distance/riyadh-to-dubai", label: "Riyadh to Dubai distance" }, { href: "/dammam-to-dubai-taxi-service", label: "Dammam to Dubai taxi" }, { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh to Dubai taxi" }],
                            },
                        ].map((b) => (
                            <div key={b.id} id={b.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', scrollMarginTop: 100 }}>
                                <h3 style={{ fontSize: 'var(--text-xl)', color: 'var(--text-primary)', margin: 0 }}>{b.title}</h3>
                                <p style={{ color: 'var(--text-body)', lineHeight: 1.7, margin: 0 }}>{b.intro}</p>
                                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 'var(--text-sm)' }}>
                                    <tbody>
                                        {b.rows.map(([k, v]) => (
                                            <tr key={k} style={{ borderTop: '1px solid var(--line)' }}>
                                                <th scope="row" style={{ textAlign: 'left', padding: '10px 8px 10px 0', color: 'var(--text-primary)', fontWeight: 700 }}>{k}</th>
                                                <td style={{ padding: '10px 0', color: 'var(--text-body)' }}>{v}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <p style={{ margin: 0, fontSize: 'var(--text-sm)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-1) var(--space-3)' }}>
                                    {b.links.map((l) => (
                                        <Link key={l.href} href={l.href} style={{ color: 'var(--accent)', fontWeight: 700 }}>{l.label}</Link>
                                    ))}
                                </p>
                            </div>
                        ))}
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)', textAlign: 'center', marginTop: 'var(--space-6)' }}>
                        Road distances by map routing, November 2026, driving only unless stated. Kuwait: see our <Link href="/guides/saudi-arabia-to-kuwait-by-road" style={{ color: 'var(--accent)', fontWeight: 700 }}>Saudi Arabia to Kuwait by road guide</Link>, or book a <Link href="/kuwait-to-khafji-taxi-service" style={{ color: 'var(--accent)', fontWeight: 700 }}>Kuwait to Khafji taxi</Link>. Bahrain: <Link href="/blog/bahrain-to-dammam-travel-options" style={{ color: 'var(--accent)', fontWeight: 700 }}>every way to cross the causeway</Link>.
                    </p>
                </div>
            </section>

            {/* Important notice */}
            <section className="section-lg">
                <div className="container">
                    <div style={{
                        background: 'linear-gradient(145deg, var(--surface-1), var(--bg-tertiary))',
                        border: '1px solid var(--accent-subtle)',
                        borderLeft: '5px solid var(--accent-primary)',
                        borderRadius: 'var(--radius-xl)',
                        padding: 'var(--space-10)',
                    }}>
                        <h3 style={{ color: 'var(--accent-primary)', marginBottom: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                            <ClockIcon size={22} /> Important Before You Travel
                        </h3>
                        <div className="grid-2" style={{ gap: 'var(--space-8)' }}>
                            <div>
                                <h4 style={{ color: 'var(--text-primary)', marginBottom: 'var(--space-3)', fontSize: 'var(--text-base)' }}>Documents Required</h4>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                                    {["Valid passport (6+ months validity)", "Saudi residence permit (Iqama) if applicable", "Destination country visa (check in advance)", "Vehicle registration (if using own car)", "Health insurance documentation"].map((d, i) => (
                                        <li key={i} style={{ display: 'flex', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-body)', alignItems: 'flex-start' }}>
                                            <span style={{ color: 'var(--accent-primary)', flexShrink: 0 }}>•</span> {d}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--text-primary)', marginBottom: 'var(--space-3)', fontSize: 'var(--text-base)' }}>Our Advice</h4>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                                    {["Check latest travel advisories before booking", "Allow extra time for border formalities", "Notify us of any special requirements", "Book at least 48 hours ahead for border trips", "WhatsApp us for latest crossing conditions"].map((d, i) => (
                                        <li key={i} style={{ display: 'flex', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-body)', alignItems: 'flex-start' }}>
                                            <span style={{ color: 'var(--accent-primary)', flexShrink: 0 }}>•</span> {d}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-8)', paddingTop: 'var(--space-6)', borderTop: '1px solid rgba(20, 23, 31, 0.08)' }}>
                            Visa and entry requirements vary by nationality and can change without notice — always confirm current requirements with the relevant embassy or an official government source before you travel. We are a transportation provider, not an immigration authority.
                        </p>
                    </div>
                </div>
            </section>

            {/* Private chauffeur vs self-driving, and why a private transfer */}
            <section className="section-lg">
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Choosing How to Cross</span>
                        <h2 className="section-title">Private Chauffeur vs. Self-Driving the Border</h2>
                    </div>
                    <div className="grid-2" style={{ marginBottom: 'var(--space-10)' }}>
                        <div className="card">
                            <h3 style={{ color: 'var(--accent)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-3)' }}>Private Chauffeur</h3>
                            <p style={{ color: 'var(--text-body)', lineHeight: 1.75 }}>
                                A licensed driver who already knows each crossing&apos;s checkpoint layout and peak-hour patterns handles the drive, so you&apos;re not learning a foreign country&apos;s road rules mid-journey. The same driver and vehicle stay with you through the crossing and on to your destination address, which keeps the paperwork and the queueing on our side rather than yours.
                            </p>
                        </div>
                        <div className="card">
                            <h3 style={{ color: 'var(--accent)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-3)' }}>Self-Driving or Rental Car</h3>
                            <p style={{ color: 'var(--text-body)', lineHeight: 1.75 }}>
                                A realistic option if you already hold the correct cross-border vehicle insurance and documentation and are comfortable driving unfamiliar roads and checkpoint procedures yourself. On the longer corridors — Riyadh to Dubai or Doha to Riyadh, for instance — that also means several continuous hours behind the wheel rather than being free to rest, work, or manage the trip for a family or group.
                            </p>
                        </div>
                    </div>

                    <div className="section-header centered">
                        <span className="section-eyebrow">The Case for a Private Transfer</span>
                        <h2 className="section-title">Why Choose a Private Cross-Border Transfer?</h2>
                    </div>
                    <div className="grid-2" style={{ gap: 'var(--space-8)' }}>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {[
                                "One booking covers the full journey, door to door, instead of arranging transport separately on each side of the border.",
                                "A driver who already knows the specific checkpoint — not a generic rental-car crossing for the first time.",
                                "Door-to-door pickup and drop-off, from a Saudi hotel or airport straight through to your destination address.",
                            ].map((item, i) => (
                                <li key={i} style={{ display: 'flex', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-body)', alignItems: 'flex-start' }}>
                                    <CheckCircleIcon size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} /> {item}
                                </li>
                            ))}
                        </ul>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {[
                                "Executive vehicle options for business travelers and delegations, not just a standard sedan.",
                                "A private vehicle for your group only — comfortable for the multi-hour drives that come with the longer corridors (Riyadh–Dubai, Doha–Riyadh).",
                                "Real-time WhatsApp coordination if a flight is delayed or a crossing is busier than expected.",
                            ].map((item, i) => (
                                <li key={i} style={{ display: 'flex', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--text-body)', alignItems: 'flex-start' }}>
                                    <CheckCircleIcon size={16} style={{ color: 'var(--accent)', flexShrink: 0, marginTop: 2 }} /> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Vehicle Options */}
            <section className="section-lg" style={{ background: 'var(--bg-subtle)' }}>
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Fleet</span>
                        <h2 className="section-title">Vehicle Options for Cross-Border Travel</h2>
                    </div>
                    <div className="grid-4">
                        {FLEET_TIERS.map((tier) => (
                            <div key={tier.id} className="card" style={{ textAlign: 'center', padding: 0, overflow: 'hidden' }}>
                                <div style={{ position: 'relative', width: '100%', height: 160 }}>
                                    <Image
                                        src={tier.image}
                                        alt={`${tier.name} — ${tier.models}`}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                    />
                                </div>
                                <div style={{ padding: 'var(--space-6)' }}>
                                    <h3 style={{ fontSize: 'var(--text-lg)' }}>{tier.name}</h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-xs)', marginBottom: 'var(--space-2)' }}>{tier.models}</p>
                                    <p style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 'var(--text-sm)', marginBottom: 'var(--space-2)' }}>
                                        Up to {tier.maxPassengers} passengers · {tier.maxLuggage} bags
                                    </p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: 'var(--text-sm)' }}>{tier.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Reviews */}
            {/* A "What Travelers Say" section stood here with three five-star
                reviews from Faisal M., Abdulrahman S. and Khalid M. All three were
                invented, so the section was removed rather than refilled. */}

            {/* FAQ */}
            <section className="section-lg" style={{ background: 'var(--bg-subtle)' }}>
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">FAQ</span>
                        <h2 className="section-title">Border Crossing — Frequently Asked Questions</h2>
                    </div>
                    <div style={{ maxWidth: 780, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                        {faqs.map((f, i) => (
                            <div key={i} className="card" style={{ padding: 'var(--space-6) var(--space-8)' }}>
                                <h3 style={{ color: 'var(--accent)', fontSize: 'var(--text-base)', marginBottom: 'var(--space-3)' }}>{f.q}</h3>
                                <p style={{ color: 'var(--text-body)', marginBottom: 0 }}>{f.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Country-level journey pages */}
            <RelatedLinks
                title="Plan Your Cross-Border Journey"
                links={[
                    { href: "/saudi-arabia-to-bahrain-taxi-service", label: "Saudi Arabia to Bahrain" },
                    { href: "/saudi-arabia-to-qatar-taxi-service", label: "Saudi Arabia to Qatar" },
                    { href: "/saudi-arabia-to-uae-taxi-service", label: "Saudi Arabia to UAE" },
                    { href: "/saudi-arabia-to-kuwait-taxi-service", label: "Saudi Arabia to Kuwait" },
                    { href: "/saudi-arabia-to-jordan-land-transfer", label: "Saudi Arabia to Jordan" },
                ]}
            />

            {/* Specific route pages */}
            <RelatedLinks
                title="Popular Specific Cross-Border Routes"
                links={[
                    { href: "/dammam-to-bahrain-taxi-service", label: "Dammam → Bahrain" },
                    { href: "/khobar-to-bahrain-taxi-service", label: "Khobar → Bahrain" },
                    { href: "/jubail-to-bahrain-taxi-service", label: "Jubail → Bahrain" },
                    { href: "/dammam-airport-to-bahrain-taxi-service", label: "Dammam Airport → Bahrain" },
                    { href: "/bahrain-to-dammam-taxi-service", label: "Bahrain → Dammam" },
                    { href: "/dammam-airport-to-qatar-taxi-service", label: "Dammam Airport → Qatar" },
                    { href: "/qatar-to-dammam-taxi-service", label: "Qatar → Dammam" },
                    { href: "/qatar-to-riyadh-taxi-service", label: "Qatar → Riyadh" },
                    { href: "/riyadh-to-qatar-taxi-service", label: "Riyadh → Qatar" },
                    { href: "/dammam-airport-to-riyadh-taxi-service", label: "Dammam Airport → Riyadh" },
                    { href: "/dammam-airport-to-khafji-taxi-service", label: "Dammam Airport → Khafji" },
                    { href: "/khafji-to-dammam-airport-taxi-service", label: "Khafji → Dammam Airport" },
                    { href: "/khafji-to-kuwait-taxi-service", label: "Khafji → Kuwait" },
                    { href: "/kuwait-to-khafji-taxi-service", label: "Kuwait → Khafji" },
                    { href: "/dammam-to-kuwait-taxi-service", label: "Dammam → Kuwait" },
                    { href: "/kuwait-to-dammam-taxi-service", label: "Kuwait → Dammam" },
                    { href: "/kuwait-to-riyadh-taxi-service", label: "Kuwait → Riyadh" },
                    { href: "/riyadh-to-kuwait-taxi-service", label: "Riyadh → Kuwait" },
                    { href: "/riyadh-to-bahrain-taxi-service", label: "Riyadh → Bahrain" },
                    { href: "/bahrain-to-riyadh-taxi-service", label: "Bahrain → Riyadh" },
                    { href: "/dammam-to-abu-dhabi-taxi-service", label: "Dammam → Abu Dhabi" },
                    { href: "/abu-dhabi-to-dammam-taxi-service", label: "Abu Dhabi → Dammam" },
                    { href: "/dammam-to-dubai-taxi-service", label: "Dammam → Dubai" },
                    { href: "/dubai-to-dammam-taxi-service", label: "Dubai → Dammam" },
                    { href: "/riyadh-to-dubai-taxi-service", label: "Riyadh → Dubai" },
                    { href: "/dubai-to-riyadh-taxi-service", label: "Dubai → Riyadh" },
                ]}
            />

            {/* CTA Banner */}
            <section style={{
                background: 'linear-gradient(140deg, var(--bg-primary) 0%, var(--bg-dark) 60%, var(--navy-light) 100%)',
                padding: 'var(--space-20) 0',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}>
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)',
                    backgroundSize: '30px 30px',
                    pointerEvents: 'none',
                }} />
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <h2 style={{ color: 'var(--white)', fontSize: 'var(--text-4xl)', marginBottom: 'var(--space-4)' }}>
                        Planning a Border Crossing?
                    </h2>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--text-lg)', maxWidth: 560, margin: '0 auto var(--space-10)', lineHeight: 1.8 }}>
                        Get in touch now so we can arrange your transport, advise on documents,
                        and ensure a hassle-free journey across the border.
                    </p>
                    <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link href="/book-online" className="btn btn-primary btn-lg">
                            Book Now
                        </Link>
                        <a data-wa-cta="closing-cta" href={WHATSAPP_URL} className="btn btn-whatsapp btn-lg" target="_blank" rel="noopener noreferrer">
                            <MessageIcon size={18} /> WhatsApp Us
                        </a>
                    </div>
                </div>
            </section>
        </main>
        </>
    );
}
