'use client';

import { useId, useRef, useState } from 'react';

/**
 * Accessible tabs whose panels are all server-rendered: every panel's
 * content is in the HTML (search engines read both), the tab only decides
 * which one is visible. Arrow keys move between tabs (WAI-ARIA pattern).
 * Styling comes from the page's CSS module through `cls`.
 */
export type TabDef = { id: string; label: React.ReactNode };

export default function VisualTabs({
    tabs,
    panels,
    label,
    cls,
    initial = 0,
}: {
    tabs: TabDef[];
    panels: React.ReactNode[];
    label: string;
    cls: { list: string; tab: string; active: string; panel: string };
    initial?: number;
}) {
    const [active, setActive] = useState(initial);
    const base = useId();
    const refs = useRef<(HTMLButtonElement | null)[]>([]);

    const onKey = (e: React.KeyboardEvent, i: number) => {
        const n = tabs.length;
        const next = e.key === 'ArrowRight' ? (i + 1) % n : e.key === 'ArrowLeft' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
        if (next < 0) return;
        e.preventDefault();
        setActive(next);
        refs.current[next]?.focus();
    };

    return (
        <>
            <div role="tablist" aria-label={label} className={cls.list}>
                {tabs.map((t, i) => (
                    <button
                        key={t.id}
                        ref={(el) => { refs.current[i] = el; }}
                        type="button"
                        role="tab"
                        id={`${base}-tab-${t.id}`}
                        aria-selected={i === active}
                        aria-controls={`${base}-panel-${t.id}`}
                        tabIndex={i === active ? 0 : -1}
                        className={`${cls.tab} ${i === active ? cls.active : ''}`}
                        onClick={() => setActive(i)}
                        onKeyDown={(e) => onKey(e, i)}
                    >
                        {t.label}
                    </button>
                ))}
            </div>
            {panels.map((p, i) => (
                <div
                    key={tabs[i].id}
                    role="tabpanel"
                    id={`${base}-panel-${tabs[i].id}`}
                    aria-labelledby={`${base}-tab-${tabs[i].id}`}
                    hidden={i !== active}
                    className={cls.panel}
                    data-tab-panel={tabs[i].id}
                >
                    {p}
                </div>
            ))}
        </>
    );
}
