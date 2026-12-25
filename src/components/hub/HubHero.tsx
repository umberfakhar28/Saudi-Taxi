import { ArrowRight, CircleCheck, Clock, Flag, MapPin, Plane, Route } from "lucide-react";
import Link from "@/components/IntentLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import { WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/contact";
import type { HeroImage } from "@/lib/uae/types";
import type { HubPage } from "@/lib/hubs/types";
import HubMap from "./HubMap";
import h from "./HubHero.module.css";

/**
 * Five hero concepts, one per country hub (Dec 2026 brief). Every hero
 * holds the breadcrumb, the H1 and the whole booking form on the first
 * screen at 1366×768 and 390×844; on phones the order is crumbs → H1 →
 * form → the rest. Only the first photo is eager (LCP).
 */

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

function Head({ p, dark, center }: { p: HubPage; dark?: boolean; center?: boolean }) {
  return (
    <div className={`${h.head} ${center ? h.headCenter : ""}`}>
      <Breadcrumbs
        crumbs={[{ name: "Home", path: "/" }, { name: "Border Crossing", path: "/border-crossing" }, { name: p.crumb, path: p.path }]}
        className={`${h.crumbs} ${dark ? h.crumbsDark : ""}`}
        listClassName=""
      />
      <p className={`${h.eyebrow} ${dark ? h.eyebrowDark : ""}`}>{p.hero.eyebrow}</p>
      <h1 className={h.h1}>{p.h1}</h1>
    </div>
  );
}

function Facts({ facts, dark, className }: { facts: { label: string; value: string }[]; dark?: boolean; className?: string }) {
  const icons = [<Route key="r" {...I} />, <Clock key="c" {...I} />, <Flag key="f" {...I} />];
  return (
    <ul className={`${h.facts} ${dark ? h.factsDark : ""} ${className ?? ""}`}>
      {facts.map((f, i) => (
        <li key={f.label}>{icons[i] ?? <CircleCheck {...I} />}<span><small>{f.label}</small><strong>{f.value}</strong></span></li>
      ))}
    </ul>
  );
}

/** Bahrain inset: the island and the causeway, from the same base map. */
const BAHRAIN_INSET: HubPage["map"] = {
  title: "", lead: "", source: "", stats: [],
  view: "590 196 40 36",
  lines: [[[50.2083, 26.2172], [50.333, 26.186], [50.45, 26.2], [50.586, 26.2285]]],
  pins: [
    { at: [50.333, 26.186], label: "Causeway posts", kind: "border", dy: 7, anchor: "middle" },
    { at: [50.586, 26.2285], label: "Manama", kind: "dest", dy: -5, anchor: "middle" },
  ],
};

