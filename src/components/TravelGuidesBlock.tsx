import Link from "@/components/IntentLink";
import { ArrowRight } from "lucide-react";
import { guidesForPage, type ArticleSummary } from "@/lib/articles";
import s from "./TravelGuidesBlock.module.css";

/**
 * "Travel guides" links on route, airport, service and destination pages,
 * back to the blog posts written for those trips (blog batch 1, Nov 2026).
 * Which guides show where is one list in lib/articles.ts (GUIDE_BACKLINKS);
 * pages with no guide render nothing.
 *
 * Event guides (blog batch 2, Dec 2026) get their own "Upcoming events"
 * group, so a page can show both.
 */
function Group({ id, title, items, more }: { id: string; title: string; items: ArticleSummary[]; more: string }) {
  return (
    <div className={s.group}>
      <h2 id={id} className={s.title}>{title}</h2>
      <ul className={s.list}>
        {items.map((g) => (
          <li key={g.path}>
            <Link href={g.path} className={s.card}>
              <span className={s.tag}>{g.tag ?? "Travel guide"}</span>
              <span className={s.name}>{g.title}</span>
              <span className={s.excerpt}>{g.excerpt}</span>
              <span className={s.more}>{more} <ArrowRight size={15} aria-hidden="true" /></span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TravelGuidesBlock({ path }: { path: string }) {
  const all = guidesForPage(path);
  if (all.length === 0) return null;
  const events = all.filter((g) => g.topic === "events");
  const guides = all.filter((g) => g.topic !== "events");
  return (
    <section className={s.band} aria-labelledby={events.length ? "upcoming-events-heading" : "travel-guides-heading"}>
      <div className="container">
        {events.length > 0 && <Group id="upcoming-events-heading" title="Upcoming events" items={events} more="See dates and venues" />}
        {guides.length > 0 && <Group id="travel-guides-heading" title="Travel guides for this trip" items={guides} more="Read the guide" />}
      </div>
    </section>
  );
}
