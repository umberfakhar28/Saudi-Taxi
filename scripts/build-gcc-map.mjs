#!/usr/bin/env node
/**
 * Builds the land, coast and border paths for the homepage GCC route map
 * (src/components/GccRouteMap.tsx) and writes them to
 * src/content/gcc-map-geo.ts. Run by hand when the map's extent or detail
 * changes, then commit the output. The page itself only ever renders the
 * finished path strings as inline SVG, so no map library or tile service
 * reaches the browser.
 *
 *   node scripts/build-gcc-map.mjs <ne_10m_admin_0_countries.geojson>
 *
 * Source: Natural Earth 1:10m Admin 0 Countries (public domain),
 * https://github.com/nvkelso/natural-earth-vector, geojson/.
 * Needs network access: mapshaper is installed into a temp folder per run.
 *
 * Projection: plain equirectangular, the same as the approved mockup.
 * viewBox 0 0 960 720 covers lon 34–60°E and lat 32–12.5°N, 36.923 px per
 * degree on both axes. Change SCALE/LON0/LAT0 here and in
 * src/content/gcc-map.ts together.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const input = process.argv[2];
if (!input) {
    console.error('usage: node scripts/build-gcc-map.mjs <ne_10m_admin_0_countries.geojson>');
    process.exit(1);
}

const LON0 = 34;
const LAT0 = 32;
const SCALE = 960 / 26; // 36.923 px per degree
/** Countries the business drives in (main land tone). */
const MAIN = ['SAU', 'KWT', 'BHR', 'QAT', 'ARE', 'OMN'];
/** Neighbours drawn darker and faded. */
const OTHER = ['IRQ', 'IRN', 'YEM', 'JOR', 'ISR', 'PSE', 'EGY', 'SDN', 'ERI', 'DJI', 'ETH', 'SOM', 'SOL', 'SYR', 'LBN', 'PAK', 'AFG', 'TUR'];

const tmp = mkdtempSync(join(tmpdir(), 'gcc-map-'));
try {
    const all = [...MAIN, ...OTHER].map((c) => `'${c}'`).join(',');
    // Installed into the temp dir and run with node directly: no shell, so
    // the filter expressions reach mapshaper unmangled on Windows too.
    execFileSync('npm', ['install', '--no-save', '--silent', '--prefix', tmp, 'mapshaper@0.6'], { stdio: 'inherit', shell: process.platform === 'win32' });
    execFileSync(process.execPath, [
        join(tmp, 'node_modules', 'mapshaper', 'bin', 'mapshaper'), resolve(input),
        '-filter', `[${all}].indexOf(ADM0_A3) > -1`,
        '-filter-fields', 'ADM0_A3',
        // Clip a little outside the frame so no clipped edge shows.
        '-clip', 'bbox=33.5,12,60.5,32.5',
        '-simplify', process.env.KEEP ?? '30%', 'keep-shapes',
        // Drop specks: islands under 25 km² (Bahrain, 765 km², stays).
        '-filter-islands', 'min-area=25km2',
        '-each', `MAIN = [${MAIN.map((c) => `'${c}'`).join(',')}].indexOf(ADM0_A3) > -1`,
        '-rename-layers', 'countries',
        '-innerlines', '+', 'name=borders',
        '-dissolve', 'MAIN', 'target=countries', '+', 'name=land',
        // Relative output path: mapshaper misreads "C:\…" as an option.
        '-o', 'borders.json', 'target=borders', 'format=geojson', 'precision=0.0001',
        '-o', 'land.json', 'target=land', 'format=geojson', 'precision=0.0001',
    ], { stdio: 'inherit', cwd: tmp });

    const land = JSON.parse(readFileSync(join(tmp, 'land.json'), 'utf8'));
    const borders = JSON.parse(readFileSync(join(tmp, 'borders.json'), 'utf8'));

    const px = ([lon, lat]) => [(lon - LON0) * SCALE, (LAT0 - lat) * SCALE];
    const r = (n) => Math.round(n * 10) / 10;

    /** One ring or line as a compact path: absolute start, relative steps,
     *  one decimal, duplicate points dropped. */
    function ringPath(coords, close) {
        let out = '';
        let prev = null;
        for (const c of coords) {
            const [x, y] = px(c).map(r);
            if (!prev) { out += `M${x} ${y}`; prev = [x, y]; continue; }
            const dx = r(x - prev[0]);
            const dy = r(y - prev[1]);
            if (dx === 0 && dy === 0) continue;
            out += `l${dx}${dy < 0 ? '' : ' '}${dy}`;
            prev = [x, y];
        }
        return out + (close ? 'z' : '');
    }

    function geomPath(g) {
        if (!g) return '';
        const polys = g.type === 'Polygon' ? [g.coordinates]
            : g.type === 'MultiPolygon' ? g.coordinates : null;
        if (polys) return polys.flatMap((p) => p.map((ring) => ringPath(ring, true))).join('');
        const lines = g.type === 'LineString' ? [g.coordinates]
            : g.type === 'MultiLineString' ? g.coordinates : [];
        return lines.map((l) => ringPath(l, false)).join('');
    }

    const pick = (main) => land.features.filter((f) => Boolean(f.properties.MAIN) === main).map((f) => geomPath(f.geometry)).join('');
    const mainLand = pick(true);
    const otherLand = pick(false);
    // innerlines has no attributes, so mapshaper writes a GeometryCollection.
    const borderGeoms = borders.features ? borders.features.map((f) => f.geometry) : borders.geometries ?? [borders];
    const borderPath = borderGeoms.map(geomPath).join('');

    const out = `/**
 * GENERATED by scripts/build-gcc-map.mjs. Do not edit by hand.
 *
 * Natural Earth 1:10m Admin 0 Countries (public domain; repo VERSION 5.2.0-pre,\n * downloaded Dec 2026), clipped to
 * lon 33.5–60.5°E / lat 12–32.5°N, simplified with mapshaper (30% of
 * vertices kept, islands under 25 km² dropped), projected equirectangular into viewBox 0 0 960 720.
 */

/** Saudi Arabia, Kuwait, Bahrain, Qatar, UAE and Oman, dissolved. */
export const MAIN_LAND = ${JSON.stringify(mainLand)};

/** Iraq, Iran, Yemen, Jordan, the Levant and the African coast, dissolved. */
export const OTHER_LAND = ${JSON.stringify(otherLand)};

/** Land borders between neighbouring countries (drawn dashed). */
export const BORDERS = ${JSON.stringify(borderPath)};
`;
    const target = resolve('src/content/gcc-map-geo.ts');
    writeFileSync(target, out);
    console.log(`wrote ${target}: ${out.length} bytes (main ${mainLand.length}, other ${otherLand.length}, borders ${borderPath.length})`);
} finally {
    rmSync(tmp, { recursive: true, force: true });
}
