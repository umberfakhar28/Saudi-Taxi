import Link from '@/components/IntentLink';
import { MessageIcon, MailIcon, MapPinIcon, InstagramIcon, FacebookIcon, WhatsAppIcon, ChevronDownIcon } from './Icons';
import Logo from './Logo';
import styles from './Footer.module.css';
import CookieSettingsLink from './CookieSettingsLink';
import { FooterAccordions, FooterLangSwitch } from './FooterClient';
import { WHATSAPP_URL, PHONE_DISPLAY, INSTAGRAM_URL, FACEBOOK_URL } from '@/lib/contact';

/*
 * Arabic footer: the same redesign as Footer.tsx (28 Nov 2026), right to
 * left. Every existing link keeps its URL and its text; the WhatsApp card
 * and the language switch are the only additions.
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

const ArabicFooter = () => {
    return (
        <footer className={`${styles.footer} ${styles.footerAr}`}>
            <FooterAccordions />
            <div className="container">
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <div className={styles.footerLogoLink}>
                            <Logo size={32} variant="white" />
                        </div>
                        <p className={styles.text}>
                            شريكك الموثوق لخدمات النقل والتاكسي في جميع أنحاء المملكة العربية السعودية منذ عام 2014.
                        </p>
                        <p className={styles.address}>
                            <MapPinIcon className={styles.contactIcon} size={16} />
                            مركزنا الرياض · في السعودية ودول الخليج
                        </p>
                        <div className={styles.socialLinks}>
                            <a data-wa-cta="footer-social" href={WHATSAPP_URL} className={styles.socialLink} aria-label="واتساب" target="_blank" rel="noopener noreferrer">
                                <MessageIcon size={18} />
                            </a>
                            <a href="mailto:info@gulftripservice.com" className={styles.socialLink} aria-label="بريد إلكتروني">
                                <MailIcon size={18} />
                            </a>
                            <a href={INSTAGRAM_URL} className={styles.socialLink} aria-label="إنستغرام" target="_blank" rel="noopener noreferrer">
                                <InstagramIcon size={17} />
                            </a>
                            <a href={FACEBOOK_URL} className={styles.socialLink} aria-label="فيسبوك" target="_blank" rel="noopener noreferrer">
                                <FacebookIcon size={17} />
                            </a>
                        </div>
                    </div>

                    <div className={styles.bookCard}>
                        <span className={styles.bookCardIcon} aria-hidden="true"><WhatsAppIcon size={26} /></span>
                        <div>
                            <p className={styles.bookCardTitle}>اذهب إلى أي مكان.</p>
                            <p className={styles.bookCardText}>الحجز عبر واتساب سهل وسريع.</p>
                        </div>
                        <a data-wa-cta="footer-card" href={WHATSAPP_URL} className={`btn btn-whatsapp btn-sm ${styles.bookCardCta}`} target="_blank" rel="noopener noreferrer">
                            <WhatsAppIcon size={15} /> احجز عبر واتساب
                        </a>
                    </div>
                </div>

                <div className={`${styles.grid} ${styles.gridAr}`}>
                    <Column title="خدماتنا">
                        <li className={styles.listItem}><Link href="/ar/border-crossing" className={styles.link}>عبور الحدود</Link></li>
                        <li className={styles.listItem}><Link href="/airport-transfers" className={styles.link}>النقل من المطار</Link></li>
                        <li className={styles.listItem}><Link href="/ar/umrah-transport-package" className={styles.link}>باقة نقل العمرة</Link></li>
                        <li className={styles.listItem}><Link href="/ar/hotel-transfers" className={styles.link}>التوصيل الفندقي</Link></li>
                        <li className={styles.listItem}><Link href="/ar/private-taxi" className={styles.link}>تاكسي خاص</Link></li>
                        <li className={styles.listItem}><Link href="/ar/ziyarat-services-in-saudi-arabia" className={styles.link}>خدمات الزيارة</Link></li>
                        <li className={styles.listItem}><Link href="/ar/corporate-transportation-services" className={styles.link}>نقل الشركات</Link></li>
                        <li className={styles.listItem}><Link href="/ar/fleet" className={styles.link}>أسطولنا</Link></li>
                    </Column>

                    <Column title="الرحلات عبر الحدود">
                        <li className={styles.listItem}><Link href="/ar/dammam-to-bahrain-taxi-service" className={styles.link}>الدمام ← البحرين</Link></li>
                        <li className={styles.listItem}><Link href="/ar/dammam-airport-to-bahrain-taxi-service" className={styles.link}>مطار الدمام ← البحرين</Link></li>
                        <li className={styles.listItem}><Link href="/ar/dammam-airport-to-qatar-taxi-service" className={styles.link}>مطار الدمام ← قطر</Link></li>
                        <li className={styles.listItem}><Link href="/ar/bahrain-to-dammam-taxi-service" className={styles.link}>البحرين ← الدمام</Link></li>
                        {/* Origin first, like its neighbours (label corrected Nov 2026). */}
                        <li className={styles.listItem}><Link href="/ar/riyadh-to-qatar-taxi-service" className={styles.link}>الرياض ← قطر</Link></li>
                        {/* These three give the Arabic route pages a path between
                            each other (they were the least-visible Arabic pages in
                            Search Console, Oct–Nov 2026). */}
                        <li className={styles.listItem}><Link href="/ar/qatar-to-riyadh-taxi-service" className={styles.link}>الدوحة ← الرياض</Link></li>
                        <li className={styles.listItem}><Link href="/ar/riyadh-to-bahrain-taxi-service" className={styles.link}>الرياض ← البحرين</Link></li>
                        <li className={styles.listItem}><Link href="/ar/riyadh-to-kuwait-taxi-service" className={styles.link}>الرياض ← الكويت</Link></li>
                        {/* Arabic UAE route twins, Dec 2026 */}
                        <li className={styles.listItem}><Link href="/ar/riyadh-to-abu-dhabi-taxi-service" className={styles.link}>الرياض ← أبوظبي</Link></li>
                        <li className={styles.listItem}><Link href="/ar/dammam-to-abu-dhabi-taxi-service" className={styles.link}>الدمام ← أبوظبي</Link></li>
                        <li className={styles.listItem}><Link href="/ar/doha-to-dubai-taxi-service" className={styles.link}>الدوحة ← دبي</Link></li>
                    </Column>

                    <Column title="معلومات الاتصال">
                        <li className={`${styles.listItem} ${styles.contactItem}`}>
                            <MessageIcon className={styles.contactIcon} size={16} />
                            <span className={styles.contactLine}>
                                <a data-wa-cta="footer-contact" href={WHATSAPP_URL} className={styles.link} target="_blank" rel="noopener noreferrer">واتساب <span dir="ltr">{PHONE_DISPLAY}</span></a>
                                <span className={styles.badge}>24/7</span>
                            </span>
                        </li>
                        <li className={`${styles.listItem} ${styles.contactItem}`}>
                            <MailIcon className={styles.contactIcon} size={16} />
                            <a href="mailto:info@gulftripservice.com" className={styles.link} dir="ltr">info@gulftripservice.com</a>
                        </li>
                    </Column>
                </div>

                <div className={styles.bottom}>
                    <div className={styles.copyright}>
                        &copy; {new Date().getFullYear()} Gulf Trip Service. جميع الحقوق محفوظة.
                    </div>
                    <FooterLangSwitch current="ar" />
                    <div className={styles.bottomLinks}>
                        <Link href="/ar/about-us" className={styles.bottomLink}>من نحن</Link>
                        <Link href="/ar/testimonials" className={styles.bottomLink}>آراء العملاء</Link>
                        <Link href="/ar/our-gallery" className={styles.bottomLink}>معرض الصور</Link>
                        <Link href="/ar/contact-us" className={styles.bottomLink}>تواصل معنا</Link>
                        <Link href="/ar/book-online" className={styles.bottomLink}>احجز الآن</Link>
                        <CookieSettingsLink className={styles.bottomLink} label="إعدادات ملفات تعريف الارتباط" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default ArabicFooter;
