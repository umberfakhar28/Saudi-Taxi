'use client';

import { useEffect, useRef } from 'react';
import styles from './RiyadhDohaPage.module.css';

/**
 * Riyadh → Doha route map (Dec 2026): a stylised SVG of the Gulf coast, no
 * map service and no API key. Coordinates are real (lon/lat, simplified)
 * through x = 40 + (lon − 46) × 150, y = 30 + (26.6 − lat) × 165.
 *
 * Server HTML is the finished state (route drawn, every stop lit, car at
 * Doha), so crawlers, no-JS visitors and prefers-reduced-motion all get a
 * complete static map. With motion allowed, the map rewinds while it is off
 * screen and plays once when it scrolls into view: the car follows the
 * path and each stop lights up as the car reaches it. Only SVG attributes
 * change, inside a box of fixed aspect ratio, so there is no layout shift.
 */

const PX = (lon: number, lat: number) => [40 + (lon - 46) * 150, 30 + (26.6 - lat) * 165] as const;
const pts = (list: [number, number][]) => list.map(([lon, lat]) => PX(lon, lat).map((n) => n.toFixed(1)).join(',')).join(' ');

// The Gulf: everything north-east of the coast, from the Eastern Province
// down the Gulf of Salwa, round the Qatar peninsula and along to the UAE.
const SEA = pts([
  [49.95, 26.95], [50.1, 26.5], [50.2, 26.25], [50.15, 26.0], [50.2, 25.7], [50.35, 25.45], [50.45, 25.2],
  [50.6, 24.95], [50.78, 24.75], [50.85, 24.85], [50.8, 25.1], [50.75, 25.45], [50.9, 25.75], [51.05, 26.0],
  [51.2, 26.15], [51.35, 26.1], [51.5, 25.85], [51.55, 25.6], [51.6, 25.4], [51.55, 25.3], [51.62, 25.15],
  [51.6, 24.98], [51.45, 24.7], [51.35, 24.55], [51.6, 24.3], [52.0, 24.2], [52.4, 24.2], [52.4, 26.95],
]);
const BAHRAIN = pts([[50.47, 26.24], [50.6, 26.26], [50.63, 26.05], [50.55, 25.8], [50.47, 26.0]]);

const ROUTE = 'M142 342 C300 300 440 236 578 231 C650 228 700 300 756 337 C790 330 830 300 870 246';

const STOPS = [
  { key: 'riyadh', x: 142, y: 342, lx: 0, ly: 30, anchor: 'middle' },
  { key: 'ahsa', x: 578, y: 231, lx: 0, ly: -18, anchor: 'middle' },
  { key: 'border', x: 756, y: 337, lx: 0, ly: 32, anchor: 'middle' },
  { key: 'doha', x: 870, y: 246, lx: 18, ly: 5, anchor: 'start' },
] as const;

const DURATION = 4200;

/** One stop on a custom route: map position (viewBox units), label offset. */
export type MapStop = { key: string; x: number; y: number; lx: number; ly: number; anchor: 'start' | 'middle' | 'end'; name: string };

type Props = {
  label: string;
  /** The default Riyadh → Doha route: the four stop names. */
  names?: { riyadh: string; ahsa: string; border: string; doha: string };
  /** Any other route on the same map (Doha → Riyadh page, Dec 2026): an SVG
   *  path drawn in the order the car drives, and its stops in that order. */
  route?: { d: string; stops: MapStop[] };
  sea: string;
  countries: { ksa: string; qatar: string; bahrain: string };
  className?: string;
};

