import type { ComponentType } from 'react';
import styles from './fleet.module.css';
import Link from '@/components/IntentLink';
import Image from 'next/image';
import { generatePageMetadata, SITE_CONFIG } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { waLink } from "@/lib/contact";
import {
    ShieldIcon, UserIcon, PackageIcon, WhatsAppIcon, ChevronRightIcon,
    BriefcaseIcon, CarIcon, MoonIcon, TargetIcon, PlaneIcon, CompassIcon,
    HeartIcon, ChauffeurCapIcon,
} from "@/components/Icons";
import { FLEET_CATEGORY_GUIDE, FLEET_VEHICLES, vehiclesFor } from "@/lib/fleetVehicles";
import FleetShowcase, { FleetGalleryGrid } from "@/components/FleetShowcase";
import { SHOWCASE, byCategory, galleryImages } from "@/lib/fleetShowcase";

export const metadata = generatePageMetadata({
    title: "Our Fleet: Sedans, SUVs & Vans with Driver in Saudi Arabia",
    brandSuffix: false,
    description: "Real photos of our cars with a driver: sedans, family MPVs, GMC Yukon and Tahoe SUVs, vans and minibuses, with seats, routes and starting fares.",
    path: "/fleet",
    hreflangPath: "/fleet",
    ogImage: "/og/fleet.webp",
    ogImageAlt: "Black Chevrolet Suburban from the Gulf Trip Service fleet, a private SUV with driver",
    keywords: [
        "taxi fleet Saudi Arabia",
        "executive sedan Saudi Arabia",
        "luxury SUV rental Saudi Arabia",
        "passenger van hire Saudi Arabia",
        "minibus rental Saudi Arabia",
        "touring coach rental Saudi Arabia",
        "premium taxi fleet",
    ],
});

/**
 * Five vehicle-type categories (not individual brands/models — see Fleet
 * page refresh brief). Each ties an exterior photo (§2 — Book by Vehicle
 * Type) to a matching interior photo (§3 — Travel in Comfort), both sourced
 * from public/fleet and converted to WebP. Passenger/luggage figures follow
 * the same tiering as src/lib/fleetConfig.ts's sedan/SUV/van rows, extended
 * with a minibus and touring-coach tier for the two larger categories that
 * config doesn't cover.
 */
const FLEET_CATEGORIES = [
    {
        slug: "executive-sedan",
        name: "Executive Sedan",
        exteriorImage: "/fleet/fleet-executive-sedan-exterior.webp",
        interiorImage: "/fleet/fleet-executive-sedan-interior.webp",
        passengers: "1–3",
        luggage: "2",
        description: "Refined, chauffeur-driven sedans for airport transfers and business travel — quiet, comfortable, and always on time.",
    },
    {
        slug: "luxury-suv",
        name: "Luxury SUV",
        exteriorImage: "/fleet/fleet-luxury-suv-exterior.webp",
        interiorImage: "/fleet/fleet-luxury-suv-interior.webp",
        passengers: "1–5",
        luggage: "4",
        description: "Spacious, commanding SUVs with extra legroom and luggage room — a comfortable choice for families and small groups.",
    },
    {
        slug: "passenger-van",
        name: "Passenger Van",
        exteriorImage: "/fleet/fleet-van-exterior.webp",
        interiorImage: "/fleet/fleet-van-interior.webp",
        passengers: "6–9",
        luggage: "8",
        description: "Roomy vans built for medium-size groups and families traveling together with a full set of luggage.",
    },
    {
        slug: "minibus",
        name: "Minibus",
        exteriorImage: "/fleet/fleet-minibus-exterior.webp",
        interiorImage: "/fleet/fleet-minibus-interior.webp",
        passengers: "10–22",
        luggage: "20",
        description: "Comfortable minibuses for Umrah groups and mid-size parties — reclining seats and generous room to move.",
    },
    {
        slug: "touring-coach",
        name: "Touring Coach",
        exteriorImage: "/fleet/fleet-coach-exterior.webp",
        interiorImage: "/fleet/fleet-coach-interior.webp",
        passengers: "23–50",
        luggage: "40",
        description: "Full-size touring coaches for large group transfers and multi-city itineraries — built for long-distance comfort.",
    },
] as const;

const CATEGORY_ICONS: Record<string, ComponentType<{ size?: number }>> = {
    executive: BriefcaseIcon,
    "everyday-sedans": CarIcon,
    "premium-suv": UserIcon,
    "premium-van": PackageIcon,
    "group-umrah": MoonIcon,
};

