import { CircleCheck, Clock, Flag, MapPin, Route, ShieldCheck, Users } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { HeroImage, UaePage } from "@/lib/uae/types";
import { fareText } from "@/lib/uae/fleet";
import { UAE_UI } from "@/lib/uae/ui";
import h from "./UaeHero.module.css";

/**
 * Ten hero concepts, one per UAE route page (Dec 2026 brief). Every hero
 * puts the booking form on the first screen: on phones the order is
 * breadcrumb → short H1 → form → the rest, with any photo behind the text
 * rather than above it. The first photo is the LCP image (eager, high
 * priority, srcset + sizes); everything else is decorative CSS or SVG.
 */

type Props = { p: UaePage; form: React.ReactNode };

const I = { size: 16, strokeWidth: 2, "aria-hidden": true } as const;

function Img({ img, sizes, className, priority }: { img: HeroImage; sizes: string; className?: string; priority?: boolean }) {
  const set = img.set?.map((x) => `${x.src} ${x.w}w`).join(", ");
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={img.set?.[0]?.src ?? img.src}
      srcSet={set}
      sizes={sizes}
      width={img.w}
      height={img.h}
      alt={img.alt}
      className={className}
      style={img.pos ? { objectPosition: img.pos } : undefined}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}

function Crumbs({ p, dark }: { p: UaePage; dark?: boolean }) {
  const t = UAE_UI[p.locale ?? "en"];
  return (
    <Breadcrumbs
      lang={p.locale ?? "en"}
      crumbs={[t.home, t.borderHub, { name: p.crumb, path: p.path }]}
      className={`${h.crumbs} ${dark ? h.crumbsDark : ""}`}
      listClassName=""
    />
  );
}

function Stats({ p, className }: { p: UaePage; className?: string }) {
  const icons = [<Route key="r" {...I} />, <Clock key="c" {...I} />, <Flag key="f" {...I} />];
  return (
    <ul className={`${h.stats} ${className ?? ""}`}>
      {p.hero.stats.map((st, i) => (
        <li key={st.label}>{icons[i] ?? <CircleCheck {...I} />}<span><small>{st.label}</small><strong>{st.value}</strong></span></li>
      ))}
    </ul>
  );
}

/** Text block shared by every hero: eyebrow + H1. */
function Head({ p, dark }: { p: UaePage; dark?: boolean }) {
  return (
    <div className={h.head}>
      <Crumbs p={p} dark={dark} />
      <p className={`${h.eyebrow} ${dark ? h.eyebrowDark : ""}`}>{p.hero.eyebrow}</p>
      <h1 className={h.h1}>{p.h1}</h1>
    </div>
  );
}

