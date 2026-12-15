import Breadcrumbs, { type Crumb } from "@/components/Breadcrumbs";
import s from "./company.module.css";

/**
 * Hero shared by the Company pages (About, Testimonials, Gallery, Contact).
 * Navy band: breadcrumb, badge, H1, intro, optional stat chips and buttons on
 * one side, a framed photo on the other. Server component; no JS.
 */
export default function CompanyHero({
  crumbs, badge, title, sub, stats, image, children, lang = "en",
}: {
  crumbs: Crumb[];
  badge: React.ReactNode;
  title: React.ReactNode;
  sub: React.ReactNode;
  stats?: [string, string][];
  image: { src: string; srcSet?: string; alt: string; caption?: React.ReactNode; position?: string };
  children?: React.ReactNode;
  lang?: "en" | "ar";
}) {
  return (
    <section className={s.hero}>
      <div className={`container ${s.heroWrap}`}>
        <div className={s.heroText}>
          <Breadcrumbs crumbs={crumbs} lang={lang} className={s.crumbs} listClassName="" />
          <p className={s.badge}>{badge}</p>
          <h1 className={s.h1}>{title}</h1>
          <p className={s.sub}>{sub}</p>
          {stats && (
            <ul className={s.stats}>
              {stats.map(([n, l]) => (
                <li key={l}><strong>{n}</strong><span>{l}</span></li>
              ))}
            </ul>
          )}
          {children && <div className={s.btns}>{children}</div>}
        </div>
        <figure className={s.heroImg}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.src}
            srcSet={image.srcSet}
            sizes="(max-width: 899px) 100vw, 560px"
            width={800}
            height={600}
            alt={image.alt}
            fetchPriority="high"
            decoding="async"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
