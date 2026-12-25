import { BORDERS, MAIN_LAND, OTHER_LAND } from "@/content/gcc-map-geo";
import { project, smoothPath } from "@/content/gcc-map";
import type { HubPage } from "@/lib/hubs/types";
import c from "./CountryHub.module.css";

/**
 * A crop of the homepage GCC map (Natural Earth outlines, same projection)
 * with this hub's roads, border posts and cities. Server-rendered inline
 * SVG: no tiles, no script. Sizes scale with the crop so a small view
 * (Bahrain) and a wide one (Jordan) read the same.
 */
export default function HubMap({ map, className, label, align = "xMidYMid" }: { map: HubPage["map"]; className?: string; label: string; align?: "xMidYMid" | "xMinYMid" }) {
  const [, , w] = map.view.split(" ").map(Number);
  const u = w / 200; // 1 unit at a 200-wide crop
  const fs = 6.2 * u;
  return (
    <svg viewBox={map.view} className={`${c.map} ${className ?? ""}`} role="img" aria-label={label} preserveAspectRatio={`${align} meet`}>
      <rect x="-50" y="-50" width="1100" height="900" className={c.mapSea} />
      <path d={OTHER_LAND} className={c.mapOther} />
      <path d={MAIN_LAND} className={c.mapLand} />
      <path d={BORDERS} className={c.mapBorders} style={{ strokeWidth: 0.5 * u }} />
      {map.lines.map((l, i) => (
        <path key={i} d={smoothPath(l.map(project))} className={c.mapRoute} style={{ strokeWidth: 1.6 * u, strokeDasharray: `${4 * u} ${2.5 * u}` }} />
      ))}
      {map.pins.map((p) => {
        const [x, y] = project(p.at);
        const anchor = p.anchor ?? "start";
        const dx = p.dx ?? (anchor === "start" ? 4 : anchor === "end" ? -4 : 0);
        const dy = p.dy ?? 2;
        return (
          <g key={p.label}>
            {p.kind === "border" ? (
              <rect x={x - 2.6 * u} y={y - 2.6 * u} width={5.2 * u} height={5.2 * u} rx={1.2 * u} className={c.mapBorderPin} style={{ strokeWidth: 0.8 * u }} />
            ) : (
              <circle cx={x} cy={y} r={(p.kind === "dest" ? 3.2 : 2.3) * u} className={p.kind === "dest" ? c.mapDest : c.mapCity} style={{ strokeWidth: 0.8 * u }} />
            )}
            <text
              x={x + dx * u}
              y={y + dy * u}
              textAnchor={anchor}
              className={p.kind === "border" ? c.mapLabelBorder : p.kind === "dest" ? c.mapLabelDest : c.mapLabel}
              style={{ fontSize: (p.kind === "dest" ? 1.15 : p.kind === "border" ? 0.82 : 0.95) * fs, strokeWidth: 1.4 * u }}
            >
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
