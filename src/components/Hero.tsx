import { ShieldCheck } from 'lucide-react';
import HeroSearchBar from './HeroSearchBar';
import FlightDisruptionBanner from './FlightDisruptionBanner';
import SocialProof from './SocialProof';
import { bookingVehicles } from '@/lib/fleetShowcase';
import styles from './Hero.module.css';

const TEXT = {
    en: {
        badge: 'Trusted private transfers across Saudi Arabia & the GCC',
        h1: <>Book a Private Taxi with Driver <em>in Saudi Arabia</em>, Online</>,
        sub: 'Airport transfers, intercity and cross-border trips to Bahrain, Qatar, the UAE and Kuwait, and Umrah transport with professional English-speaking drivers. Fixed fares, 24/7.',
    },
    ar: {
        badge: 'خدمات نقل خاصة موثوقة في السعودية ودول الخليج',
        h1: <>احجز تاكسي خاص مع سائق <em>في السعودية</em> أونلاين</>,
        sub: 'توصيل من وإلى المطارات، ورحلات بين المدن وعبر الحدود إلى البحرين وقطر والإمارات والكويت، ونقل العمرة مع سائقين محترفين يتحدثون الإنجليزية. أسعار ثابتة على مدار الساعة.',
    },
};

/**
 * Homepage hero (redesign 30 Nov 2026, follow-up the same day), laid out
 * like a travel-site search hero:
 *
 *   navy block: badge, H1, subheading, then the form's tabs
 *   the booking card on the navy block's bottom edge (half navy, half white)
 *   on white: return-trip switch, trust row, WhatsApp quote link
 *   then the Riyadh flight notice (English only: the airports comparison
 *   page has no Arabic version) and the trust strip.
 *
 * The overlap is done with one fixed number per screen size, --hero-pull
 * (Hero.module.css): the navy block ends that far below its text, and the
 * form is pulled up by the same amount. Nothing is measured in the browser,
 * so nothing moves after the page loads (no layout shift).
 *
 * The navbar floats over the top of the navy block on "/" (PublicLayout).
 *
 * The stage is #book: the fleet cards' "Select in form" links (Dec 2026)
 * scroll here and fill the Vehicle field, which appears only then.
 */
export default function Hero({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
    const t = TEXT[locale];
    return (
        <div className={`${styles.heroWrap} ${locale === 'ar' ? styles.heroAr : ''}`}>
            <section className={styles.hero}>
                <div className={styles.pattern} aria-hidden="true" />
                <div className={`container ${styles.content}`}>
                    <p className={styles.badge}>
                        <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" className={styles.badgeIcon} />
                        {t.badge}
                    </p>
                    <h1 className={styles.title}>{t.h1}</h1>
                    <p className={styles.subtitle}>{t.sub}</p>
                </div>
            </section>

            <div id="book" className={`container ${styles.stage}`}>
                <HeroSearchBar locale={locale} vehicles={bookingVehicles(locale)} listenForFill vehicleOnDemand />
            </div>

            {locale === 'en' && (
                <div className={`container ${styles.notice}`}>
                    <FlightDisruptionBanner />
                </div>
            )}

            <SocialProof locale={locale} />
        </div>
    );
}