const BENEFITS = [
    {
        icon: TargetIcon,
        title: "Vehicle Matched to Your Group",
        text: "Reserve ahead and we'll match a vehicle to your passenger count, luggage, and journey type — not whatever happens to be free.",
    },
    {
        icon: PackageIcon,
        title: "Enough Space for Passengers & Luggage",
        text: "Avoid arriving to a car that's too small for your group. Confirming a vehicle in advance means the right seating and boot space are ready.",
    },
    {
        icon: ChauffeurCapIcon,
        title: "Professional Chauffeur Service",
        text: "Every vehicle comes with a licensed, professional driver — comfortable, private transportation from pickup to drop-off.",
    },
    {
        icon: PlaneIcon,
        title: "Reliable Airport Pickup & Meet & Greet",
        text: "Pre-booked airport transfers include meet-and-greet pickup and flight tracking, so your driver is waiting regardless of delays.",
    },
    {
        icon: CompassIcon,
        title: "Comfortable Intercity Travel",
        text: "Longer journeys between Saudi cities are more comfortable in a vehicle sized correctly for the trip, booked before you travel.",
    },
    {
        icon: HeartIcon,
        title: "Family-Friendly Transportation",
        text: "From premium SUVs to spacious vans, families can reserve a vehicle with enough room for children, car seats and luggage.",
    },
    {
        icon: MoonIcon,
        title: "Umrah Transportation",
        text: "Pilgrims traveling between airports, Makkah, Madinah and other destinations can pre-book a group van or minibus sized to the party.",
    },
    {
        icon: BriefcaseIcon,
        title: "Corporate & Executive Travel",
        text: "Business travelers can reserve an executive sedan or van in advance for a punctual, professional arrival at every meeting.",
    },
];

