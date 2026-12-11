import Link from '@/components/IntentLink';
import { ExternalLink, ShieldCheck, Star } from 'lucide-react';
import { TRUSTPILOT_URL, SHOW_TRUSTPILOT_ON_SITE } from '@/lib/trustpilot';
import styles from './SocialProof.module.css';

const TEXT = {
    en: {
        cancel: 'Free cancellation up to 24 hours before pickup',
        // Not 'Verified': Trustpilot labels every one of our reviews
        // 'Unprompted' (owner, 11 Dec 2026).
        reviews: 'Reviews',
        newTab: '(opens in a new tab)',
    },
    ar: {
        cancel: 'إلغاء مجاني حتى 24 ساعة قبل موعد الاستلام',
        reviews: 'التقييمات',
        newTab: '(تفتح في نافذة جديدة)',
    },
};

/**
 * Homepage trust strip (30 Nov 2026 follow-up): a thin full-width light
 * band under the booking form. Left: free cancellation (policy confirmed by
 * the owner, /terms-conditions §2). Right: the Trustpilot link, which shows
 * only while SHOW_TRUSTPILOT_ON_SITE is on (off 30 Nov – 4 Dec 2026 at the
 * owner's request). No rating or review count is shown: none is pulled live
 * from Trustpilot.
 */
export default function SocialProof({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
    const t = TEXT[locale];
    return (
        <div className={styles.strip}>
            <div className={`container ${styles.inner}`}>
                <Link href="/terms-conditions" className={styles.cancel}>
                    <ShieldCheck size={17} strokeWidth={2} aria-hidden="true" />
                    {t.cancel}
                </Link>

                {SHOW_TRUSTPILOT_ON_SITE && (
                    <a
                        href={TRUSTPILOT_URL}
                        target="_blank"
                        rel="noopener"
                        className={styles.trustpilot}
                    >
                        <span className={styles.star} aria-hidden="true">
                            <Star size={12} strokeWidth={0} fill="currentColor" />
                        </span>
                        {/* No aria-label: the name is the visible text (WCAG 2.5.3), with a
                            real space between the words. */}
                        <span className={styles.wordmark}>Trustpilot</span>{' '}
                        <span className={styles.reviews}>{t.reviews}</span>
                        <span className="sr-only"> {t.newTab}</span>
                        <ExternalLink size={13} strokeWidth={2} aria-hidden="true" className={styles.external} />
                    </a>
                )}
            </div>
        </div>
    );
}
