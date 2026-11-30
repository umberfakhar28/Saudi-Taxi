import Link from '@/components/IntentLink';
import { CircleCheck, ShieldCheck } from 'lucide-react';
import HeroSearchBar from './HeroSearchBar';
import FlightDisruptionBanner from './FlightDisruptionBanner';
import styles from './Hero.module.css';

/**
 * Homepage hero (redesign, 30 Nov 2026). A plain navy band with a faint dot
 * pattern instead of the old photo slider: the H1 is the first thing to
 * paint, and there is no image to wait for.
 *
 * Order: badge, H1, one-line subheading, then the booking form with the
 * free-cancellation chip beside its tabs (policy confirmed by the owner on
 * 30 Nov, see /terms-conditions §2), then the Riyadh flight notice.
 * The old Book Now / WhatsApp buttons are gone: the form sits right below,
 * and the form's own "Instant quote on WhatsApp" link is the one WhatsApp
 * link left in the hero.
 *
 * The navbar floats over the top of this band on "/" (PublicLayout), so the
 * band starts with room for it.
 */
export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.pattern} aria-hidden="true" />
            <div className={`container ${styles.inner}`}>
                <div className={styles.content}>
                    <p className={styles.badge}>
                        <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" className={styles.badgeIcon} />
                        Trusted private transfers across Saudi Arabia &amp; the GCC
                    </p>

                    <h1 className={styles.title}>
                        Book a Private Taxi with Driver <em>in Saudi Arabia</em>, Online
                    </h1>

                    <p className={styles.subtitle}>
                        Airport transfers, intercity and cross-border trips to Bahrain, Qatar,
                        the UAE and Kuwait, and Umrah transport with professional chauffeurs.
                        Fixed fares, 24/7.
                    </p>
                </div>

                <HeroSearchBar
                    aside={
                        <Link href="/terms-conditions" className={styles.chip}>
                            <CircleCheck size={16} strokeWidth={2} aria-hidden="true" />
                            Free cancellation up to 24 hours before pickup
                        </Link>
                    }
                />

                <FlightDisruptionBanner />
            </div>
        </section>
    );
}
