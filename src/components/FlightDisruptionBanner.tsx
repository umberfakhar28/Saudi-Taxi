import Link from '@/components/IntentLink';
import { ArrowRight, PlaneTakeoff } from 'lucide-react';
import styles from './FlightDisruptionBanner.module.css';

/**
 * Homepage callout for travellers whose Riyadh flight has fallen through.
 * Since the 30 Nov 2026 follow-up it sits on white under the booking form
 * (Hero.tsx), as a soft cream box with a gold text link.
 *
 * Why it exists: regional disruption has driven a step change in demand for
 * overland runs to alternative airports (see docs/seo-action-plan-2026-10.md
 * §0 — clicks went from ~3/day to ~30/day over 2026-10-08..11, concentrated
 * on the cross-border corridors). The homepage had no entry point for that
 * intent at all; /riyadh-alternative-airports had to be reached by search.
 *
 * Scope decisions, so a later edit doesn't undo them by accident:
 *
 * - Airports listed: Dammam, Bahrain, Doha, Jeddah and Dubai. Jeddah was
 *   added on 30 Nov 2026 (owner's brief): the comparison page this links to
 *   covers it as an option, even though there is no Riyadh->Jeddah transfer
 *   page (the comparison page sends that one to the quote form).
 * - Airport names are plain text, not inline links. The single link goes to
 *   the comparison page, which routes on to each transfer page.
 * - "Fixed fares" restates an existing site-wide claim
 *   (airportTransferConfig.ts `fixedFareNote`), not a new promise.
 */
export default function FlightDisruptionBanner() {
    return (
        <aside className={styles.banner} aria-labelledby="flight-disruption-heading">
            <PlaneTakeoff size={22} strokeWidth={2} aria-hidden="true" className={styles.icon} />

            <p className={styles.copy}>
                <strong id="flight-disruption-heading" className={styles.lead}>
                    Riyadh flight cancelled?
                </strong>{' '}
                We drive you from Riyadh to Dammam, Bahrain, Doha, Jeddah or Dubai airport.
                Fixed fares, one car for your group.
            </p>

            <Link href="/riyadh-alternative-airports" className={styles.cta}>
                Compare airports
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" className={styles.arrow} />
            </Link>
        </aside>
    );
}
