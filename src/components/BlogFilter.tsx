"use client";

import { useState, useSyncExternalStore } from "react";
import s from "./BlogIndex.module.css";

const noSubscribe = () => () => {};

/** ?topic= from the address, without useSearchParams (which would take the
 * grid out of the pre-built page). Server and first render show "all". */
function useUrlTopic(): string | null {
  return useSyncExternalStore(
    noSubscribe,
    () => new URLSearchParams(window.location.search).get("topic"),
    () => null,
  );
}

/**
 * Topic pills over the /blog grid. Every card is always in the HTML; a pill
 * only hides the others (data-filter + CSS), so /blog?topic=… is a view of
 * /blog, not a page of its own (the canonical stays /blog).
 */
export default function BlogFilter({ topics, children }: {
  topics: { key: string; label: string; count: number }[];
  children: React.ReactNode;
}) {
  const fromUrl = useUrlTopic();
  const [picked, setPicked] = useState<string | null>(null);
  const known = (k: string | null) => (k && topics.some((t) => t.key === k) ? k : null);
  const active = picked ?? known(fromUrl) ?? "all";

  const choose = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    setPicked(key);
    const url = key === "all" ? "/blog" : `/blog?topic=${key}`;
    window.history.replaceState(null, "", url);
  };

  const pills = [{ key: "all", label: "All posts", count: topics.reduce((n, t) => n + t.count, 0) }, ...topics];

  return (
    <>
      <ul className={s.pills} aria-label="Filter posts by topic">
        {pills.map((p) => (
          <li key={p.key}>
            <a
              href={p.key === "all" ? "/blog" : `/blog?topic=${p.key}`}
              className={s.pill}
              aria-current={active === p.key ? "true" : undefined}
              onClick={(e) => choose(e, p.key)}
            >
              {p.label} <span className={s.pillCount}>{p.count}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className={s.filtered} data-filter={active} aria-live="polite">
        {children}
      </div>
    </>
  );
}