export default function HubHero({ p, form }: { p: HubPage; form: (layout: "bar" | "stack", tone: "dark" | "light") => React.ReactNode }) {
  const [img0, img1] = p.hero.images;

  switch (p.hero.kind) {
    /* Bahrain: text + form card left, tall causeway photo right with an island inset. */
    case "bridgeSplit":
      return (
        <section className={`${h.hero} ${h.bridge}`}>
          <div className={`container ${h.bridgeGrid}`}>
            <div className={h.bridgeText}>
              <Head p={p} />
              <div id="book" className={h.form}>{form("stack", "light")}</div>
              <p className={h.sub}>{p.hero.sub}</p>
              <Facts facts={p.hero.facts} />
            </div>
            <figure className={h.bridgePhoto}>
              <Img img={img0} sizes="(max-width: 899px) 100vw, 45vw" className={h.bridgeImg} priority />
              <div className={h.inset}>
                <HubMap map={BAHRAIN_INSET} label="Inset map of Bahrain with the King Fahd Causeway" className={h.insetMap} />
                <span>King Fahd Causeway · ~25 km</span>
              </div>
            </figure>
          </div>
        </section>
      );

    /* Qatar: a departures board of real routes, form beside it. */
    case "departureBoard": {
      const rows = p.routes.out;
      return (
        <section className={`${h.hero} ${h.board}`}>
          <div className={`container ${h.boardGrid}`}>
            <Head p={p} dark />
            <div id="book" className={h.form}>{form("stack", "dark")}</div>
            <div className={h.boardWrap}>
              <div className={h.boardPanel} role="table" aria-label={`Departures to Doha: routes and fares`}>
                <div className={h.boardHead} role="row">
                  <span role="columnheader"><Plane {...I} /> From</span>
                  <span role="columnheader">To</span>
                  <span role="columnheader">Distance</span>
                  <span role="columnheader">Fare / car</span>
                  <span role="columnheader" className={h.boardSr}>Book</span>
                </div>
                {rows.map((r) => (
                  <div key={r.from} className={h.boardRow} role="row">
                    <span role="cell" className={h.boardFrom}>{r.from}</span>
                    <span role="cell">{r.to}</span>
                    <span role="cell">{r.km}</span>
                    <span role="cell" className={r.fare ? h.boardFare : h.boardQuote}>{r.fare ?? "Quote"}</span>
                    <span role="cell">
                      {r.href ? (
                        <Link href={r.href} className={h.boardGo}>Details <ArrowRight {...I} size={14} /></Link>
                      ) : (
                        <a href={waLink(`Hi, I want a price for ${r.from} to ${r.to}`)} target="_blank" rel="noopener noreferrer" data-wa-cta="hub-board" className={h.boardGo}>
                          <WhatsAppIcon size={14} /> Ask
                        </a>
                      )}
                    </span>
                  </div>
                ))}
              </div>
              <p className={h.subDark}>{p.hero.sub}</p>
              <Facts facts={p.hero.facts} dark />
            </div>
          </div>
        </section>
      );
    }

    /* UAE: Dubai | Abu Dhabi toggle swaps the photo and the key facts (CSS radios). */
    case "twoCity": {
      const cities = p.hero.toggle ?? [];
      return (
        <section className={`${h.hero} ${h.two}`}>
          <input type="radio" name="hub-city" id="hub-city-0" defaultChecked className={h.twoIn} />
          <input type="radio" name="hub-city" id="hub-city-1" className={h.twoIn} />
          <div className={h.twoImgs}>
            <Img img={img0} sizes="100vw" className={`${h.twoImg} ${h.twoImg0}`} priority />
            {img1 && <Img img={img1} sizes="100vw" className={`${h.twoImg} ${h.twoImg1}`} />}
          </div>
          <div className={h.twoShade} aria-hidden="true" />
          <div className={`container ${h.twoGrid}`}>
            <Head p={p} dark />
            <div id="book" className={h.form}>{form("stack", "dark")}</div>
            <div className={h.twoExtra}>
              <div className={h.twoSwitch} role="group" aria-label="Choose a city">
                {cities.map((c, i) => (
                  <label key={c.name} htmlFor={`hub-city-${i}`} data-booking-fill data-fill-to={c.to}>
                    <MapPin {...I} /> {c.name}
                  </label>
                ))}
              </div>
              {cities.map((c, i) => (
                <div key={c.name} className={`${h.twoFacts} ${i === 0 ? h.twoFacts0 : h.twoFacts1}`}>
                  <Facts facts={c.facts} dark />
                </div>
              ))}
              <p className={h.subDark}>{p.hero.sub}</p>
            </div>
          </div>
        </section>
      );
    }

    /* Kuwait: the map is the hero; the form card sits on it. */
    case "mapFirst":
      return (
        <section className={`${h.hero} ${h.mapHero}`}>
          <div className={`container ${h.mapGrid}`}>
            <Head p={p} />
            {/* The map fills the middle and right columns; the form card sits on its sea side. */}
            <div className={h.mapBg}>
              <HubMap map={p.map} label="Map of the roads from Riyadh and Dammam to Kuwait City, with the Al Khafji – Al Nuwaiseeb and Ar-Ruqi – Al Salmi border crossings" className={h.mapSvg} align="xMinYMid" />
            </div>
            <div id="book" className={`${h.form} ${h.mapForm}`}>{form("stack", "light")}</div>
            <div className={h.mapExtra}>
              <p className={h.sub}>{p.hero.sub}</p>
              <Facts facts={p.hero.facts} />
              <p className={h.mapSource}>{p.map.source}</p>
            </div>
          </div>
        </section>
      );

    /* Jordan: dark desert night, the form as a search bar along the bottom. */
    case "cinematic":
      return (
        <section className={`${h.hero} ${h.cine}`}>
          <div className={h.cineSky} aria-hidden="true">
            <svg viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" className={h.cineDunes}>
              <path d="M0,300 C180,250 320,270 460,240 C620,205 760,250 900,225 C1020,205 1120,230 1200,215 L1200,400 L0,400Z" />
              <path d="M0,340 C200,300 380,330 560,300 C760,268 920,320 1200,285 L1200,400 L0,400Z" />
              <path d="M760,232 l26,-62 l14,22 l18,-48 l30,88Z" className={h.cineRock} />
            </svg>
          </div>
          <div className={`container ${h.cineInner}`}>
            <Head p={p} dark />
            <p className={h.subDark}>{p.hero.sub}</p>
            <Facts facts={p.hero.facts} dark />
            <div id="book" className={`${h.form} ${h.cineForm}`}>{form("bar", "dark")}</div>
          </div>
        </section>
      );
  }
}
