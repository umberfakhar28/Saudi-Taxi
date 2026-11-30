import Link from "@/components/IntentLink";
import { ArrowRight } from "lucide-react";
import { guidesForPage } from "@/lib/articles";
import s from "./TravelGuidesBlock.module.css";

/**
 * "Travel guides" links on route, airport, service and destination pages,
 * back to the blog posts written for those trips (blog batch 1, Nov 2026).
 * Which guides show where is one list in lib/articles.ts (GUIDE_BACKLINKS);
 * pages with no guide render nothing.
 */
export default function TravelGuidesBlock({ path }: { path: string }) {
  const guides = guidesForPage(path);
  if (guides.length === 0) return null;
  return (
    <section className={s.band} aria-labelledby="travel-guides-heading">
      <div className="container">
        <h2 id="travel-guides-heading" className={s.title}>Travel guides for this trip</h2>
        <ul className={s.list}>
          {guides.map((g) => (
            <li key={g.path}>
              <Link href={g.path} className={s.card}>
                <span className={s.tag}>{g.tag ?? "Travel guide"}</span>
                <span className={s.name}>{g.title}</span>
                <span className={s.excerpt}>{g.excerpt}</span>
                <span className={s.more}>Read the guide <ArrowRight size={15} aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
