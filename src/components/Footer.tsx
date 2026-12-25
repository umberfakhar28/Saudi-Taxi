import Link from '@/components/IntentLink';
import { MessageIcon, MailIcon, MapPinIcon, InstagramIcon, FacebookIcon, WhatsAppIcon, ChevronDownIcon } from './Icons';
import Logo from './Logo';
import HomeLogoLink from './HomeLogoLink';
import styles from './Footer.module.css';
import CookieSettingsLink from './CookieSettingsLink';
import { FooterAccordions, FooterLangSwitch } from './FooterClient';
import { WHATSAPP_URL, PHONE_DISPLAY, INSTAGRAM_URL, FACEBOOK_URL } from '@/lib/contact';
import { locationLinks } from '@/config/navigation';

/*
 * Footer redesign, 28 Nov 2026 (owner brief): design only. Every link the
 * footer had before keeps its URL and its anchor text; the two additions the
 * brief asked for are the WhatsApp booking card and the language switch.
 *
 * Layout: brand block and a WhatsApp card on top, the link columns in a
 * grid, then the bottom bar. On phones each column is an accordion: a
 * <details> that is open in the HTML (all links crawlable, and usable
 * without JavaScript) and closed by FooterAccordions on narrow screens.
 * Links use IntentLink: prefetch on hover, focus or touch, not on scroll.
 */

