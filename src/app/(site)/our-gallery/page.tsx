import Image from "next/image";
import Link from "@/components/IntentLink";
import { BookOpen, Camera, Car, Route } from "lucide-react";
import { generatePageMetadata } from "@/lib/seo";
import CompanyHero from "@/components/company/CompanyHero";
import { Wa } from "@/components/pageKit";
import GalleryGrid from "./GalleryGrid";
import { ALBUMS } from "./galleryData";
import co from "@/components/company/company.module.css";
import s from "./gallery.module.css";

/**
 * /our-gallery (Dec 2026 redesign): five albums with cover cards, a sticky
 * album bar, photo tiles that open a lightbox and link to their page. All
 * photos are files the site already has (galleryData.ts); the old emoji
 * placeholder tiles are gone. Still noindex: a photo page answers no search.
 */

export const metadata = generatePageMetadata({
  title: "Gallery: Our Cars, Routes and Cities",
  description: "Photos of our cars, the GCC border crossings and the cities we drive to: Riyadh, Doha, Dubai, Kuwait, Bahrain, Makkah, Madinah and more.",
  path: "/our-gallery",
  noindex: true,
  ogImage: "/images/fleet/chevrolet-tahoe-gmc-yukon-lineup-800.webp",
  ogImageAlt: "Chevrolet Tahoe and GMC Yukon SUVs from the Gulf Trip Service fleet",
});

const I = { size: 18, strokeWidth: 2, "aria-hidden": true } as const;
const total = ALBUMS.reduce((n, a) => n + a.photos.length, 0);
const realCount = ALBUMS.reduce((n, a) => n + a.photos.filter((p) => p.real).length, 0);

export default function OurGallery() {
  return (
    <main className={co.page}>
      <CompanyHero
        crumbs={[{ name: "Home", path: "/" }, { name: "Gallery", path: "/our-gallery" }]}
        badge={<><Camera {...I} size={14} /> Gallery</>}
        title={<>Our cars, our roads, <em>your destinations</em></>}
        sub="A look at the cars we drive and the places we take people: across the GCC borders, between Saudi cities and to Makkah and Madinah. Tap any photo to see it bigger."
        stats={[[String(total), "Photos"], [String(realCount), "Real photos of our cars"], [String(ALBUMS.length), "Albums"]]}
        image={{
          src: "/images/fleet/chevrolet-tahoe-gmc-yukon-lineup-800.webp",
          srcSet: "/images/fleet/chevrolet-tahoe-gmc-yukon-lineup-400.webp 400w, /images/fleet/chevrolet-tahoe-gmc-yukon-lineup-800.webp 800w",
          alt: "Chevrolet Tahoe and GMC Yukon SUVs from our fleet parked in a row",
          caption: <>Real photo · Our SUVs</>,
        }}
      >
        <a href="#albums" className={co.gold}>Browse the albums</a>
        <Wa text="Hi, could you send me photos of the car for my trip?" cta="gallery-hero" label="Ask for car photos" className={co.wa} />
      </CompanyHero>

      {/* ── Album covers ── */}
      <section id="albums" className={`${co.sec} ${co.ivory}`} aria-labelledby="g-albums">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>Albums</p>
            <h2 id="g-albums">Pick an album</h2>
          </header>
          <ul className={s.covers}>
            {ALBUMS.map((a) => (
              <li key={a.id}>
                <a href={`#${a.id}`} className={s.cover}>
                  <Image src={a.cover} alt="" fill sizes="(max-width: 640px) 72vw, (max-width: 1100px) 33vw, 240px" style={{ objectFit: "cover" }} />
                  <span className={s.coverText}>
                    <span>{a.photos.length} photos</span>
                    <strong>{a.title}</strong>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav className={s.albumNav} aria-label="Gallery albums">
        <div className="container">
          <ul>
            {ALBUMS.map((a) => (
              <li key={a.id}><a href={`#${a.id}`}>{a.title} <span>{a.photos.length}</span></a></li>
            ))}
          </ul>
        </div>
      </nav>

      {ALBUMS.map((a, i) => (
        <section key={a.id} id={a.id} className={`${co.sec} ${s.album} ${i % 2 ? co.ivory : ""}`} aria-labelledby={`g-${a.id}`}>
          <div className="container">
            <header className={s.albumHead}>
              <div>
                <p className={co.kicker}>Album {i + 1} of {ALBUMS.length}</p>
                <h2 id={`g-${a.id}`}>{a.title}</h2>
                <p>{a.intro}</p>
              </div>
              <span className={s.count}>{a.photos.length} photos</span>
            </header>
            <GalleryGrid photos={a.photos} albumTitle={a.title} />
          </div>
        </section>
      ))}

      {/* ── More ── */}
      <section className={`${co.sec} ${co.tint}`} aria-labelledby="g-more">
        <div className="container">
          <header className={co.head}>
            <p className={co.kicker}>Keep exploring</p>
            <h2 id="g-more">More to see</h2>
          </header>
          <ul className={s.more}>
            <li><Link href="/fleet" className={s.moreCard}><Car {...I} size={22} /><strong>The full fleet</strong><small>Every car class with seats, luggage and photos.</small></Link></li>
            <li><Link href="/routes" className={s.moreCard}><Route {...I} size={22} /><strong>All routes</strong><small>Cross-border and city-to-city trips with distances and times.</small></Link></li>
            <li><Link href="/blog" className={s.moreCard}><BookOpen {...I} size={22} /><strong>Travel blog</strong><small>Guides to the cities and borders in these photos.</small></Link></li>
          </ul>
        </div>
      </section>

      <section className={`${co.final} ${co.tint}`}>
        <div className="container">
          <div className={co.finalBox}>
            <h2>Want to see your car before you book?</h2>
            <p>Message us your route and date. We&apos;ll send you photos of the car and the price on WhatsApp.</p>
            <div className={co.btns}>
              <Wa text="Hi, could you send me photos of the car for my trip?" cta="gallery-request" label="Ask on WhatsApp" className={co.wa} />
              <Link href="/fleet" className={co.ghostLight}>See the fleet</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
