'use client';

/**
 * Small map for pinning where a vehicle/driver is based. Leaflet with
 * OpenStreetMap tiles: free, no API key. Loaded only when the admin opens
 * the map (see the next/dynamic import in VehicleDrawer), so neither Leaflet
 * nor its CSS is in any other page's bundle.
 */

import { useEffect, useRef } from 'react';
import type { Map as LeafletMap, CircleMarker } from 'leaflet';
import 'leaflet/dist/leaflet.css';

/** Map centres for the cities in the Base location list. */
const CITY_CENTRES: Record<string, [number, number]> = {
    Riyadh: [24.7136, 46.6753], Jeddah: [21.5433, 39.1728], Makkah: [21.4225, 39.8262],
    Madinah: [24.4672, 39.6111], Dammam: [26.4207, 50.0888], Khobar: [26.2794, 50.2083],
    Jubail: [27.0046, 49.6460], Taif: [21.2703, 40.4158], Abha: [18.2164, 42.5053],
    Yanbu: [24.0890, 38.0637], AlUla: [26.6085, 37.9232], NEOM: [28.1000, 35.1500],
    Tabuk: [28.3835, 36.5662], 'Al Ahsa': [25.3832, 49.5869], Dhahran: [26.2361, 50.0393],
    'Khamis Mushait': [18.3000, 42.7333], Umluj: [25.0213, 37.2685],
};
const SAUDI_CENTRE: [number, number] = [23.9, 45.0];

export default function LocationPicker({ lat, lng, city, onChange }: {
    lat: number | null;
    lng: number | null;
    city: string | null;
    onChange: (lat: number, lng: number) => void;
}) {
    const el = useRef<HTMLDivElement>(null);
    const map = useRef<LeafletMap | null>(null);
    const marker = useRef<CircleMarker | null>(null);
    const placeRef = useRef<((p: [number, number]) => void) | null>(null);
    const onChangeRef = useRef(onChange);
    useEffect(() => { onChangeRef.current = onChange; }, [onChange]);

    // Create the map once.
    useEffect(() => {
        let cancelled = false;
        (async () => {
            const L = (await import('leaflet')).default;
            if (cancelled || !el.current || map.current) return;
            const start: [number, number] = lat != null && lng != null ? [lat, lng] : CITY_CENTRES[city ?? ''] ?? SAUDI_CENTRE;
            const m = L.map(el.current, { scrollWheelZoom: false }).setView(start, lat != null ? 14 : city && CITY_CENTRES[city] ? 11 : 5);
            L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
            }).addTo(m);
            // A circle marker needs no image files (Leaflet's default pin does).
            const place = (p: [number, number]) => {
                if (marker.current) marker.current.setLatLng(p);
                else marker.current = L.circleMarker(p, { radius: 9, color: '#081827', weight: 3, fillColor: '#c9a24a', fillOpacity: 1 }).addTo(m);
            };
            placeRef.current = place;
            if (lat != null && lng != null) place([lat, lng]);
            m.on('click', (e) => {
                const p: [number, number] = [Number(e.latlng.lat.toFixed(6)), Number(e.latlng.lng.toFixed(6))];
                place(p);
                onChangeRef.current(p[0], p[1]);
            });
            map.current = m;
        })();
        return () => {
            cancelled = true;
            map.current?.remove();
            map.current = null;
            marker.current = null;
            placeRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps -- created once; later changes are applied by the effect below
    }, []);

    // Follow outside changes (a pasted Maps link, a cleared pin, a new city).
    useEffect(() => {
        const m = map.current;
        if (!m) return;
        if (lat != null && lng != null) {
            placeRef.current?.([lat, lng]);
            m.setView([lat, lng], Math.max(m.getZoom(), 13));
        } else {
            marker.current?.remove();
            marker.current = null;
            const c = CITY_CENTRES[city ?? ''];
            if (c) m.setView(c, 11);
        }
    }, [lat, lng, city]);

    return <div ref={el} className="fleet-map" role="application" aria-label="Map: click to set the base location pin" />;
}
