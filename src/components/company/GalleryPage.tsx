import Image from "next/image";
import Link from "@/components/IntentLink";
import { BookOpen, Camera, Car, Route } from "lucide-react";
import CompanyHero from "@/components/company/CompanyHero";
import GalleryGrid from "@/components/company/GalleryGrid";
import { Wa } from "@/components/pageKit";
import { localizedPath } from "@/lib/bilingualPages";
import { ALBUMS } from "@/lib/galleryData";
import { GALLERY_EN, type Lang } from "@/lib/companyPages";
import { GALLERY_AR } from "@/lib/ar/companyPagesAr";
import co from "./company.module.css";
import s from "./gallery.module.css";

/**
 * /our-gallery and /ar/our-gallery (Dec 2026 redesign): five albums with
 * cover cards, a sticky album bar, photo tiles that open a lightbox and link
 * to their page. All photos are files the site already has (lib/galleryData).
 * Both pages stay noindex: a photo page answers no search.
 */

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const MORE_ICONS = [Car, Route, BookOpen];
const total = ALBUMS.reduce((n, a) => n + a.photos.length, 0);
const realCount = ALBUMS.reduce((n, a) => n + a.photos.filter((p) => p.real).length, 0);

export default function GalleryPage({ locale = "en" }: { locale?: Lang }) {
  const c = locale === "ar" ? GALLERY_AR : GALLERY_EN;
  const href = (p: string) => localizedPath(p, locale);

  return (
    <main className={co.page}>
      <CompanyHero
        lang={locale}
        crumbs={c.crumbs}
        badge={<><Camera {...I} size={14} /> {c.hero.badge}</>}
        title={<>{c.hero.h1[0]}<em>{c.hero.h1[1]}</em>{c.hero.h1[2]}</>}
        sub={c.hero.sub}
        stats={[[String(total), c.hero.stats[0]], [String(realCount), c.hero.stats[1]], [String(ALBUMS.length), c.hero.stats[2]]]}
        image={{
          src: "/images/fleet/chevrolet-tahoe-gmc-yukon-lineup-800.webp",
          srcSet: "/images/fleet/chevrolet-tahoe-gmc-yukon-lineup-400.webp 400w, /images/fleet/chevrolet-tahoe-gmc-yukon-lineup-800.webp 800w",
          alt: c.hero.alt,
          caption: c.hero.caption,
        }}
      >
        <a href="#albums" className={co.gold}>{c.hero.browse}</a>
        <Wa text={c.waText} cta="gallery-hero" label={c.hero.ask} className={co.wa} />
      </CompanyHero>

      {/* ── Album covers ── */}
      <section id="albums" className={`${co.sec} ${co.ivory}`} aria-labelledby="g-albums">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>{c.albums.kicker}</p>
            <h2 id="g-albums">{c.albums.title}</h2>
          </header>
          <ul className={s.covers}>
            {ALBUMS.map((a) => (
              <li key={a.id}>
                <a href={`#${a.id}`} className={s.cover}>
                  <Image src={a.cover} alt="" fill sizes="(max-width: 640px) 72vw, (max-width: 1100px) 33vw, 240px" style={{ objectFit: "cover" }} />
                  <span className={s.coverText}>
                    <span>{c.photos(a.photos.length)}</span>
                    <strong>{a[locale].title}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav className={s.albumNav} aria-label={c.albums.nav}>
        <div className="container">
          <ul>
            {ALBUMS.map((a) => (
              <li key={a.id}><a href={`#${a.id}`}>{a[locale].title} <span>{a.photos.length}</span></a></li>
            ))}
          </ul>
        </div>
      </nav>

      {ALBUMS.map((a, i) => (
        <section key={a.id} id={a.id} className={`${co.sec} ${s.album} ${i % 2 ? co.ivory : ""}`} aria-labelledby={`g-${a.id}`}>
          <div className="container">
            <header className={s.albumHead}>
              <div>
                <p className={co.kicker}>{c.albumOf(i + 1, ALBUMS.length)}</p>
                <h2 id={`g-${a.id}`}>{a[locale].title}</h2>
                <p>{a[locale].intro}</p>
              </div>
              <span className={s.count}>{c.photos(a.photos.length)}</span>
            </header>
            <GalleryGrid photos={a.photos} dialogLabel={c.grid.dialog(a[locale].title)} locale={locale} t={{ open: c.grid.open, real: c.grid.real, close: c.grid.close, prev: c.grid.prev, next: c.grid.next }} />
          </div>
        </section>
      ))}

      {/* ── More ── */}
      <section className={`${co.sec} ${co.tint}`} aria-labelledby="g-more">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>{c.more.kicker}</p>
            <h2 id="g-more">{c.more.title}</h2>
          </header>
          <ul className={s.more}>
            {c.more.cards.map((m, i) => {
              const Icon = MORE_ICONS[i % MORE_ICONS.length];
              return (
                <li key={m.title}>
                  <Link href={href(m.href ?? "/")} className={s.moreCard}><Icon {...I} size={22} /><strong>{m.title}</strong><small>{m.text}</small></Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={`${co.final} ${co.tint}`}>
        <div className="container">
          <div className={co.finalBox}>
            <h2>{c.final.title}</h2>
            <p>{c.final.text}</p>
            <div className={co.btns}>
              <Wa text={c.waText} cta="gallery-request" label={c.final.wa} className={co.wa} />
              <Link href={href("/fleet")} className={co.ghostLight}>{c.final.fleet}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