export default function FleetPage() {
    const schemas = [
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Fleet", path: "/fleet" }]),
        // The vehicles on this page, in card order. No prices here: the
        // cards' fares belong to routes, not to the vehicle.
        {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Gulf Trip Service fleet",
            itemListElement: byCategory(SHOWCASE).map((v, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: v.name.en,
                url: `${SITE_CONFIG.baseUrl}/fleet#vehicle-${v.slug}`,
                image: `${SITE_CONFIG.baseUrl}${v.images[0].src}`,
            })),
        },
    ];
    const showcaseSlugs = new Set(SHOWCASE.map((v) => v.slug));
    const onRequest = FLEET_VEHICLES.filter((v) => !showcaseSlugs.has(v.slug));

    return (
        <main>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />

            {/* 1 — Fleet Hero */}
            <section className={styles.hero}>
                <Image
                    src="/fleet/fleet-hero.webp"
                    alt="Gulf Trip Service premium fleet lineup — executive sedan, luxury SUV and passenger van in Saudi Arabia"
                    fill
                    priority
                    sizes="100vw"
                    className={styles.heroImage}
                    style={{ objectPosition: "center 70%" }}
                />
                <div className={styles.heroScrim} />
                <div className="container" style={{ position: "relative", zIndex: 2 }}>
                    <span className={styles.heroBadge}>
                        <ShieldIcon size={14} />
                        Our Fleet
                    </span>
                    <h1 className={styles.heroTitle}>
                        Our Fleet: Sedans, SUVs &amp; Vans <em>with Driver in Saudi Arabia</em>
                    </h1>
                    <p className={styles.heroSubtitle}>
                        Real photos of the cars our drivers use: sedans, family MPVs, full-size SUVs, vans and
                        minibuses, each with the routes it runs and a starting fare where we publish one.
                    </p>
                    <div className={styles.heroCtas}>
                        <Link href="/book-online" className="btn btn-primary btn-lg">
                            Book Now
                        </Link>
                        <a
                            href={waLink("Hi, I'd like to know more about your fleet.")}
                            data-wa-cta="hero"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn btn-whatsapp btn-lg ${styles.waDark}`}
                        >
                            <WhatsAppIcon size={18} /> WhatsApp
                        </a>
                    </div>
                    <div className={styles.heroBreadcrumb}>
                        <Link href="/">Home</Link>
                        <ChevronRightIcon size={12} style={{ display: "inline", verticalAlign: "middle" }} />
                        <span>Fleet</span>
                    </div>
                </div>
            </section>

            {/* 2 — The fleet, from the owner's own photos (Dec 2026): filter
                pills, cards with a photo gallery and lightbox, route/city
                tags, starting fares from the route data, WhatsApp and Book
                online. Data: src/lib/fleetShowcase.ts. */}
            <section className="section-lg" id="vehicles">
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Our Fleet</span>
                        <h2 className="section-title">Choose Your Car with Driver by Type</h2>
                        <p className="section-subtitle">
                            Every car comes with a licensed driver and is reserved for your party alone. Tap a
                            photo to see it larger; the tags show the routes and cities each car runs.
                        </p>
                    </div>

                    <FleetShowcase vehicles={SHOWCASE} lang="en" variant="full" />

                    <div className={styles.onRequest}>
                        <h3 className={styles.onRequestTitle}>More vehicles on request</h3>
                        <p className={styles.onRequestText}>
                            We also book these models for VIP, corporate and group trips:
                            message us with your date and we will confirm the car.
                        </p>
                        <ul className={styles.onRequestList}>
                            {onRequest.map((v) => (
                                <li key={v.slug}>
                                    <span className={styles.onRequestName}>{v.name}</span>
                                    <span className={styles.onRequestMeta}>{v.type} · up to {v.passengers} passengers</span>
                                    <Link href={`/book-online?vehicle=${v.slug}&vehicleName=${encodeURIComponent(v.name)}`} className={styles.onRequestLink}>
                                        Book<span className="sr-only"> the {v.name}</span> →
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <p className={styles.onRequestText}>
                            Popular routes: <Link href="/riyadh-to-qatar-taxi-service">Riyadh to Doha</Link>,{" "}
                            <Link href="/qatar-to-riyadh-taxi-service">Doha to Riyadh</Link>,{" "}
                            <Link href="/riyadh-to-kuwait-taxi-service">Riyadh to Kuwait</Link>,{" "}
                            <Link href="/riyadh-to-bahrain-taxi-service">Riyadh to Bahrain</Link> and{" "}
                            <Link href="/dammam-to-bahrain-taxi-service">Dammam to Bahrain</Link>.
                        </p>
                    </div>
                </div>
            </section>

            {/* 3 — Travel in Comfort / Vehicle Interiors */}
            <section className={`section-lg ${styles.interiorSection}`}>
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Passenger Comfort</span>
                        <h2 className="section-title">Travel in Comfort</h2>
                        <p className="section-subtitle">
                            Step inside — spacious, immaculately kept cabins designed for a smooth, relaxed ride
                            from pickup to destination.
                        </p>
                    </div>

                    <div className={styles.interiorGrid}>
                        {FLEET_CATEGORIES.map((cat) => (
                            <div key={cat.slug} className={styles.interiorCard}>
                                <Image
                                    src={cat.interiorImage}
                                    alt={`${cat.name} interior — premium cabin comfort, Gulf Trip Service`}
                                    fill
                                    className={styles.interiorImage}
                                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 18vw"
                                />
                                <div className={styles.interiorCaption}>
                                    <span>{cat.name} Interior</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4 — Find the Right Vehicle for Your Journey (category
                recommendations). A different card style from the exterior/
                interior grids above — icon-led, text-first, no photos —
                so it reads as guidance rather than a repeat of the fleet
                grid. */}
            <section className="section-lg">
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Vehicle Guide</span>
                        <h2 className="section-title">Find the Right Vehicle for Your Journey</h2>
                        <p className="section-subtitle">
                            Not sure which vehicle type fits your trip? Here&apos;s how our fleet categories
                            match up against the journeys travelers book most.
                        </p>
                    </div>

                    <p style={{ maxWidth: 820, margin: '0 auto var(--space-10)', textAlign: 'center', color: 'var(--text-body)', fontSize: 'var(--text-lg)', lineHeight: 1.8 }}>
                        Planning a private <Link href="/airport-transfers" style={{ color: 'var(--teal)', fontWeight: 600 }}>Saudi Arabia airport transfer</Link>, a
                        family trip, or <Link href="/umrah-taxi-services" style={{ color: 'var(--teal)', fontWeight: 600 }}>Umrah transportation</Link> for
                        a larger group? Each category below lists the vehicles best suited to that kind of journey, so you can book
                        the right fit the first time — or explore our <Link href="/routes" style={{ color: 'var(--teal)', fontWeight: 600 }}>intercity transfer routes</Link> if
                        you&apos;re traveling between cities.
                    </p>

                    <div className={styles.recommendGrid}>
                        {FLEET_CATEGORY_GUIDE.map((cat) => {
                            const Icon = CATEGORY_ICONS[cat.id] ?? CarIcon;
                            const vehicles = vehiclesFor(cat.vehicleSlugs);
                            return (
                                <div key={cat.id} className={styles.recommendCard}>
                                    <div className={styles.recommendIcon}><Icon size={24} /></div>
                                    <h3 className={styles.recommendTitle}>{cat.title}</h3>
                                    <p className={styles.recommendTagline}>{cat.tagline}</p>

                                    <div className={styles.recommendLabel}>Recommended Vehicles</div>
                                    <div className={styles.recommendVehicles}>
                                        {vehicles.map((v) => (
                                            <div key={v.slug} className={styles.recommendVehicleRow}>
                                                {v.name} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>· up to {v.passengers} passengers</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className={styles.recommendLabel}>Best For</div>
                                    <div className={styles.recommendBestForRow}>
                                        {cat.bestForList.map((b) => (
                                            <span key={b} className={styles.recommendChip}>{b}</span>
                                        ))}
                                    </div>

                                    <Link href="/book-online" className={`btn btn-secondary btn-sm ${styles.recommendCta}`}>
                                        Choose Your Vehicle
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* 5 — Compare Vehicles by Capacity, Comfort & Use. A single
                large, responsive comparison table — a different layout
                again from the card grids above. */}
            <section className={`section-lg ${styles.compareSection}`}>
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Compare</span>
                        <h2 className="section-title">Compare Vehicles by Capacity, Comfort &amp; Use</h2>
                    </div>

                    <p className={styles.compareIntro}>
                        Compare every vehicle in the Gulf Trip Service fleet side by side — passenger capacity,
                        luggage space, comfort level, and the journeys each one suits best — to choose confidently
                        before you book.
                    </p>

                    <div className={styles.compareTableWrapper}>
                        <table className={styles.compareTable}>
                            <caption>Gulf Trip Service fleet comparison — passenger capacity, luggage space and recommended use</caption>
                            <thead>
                                <tr>
                                    <th scope="col">Vehicle</th>
                                    <th scope="col">Type</th>
                                    <th scope="col">Passengers</th>
                                    <th scope="col">Luggage</th>
                                    <th scope="col">Comfort</th>
                                    <th scope="col">Best For</th>
                                    <th scope="col"><span className="sr-only">Book</span></th>
                                </tr>
                            </thead>
                            <tbody>
                                {FLEET_VEHICLES.map((v) => (
                                    <tr key={v.slug}>
                                        <th scope="row" className={styles.compareVehicleCell}>
                                            <span className={styles.compareVehicle}>
                                                <span className={styles.compareThumb}>
                                                    {v.image ? (
                                                        <Image
                                                            src={v.image}
                                                            alt={`${v.name} — ${v.type.toLowerCase()} in the Gulf Trip Service fleet`}
                                                            fill
                                                            sizes="96px"
                                                            className={styles.compareThumbImage}
                                                        />
                                                    ) : (
                                                        <CarIcon size={22} />
                                                    )}
                                                </span>
                                                {v.name}
                                            </span>
                                        </th>
                                        <td>{v.type}</td>
                                        <td>{v.passengers}</td>
                                        {/* A vehicle whose bag capacity is not
                                            confirmed shows a dash, not a guess. */}
                                        <td>{v.luggage === undefined ? "\u2014" : `${v.luggage} bags`}</td>
                                        <td>{v.comfort}</td>
                                        <td>{v.bestFor}</td>
                                        <td>
                                            <Link
                                                href={`/book-online?vehicle=${v.slug}&vehicleName=${encodeURIComponent(v.name)}`}
                                                className={styles.compareBookLink}
                                            >
                                                Book →
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className={styles.compareNotes}>
                        <p>
                            <strong>Choosing a vehicle for an airport transfer:</strong> an executive sedan or premium SUV covers
                            most solo and family arrivals comfortably — see our <Link href="/airport-transfers" style={{ color: 'var(--teal)', fontWeight: 600 }}>airport transfer services</Link> for
                            meet-and-greet pickup details at every major Saudi airport.
                        </p>
                        <p>
                            <strong>Choosing a vehicle for families or groups:</strong> luggage is usually the deciding factor
                            more than passenger count — a premium van or SUV gives a family room to breathe, while a minibus or
                            Sprinter suits larger parties traveling together.
                        </p>
                        <p>
                            <strong>Choosing a vehicle for Umrah:</strong> groups traveling between airports, Makkah and Madinah
                            are usually better served by a van or minibus than several sedans — browse our <Link href="/umrah-taxi-services" style={{ color: 'var(--teal)', fontWeight: 600 }}>Umrah transportation options</Link> for
                            package-specific guidance.
                        </p>
                        <p>
                            <strong>Choosing a vehicle for intercity travel:</strong> longer road journeys between cities are
                            more comfortable in an executive sedan or premium van — explore our <Link href="/routes" style={{ color: 'var(--teal)', fontWeight: 600 }}>intercity transfer routes</Link> or <Link href="/private-taxi" style={{ color: 'var(--teal)', fontWeight: 600 }}>private taxi service</Link> for
                            city-to-city options.
                        </p>
                        <p>
                            <strong>Choosing premium chauffeur transportation:</strong> for business travel or VIP arrivals,
                            an executive sedan with a professional chauffeur is the standard choice — see our <Link href="/corporate-transportation-services" style={{ color: 'var(--teal)', fontWeight: 600 }}>corporate transportation services</Link> for
                            details.
                        </p>
                    </div>
                </div>
            </section>

            {/* 5b — Vehicle details, one entry per model, grouped by the
                same categories as §4. GSC Part 2 (Dec 2026): the page had
                specs only as table cells; this gives each model a line on
                who it suits and how it compares with its neighbours. */}
            <section className="section-lg">
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Vehicle Details</span>
                        <h2 className="section-title">Every Vehicle in the Fleet</h2>
                        <p className="section-subtitle">
                            Seats and luggage are the most we put in each vehicle, with every passenger belted in.
                            If your group sits on a limit, choose the next size up.
                        </p>
                    </div>

                    {FLEET_CATEGORY_GUIDE.map((cat) => (
                        <div key={cat.id} className={styles.detailGroup}>
                            <h3 className={styles.detailGroupTitle}>{cat.title}</h3>
                            <div className={styles.detailGrid}>
                                {vehiclesFor(cat.vehicleSlugs).map((v) => (
                                    <article key={v.slug} className={styles.detailCard}>
                                        <h4 className={styles.detailName}>{v.name}</h4>
                                        <p className={styles.detailSpecs}>
                                            {v.type} · {v.passengers} passengers
                                            {v.luggage === undefined ? "" : ` · ${v.luggage} large bags`} · {v.comfort}
                                        </p>
                                        <p className={styles.detailNote}>{v.note}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    ))}

                    <p className={styles.compareIntro} style={{ marginTop: 'var(--space-10)', marginBottom: 0 }}>
                        Every booking includes a licensed driver, the fare is fixed per vehicle rather than per person, and
                        the vehicle is reserved for your party alone. For groups larger than one coach, or a mix of cars
                        for a <Link href="/wedding-transportation" style={{ color: 'var(--teal)', fontWeight: 600 }}>wedding</Link> or
                        a <Link href="/corporate-transportation-services" style={{ color: 'var(--teal)', fontWeight: 600 }}>corporate event</Link>, message
                        us with the head count and we will plan the vehicles.
                    </p>
                </div>
            </section>

            {/* 5c — Fleet gallery: every photo once, lazy-loaded. */}
            <section className={`section-lg ${styles.galleryBand}`} id="gallery">
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow">Gallery</span>
                        <h2 className="section-title">Fleet Gallery</h2>
                        <p className="section-subtitle">
                            Photos of our own cars, taken before trips. Number plates are blurred.
                        </p>
                    </div>
                    <FleetGalleryGrid images={galleryImages()} lang="en" />
                </div>
            </section>

            {/* 6 — Why Reserve Your Vehicle in Advance? Closing benefits +
                CTA, navy band matching the sitewide closing-CTA pattern
                used across every other page family. */}
            <section className={`section-lg ${styles.benefitsSection}`}>
                <div className="container">
                    <div className="section-header centered">
                        <span className="section-eyebrow" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'var(--line-dark)', color: 'var(--on-dark)' }}>Book Ahead</span>
                        <h2 className="section-title" style={{ color: 'var(--on-dark)' }}>Why Reserve Your Vehicle in Advance?</h2>
                        <p className="section-subtitle" style={{ color: 'var(--on-dark-muted)' }}>
                            Confirming your vehicle before you travel means the right car — and the right driver —
                            is ready when you land.
                        </p>
                    </div>

                    <div className={styles.benefitsGrid}>
                        {BENEFITS.map((b) => (
                            <div key={b.title} className={styles.benefitCard}>
                                <div className={styles.benefitIcon}><b.icon size={20} /></div>
                                <h3 className={styles.benefitTitle}>{b.title}</h3>
                                <p className={styles.benefitText}>{b.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className={styles.benefitsCtaRow}>
                        <Link href="/book-online" className="btn btn-primary btn-lg">
                            Book Your Ride
                        </Link>
                        <a
                            href={waLink("Hi, I'd like help choosing the right vehicle for my trip.")}
                            data-wa-cta="closing-cta"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn btn-whatsapp btn-lg ${styles.waDark}`}
                        >
                            <WhatsAppIcon size={18} /> WhatsApp Us
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
