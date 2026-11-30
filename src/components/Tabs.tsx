"use client";

import { useRef, useState } from "react";

/**
 * Accessible tabs (WAI-ARIA tabs pattern) with no styles of their own: the
 * caller passes its class names. Every panel is rendered into the HTML from
 * the start (inactive ones carry `hidden`), so search engines and visitors
 * without JavaScript get all of them; the script only switches which one is
 * visible. Arrow keys (mirrored in RTL), Home and End move between tabs.
 *
 * Used by RouteTabs (route-page hotel tabs) and the homepage routes section.
 */
export default function Tabs({ idBase, tabs, children, label, classes }: {
  idBase: string;
  tabs: { id: string; label: string }[];
  children: React.ReactNode[];
  /** The tablist's accessible name. */
  label: string;
  classes: { root?: string; list?: string; tab?: string; panel?: string };
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  // The /ar pages set dir on a wrapper, not on <html>, so read it from
  // the tab itself.
  const rtl = (i: number) => refs.current[i]?.closest("[dir]")?.getAttribute("dir") === "rtl";

  const go = (i: number) => {
    const next = (i + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className={classes.root}>
      <div role="tablist" aria-label={label} className={classes.list}>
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
            className={classes.tab}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); go(i + (rtl(i) ? -1 : 1)); }
              else if (e.key === "ArrowLeft") { e.preventDefault(); go(i + (rtl(i) ? 1 : -1)); }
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
          className={classes.panel}
        >
          {children[i]}
        </div>
      ))}
    </div>
  );
}
