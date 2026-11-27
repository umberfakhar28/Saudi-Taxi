"use client";

import { useRef, useState } from "react";
import s from "./RouteLanding.module.css";

/**
 * Tabs for the hotel section of a route page. Every panel is rendered into
 * the HTML from the start (inactive ones carry `hidden`), so search engines
 * and visitors without JavaScript get all of them; the script only switches
 * which one is visible. Arrow keys, Home and End move between tabs (WAI-ARIA
 * tabs pattern). The tab row scrolls sideways on narrow screens.
 */
export default function RouteTabs({ idBase, tabs, children }: {
  idBase: string;
  tabs: { id: string; label: string }[];
  children: React.ReactNode[];
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    const next = (i + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={s.tabs}>
      <div role="tablist" aria-label="Cities" className={s.tabList}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            role="tab"
            type="button"
            id={`${idBase}-tab-${t.id}`}
            aria-selected={active === i}
            aria-controls={`${idBase}-panel-${t.id}`}
            tabIndex={active === i ? 0 : -1}
            className={s.tab}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); go(i + (document.dir === "rtl" ? -1 : 1)); }
              else if (e.key === "ArrowLeft") { e.preventDefault(); go(i + (document.dir === "rtl" ? 1 : -1)); }
              else if (e.key === "Home") { e.preventDefault(); go(0); }
              else if (e.key === "End") { e.preventDefault(); go(tabs.length - 1); }
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${idBase}-panel-${t.id}`}
          aria-labelledby={`${idBase}-tab-${t.id}`}
          hidden={active !== i}
          className={s.tabPanel}
        >
          {children[i]}
        </div>
      ))}
    </div>
  );
}
