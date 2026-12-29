"use client";

import { useRef, useState } from "react";
import s from "./TravelGuidePage.module.css";

/**
 * Month tabs on the event guides (blog batch 2, Dec 2026). Every event is
 * always in the HTML; a tab only sets data-month on the article, and CSS
 * hides the table rows, cards and city groups of the other month. With no
 * JavaScript (and for crawlers) everything shows.
 */
export default function MonthFilter({ months }: { months: { id: string; label: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("all");

  const choose = (id: string) => {
    setActive(id);
    const article = ref.current?.closest("article");
    if (!article) return;
    if (id === "all") article.removeAttribute("data-month");
    else article.setAttribute("data-month", id);
  };

  const tabs = [{ id: "all", label: months.length > 2 ? "All months" : "Both months" }, ...months];

  return (
    <div ref={ref} className={s.monthBar} role="group" aria-label="Show events by month">
      {tabs.map((t) => (
        <button
          key={t.id}
          type="button"
          className={s.monthTab}
          aria-pressed={active === t.id}
          onClick={() => choose(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
