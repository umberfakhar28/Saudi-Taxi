import Hero from "@/components/Hero";
import TrendingDestinations from "@/components/TrendingDestinations";
import Features from "@/components/Features";
import FAQSection from "@/components/FAQSection";
import VehiclesSection from "@/components/VehiclesSection";
import GccRouteMap from "@/components/GccRouteMap";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import Link from "@/components/IntentLink";
import Image from "next/image";
import { CheckCircleIcon } from "@/components/Icons";
import PopularRoutes from "@/components/PopularRoutes";
import ReviewsSection from "@/components/ReviewsSection";
import { AirportUmrahSection, BookingSteps, CrossBorderSection } from "@/components/HomeSections";
import { generatePageMetadata } from "@/lib/seo";
import AnimatedCounter from "@/components/AnimatedCounter";
import { homeFaqs, faqForSchema } from "@/lib/homeFaqs";
import { faqSchema, breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import styles from "./page.module.css";

export const metadata = generatePageMetadata({
  // Redesign 30 Nov 2026: query-based title (GSC: private taxi service,
  // car with driver, chauffeur service Riyadh, airport taxi service).
  title: "Taxi with Driver in Saudi Arabia | Book Online 24/7",
  brandSuffix: false,
  description: "Private taxi and car with driver in Saudi Arabia: airport transfers, intercity and cross-border trips, Umrah transport. Fixed fares, WhatsApp booking 24/7.",
  path: "/",
  hreflangPath: "/",
});

/* =======================================================================
   DATA
   ======================================================================= */

/* "15,000+ Happy Travelers" and a "100% Satisfaction Rate" were removed: the
   first is unverifiable, and the second is a rating claim with no reviews
   behind it. Years of experience, round-the-clock availability and the
   languages we answer in are all confirmed. */
const stats = [
  { number: "10+",     label: "Years Experience" },
  { number: "24/7",    label: "Availability" },
  { number: "365",     label: "Days a Year" },
  { number: "4",       label: "Languages Spoken" },
];


const whyUs = [
  "One car and one driver, door to door — across borders too",
  "Fixed fares displayed upfront — no surge pricing",
  "English, Arabic & Urdu-speaking drivers",
  "Real-time WhatsApp updates for every booking",
  "Modern SUVs, Sedans and Minivans available",
  "Accepts cash, card, and online payment",
];

/* =======================================================================
   PAGE
   ======================================================================= */

const homeSchemas = [
  faqSchema(faqForSchema(homeFaqs)),
  breadcrumbSchema([{ name: "Home", path: "/" }]),
];

export default function Home() {
  return (
    <main className={styles.homepage}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeSchemas) }} />
      {/* ═══════════════════════════════════════════════════════════════════
          HERO — navy band, H1, booking form, Riyadh flight notice
          ═══════════════════════════════════════════════════════════════════ */}
      <Hero />

      {/* Most Popular Private Transfer Routes (tabs, all cards in the HTML) */}
      <PopularRoutes />

      {/* What Our Travellers Say — real Trustpilot reviews (content/reviews.ts) */}
      <ReviewsSection />

      {/* Cross-Border Taxi to Bahrain, Qatar, UAE & Kuwait */}
      <CrossBorderSection />

      {/* Airport Taxi Service + Umrah Taxi & Ziyarat Transport */}
      <AirportUmrahSection />

      {/* ═══════════════════════════════════════════════════════════════════
          TRENDING DESTINATIONS — Popular Gulf cities
          ═══════════════════════════════════════════════════════════════════ */}
      <TrendingDestinations />

      {/* ═══════════════════════════════════════════════════════════════════
          VEHICLES — "Vehicles Available For Convenient Rides", replacing
          the old scrolling "Book by Vehicle Type" carousel in this slot
          (homepage revision brief §2).
          ═══════════════════════════════════════════════════════════════════ */}
      <VehiclesSection />

      {/* GCC route network map (Dec 2026): Riyadh hub, borders, route panel */}
      <GccRouteMap />

      {/* ═══════════════════════════════════════════════════════════════════
          WHY CHOOSE US / OUR PROMISE — large editorial photo (brief §3),
          benefit checklist redrawn as compact tiles rather than one long
          list, so the section reads as "multiple benefit cards."
          ═══════════════════════════════════════════════════════════════════ */}
      <section className="section-lg" style={{ background: 'var(--ivory)' }}>
        <div className="container">
          <div className={styles.ourPromiseRow}>

            {/* Navy card — the primary visual element. */}
            <div
              className={styles.ourPromiseCard}
              style={{
                background: 'var(--navy)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-12)',
                boxShadow: '0 20px 48px rgba(8, 24, 39, 0.25)',
              }}
            >
              <div className="section-header">
                <h2 className="section-title" style={{ color: 'var(--on-dark)' }}>
                  Why Choose Our Private Chauffeur Service
                </h2>
              </div>
              <p style={{ color: 'var(--on-dark)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-4)', lineHeight: 1.8 }}>
                We&apos;ve been serving Umrah pilgrims and travellers in Saudi Arabia for
                over a decade. Every aspect of our service is designed around your
                comfort and peace of mind.
              </p>
              <p style={{ color: 'var(--on-dark-muted)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-8)', lineHeight: 1.8 }}>
                Beyond the Holy Cities, we run dedicated services in{' '}
                <Link href="/services/madinah" style={{ color: 'var(--on-dark)', fontWeight: 600, textDecoration: 'underline' }}>Madinah</Link>,{' '}
                <Link href="/services/makkah" style={{ color: 'var(--on-dark)', fontWeight: 600, textDecoration: 'underline' }}>Makkah</Link>,{' '}
                <Link href="/services/taif" style={{ color: 'var(--on-dark)', fontWeight: 600, textDecoration: 'underline' }}>Taif</Link> and{' '}
                <Link href="/services/alula" style={{ color: 'var(--on-dark)', fontWeight: 600, textDecoration: 'underline' }}>AlUla</Link>, with the same fixed-rate, pre-booked chauffeur model.
              </p>

              {/* Benefit tiles — 2-column grid of compact, self-contained cards. */}
              <div className={styles.promiseTiles}>
                {whyUs.map((item, i) => (
                  <div key={i} className={styles.promiseTile}>
                    <CheckCircleIcon
                      size={18}
                      style={{ color: 'var(--success)', marginTop: '2px', flexShrink: 0 }}
                    />
                    <span style={{ color: 'var(--on-dark)', fontSize: 'var(--text-sm)', lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Large editorial photo — a real, equal-weight visual element,
                not a small accent thumbnail (brief §3, "large imagery"). */}
            <div className={styles.ourPromiseImage}>
              <Image
                src="/images/private-chauffeur-luggage-assistance-madinah.webp"
                alt="Gulf Trip Service chauffeur opening the car door for a guest, with the Prophet's Mosque in Madinah behind them"
                title="Private Chauffeur Service in Madinah, Saudi Arabia"
                fill
                sizes="(max-width: 780px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          BUILT AROUND YOUR COMFORT — from Features component (brief §4)
          ═══════════════════════════════════════════════════════════════════ */}
      <Features />

      {/* ═══════════════════════════════════════════════════════════════════
          SERVICES — the six service cards.
          ═══════════════════════════════════════════════════════════════════ */}
      <ServicesSection />

      {/* ═══════════════════════════════════════════════════════════════════
          STATS BANNER — navy background, gold numbers (Fix 3)
          ═══════════════════════════════════════════════════════════════════ */}
      <section
        style={{
          background: 'var(--navy)',
          padding: 'var(--space-16) 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative dot overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(var(--gold) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.06,
            pointerEvents: 'none',
          }}
        />
        <div className="container">
          <div className="grid-4" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
            {stats.map((stat, i) => (
              <div key={i}>
                {/* Number — gold-300, verified ~8:1 against navy */}
                <div className="stat-number" style={{ color: 'var(--gold-300)' }}>
                  <AnimatedCounter end={stat.number} />
                </div>
                {/* Label — text-on-dark-muted, verified ~8:1 against navy */}
                <div className="stat-label" style={{ color: 'var(--text-on-dark-muted)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════
          TESTIMONIALS — Real customer stories
          ═══════════════════════════════════════════════════════════════════ */}
      <TestimonialsSection />

      {/* Book a Car with Driver in 3 Easy Steps + the one closing CTA pair
          (replaces the old "Ready to Book Your Ride?" banner). */}
      <BookingSteps />

      {/* ═══════════════════════════════════════════════════════════════════
          FAQ — Repetition: consistent accordion style
          ═══════════════════════════════════════════════════════════════════ */}
      <FAQSection />
    </main>
  );
}
