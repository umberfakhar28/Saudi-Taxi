import InView from "@/components/InView";
import { MAIN_LAND, OTHER_LAND, BORDERS } from "@/content/gcc-map-geo";
import { HUB, CITIES, MAP_LINES, type MapLine } from "@/content/gcc-map";
import s from "./about.module.css";

/**
 * "How we grew" map on /about-us: the homepage map's own geography and
 * highways, cropped to the Gulf and drawn in the order the routes opened
 * (owner, 15 Dec 2026): Riyadh, then Doha, then Kuwait, then Dubai, then the
 * rest of the GCC and Saudi intercity. No dates: none were given.
 *
 * The map is not mirrored on /ar (as on the homepage); only its labels
 * are Arabic. Each line draws once when the map scrolls into view (InView sets
 * data-inview; CSS runs the animation). Reduced motion shows it drawn.
 */

export type StepNo = 2 | 3 | 4 | 5;

/** Which homepage map line belongs to which step. */
const LINE_STEP: Record<string, StepNo> = { qatar: 2, kuwait: 3, uae: 4, bahrain: 5, umrah: 5, madinah: 5 };

/** Cities labelled on this map (the rest are dots). */
const LABELLED = new Set(["kuwait", "manama", "doha", "dubai", "abudhabi", "jeddah", "makkah", "madinah", "dammam", "muscat"]);

const NAVY = "#0E2233";
const GOLD = "#C9A45C";

function pad([x0, y0, x1, y1]: number[], p: number) {
  return [x0 - p, y0 - p, x1 - x0 + 2 * p, y1 - y0 + 2 * p];
}

/** Badge position: a waypoint about 60% along the step's first line, so
 *  each number sits on its own route and clear of the city labels. */
function badgeAt(lines: MapLine[], step: StepNo): [number, number] {
  const l = lines.find((m) => LINE_STEP[m.key] === step);
  if (!l) return HUB.at;
  // d = "Mx,y Cc1 c2 p ...": the waypoints are M and every third pair after it.
  const pairs = [...l.d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])] as [number, number]);
  const way = pairs.filter((_, i) => i === 0 || i % 3 === 0);
  return way[Math.round((way.length - 1) * 0.6)];
}

export default function ExpansionMap({ label, hub, lang = "en" }: { label: string; hub: string; lang?: "en" | "ar" }) {
  const pts = [HUB.at, ...CITIES.map((c) => c.at)];
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [vx, vy0, vw, vh0] = pad([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], 60);
  // The Gulf is wide and flat; open it up to about 3:2 so it isn't a thin strip.
  const vh = Math.max(vh0, Math.round(vw / 1.5));
  const vy = vy0 - (vh - vh0) / 2;

  return (
    <InView className={s.mapWrap}>
      <svg className={s.map} direction="ltr" viewBox={`${vx} ${vy} ${vw} ${vh}`} role="img" aria-label={label}>
        <rect x={vx} y={vy} width={vw} height={vh} fill={NAVY} />
        <path d={OTHER_LAND} fill="#132B3F" />
        <path d={MAIN_LAND} fill="#1B3B55" stroke="#2C506E" strokeWidth="1.2" strokeLinejoin="round" />
        <path d={BORDERS} fill="none" stroke="#5E7286" strokeWidth="1.2" strokeDasharray="4 4" />

        {MAP_LINES.map((l) => {
          const step = LINE_STEP[l.key];
          if (!step) return null;
          return (
            <path
              key={l.key}
              d={l.d}
              pathLength={1}
              className={`${s.line} ${step === 5 ? s.lineLater : ""}`}
              style={{ "--d": `${(step - 2) * 0.9}s` } as React.CSSProperties}
            />
          );
        })}

        {CITIES.map((c) => {
          const [x, y] = c.at;
          return (
            <g key={c.id}>
              <circle cx={x} cy={y} r={c.tier === "main" ? 5.5 : 3.5} fill={GOLD} stroke={NAVY} strokeWidth="1.5" />
              {LABELLED.has(c.id) && (
                <text className={s.cityLabel} x={x + c.dx * 1.3} y={y + c.dy * 1.2} textAnchor={c.anchor}>{lang === "ar" ? c.ar : c.en}</text>
              )}
            </g>
          );
        })}

        {([2, 3, 4, 5] as StepNo[]).map((n) => {
          const [x, y] = badgeAt(MAP_LINES, n);
          return (
            <g key={n} className={s.badge} style={{ "--d": `${(n - 2) * 0.9 + 0.7}s` } as React.CSSProperties}>
              <circle cx={x} cy={y} r="15" fill={GOLD} stroke={NAVY} strokeWidth="2.5" />
              <text x={x} y={y + 6} textAnchor="middle" className={s.badgeNo}>{n}</text>
            </g>
          );
        })}

        <g>
          <circle className={s.pulse} cx={HUB.at[0]} cy={HUB.at[1]} r="12" fill="none" stroke={GOLD} strokeWidth="2" />
          <circle cx={HUB.at[0]} cy={HUB.at[1]} r="17" fill={GOLD} stroke="#fff" strokeWidth="3" />
          <text x={HUB.at[0]} y={HUB.at[1] + 6} textAnchor="middle" className={s.badgeNo}>1</text>
          <text x={HUB.at[0]} y={HUB.at[1] + 44} textAnchor="middle" className={s.hubLabel}>{hub}</text>
        </g>
      </svg>
    </InView>
  );
}