function Column({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <details className={styles.column} data-footer-acc open>
            <summary className={styles.summary}>
                <h3 className={styles.heading}>{title}</h3>
                <ChevronDownIcon size={16} className={styles.chevron} />
            </summary>
            <ul className={styles.list}>{children}</ul>
        </details>
    );
}

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <FooterAccordions />
            <div className="container">
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <HomeLogoLink className={styles.footerLogoLink}>
                            <Logo size={32} variant="white" />
                        </HomeLogoLink>
                        <p className={styles.text}>
                            Your trusted partner for reliable taxi and transportation services across Saudi Arabia, since 2014.
                        </p>
                        <p className={styles.address}>
                            <MapPinIcon className={styles.contactIcon} size={16} />
                            Riyadh hub · Across Saudi Arabia and the GCC
                        </p>
                        <div className={styles.socialLinks}>
                            <a data-wa-cta="footer-social" href={WHATSAPP_URL} className={styles.socialLink} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
                                <MessageIcon size={18} />
                            </a>
                            <a href="mailto:info@gulftripservice.com" className={styles.socialLink} aria-label="Email">
                                <MailIcon size={18} />
                            </a>
                            <a href={INSTAGRAM_URL} className={styles.socialLink} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                                <InstagramIcon size={17} />
                            </a>
                            <a href={FACEBOOK_URL} className={styles.socialLink} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                                <FacebookIcon size={17} />
                            </a>
                        </div>
                    </div>

                    <div className={styles.bookCard}>
                        <span className={styles.bookCardIcon} aria-hidden="true"><WhatsAppIcon size={26} /></span>
                        <div>
                            <p className={styles.bookCardTitle}>Go anywhere.</p>
                            <p className={styles.bookCardText}>WhatsApp booking makes it easy.</p>
                        </div>
                        <a data-wa-cta="footer-card" href={WHATSAPP_URL} className={`btn btn-whatsapp btn-sm ${styles.bookCardCta}`} target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon size={15} /> Book on WhatsApp
                        </a>
                    </div>
                </div>

                <div className={styles.grid}>
                    <Column title="Our Services">
                        <li className={styles.listItem}><Link href="/airport-transfers" className={styles.link}>Airport Transfers</Link></li>
                        <li className={styles.listItem}><Link href="/hotel-transfers" className={styles.link}>Hotel Transfers</Link></li>
                        <li className={styles.listItem}><Link href="/private-taxi" className={styles.link}>Private Taxi</Link></li>
                        <li className={styles.listItem}><Link href="/car-with-driver-saudi-arabia" className={styles.link}>Car with Driver</Link></li>
                        <li className={styles.listItem}><Link href="/umrah-transport-package" className={styles.link}>Umrah Transport Package</Link></li>
                        <li className={styles.listItem}><Link href="/ziyarat-services-in-saudi-arabia" className={styles.link}>Ziyarat Services</Link></li>
                        <li className={styles.listItem}><Link href="/border-crossing" className={styles.link}>Border Crossing</Link></li>
                    </Column>

                    <Column title="Locations">
                        {locationLinks.map((item) => (
                            <li key={item.href} className={styles.listItem}>
                                <Link href={item.href} className={styles.link}>{item.label}</Link>
                            </li>
                        ))}
                        <li className={styles.listItem}><Link href="/locations" className={`${styles.link} ${styles.more}`}>View All Locations →</Link></li>
                    </Column>

                    <Column title="Cross-Border Routes">
                        {/* The site's best-earning page; until Dec 2026 it was in neither the header nor the footer. */}
                        <li className={styles.listItem}><Link href="/riyadh-to-qatar-taxi-service" className={styles.link}>Riyadh → Doha</Link></li>
                        <li className={styles.listItem}><Link href="/dammam-to-bahrain-taxi-service" className={styles.link}>Dammam → Bahrain</Link></li>
                        <li className={styles.listItem}><Link href="/dammam-airport-to-bahrain-taxi-service" className={styles.link}>Dammam Airport → Bahrain</Link></li>
                        <li className={styles.listItem}><Link href="/dammam-airport-to-qatar-taxi-service" className={styles.link}>Dammam Airport → Qatar</Link></li>
                        <li className={styles.listItem}><Link href="/khafji-to-kuwait-taxi-service" className={styles.link}>Khafji → Kuwait</Link></li>
                        <li className={styles.listItem}><Link href="/saudi-arabia-to-kuwait-taxi-service" className={styles.link}>Saudi Arabia → Kuwait</Link></li>
                        <li className={styles.listItem}><Link href="/riyadh-to-dubai-taxi-service" className={styles.link}>Riyadh → Dubai</Link></li>
                        <li className={styles.listItem}><Link href="/dammam-to-abu-dhabi-taxi-service" className={styles.link}>Dammam → Abu Dhabi</Link></li>
                        {/* Full route list lives on /routes; this column stays a curated sample. */}
                        <li className={styles.listItem}><Link href="/routes" className={`${styles.link} ${styles.more}`}>View All Routes →</Link></li>
                    </Column>

                    <Column title="Tours & Quick Links">
                        <li className={styles.listItem}><Link href="/jeddah-city-tour-services-in-saudi-arabia" className={styles.link}>Jeddah City Tour</Link></li>
                        <li className={styles.listItem}><Link href="/reliable-alula-tour-taxi-service-in-saudi-arabia" className={styles.link}>AlUla Tour</Link></li>
                        <li className={styles.listItem}><Link href="/taif-ziyarat-taxi-service" className={styles.link}>Taif Ziyarat Tour</Link></li>
                        <li className={styles.listItem}><Link href="/blog" className={styles.link}>Travel Blog</Link></li>
                        <li className={styles.listItem}><Link href="/our-gallery" className={styles.link}>Our Gallery</Link></li>
                        <li className={styles.listItem}><Link href="/testimonials" className={styles.link}>Testimonials</Link></li>
                        <li className={styles.listItem}><Link href="/about-us" className={styles.link}>About Us</Link></li>
                        <li className={styles.listItem}><Link href="/contact-us" className={styles.link}>Contact Us</Link></li>
                        <li className={styles.listItem}><Link href="/privacy-policy" className={styles.link}>Privacy Policy</Link></li>
                    </Column>

                    <Column title="Contact Info">
                        <li className={`${styles.listItem} ${styles.contactItem}`}>
                            <MessageIcon className={styles.contactIcon} size={16} />
                            <span className={styles.contactLine}>
                                <a data-wa-cta="footer-contact" href={WHATSAPP_URL} className={styles.link} target="_blank" rel="noopener noreferrer">WhatsApp {PHONE_DISPLAY}</a>
                                <span className={styles.badge}>24/7</span>
                            </span>
                        </li>
                        <li className={`${styles.listItem} ${styles.contactItem}`}>
                            <MailIcon className={styles.contactIcon} size={16} />
                            <a href="mailto:info@gulftripservice.com" className={styles.link}>info@gulftripservice.com</a>
                        </li>
                    </Column>
                </div>

                <div className={styles.bottom}>
                    <div className={styles.copyright}>
                        &copy; {new Date().getFullYear()} Gulf Trip Service. All Rights Reserved.
                    </div>
                    <FooterLangSwitch current="en" />
                    <div className={styles.bottomLinks}>
                        <Link href="/privacy-policy" className={styles.bottomLink}>Privacy Policy</Link>
                        <Link href="/terms-conditions" className={styles.bottomLink}>Terms & Conditions</Link>
                        <Link href="/contact-us" className={styles.bottomLink}>Contact</Link>
                        <Link href="/about-us" className={styles.bottomLink}>About</Link>
                        <Link href="/book-online" className={styles.bottomLink}>Book Now</Link>
                        <Link href="/site-map" className={styles.bottomLink}>Site Map</Link>
                        <CookieSettingsLink className={styles.bottomLink} />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