export default function RouteMap({ label, names, route, sea, countries, className }: Props) {
  const path = route?.d ?? ROUTE;
  const stops: readonly MapStop[] = route?.stops ?? STOPS.map((s) => ({ ...s, name: names?.[s.key] ?? '' }));
  const end = stops[stops.length - 1];
  // The animation reads the stops once; they never change after mount.
  const stopsRef = useRef(stops);
  const svgRef = useRef<SVGSVGElement>(null);
  const progRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // The pulsing ring around the car runs only while the map is on screen.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) wrap.setAttribute('data-inview', '');
      else wrap.removeAttribute('data-inview');
    });
    io.observe(wrap);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    const prog = progRef.current;
    const car = carRef.current;
    if (!svg || !prog || !car) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const STOPS = stopsRef.current;
    const total = prog.getTotalLength();
    // Where along the path each stop sits: the closest sampled point. Worked
    // out once, when the car first moves, to keep hydration light.
    let atCache: number[] | null = null;
    const stopsAt = () => atCache ??= STOPS.map((s) => {
      let best = 0;
      let bestD = Infinity;
      for (let l = 0; l <= total; l += 6) {
        const p = prog.getPointAtLength(l);
        const d = (p.x - s.x) ** 2 + (p.y - s.y) ** 2;
        if (d < bestD) { bestD = d; best = l; }
      }
      return best;
    });
    const stopEls = STOPS.map((s) => svg.querySelector<SVGGElement>(`[data-stop="${s.key}"]`));

    const draw = (len: number) => {
      prog.style.strokeDasharray = `${total}`;
      prog.style.strokeDashoffset = `${total - len}`;
      const p = prog.getPointAtLength(len);
      car.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      const at = len === 0 ? null : stopsAt();
      // At the start only Riyadh (the first stop) is lit.
      stopEls.forEach((el, i) => el?.classList.toggle(styles.mapStopLit, at ? len >= at[i] - 2 : i === 0));
    };

    let raf = 0;
    let played = false;
    const play = () => {
      if (played) return;
      played = true;
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / DURATION);
        const eased = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        draw(eased * total);
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting && e.intersectionRatio >= 0.35) { play(); io.disconnect(); }
      }
    }, { threshold: [0, 0.35] });

    // Rewind only while the map is still off screen, so nobody sees it jump.
    const r = svg.getBoundingClientRect();
    const onScreen = r.top < window.innerHeight && r.bottom > 0;
    if (!onScreen) draw(0);
    io.observe(svg);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div ref={wrapRef} className={className ? `${styles.mapWrap} ${className}` : styles.mapWrap} dir="ltr">
      <svg ref={svgRef} viewBox="0 0 1000 440" className={styles.map} role="img" aria-label={label}>
        <rect width="1000" height="440" className={styles.mapLand} />
        <polygon points={SEA} className={styles.mapSea} />
        <polygon points={BAHRAIN} className={styles.mapLand} />
        <text x="905" y="120" className={styles.mapSeaLabel} textAnchor="middle">{sea}</text>
        <text x="330" y="410" className={styles.mapCountry} textAnchor="middle">{countries.ksa}</text>
        <text x="822" y="190" className={styles.mapCountry} textAnchor="middle">{countries.qatar}</text>
        <text x="702" y="96" className={styles.mapCountrySmall} textAnchor="end">{countries.bahrain}</text>

        <path d={path} className={styles.mapRouteBase} />
        <path ref={progRef} d={path} className={styles.mapRoute} />

        {stops.map((s) => (
          <g key={s.key} data-stop={s.key} className={`${styles.mapStop} ${styles.mapStopLit}`}>
            <circle cx={s.x} cy={s.y} r="13" className={styles.mapStopHalo} />
            <circle cx={s.x} cy={s.y} r="7" className={styles.mapStopDot} />
            <text x={s.x + s.lx} y={s.y + s.ly} textAnchor={s.anchor} className={styles.mapStopLabel}>{s.name}</text>
          </g>
        ))}

        <g ref={carRef} transform={`translate(${end.x} ${end.y})`} aria-hidden="true">
          <circle r="15" className={styles.mapCarRing} />
          <circle r="11" className={styles.mapCar} />
          <path d="M-6 2 L-5 -2 Q-4.5 -4 -2.5 -4 L2.5 -4 Q4.5 -4 5 -2 L6 2 Z M-4 3.5 a1.4 1.4 0 1 0 0.01 0 M4 3.5 a1.4 1.4 0 1 0 0.01 0" className={styles.mapCarIcon} />
        </g>
      </svg>
    </div>
  );
}
