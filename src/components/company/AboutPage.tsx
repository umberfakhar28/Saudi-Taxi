import Image from "next/image";
import Link from "@/components/IntentLink";
import {
  ArrowLeft, ArrowRight, BadgeCheck, Car, Clock, Languages, MapPinned, MessageCircle, Route, ShieldCheck, Users,
} from "lucide-react";
import { LinkedInIcon } from "@/components/Icons";
import CompanyHero from "@/components/company/CompanyHero";
import ExpansionMap from "@/components/company/ExpansionMap";
import ReviewsSection from "@/components/ReviewsSection";
import { Wa } from "@/components/pageKit";
import { PANEL_ROUTES, CITIES_SERVED } from "@/content/gcc-map";
import { jsonLd } from "@/lib/jsonld";
import { localizedPath } from "@/lib/bilingualPages";
import { ABOUT_EN, type Lang } from "@/lib/companyPages";
import { ABOUT_AR } from "@/lib/ar/companyPagesAr";
import co from "./company.module.css";
import s from "./about.module.css";

/**
 * /about-us and /ar/about-us (Dec 2026 redesign). Owner's brief, 15 Dec
 * 2026: a warm, personal page — short CEO note, then how the company grew
 * from Riyadh (our hub): Riyadh → Doha → Kuwait → Dubai → the whole GCC,
 * plus Saudi intercity. No dates (none were given), no street address and
 * no licensing claims. Distances and times on the steps come from the
 * homepage route map (content/gcc-map.ts), so the two never disagree.
 *
 * Organization schema only: the Trustpilot reviews below are plain HTML on
 * purpose (see content/reviews.ts); rating markup must never be typed in.
 */

const I = { size: 20, strokeWidth: 2, "aria-hidden": true } as const;
const STEP_ROUTES = [undefined, "qatar", "kuwait", "uae"] as const;
const PROMISE_ICONS = [BadgeCheck, Route, MessageCircle, Car, ShieldCheck, Languages];

const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Gulf Trip Service",
  url: "https://gulftripservice.com",
};

