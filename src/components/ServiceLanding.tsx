import Image from "next/image";
import Link from "@/components/IntentLink";
import { ArrowRight, Building2, ChevronDown, CircleCheck, Info, Landmark, Luggage, Users, type LucideIcon } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import HeroSearchBar from "@/components/HeroSearchBar";
import TravelGuidesBlock from "@/components/TravelGuidesBlock";
import { serviceSchema, faqSchema, breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { waLink } from "@/lib/contact";
import { FLEET_VEHICLES } from "@/lib/fleetVehicles";
import s from "@/components/RouteLanding.module.css";
import x from "@/components/ServiceLanding.module.css";

/*
 * Service landing pages under Services › Transport Services (Dec 2026):
 * Hotel Transfers, Private Taxi, Umrah Transport, Ziyarat and Corporate.
 * Same look and section order as /car-with-driver-saudi-arabia, driven by
 * one data object per page (src/lib/serviceLandingData.ts).
 *
 * Text fields may hold [label](/path) links; rich() turns them into
 * <Link>s on the page and plain() strips them for the FAQ schema.
 */

type Text = string;

export interface ServiceLandingData {
  path: string;
  /** Breadcrumb and schema name. */
  name: string;
  description: string;
  waGeneric: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: Text;
    chips: { icon: LucideIcon; label: string }[];
    priceBadge: string;
    priceNote: string;
    image: { src: string; alt: string; width: number; height: number };
  };
  booking: { mode: "transfers" | "hourly" | "daytrips"; heading: string; formLocation: string };
  steps: { title: string; items: { icon: LucideIcon; title: string; body: string }[] };
  options: { eyebrow: string; title: string; intro?: Text; items: { icon: LucideIcon; title: string; body: Text; includes: string[]; message: string }[] };
  /** Fleet slugs plus the card label; photos from the Riyadh–Bahrain set. */
  vehicles: { intro?: Text; items: { slug: string; label: string }[]; messageFor: (name: string) => string };
  /** Named places (Ziyarat sites) in groups. */
  places?: { eyebrow: string; title: string; intro?: Text; groups: { title: string; items: { name: string; body: string }[] }[]; note?: Text };
  /** Hotel cards, each with a WhatsApp button. */
  hotels?: { eyebrow: string; title: string; intro?: Text; items: { name: string; city: string; href?: string }[]; messageFor: (hotel: string, city: string) => string; note?: Text };
  compare?: { eyebrow: string; title: string; cols: [string, string]; rows: { row: string; ours: string; other: string }[]; note?: Text };
  cities: { eyebrow: string; title: string; intro?: Text; items: { name: string; blurb: string; href: string; anchor: string }[] };
  audiences: { title: string; items: { icon: LucideIcon; tag: string; title: string; body: string; href: string }[] };
  goodToKnow: { title: string; items: { icon: LucideIcon; title: string; body: Text }[] };
  faqTitle: string;
  faqs: { q: string; a: Text }[];
  callout?: Text;
  related: { title: string; routes: { href: string; from: string; to: string; tag: string }[]; guides: { href: string; label: string }[]; services: { href: string; label: string }[] };
  final: { eyebrow: string; title: string; body: string };
  areaServed: string[];
}

const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

