import Link from "@/components/IntentLink";
import { CalendarClock, Car, Clock, CreditCard, HelpCircle, Languages, Mail, MapPinned, MessageCircle, Tag } from "lucide-react";
import CompanyHero from "@/components/company/CompanyHero";
import ContactForm from "@/components/company/ContactForm";
import { WhatsAppIcon } from "@/components/Icons";
import { EMAIL, FACEBOOK_URL, INSTAGRAM_URL, PHONE_DISPLAY, waLink } from "@/lib/contact";
import { localizedPath } from "@/lib/bilingualPages";
import { CONTACT_EN, COMPANY_NEW_TAB, type Lang } from "@/lib/companyPages";
import { CONTACT_AR } from "@/lib/ar/companyPagesAr";
import co from "./company.module.css";
import s from "./contactPage.module.css";

/**
 * /contact-us and /ar/contact-us (Dec 2026 redesign). Server page: hero,
 * three channels (WhatsApp first: the only live line, no calls), a "what to
 * tell us" checklist beside the form, quick links and the closing band.
 * Only ContactForm is client-side.
 *
 * WhatsApp-only rule: no tel: links anywhere; the number is shown as text
 * for people saving it. Location (owner, 15 Dec 2026): "Riyadh is our hub",
 * no street address, nothing that presents the company as licensed.
 */

const I = { size: 20, strokeWidth: 2, "aria-hidden": true } as const;
const QUICK_ICONS = [Tag, CalendarClock, Car, HelpCircle];

export default function ContactPage({ locale = "en" }: { locale?: Lang }) {
  const c = locale === "ar" ? CONTACT_AR : CONTACT_EN;
  const href = (p: string) => localizedPath(p, locale);
  const newTab = <span className="sr-only"> {COMPANY_NEW_TAB[locale]}</span>;

  return (
    <main className={co.page}>
      <CompanyHero
        lang={locale}
        crumbs={c.crumbs}
        badge={<><MessageCircle {...I} size={14} /> {c.hero.badge}</>}
        title={<>{c.hero.h1[0]}<em>{c.hero.h1[1]}</em></>}
        sub={c.hero.sub}
        stats={[["24/7", c.hero.stats[0]], ["4", c.hero.stats[1]], ["5", c.hero.stats[2]]]}
        image={{ src: "/hero-slider/gulftripservice-premium-chauffeur-service.webp", alt: c.hero.alt, position: "60% center" }}
      >
        <a href={waLink(c.waText)} data-wa-cta="contact-hero" target="_blank" rel="noopener noreferrer" className={co.wa}>
          <WhatsAppIcon size={17} /> {c.hero.chat}
        </a>
        <a href="#contact-form" className={co.ghostLight}>{c.hero.send}</a>
      </CompanyHero>

      {/* ── Channels ── */}
      <section className={co.sec} aria-label={c.channelsAria}>
        <div className={`container ${s.channels}`}>
          <div className={`${s.channel} ${s.waCard}`}>
            <span className={s.live}>{c.wa.live}</span>
            <div className={s.channelTop}>
              <span className={s.channelIco}><WhatsAppIcon size={24} /></span>
              <h2>{c.wa.title}</h2>
            </div>
            <p className={s.big}>{PHONE_DISPLAY}</p>
            <p>{c.wa.text}</p>
            <div className={s.btnRow}>
              <a href={waLink(c.waText)} data-wa-cta="contact-info-card" target="_blank" rel="noopener noreferrer" className={s.waWhite}>
                <WhatsAppIcon size={17} /> {c.wa.btn}
              </a>
            </div>
          </div>

          <div className={s.channel}>
            <div className={s.channelTop}>
              <span className={s.channelIco}><Mail {...I} /></span>
              <h2>{c.email.title}</h2>
            </div>
            <p className={s.big}>{EMAIL}</p>
            <p>{c.email.text}</p>
            <div className={s.btnRow}>
              <a href={`mailto:${EMAIL}`} className={s.smallLink}><Mail {...I} size={16} /> {c.email.btn}</a>
            </div>
          </div>

          <div className={s.channel}>
            <div className={s.channelTop}>
              <span className={s.channelIco}><MapPinned {...I} /></span>
              <h2>{c.where.title}</h2>
            </div>
            <p>{c.where.text}</p>
            <ul className={s.areas}>
              {c.where.countries.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <div className={`${s.btnRow} ${s.socials}`}>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={s.smallLink}>{c.where.instagram}{newTab}</a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={s.smallLink}>{c.where.facebook}{newTab}</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Form + what to tell us ── */}
      <section id="contact-form" className={`${co.sec} ${co.ivory}`} aria-labelledby="contact-form-title">
        <div className={`container ${s.formWrap}`}>
          <div className={s.guide}>
            <p className={co.kicker}>{c.guide.kicker}</p>
            <h2>{c.guide.title}</h2>
            <p>{c.guide.text}</p>
            <ol className={s.checklist}>
              {c.guide.items.map(([b, t]) => <li key={b}><span><strong>{b}</strong><small>{t}</small></span></li>)}
            </ol>
            <dl className={s.facts}>
              <div><dt><Clock {...I} size={14} /> {c.guide.hours[0]}</dt><dd>{c.guide.hours[1]}</dd></div>
              <div><dt><Languages {...I} size={14} /> {c.guide.langs[0]}</dt><dd>{c.guide.langs[1]}</dd></div>
            </dl>
          </div>
          <ContactForm locale={locale} />
        </div>
      </section>

      {/* ── Quick answers ── */}
      <section className={co.sec} aria-labelledby="contact-quick">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>{c.quick.kicker}</p>
            <h2 id="contact-quick">{c.quick.title}</h2>
          </header>
          <ul className={s.quick}>
            {c.quick.cards.map((q, i) => {
              const Icon = QUICK_ICONS[i % QUICK_ICONS.length];
              return (
                <li key={q.title}>
                  <Link href={href(q.href ?? "/")} className={s.quickCard}><Icon {...I} /><strong>{q.title}</strong><small>{q.text}</small></Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={co.final}>
        <div className="container">
          <div className={co.finalBox}>
            <h2>{c.final.title}</h2>
            <p>{c.final.text}</p>
            <div className={co.btns}>
              <a href={waLink(c.final.bookWa)} data-wa-cta="closing-cta" target="_blank" rel="noopener noreferrer" className={co.wa}>
                <WhatsAppIcon size={17} /> {c.final.book}
              </a>
              <Link href={href("/pay-online")} className={co.ghostLight}><CreditCard {...I} size={17} /> {c.final.pay}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