export default function AboutPage({ locale = "en" }: { locale?: Lang }) {
  const c = locale === "ar" ? ABOUT_AR : ABOUT_EN;
  const Fwd = locale === "ar" ? ArrowLeft : ArrowRight;
  const href = (p: string) => localizedPath(p, locale);
  const route = (id?: string) => (id ? PANEL_ROUTES[locale].find((r) => r.id === id) : undefined);

  return (
    <main className={co.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ORGANIZATION) }} />
      <CompanyHero
        lang={locale}
        crumbs={c.crumbs}
        badge={<><MapPinned {...I} size={14} /> {c.hero.badge}</>}
        title={<>{c.hero.h1[0]}<em>{c.hero.h1[1]}</em>{c.hero.h1[2]}</>}
        sub={c.hero.sub}
        stats={[
          [locale === "ar" ? "+10" : "10+", c.hero.stats[0]],
          ["5", c.hero.stats[1]],
          [locale === "ar" ? `+${CITIES_SERVED}` : `${CITIES_SERVED}+`, c.hero.stats[2]],
          ["24/7", c.hero.stats[3]],
        ]}
        image={{
          src: "/images/doha-to-riyadh/kingdom-centre-riyadh.webp",
          srcSet: "/images/doha-to-riyadh/kingdom-centre-riyadh-400.webp 400w, /images/doha-to-riyadh/kingdom-centre-riyadh.webp 800w",
          alt: c.hero.alt,
          caption: <><MapPinned {...I} size={14} /> {c.hero.caption}</>,
        }}
      >
        <Wa text={c.waText} cta="about-hero" label={c.hero.wa} className={co.wa} />
        <a href="#our-journey" className={co.ghostLight}>{c.hero.journey}</a>
      </CompanyHero>

      {/* ── CEO note ── */}
      <section className={`${co.sec} ${co.ivory}`} aria-labelledby="about-note">
        <div className={`container ${s.founder}`}>
          <figure className={s.portrait}>
            <div className={s.portraitImg}>
              <Image src="/images/gulftripservice-ceo.png" alt={c.note.photoAlt} fill sizes="(max-width: 899px) 280px, 300px" style={{ objectFit: "cover", objectPosition: "center 20%" }} />
            </div>
            <figcaption>
              <strong>{c.note.name}</strong>
              <span>{c.note.role}</span>
              <a className={s.linkedin} href="https://www.linkedin.com/in/umber-fakhar-sqa/" target="_blank" rel="noopener noreferrer">
                <LinkedInIcon size={15} /> {c.note.linkedin}<span className="sr-only"> {c.note.newTab}</span>
              </a>
            </figcaption>
          </figure>

          <div className={s.note}>
            <span className={s.quoteMark} aria-hidden="true">{locale === "ar" ? "”" : "“"}</span>
            <p className={co.kicker}>{c.note.kicker}</p>
            <h2 id="about-note">{c.note.title}</h2>
            <p className={s.lead}>{c.note.lead}</p>
            {c.note.paras.map((p) => <p key={p}>{p}</p>)}
            <div className={s.sign}>
              <div>
                <strong>{c.note.name}</strong>
                <span> · {c.note.role}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── How we grew ── */}
      <section id="our-journey" className={`${co.sec} ${co.dark}`} aria-labelledby="about-journey">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>{c.journey.kicker}</p>
            <h2 id="about-journey">{c.journey.title}</h2>
            <p className={co.lede}>{c.journey.lede}</p>
          </header>

          <div className={s.journey}>
            <ExpansionMap label={c.journey.mapLabel} hub={c.journey.hub} lang={locale} />

            <ol className={s.steps}>
              {c.journey.steps.map((st, i) => {
                const r = route(STEP_ROUTES[i]);
                return (
                  <li key={st.title} className={s.step}>
                    <span className={s.stepNo} aria-hidden="true">{i + 1}</span>
                    <div className={s.stepCard}>
                      <span className={s.stepTag}>{c.journey.step} {i + 1} · {st.tag}</span>
                      <h3>{st.title}</h3>
                      <p>{st.text}</p>
                      {r && (
                        <ul className={s.stepFacts}>
                          <li><Route {...I} size={15} /> {r.distance}</li>
                          <li><Clock {...I} size={15} /> {r.time}</li>
                        </ul>
                      )}
                      <Link href={href(st.link.href)} className={s.stepLink}>{st.link.label} <Fwd {...I} size={15} /></Link>
                    </div>
                  </li>
                );
              })}
              <li className={`${s.step} ${s.stepNow}`}>
                <span className={s.stepNo} aria-hidden="true">5</span>
                <div className={s.stepCard}>
                  <span className={s.stepTag}>{c.journey.step} 5 · {c.journey.now.tag}</span>
                  <h3>{c.journey.now.title}</h3>
                  <p>{c.journey.now.text}</p>
                  <ul className={s.chips}>
                    {c.journey.now.links.map((l) => <li key={l.href}><Link href={href(l.href)}>{l.label}</Link></li>)}
                  </ul>
                </div>
              </li>
            </ol>
          </div>
          <p className={s.mapNote}>{c.journey.note}</p>
        </div>
      </section>

      {/* ── What we do today ── */}
      <section className={co.sec} aria-labelledby="about-today">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>{c.today.kicker}</p>
            <h2 id="about-today">{c.today.title}</h2>
            <p className={co.lede}>{c.today.lede}</p>
          </header>
          <ul className={s.services}>
            {c.today.services.map((sv) => (
              <li key={sv.href}>
                <Link href={href(sv.href)} className={s.service}>
                  <span className={s.serviceImg}>
                    <Image src={sv.img} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 380px" style={{ objectFit: "cover" }} />
                  </span>
                  <span className={s.serviceBody}>
                    <strong>{sv.title}</strong>
                    <small>{sv.text}</small>
                    <span className={s.go}>{c.today.more} <Fwd {...I} size={14} /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── How every trip works ── */}
      <section className={`${co.sec} ${co.ivory}`} aria-labelledby="about-promise">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>{c.promise.kicker}</p>
            <h2 id="about-promise">{c.promise.title}</h2>
          </header>
          <ul className={s.promises}>
            {c.promise.items.map((it, i) => {
              const Icon = PROMISE_ICONS[i % PROMISE_ICONS.length];
              return (
                <li key={it.title} className={s.promise}>
                  <span className={s.promiseIco}><Icon {...I} /></span>
                  <div>
                    <h3>{it.title}</h3>
                    <p>{it.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ReviewsSection lang={locale} id="about-reviews" />

      {/* ── Final ── */}
      <section className={co.final}>
        <div className="container">
          <div className={co.finalBox}>
            <h2>{c.final.title}</h2>
            <p>{c.final.text}</p>
            <div className={co.btns}>
              <Wa text={c.waText} cta="closing-cta" label={c.final.wa} className={co.wa} />
              <Link href={href("/fleet")} className={co.ghostLight}><Users {...I} size={17} /> {c.final.fleet}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