function rich(text: Text): React.ReactNode {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    if (m.index! > last) out.push(text.slice(last, m.index));
    out.push(<Link key={m.index} href={m[2]}>{m[1]}</Link>);
    last = m.index! + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const plain = (text: Text) => text.replace(LINK, "$1");

function Icon({ icon: Svg, size = 20, chip }: { icon: LucideIcon; size?: number; chip?: boolean }) {
  return (
    <span className={chip ? s.chip : s.icon} aria-hidden="true">
      <Svg size={size} strokeWidth={2} aria-hidden="true" focusable="false" />
    </span>
  );
}

function Head({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: Text }) {
  return (
    <div className={`${s.head} ${s.headCenter}`}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 className={s.title}>{title}</h2>
      {intro && <p className={`${s.sub} ${s.inlineLink}`}>{rich(intro)}</p>}
    </div>
  );
}

function WhatsApp({ message, cta, label, className = "" }: { message: string; cta: string; label: React.ReactNode; className?: string }) {
  return (
    <a href={waLink(message)} className={`btn btn-whatsapp ${className}`} target="_blank" rel="noopener noreferrer" data-wa-cta={cta}>
      <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={16} /></span> {label}
    </a>
  );
}

export default function ServiceLanding({ data: d }: { data: ServiceLandingData }) {
  const vehicles = d.vehicles.items.map((c) => {
    const v = FLEET_VEHICLES.find((x) => x.slug === c.slug);
    if (!v) throw new Error(`${d.path}: no fleet vehicle ${c.slug}`);
    return { ...c, name: v.name, passengers: v.passengers, luggage: v.luggage };
  });

  // Sections alternate tint / surface; the optional ones shift the rest.
  let band = 0;
  const next = () => (band++ % 2 === 0 ? s.tint : s.surface);

  const schemas = [
    serviceSchema({ name: d.name, description: d.description, url: d.path, areaServed: d.areaServed, image: d.hero.image.src }),
    faqSchema(d.faqs.map((f) => ({ question: f.q, answer: plain(f.a) }))),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Services", path: "/our-services" },
      { name: d.name, path: d.path },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(schemas) }} />
      <main data-page-template="service-landing" className={s.page}>
        <section className={s.hero}>
          <div className="container">
            <nav aria-label="Breadcrumb" className={`breadcrumb ${s.breadcrumb}`}>
              <ol>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/our-services">Services</Link></li>
                <li aria-current="page">{d.name}</li>
              </ol>
            </nav>
            <div className={s.heroGrid}>
              <div>
                <span className={s.heroEyebrow}>{d.hero.eyebrow}</span>
                <h1 className={s.heroTitle}>{d.hero.title}</h1>
                <p className={s.heroLead}>{rich(d.hero.lead)}</p>
                <ul className={s.heroChips}>
                  {d.hero.chips.map((c) => (
                    <li key={c.label} className={s.heroChip}><Icon icon={c.icon} size={16} /> {c.label}</li>
                  ))}
                </ul>
                <div className={s.priceRow}>
                  <span className={s.priceBadge}>{d.hero.priceBadge}</span>
                  <span className={s.priceNote}>{d.hero.priceNote}</span>
                </div>
                <div className={s.ctaRow}>
                  <WhatsApp message={d.waGeneric} cta="hero" label="Book on WhatsApp" className="btn-lg" />
                  <a href="#booking" className={`btn btn-lg ${s.btnOnDark}`}>Book online</a>
                </div>
              </div>
              <figure className={s.heroFigure}>
                <Image
                  src={d.hero.image.src}
                  alt={d.hero.image.alt}
                  width={d.hero.image.width}
                  height={d.hero.image.height}
                  priority
                  sizes="(max-width: 960px) calc(100vw - 32px), 560px"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* The navy band stops partway down the form card, as on the car
            with driver page (tabs on navy, trust row on white). */}
        <section
          id="booking"
          className={s.formSection}
          style={{ background: "linear-gradient(var(--navy) 0 calc(var(--space-10) + 110px), var(--rl-surface) 0)" }}
        >
          <div className="container">
            <h2 className="sr-only">{d.booking.heading}</h2>
            <HeroSearchBar defaultMode={d.booking.mode} formLocation={d.booking.formLocation} />
          </div>
        </section>

        <section className={`section ${next()}`}>
          <div className="container">
            <Head eyebrow="How it works" title={d.steps.title} />
            <ol className={`${s.steps} ${d.steps.items.length === 4 ? x.steps4 : ""}`}>
              {d.steps.items.map((st, i) => (
                <li key={st.title} className={s.step}>
                  <span className={s.stepNumber} aria-hidden="true">{i + 1}</span>
                  <Icon icon={st.icon} chip />
                  <h3>{st.title}</h3>
                  <p>{st.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`section ${next()}`}>
          <div className="container">
            <Head eyebrow={d.options.eyebrow} title={d.options.title} intro={d.options.intro} />
            <div className={s.methodGrid}>
              {d.options.items.map((o) => (
                <div key={o.title} className={s.method}>
                  <Icon icon={o.icon} chip />
                  <h3>{o.title}</h3>
                  <p className={s.inlineLink}>{rich(o.body)}</p>
                  <ul className={s.checkList}>
                    {o.includes.map((x) => (
                      <li key={x}><span className={s.icon} aria-hidden="true"><CircleCheck size={18} aria-hidden="true" /></span> {x}</li>
                    ))}
                  </ul>
                  <WhatsApp message={o.message} cta="service-option" label={<>Get a quote<span className="sr-only">: {o.title}</span></>} className="btn-sm" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {d.places && (
          <section className={`section ${next()}`}>
            <div className="container">
              <Head eyebrow={d.places.eyebrow} title={d.places.title} intro={d.places.intro} />
              {d.places.groups.map((g) => (
                <div key={g.title} className={s.carGroup}>
                  <h3 className={s.carGroupTitle}>{g.title}</h3>
                  <ul className={s.placeGrid}>
                    {g.items.map((p) => (
                      <li key={p.name}>
                        <div className={s.place}>
                          <Icon icon={Landmark} chip />
                          <div>
                            <h4 className={x.placeName}>{p.name}</h4>
                            <p>{p.body}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {d.places.note && <p className={`${s.sectionNote} ${s.inlineLink}`}>{rich(d.places.note)}</p>}
            </div>
          </section>
        )}

        {d.hotels && (
          <section className={`section ${next()}`}>
            <div className="container">
              <Head eyebrow={d.hotels.eyebrow} title={d.hotels.title} intro={d.hotels.intro} />
              <ul className={s.hotelGrid}>
                {d.hotels.items.map((h) => (
                  <li key={h.name} className={s.hotel}>
                    <span className={s.hotelType}>{h.city}</span>
                    <h3>{h.name}</h3>
                    {h.href && (
                      <Link href={h.href} className={`${s.guideLink} ${x.hotelLink}`}>
                        Transfers to this hotel <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
                      </Link>
                    )}
                    <a
                      href={waLink(d.hotels!.messageFor(h.name, h.city))}
                      className={`btn btn-whatsapp btn-sm ${s.hotelCta}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-wa-cta="hotel-card"
                    >
                      <span className={s.icon} aria-hidden="true"><WhatsAppIcon size={14} /></span> Book a transfer<span className="sr-only">: {h.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
              {d.hotels.note && <p className={`${s.sectionNote} ${s.inlineLink}`}>{rich(d.hotels.note)}</p>}
            </div>
          </section>
        )}

        <section className={`section ${next()}`}>
          <div className="container">
            <Head eyebrow="Vehicles" title="Choose Your Car" intro={d.vehicles.intro ?? "Seats and bags as on our [fleet page](/fleet). Need more room? Ask for a larger van or a second car."} />
            <div className={s.carGrid}>
              {vehicles.map((v) => (
                <article key={v.slug} className={s.car}>
                  <div className={s.carMedia}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/images/routes/riyadh-to-bahrain/${v.slug}-riyadh-to-bahrain.webp`}
                      srcSet={`/images/routes/riyadh-to-bahrain/${v.slug}-riyadh-to-bahrain-400.webp 400w, /images/routes/riyadh-to-bahrain/${v.slug}-riyadh-to-bahrain.webp 800w`}
                      sizes="(max-width: 640px) 140px, (max-width: 1024px) 50vw, 300px"
                      width={800}
                      height={640}
                      alt={`${v.name}, ${v.label.toLowerCase()}`}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className={s.carBadge}>{v.label}</span>
                  </div>
                  <div className={s.carBody}>
                    <h3 className={s.carName}>{v.name}</h3>
                    <ul className={s.carSpecs}>
                      <li><Icon icon={Users} size={16} /> Up to {v.passengers} passengers</li>
                      <li><Icon icon={Luggage} size={16} /> {v.luggage ? `${v.luggage} bags` : "Bags: ask us"}</li>
                    </ul>
                    <p className={s.carPrice}><strong>Get a quote</strong></p>
                    <WhatsApp message={d.vehicles.messageFor(v.name)} cta="vehicle-card" label={<>Ask for this car<span className="sr-only">: {v.name}</span></>} className={s.carCta} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {d.compare && (
          <section className={`section ${next()}`}>
            <div className="container">
              <Head eyebrow={d.compare.eyebrow} title={d.compare.title} />
              <div className={s.tableWrap}>
                <table className={s.dataTable}>
                  <thead>
                    <tr><th scope="col"></th><th scope="col">{d.compare.cols[0]}</th><th scope="col">{d.compare.cols[1]}</th></tr>
                  </thead>
                  <tbody>
                    {d.compare.rows.map((r) => (
                      <tr key={r.row}>
                        <th scope="row">{r.row}</th>
                        <td><strong className={s.em}>{r.ours}</strong></td>
                        <td>{r.other}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {d.compare.note && <p className={`${s.sectionNote} ${s.inlineLink}`}>{rich(d.compare.note)}</p>}
            </div>
          </section>
        )}

        <section className={`section ${next()}`}>
          <div className="container">
            <Head eyebrow={d.cities.eyebrow} title={d.cities.title} intro={d.cities.intro} />
            <ul className={s.cityGrid}>
              {d.cities.items.map((c) => (
                <li key={c.name} className={s.cityCard}>
                  <Icon icon={Building2} chip />
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <Link href={c.href} className={s.guideLink}>
                    {c.anchor} <ArrowRight size={16} strokeWidth={2.25} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`section ${next()}`}>
          <div className="container">
            <Head eyebrow="Who books it" title={d.audiences.title} />
            <ul className={s.ideaGrid}>
              {d.audiences.items.map((a) => (
                <li key={a.title}>
                  <Link href={a.href} className={`${s.idea} ${s.ideaLink}`}>
                    <Icon icon={a.icon} chip />
                    <span className={s.ideaTag}>{a.tag}</span>
                    <h3>{a.title}</h3>
                    <p>{a.body}</p>
                    <span className={s.viewLink}>Read more <ArrowRight size={14} aria-hidden="true" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`section ${next()}`}>
          <div className="container">
            <Head eyebrow="Good to know" title={d.goodToKnow.title} />
            <div className={s.methodGrid}>
              {d.goodToKnow.items.map((g) => (
                <div key={g.title} className={s.method}>
                  <Icon icon={g.icon} chip />
                  <h3>{g.title}</h3>
                  <p className={s.inlineLink}>{rich(g.body)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={`section ${next()}`}>
          <div className="container">
            <Head eyebrow="FAQ" title={d.faqTitle} />
            <div className={s.faqList}>
              {d.faqs.map((f, i) => (
                <details key={f.q} className={s.faq} open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                    <span className={`${s.icon} ${s.faqChevron}`} aria-hidden="true"><ChevronDown size={18} aria-hidden="true" /></span>
                  </summary>
                  <p className={s.inlineLink}>{rich(f.a)}</p>
                </details>
              ))}
            </div>
            {d.callout && (
              <p className={`${s.callout} ${s.inlineLink}`} role="note">
                <span className={s.icon} aria-hidden="true"><Info size={20} aria-hidden="true" /></span>
                <span>{rich(d.callout)}</span>
              </p>
            )}
          </div>
        </section>

        <section className={`section ${next()}`}>
          <div className="container">
            <Head eyebrow="More" title={d.related.title} />
            <div className={s.routeGrid}>
              {d.related.routes.map((r) => (
                <Link key={r.href} href={r.href} className={s.routeCard}>
                  <span className={s.routeTag}>{r.tag}</span>
                  <h3 className={s.routeName}>
                    {r.from} <ArrowRight size={16} aria-hidden="true" className={s.routeArrow} /><span className="sr-only">to</span> {r.to}
                  </h3>
                  <span className={s.viewLink}>View route <ArrowRight size={14} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
            <div className={s.servicesRow}>
              <h3>Guides</h3>
              {d.related.guides.map((g) => <Link key={g.href} href={g.href} className="btn btn-outline-gold btn-sm">{g.label}</Link>)}
            </div>
            <div className={s.servicesRow}>
              <h3>Services</h3>
              {d.related.services.map((g) => <Link key={g.href} href={g.href} className="btn btn-outline-gold btn-sm">{g.label}</Link>)}
            </div>
          </div>
        </section>

        <TravelGuidesBlock path={d.path} />

        <section className={s.finalCta}>
          <div className="container">
            <div className={s.finalInner}>
              <span className={s.heroEyebrow}>{d.final.eyebrow}</span>
              <h2 className={s.finalTitle}>{d.final.title}</h2>
              <p className={s.finalBody}>{d.final.body}</p>
              <div className={`${s.ctaRow} ${s.finalButtons}`}>
                <WhatsApp message={d.waGeneric} cta="final-cta" label="Book on WhatsApp" className="btn-lg" />
                <a href="#booking" className={`btn btn-lg ${s.btnOnDark}`}>Book online</a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