export default function UaeHero({ p, form }: Props) {
  const [img0, img1, img2] = p.hero.images;
  const loc = p.locale ?? "en";
  const t = UAE_UI[loc];
  const F = <div id="book" className={h.form}>{form}</div>;

  switch (p.hero.kind) {
    /* A1: two skylines, gold route line, form centred over the seam. */
    case "skylineSplit":
      return (
        <section className={`${h.hero} ${h.skyline}`}>
          <div className={h.skyImgs} aria-hidden="false">
            <Img img={img0} sizes="(max-width: 899px) 100vw, 50vw" className={h.skyL} priority />
            <Img img={img1} sizes="(max-width: 899px) 1px, 50vw" className={h.skyR} />
            <svg className={h.skyLine} viewBox="0 0 1200 400" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0,330 C300,300 420,120 600,170 S920,330 1200,60" />
            </svg>
            <span className={`${h.skyTag} ${h.skyTagL}`}>{p.origin}</span>
            <span className={`${h.skyTag} ${h.skyTagR}`}>{p.destination}</span>
          </div>
          <div className={`container ${h.skyInner}`}>
            <Head p={p} dark />
            {F}
            <div className={h.extra}>
              <p className={h.subDark}>{p.hero.sub}</p>
              <Stats p={p} className={h.statsDark} />
            </div>
          </div>
        </section>
      );

    /* A2: full-bleed night highway, glass form on the right. */
    case "darkCinematic":
      return (
        <section className={`${h.hero} ${h.cinema}`}>
          <Img img={img0} sizes="100vw" className={h.bgImg} priority />
          <div className={h.cinemaShade} aria-hidden="true" />
          <div className={`container ${h.gridLR}`}>
            <Head p={p} dark />
            {F}
            <div className={h.extra}>
              <p className={h.subDark}>{p.hero.sub}</p>
              <Stats p={p} className={h.statsDark} />
            </div>
          </div>
        </section>
      );

    /* A3: off-white, big type left, form right, framed photo strip. */
    case "lightEditorial":
      return (
        <section className={`${h.hero} ${h.editorial}`}>
          <div className={`container ${h.gridLR}`}>
            <Head p={p} />
            {F}
            <div className={h.extra}>
              <p className={h.sub}>{p.hero.sub}</p>
              <Stats p={p} />
            </div>
          </div>
          <div className={`container ${h.strip}`}>
            {[img0, img1, img2].filter(Boolean).map((im, i) => (
              <figure key={im.src} className={h.frame} style={{ "--r": `${[-2, 1.5, -1][i]}deg` } as React.CSSProperties}>
                <Img img={im} sizes="(max-width: 899px) 33vw, 300px" priority={false} />
                <figcaption>{t.editorialCaps[i]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      );

    /* A4: the route itself is the hero, form on the left. */
    case "routeMap":
      return (
        <section className={`${h.hero} ${h.mapHero}`}>
          <svg className={h.mapSvg} viewBox="0 0 620 560" preserveAspectRatio="xMidYMid meet" aria-hidden="true" direction="ltr">
            {/* Gulf water, stylised: east of the road */}
            <path className={h.mapSea} d="M330,0 C350,70 420,100 430,160 C440,215 390,240 400,290 C412,345 470,360 520,345 C570,330 600,350 620,340 L620,0 Z" />
            <path className={h.mapRoad} d="M330,60 C318,140 300,200 270,260 C245,310 250,345 280,368 C330,402 420,430 540,452" />
            <g className={h.mapPins}>
              <circle cx="330" cy="60" r="10" /><circle cx="280" cy="368" r="8" /><circle cx="330" cy="392" r="8" /><circle cx="540" cy="452" r="10" />
            </g>
            <g className={h.mapLabels}>
              <text x="350" y="66">{t.map.dammam}</text>
              <text x="262" y="362" textAnchor="end">{t.map.batha}</text>
              <text x="250" y="420">{t.map.ghuwaifat}</text>
              <text x="540" y="490" textAnchor="middle">{t.map.abuDhabi}</text>
              <text x="190" y="200" className={h.mapKm}>{t.map.km(350)}</text>
              <text x="410" y="398" className={h.mapKm}>{t.map.km(360)}</text>
            </g>
          </svg>
          <div className={`container ${h.gridLR} ${h.mapGrid}`}>
            <Head p={p} />
            {F}
            <div className={h.extra}>
              <p className={h.sub}>{p.hero.sub}</p>
              <Stats p={p} />
            </div>
          </div>
        </section>
      );

    /* A5: tall photo left, form stacked right, three icon stats under it. */
    case "verticalStory":
      return (
        <section className={`${h.hero} ${h.vertical}`}>
          <div className={h.vPhoto}>
            {/* The tall frame crops a 16:9 photo, so it is drawn wider than 40vw. */}
            <Img img={img0} sizes="(max-width: 899px) 100vw, 75vw" priority />
          </div>
          <div className={h.vSide}>
            <Head p={p} />
            <p className={`${h.sub} ${h.vSub}`}>{p.hero.sub}</p>
            {F}
            <Stats p={p} className={h.vStats} />
          </div>
        </section>
      );

    /* B1: navy, form right, two price chips under the H1. */
    case "premiumDark": {
      const budget = fareText(p.fares.ertiga, loc);
      const premium = fareText(p.fares.yukon, loc);
      return (
        <section className={`${h.hero} ${h.premium}`}>
          <Img img={img0} sizes="(max-width: 899px) 100vw, 45vw" className={h.premiumImg} priority />
          <div className={h.premiumShade} aria-hidden="true" />
          <div className={`container ${h.gridLR}`}>
            <Head p={p} dark />
            {F}
            <div className={h.extra}>
              <ul className={h.chips}>
                <li className={h.chipBudget}><small>{t.chipBudget}</small><strong>{budget ?? t.quoteShort}</strong></li>
                <li className={h.chipPremium}><small>{t.chipPremium}</small><strong>{premium ?? t.quoteShort}</strong></li>
              </ul>
              <p className={h.subDark}>{p.hero.sub}</p>
              <Stats p={p} className={h.statsDark} />
            </div>
          </div>
        </section>
      );
    }

    /* B2: desert sunrise photo (drawn sun and dunes if there is none), form as a search bar. */
    case "sunrise":
      return (
        <section className={`${h.hero} ${h.sunrise}${img0 ? ` ${h.sunrisePhoto}` : ""}`}>
          {img0 ? (
            <>
              <Img img={img0} sizes="100vw" className={h.bgImg} priority />
              <div className={h.sunriseShade} aria-hidden="true" />
            </>
          ) : (
            <>
              <div className={h.sun} aria-hidden="true" />
              <svg className={h.dunes} viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,150 C180,90 330,120 470,140 C640,165 760,70 930,95 C1110,120 1250,170 1440,120 L1440,220 L0,220 Z" fill="rgba(11,26,38,.55)" />
                <path d="M0,190 C220,150 380,175 560,180 C760,186 900,140 1100,155 C1260,166 1350,190 1440,175 L1440,220 L0,220 Z" fill="#0b1a26" />
              </svg>
            </>
          )}
          <div className={`container ${h.center}`}>
            <Head p={p} dark />
            <p className={`${h.subDark} ${h.centerSub}`}>{p.hero.sub}</p>
            {F}
            <div className={h.extra}><Stats p={p} className={`${h.statsDark} ${h.statsCenter}`} /></div>
          </div>
        </section>
      );

    /* B3: oasis photo | form | Abu Dhabi photo. */
    case "oasisSplit":
      return (
        <section className={`${h.hero} ${h.oasis}`}>
          <div className={h.oasisL}><Img img={img0} sizes="(max-width: 899px) 100vw, 30vw" priority /><span>{p.origin}</span></div>
          <div className={h.oasisR}><Img img={img1} sizes="(max-width: 899px) 1px, 75vw" /><span>{p.destination}</span></div>
          <div className={h.oasisMid}>
            <Head p={p} dark />
            {F}
            <div className={h.extra}>
              <p className={h.subDark}>{p.hero.sub}</p>
              <Stats p={p} className={h.statsDark} />
            </div>
          </div>
        </section>
      );

    /* B4: form above a four-post journey timeline. */
    case "journeyTimeline": {
      const posts = p.facts.checkpoints;
      return (
        <section className={`${h.hero} ${h.journey}`}>
          <Img img={img0} sizes="100vw" className={h.bgImg} priority />
          <div className={h.journeyShade} aria-hidden="true" />
          <div className={`container ${h.journeyInner}`}>
            <Head p={p} dark />
            {F}
            <div className={h.extra}>
              <p className={h.subDark}>{p.hero.sub}</p>
              <ol className={h.tl} aria-label={t.postsAria(p.origin, p.destination)}>
                {posts.map((c) => (
                  <li key={c.name} className={c.kind === "border" ? h.tlBorder : h.tlCity}>
                    <span className={h.tlDot}>{c.kind === "border" ? <Flag {...I} size={13} /> : <MapPin {...I} size={13} />}</span>
                    <strong>{c.name}</strong>
                    <small>{c.role}</small>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      );
    }

    /* B5: minimal white, the fare as the headline graphic. */
    case "bigNumber": {
      const amount = p.fares.ertiga?.amount;
      return (
        <section className={`${h.hero} ${h.big}`}>
          <div className={`container ${h.gridLR}`}>
            <Head p={p} />
            {F}
            <div className={h.extra}>
              <div className={h.bigRow}>
                <p className={h.bigNum}>
                  <span>{amount?.toLocaleString("en-US")}</span> <small>{t.sar}<br />{t.perCar}</small>
                </p>
                {img0?.fit === "contain" ? (
                  <figure className={h.bigCut}><Img img={img0} sizes="(max-width: 899px) 150px, 240px" priority /></figure>
                ) : (
                  <figure className={h.bigCar}><Img img={img0} sizes="160px" priority /></figure>
                )}
              </div>
              <p className={h.sub}>{p.hero.sub}</p>
              <ul className={h.bigTicks}>
                <li><ShieldCheck {...I} /> {t.oneCarBorders}</li>
                <li><Users {...I} /> {t.passengers(p.hero.stats[2]?.value ?? "6")}</li>
                <li><Route {...I} /> {p.facts.km} · {p.facts.drive} {t.plusBorders}</li>
              </ul>
            </div>
          </div>
        </section>
      );
    }
  }
}
