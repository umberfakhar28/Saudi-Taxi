import Link from '@/components/IntentLink';
import { CircleCheck, ShieldCheck } from 'lucide-react';
import HeroSearchBar from './HeroSearchBar';
import FlightDisruptionBanner from './FlightDisruptionBanner';
import styles from './Hero.module.css';

const TEXT = {
    en: {
        badge: 'Trusted private transfers across Saudi Arabia & the GCC',
        h1: <>Book a Private Taxi with Driver <em>in Saudi Arabia</em>, Online</>,
        sub: 'Airport transfers, intercity and cross-border trips to Bahrain, Qatar, the UAE and Kuwait, and Umrah transport with professional chauffeurs. Fixed fares, 24/7.',
        chip: 'Free cancellation up to 24 hours before pickup',
    },
    ar: {
        badge: 'خدمات نقل خاصة موثوقة في السعودية ودول الخليج',
        h1: <>احجز تاكسي خاص مع سائق <em>في السعودية</em> أونلاين</>,
        sub: 'توصيل من وإلى المطارات، ورحلات بين المدن وعبر الحدود إلى البحرين وقطر والإمارات والكويت، ونقل العمرة مع سائقين محترفين. أسعار ثابتة على مدار الساعة.',
        chip: 'إلغاء مجاني حتى 24 ساعة قبل موعد الاستلام',
    },
};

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
 *
 * locale="ar": the same hero on /ar, in Arabic. The Arabic navbar has no
 * topbar above it (hence .heroAr), and the flight notice is left out: the
 * airports comparison page it links to has no Arabic version.
 */
export default function Hero({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
    const t = TEXT[locale];
    return (
        <section className={`${styles.hero} ${locale === 'ar' ? styles.heroAr : ''}`}>
            <div className={styles.pattern} aria-hidden="true" />
            <div className={`container ${styles.inner}`}>
                <div className={styles.content}>
                    <p className={styles.badge}>
                        <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" className={styles.badgeIcon} />
                        {t.badge}
                    </p>

                    <h1 className={styles.title}>{t.h1}</h1>

                    <p className={styles.subtitle}>{t.sub}</p>
                </div>

                <HeroSearchBar
                    locale={locale}
                    aside={
                        <Link href="/terms-conditions" className={styles.chip}>
                            <CircleCheck size={16} strokeWidth={2} aria-hidden="true" />
                            {t.chip}
                        </Link>
                    }
                />

                {locale === 'en' && <FlightDisruptionBanner />}
            </div>
        </section>
    );
}
