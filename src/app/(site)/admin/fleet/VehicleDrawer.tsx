'use client';

import { useCallback, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { X, Plus, MapPin, Pencil, Copy, ExternalLink, Car, Route as RouteIcon, User, Images, StickyNote, Loader2 } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { useFeedback } from '@/components/admin/AdminFeedback';
import {
    type FleetVehicle, type FleetRoute, type RouteOption, type VehicleStatus, type CostUnit,
    STATUSES, COST_UNITS, LANGUAGES, coordsFromMapsLink, vehicleTitle, statusLabel, formatCost,
} from '@/lib/fleetLibrary';
import MediaManager from './MediaManager';
import { useFormGuard } from '@/components/admin/useFormGuard';
import FormDraftBanner from '@/components/admin/FormDraftBanner';

const LocationPicker = dynamic(() => import('./LocationPicker'), {
    ssr: false,
    loading: () => <div className="fleet-map fleet-map-loading"><Loader2 className="fleet-spin" size={20} /></div>,
});

/** Form state: inputs hold strings; converted on save. */
export interface Draft {
    id: string | null;
    vehicle_type: string;
    seats: string;
    name: string;
    year: string;
    color: string;
    luggage: string;
    plate_number: string;
    status: VehicleStatus;
    city: string;
    city_other: string;
    area: string;
    maps_url: string;
    lat: number | null;
    lng: number | null;
    routes: FleetRoute[];
    driver_cost_sar: string;
    driver_cost_unit: CostUnit;
    driver_name: string;
    driver_whatsapp: string;
    driver_languages: string[];
    languages_other: string;
    notes: string;
    tags: string[];
    cover_media_id: string | null;
}

export function emptyDraft(): Draft {
    return {
        id: null, vehicle_type: '', seats: '', name: '', year: '', color: '', luggage: '', plate_number: '',
        status: 'available', city: '', city_other: '', area: '', maps_url: '', lat: null, lng: null, routes: [],
        driver_cost_sar: '', driver_cost_unit: 'trip', driver_name: '', driver_whatsapp: '', driver_languages: [],
        languages_other: '', notes: '', tags: [], cover_media_id: null,
    };
}

export function draftFrom(v: FleetVehicle, cities: string[]): Draft {
    const known = !v.city || cities.includes(v.city);
    return {
        id: v.id, vehicle_type: v.vehicle_type, seats: String(v.seats), name: v.name ?? '', year: v.year ? String(v.year) : '',
        color: v.color ?? '', luggage: v.luggage != null ? String(v.luggage) : '', plate_number: v.plate_number ?? '',
        status: v.status, city: known ? v.city ?? '' : '__other', city_other: known ? '' : v.city ?? '', area: v.area ?? '',
        maps_url: v.maps_url ?? '', lat: v.lat, lng: v.lng, routes: Array.isArray(v.routes) ? v.routes : [],
        driver_cost_sar: v.driver_cost_sar != null ? String(v.driver_cost_sar) : '', driver_cost_unit: v.driver_cost_unit ?? 'trip',
        driver_name: v.driver_name ?? '', driver_whatsapp: v.driver_whatsapp ?? '',
        driver_languages: (v.driver_languages ?? []).filter((l) => LANGUAGES.includes(l)),
        languages_other: (v.driver_languages ?? []).filter((l) => !LANGUAGES.includes(l)).join(', '),
        notes: v.notes ?? '', tags: v.tags ?? [], cover_media_id: v.cover_media_id,
    };
}

const intOrNull = (s: string) => (s.trim() === '' ? null : Number.parseInt(s, 10));
const numOrNull = (s: string) => (s.trim() === '' ? null : Number(s));
const textOrNull = (s: string) => s.trim() || null;

function toRow(d: Draft) {
    const city = d.city === '__other' ? d.city_other.trim() : d.city;
    const langs = [...d.driver_languages, ...d.languages_other.split(',').map((x) => x.trim()).filter(Boolean)];
    return {
        vehicle_type: d.vehicle_type.trim(),
        seats: Number.parseInt(d.seats, 10),
        name: textOrNull(d.name),
        year: intOrNull(d.year),
        color: textOrNull(d.color),
        luggage: intOrNull(d.luggage),
        plate_number: textOrNull(d.plate_number),
        status: d.status,
        city: city || null,
        area: textOrNull(d.area),
        maps_url: textOrNull(d.maps_url),
        lat: d.lat,
        lng: d.lng,
        routes: d.routes.map((r) => ({ slug: r.slug, label: r.label.trim(), cost_override_sar: r.cost_override_sar })),
        driver_cost_sar: numOrNull(d.driver_cost_sar),
        driver_cost_unit: d.driver_cost_sar.trim() ? d.driver_cost_unit : null,
        driver_name: textOrNull(d.driver_name),
        driver_whatsapp: textOrNull(d.driver_whatsapp),
        driver_languages: [...new Set(langs)],
        notes: textOrNull(d.notes),
        tags: d.tags,
    };
}

/** Returns an error message, or null when the draft can be saved. */
function validate(d: Draft): string | null {
    if (!d.vehicle_type.trim()) return 'Choose a vehicle type.';
    const seats = Number(d.seats);
    if (!Number.isInteger(seats) || seats < 1 || seats > 99) return 'Seats must be a whole number from 1 to 99.';
    const y = d.year.trim();
    if (y && (!/^\d{4}$/.test(y) || +y < 1950 || +y > 2100)) return 'Year must be a 4-digit year.';
    if (d.luggage.trim() && !/^\d{1,3}$/.test(d.luggage.trim())) return 'Luggage must be a whole number of bags.';
    if (d.driver_cost_sar.trim() && !(Number(d.driver_cost_sar) >= 0)) return 'Driver cost must be a number.';
    if (d.routes.some((r) => r.cost_override_sar != null && !(r.cost_override_sar >= 0))) return 'A route cost must be a number.';
    return null;
}

type Mode = 'view' | 'edit';

export default function VehicleDrawer({
    initial, initialMode, types, routeOptions, cities, canEdit, canDelete, onSaved, onClose, onAddType, onDuplicate,
}: {
    initial: Draft;
    initialMode: Mode;
    types: string[];
    routeOptions: RouteOption[];
    cities: string[];
    canEdit: boolean;
    canDelete: boolean;
    onSaved: (v: FleetVehicle) => void;
    onClose: () => void;
    onAddType: (name: string) => Promise<boolean>;
    onDuplicate: (d: Draft) => void;
}) {
    const supabase = useMemo(() => createClient(), []);
    const { showToast, confirm } = useFeedback();
    const [mode, setMode] = useState<Mode>(initialMode);
    const [d, setD] = useState<Draft>(initial);
    const [saved, setSaved] = useState<Draft>(initial);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [newType, setNewType] = useState<string | null>(null);
    const [routePick, setRoutePick] = useState('');
    const [customRoute, setCustomRoute] = useState('');
    const [tagInput, setTagInput] = useState('');
    const [showMap, setShowMap] = useState(initial.lat != null);
    const [mapsNote, setMapsNote] = useState<string | null>(null);
    const [mediaCount, setMediaCount] = useState(0);

    const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((p) => ({ ...p, [k]: v }));
    const dirty = JSON.stringify(d) !== JSON.stringify(saved);

    // Item 9 (Dec 2026): the shared admin form guard replaces this drawer's
    // own Escape handler. Back (browser or Android gesture), Esc, ✕ and the
    // backdrop ask "Discard changes?" when edited; Enter moves to the next
    // field instead of saving; Ctrl+Enter saves; a draft is kept.
    const guard = useFormGuard({
        open: true, value: d, isDirty: mode === 'edit' && dirty,
        onClose,
        onSubmit: () => { void save({ preventDefault() {} } as React.FormEvent); },
        draftKey: canEdit ? `vehicle:${initial.id ?? 'new'}` : null,
        onRestore: (draft) => { setD(draft); setMode('edit'); },
        busy: saving,
    });
    const close = guard.requestClose;

    /** Insert or update. Returns the saved row, or null (with the error shown). */
    const persist = async (draft: Draft): Promise<FleetVehicle | null> => {
        const problem = validate(draft);
        if (problem) { setError(problem); return null; }
        setError(null);
        setSaving(true);
        const row = toRow(draft);
        const res = draft.id
            ? await supabase.from('fleet_vehicles').update(row).eq('id', draft.id).select('*').single()
            : await supabase.from('fleet_vehicles').insert(row).select('*').single();
        setSaving(false);
        if (res.error || !res.data) {
            setError('Could not save the vehicle. Check the fields and try again.');
            return null;
        }
        const v = res.data as FleetVehicle;
        const next = { ...draft, id: v.id, cover_media_id: v.cover_media_id };
        setD(next);
        setSaved(next);
        onSaved(v);
        return v;
    };

    const save = async (e: React.FormEvent) => {
        e.preventDefault();
        const v = await persist(d);
        if (v) { showToast('success', `${vehicleTitle(v)} saved.`); guard.markSaved(); onClose(); }
    };

    /** Media needs a vehicle id: save a new vehicle first, quietly. */
    const ensureVehicle = useCallback(async (): Promise<string | null> => {
        if (d.id) return d.id;
        const v = await persist(d);
        if (!v) { showToast('error', 'Choose a vehicle type and seats before adding photos.'); return null; }
        showToast('info', 'Vehicle saved, uploading files…');
        return v.id;
        // eslint-disable-next-line react-hooks/exhaustive-deps -- persist reads the current draft via d
    }, [d]);

    const onCoverChange = useCallback((id: string | null) => {
        setD((p) => ({ ...p, cover_media_id: id }));
        setSaved((p) => ({ ...p, cover_media_id: id }));
    }, []);

    const addRoute = (r: FleetRoute) => {
        if (!r.label.trim()) return;
        if (d.routes.some((x) => (r.slug ? x.slug === r.slug : x.label.toLowerCase() === r.label.trim().toLowerCase()))) return;
        set('routes', [...d.routes, { ...r, label: r.label.trim() }]);
    };
    const addTag = (raw: string) => {
        const t = raw.trim().replace(/,$/, '');
        if (t && !d.tags.includes(t)) set('tags', [...d.tags, t]);
        setTagInput('');
    };
    const applyMapsLink = (url: string) => {
        set('maps_url', url);
        if (!url.trim()) { setMapsNote(null); return; }
        const c = coordsFromMapsLink(url);
        if (c) { setD((p) => ({ ...p, maps_url: url, lat: c.lat, lng: c.lng })); setShowMap(true); setMapsNote('Pin set from the link.'); }
        else setMapsNote(/goo\.gl|maps\.app/.test(url) ? 'Short links hide the coordinates. The link is saved; set the pin on the map if you want one.' : 'No coordinates found in this link. It is saved as it is.');
    };

    const cityLabel = d.city === '__other' ? d.city_other : d.city;
    const title = d.id ? (mode === 'view' ? vehicleTitle({ name: d.name, vehicle_type: d.vehicle_type }) : `Edit ${vehicleTitle({ name: d.name, vehicle_type: d.vehicle_type })}`) : 'Add vehicle';
    const availableRoutes = routeOptions.filter((o) => !d.routes.some((r) => r.slug === o.slug));
    const ro = mode === 'view';

    return (
        <div className="fleet-drawer-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
            <aside className="fleet-drawer" role="dialog" aria-modal="true" aria-labelledby="fleet-drawer-title" {...guard.rootProps}>
                <form onSubmit={save} className="fleet-drawer-form" noValidate>
                    <header className="fleet-drawer-head">
                        <div>
                            <h2 id="fleet-drawer-title">{title}</h2>
                            <p>{ro ? `${d.vehicle_type} · ${d.seats} seats · ${statusLabel(d.status)}` : 'Only type and seats are required. Fill in the rest any time.'}</p>
                        </div>
                        <div className="fleet-drawer-head-actions">
                            {ro && canEdit && <button type="button" className="admin-btn-secondary" onClick={() => onDuplicate(d)}><Copy size={15} /> Duplicate</button>}
                            {ro && canEdit && <button type="button" className="admin-btn-primary" onClick={() => setMode('edit')}><Pencil size={15} /> Edit</button>}
                            {!ro && <button type="submit" className="admin-btn-primary" disabled={saving}>{saving ? 'Saving…' : d.id ? 'Save changes' : 'Save vehicle'}</button>}
                            <button type="button" className="admin-icon-btn" aria-label="Close" onClick={close}><X size={16} /></button>
                        </div>
                    </header>

                    {error && <div className="fleet-notice is-error" role="alert" style={{ margin: '0 1.5rem' }}>{error}</div>}

                    <div className="fleet-drawer-body">
                        <FormDraftBanner guard={guard} />
                        {/* ── Vehicle ── */}
                        <section className="fleet-sec">
                            <h3><Car size={16} /> Vehicle</h3>
                            {ro ? (
                                <dl className="fleet-dl">
                                    <div><dt>Type</dt><dd>{d.vehicle_type}</dd></div>
                                    <div><dt>Seats</dt><dd>{d.seats}</dd></div>
                                    <div><dt>Name / model</dt><dd>{d.name || '—'}</dd></div>
                                    <div><dt>Year</dt><dd>{d.year || '—'}</dd></div>
                                    <div><dt>Color</dt><dd>{d.color || '—'}</dd></div>
                                    <div><dt>Luggage</dt><dd>{d.luggage ? `${d.luggage} bags` : '—'}</dd></div>
                                    <div><dt>Plate number</dt><dd>{d.plate_number || '—'}</dd></div>
                                    <div><dt>Status</dt><dd><span className={`fleet-status is-${d.status}`}>{statusLabel(d.status)}</span></dd></div>
                                </dl>
                            ) : (
                                <div className="fleet-fields">
                                    <label className="fleet-field">
                                        <span>Vehicle type *</span>
                                        {newType === null ? (
                                            <select className="admin-filter-select" required value={d.vehicle_type}
                                                onChange={(e) => (e.target.value === '__new' ? setNewType('') : set('vehicle_type', e.target.value))}>
                                                <option value="" disabled>Choose…</option>
                                                {types.map((t) => <option key={t} value={t}>{t}</option>)}
                                                {d.vehicle_type && !types.includes(d.vehicle_type) && <option value={d.vehicle_type}>{d.vehicle_type}</option>}
                                                {canEdit && <option value="__new">+ Add new type…</option>}
                                            </select>
                                        ) : (
                                            <span className="fleet-inline">
                                                <input className="admin-search-input" autoFocus placeholder="e.g. Pickup" value={newType} maxLength={60}
                                                    onChange={(e) => setNewType(e.target.value)}
                                                    onKeyDown={async (e) => { if (e.key === 'Enter') { e.preventDefault(); if (newType.trim() && await onAddType(newType.trim())) { set('vehicle_type', newType.trim()); setNewType(null); } } }} />
                                                <button type="button" className="admin-btn-secondary fleet-btn-sm" onClick={async () => { if (newType.trim() && await onAddType(newType.trim())) { set('vehicle_type', newType.trim()); setNewType(null); } }}>Add</button>
                                                <button type="button" className="admin-icon-btn" aria-label="Cancel new type" onClick={() => setNewType(null)}><X size={13} /></button>
                                            </span>
                                        )}
                                    </label>
                                    <label className="fleet-field">
                                        <span>Seats *</span>
                                        <input className="admin-search-input" type="number" inputMode="numeric" min={1} max={99} required value={d.seats} onChange={(e) => set('seats', e.target.value)} placeholder="e.g. 4" />
                                    </label>
                                    <label className="fleet-field fleet-span2">
                                        <span>Vehicle name / model</span>
                                        <input className="admin-search-input" value={d.name} onChange={(e) => set('name', e.target.value)} placeholder="e.g. GMC Yukon" maxLength={120} />
                                    </label>
                                    <label className="fleet-field"><span>Year</span><input className="admin-search-input" inputMode="numeric" value={d.year} onChange={(e) => set('year', e.target.value)} placeholder="e.g. 2024" maxLength={4} /></label>
                                    <label className="fleet-field"><span>Color</span><input className="admin-search-input" value={d.color} onChange={(e) => set('color', e.target.value)} placeholder="e.g. Black" maxLength={40} /></label>
                                    <label className="fleet-field"><span>Luggage (bags)</span><input className="admin-search-input" inputMode="numeric" value={d.luggage} onChange={(e) => set('luggage', e.target.value)} placeholder="e.g. 4" maxLength={3} /></label>
                                    <label className="fleet-field"><span>Plate number <em>admin only</em></span><input className="admin-search-input" value={d.plate_number} onChange={(e) => set('plate_number', e.target.value)} maxLength={30} autoComplete="off" /></label>
                                    <label className="fleet-field">
                                        <span>Status</span>
                                        <select className="admin-filter-select" value={d.status} onChange={(e) => set('status', e.target.value as VehicleStatus)}>
                                            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                                        </select>
                                    </label>
                                </div>
                            )}
                        </section>

                        {/* ── Location ── */}
                        <section className="fleet-sec">
                            <h3><MapPin size={16} /> Base location</h3>
                            {ro ? (
                                <dl className="fleet-dl">
                                    <div><dt>City</dt><dd>{cityLabel || '—'}</dd></div>
                                    <div><dt>Area / district</dt><dd>{d.area || '—'}</dd></div>
                                    <div className="fleet-span2"><dt>Pin</dt><dd>
                                        {d.lat != null && d.lng != null
                                            ? <a href={`https://www.google.com/maps?q=${d.lat},${d.lng}`} target="_blank" rel="noopener noreferrer">{d.lat.toFixed(5)}, {d.lng.toFixed(5)} <ExternalLink size={12} /></a>
                                            : d.maps_url ? <a href={d.maps_url} target="_blank" rel="noopener noreferrer">Google Maps link <ExternalLink size={12} /></a> : '—'}
                                    </dd></div>
                                </dl>
                            ) : (
                                <div className="fleet-fields">
                                    <label className="fleet-field">
                                        <span>City</span>
                                        <select className="admin-filter-select" value={d.city} onChange={(e) => set('city', e.target.value)}>
                                            <option value="">—</option>
                                            {cities.map((c) => <option key={c} value={c}>{c}</option>)}
                                            <option value="__other">Other…</option>
                                        </select>
                                    </label>
                                    {d.city === '__other' && (
                                        <label className="fleet-field"><span>Other city</span><input className="admin-search-input" value={d.city_other} onChange={(e) => set('city_other', e.target.value)} maxLength={60} /></label>
                                    )}
                                    <label className="fleet-field"><span>Area / district</span><input className="admin-search-input" value={d.area} onChange={(e) => set('area', e.target.value)} placeholder="e.g. Al Olaya" maxLength={120} /></label>
                                    <label className="fleet-field fleet-span2">
                                        <span>Google Maps link</span>
                                        <input className="admin-search-input" type="url" value={d.maps_url} onChange={(e) => applyMapsLink(e.target.value)} placeholder="Paste a Google Maps link" maxLength={2000} />
                                        {mapsNote && <small className="fleet-help">{mapsNote}</small>}
                                    </label>
                                    <div className="fleet-span2">
                                        <div className="fleet-inline" style={{ justifyContent: 'space-between' }}>
                                            <span className="fleet-help">
                                                {d.lat != null && d.lng != null ? <>Pin: {d.lat.toFixed(5)}, {d.lng.toFixed(5)}</> : 'No pin set.'}
                                            </span>
                                            <span className="fleet-inline">
                                                {d.lat != null && <button type="button" className="admin-btn-secondary fleet-btn-sm" onClick={() => setD((p) => ({ ...p, lat: null, lng: null }))}>Clear pin</button>}
                                                <button type="button" className="admin-btn-secondary fleet-btn-sm" onClick={() => setShowMap((s) => !s)}><MapPin size={13} /> {showMap ? 'Hide map' : 'Pin on map'}</button>
                                            </span>
                                        </div>
                                        {showMap && <LocationPicker lat={d.lat} lng={d.lng} city={cityLabel || null} onChange={(lat, lng) => setD((p) => ({ ...p, lat, lng }))} />}
                                        {showMap && <small className="fleet-help">Click the map to place the pin.</small>}
                                    </div>
                                </div>
                            )}
                        </section>

                        {/* ── Routes ── */}
                        <section className="fleet-sec">
                            <h3><RouteIcon size={16} /> Routes</h3>
                            {!ro && (
                                <div className="fleet-fields">
                                    <div className="fleet-field fleet-span2">
                                        <span>Add a site route</span>
                                        <span className="fleet-inline">
                                            <select className="admin-filter-select" style={{ flex: 1, minWidth: 0 }} value={routePick} onChange={(e) => setRoutePick(e.target.value)} aria-label="Site route">
                                                <option value="">Choose a route…</option>
                                                {availableRoutes.map((o) => <option key={o.slug} value={o.slug}>{o.label}</option>)}
                                            </select>
                                            <button type="button" className="admin-btn-secondary fleet-btn-sm" disabled={!routePick}
                                                onClick={() => { const o = routeOptions.find((x) => x.slug === routePick); if (o) addRoute({ slug: o.slug, label: o.label, cost_override_sar: null }); setRoutePick(''); }}>
                                                <Plus size={13} /> Add
                                            </button>
                                        </span>
                                    </div>
                                    <div className="fleet-field fleet-span2">
                                        <span>Or a custom route / location</span>
                                        <span className="fleet-inline">
                                            <input className="admin-search-input" style={{ flex: 1, minWidth: 0 }} value={customRoute} maxLength={120} aria-label="Custom route"
                                                onChange={(e) => setCustomRoute(e.target.value)} placeholder="e.g. Jubail Industrial City → Dammam Airport"
                                                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addRoute({ slug: null, label: customRoute, cost_override_sar: null }); setCustomRoute(''); } }} />
                                            <button type="button" className="admin-btn-secondary fleet-btn-sm" disabled={!customRoute.trim()}
                                                onClick={() => { addRoute({ slug: null, label: customRoute, cost_override_sar: null }); setCustomRoute(''); }}>
                                                <Plus size={13} /> Add
                                            </button>
                                        </span>
                                    </div>
                                </div>
                            )}
                            {d.routes.length === 0 ? <p className="fleet-help">{ro ? '—' : 'No routes yet.'}</p> : (
                                <ul className="fleet-route-list">
                                    {d.routes.map((r, i) => (
                                        <li key={`${r.slug ?? 'c'}-${r.label}`} className="fleet-route-chip">
                                            <span className="fleet-route-label">{r.label}{!r.slug && <em> custom</em>}</span>
                                            {ro ? (r.cost_override_sar != null && <span className="fleet-route-cost">{r.cost_override_sar.toLocaleString('en-US')} SAR</span>) : (
                                                <>
                                                    <label className="fleet-route-cost-input">
                                                        <span className="sr-only">Driver cost for {r.label} (SAR)</span>
                                                        <input inputMode="decimal" placeholder="Cost SAR" value={r.cost_override_sar ?? ''}
                                                            onChange={(e) => { const v = e.target.value.trim(); set('routes', d.routes.map((x, j) => (j === i ? { ...x, cost_override_sar: v === '' ? null : Number(v) } : x))); }} />
                                                    </label>
                                                    <button type="button" className="fleet-chip-x" aria-label={`Remove ${r.label}`} onClick={() => set('routes', d.routes.filter((_, j) => j !== i))}><X size={13} /></button>
                                                </>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                            {!ro && d.routes.length > 0 && <small className="fleet-help">Cost per route is optional; it overrides the driver cost below for that route.</small>}
                        </section>

                        {/* ── Driver & cost ── */}
                        <section className="fleet-sec">
                            <h3><User size={16} /> Driver &amp; cost</h3>
                            {ro ? (
                                <dl className="fleet-dl">
                                    <div><dt>Driver cost</dt><dd>{formatCost({ driver_cost_sar: numOrNull(d.driver_cost_sar), driver_cost_unit: d.driver_cost_unit }) || '—'}</dd></div>
                                    <div><dt>Driver</dt><dd>{d.driver_name || '—'}</dd></div>
                                    <div><dt>WhatsApp</dt><dd>{d.driver_whatsapp ? <a href={`https://wa.me/${d.driver_whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">{d.driver_whatsapp}</a> : '—'}</dd></div>
                                    <div><dt>Languages</dt><dd>{[...d.driver_languages, ...d.languages_other.split(',').map((x) => x.trim()).filter(Boolean)].join(', ') || '—'}</dd></div>
                                </dl>
                            ) : (
                                <div className="fleet-fields">
                                    <label className="fleet-field">
                                        <span>Driver cost (SAR)</span>
                                        <span className="fleet-inline">
                                            <input className="admin-search-input" inputMode="decimal" style={{ flex: 1, minWidth: 0 }} value={d.driver_cost_sar} onChange={(e) => set('driver_cost_sar', e.target.value)} placeholder="e.g. 350" />
                                            <select className="admin-filter-select" value={d.driver_cost_unit} onChange={(e) => set('driver_cost_unit', e.target.value as CostUnit)} aria-label="Cost unit">
                                                {COST_UNITS.map((u) => <option key={u.value} value={u.value}>{u.label}</option>)}
                                            </select>
                                        </span>
                                    </label>
                                    <label className="fleet-field"><span>Driver name</span><input className="admin-search-input" value={d.driver_name} onChange={(e) => set('driver_name', e.target.value)} maxLength={80} autoComplete="off" /></label>
                                    <label className="fleet-field"><span>Driver WhatsApp <em>admin only</em></span><input className="admin-search-input" type="tel" value={d.driver_whatsapp} onChange={(e) => set('driver_whatsapp', e.target.value)} placeholder="+966 5…" maxLength={30} autoComplete="off" /></label>
                                    <div className="fleet-field">
                                        <span>Languages</span>
                                        <span className="fleet-checks">
                                            {LANGUAGES.map((l) => (
                                                <label key={l}><input type="checkbox" checked={d.driver_languages.includes(l)}
                                                    onChange={(e) => set('driver_languages', e.target.checked ? [...d.driver_languages, l] : d.driver_languages.filter((x) => x !== l))} /> {l}</label>
                                            ))}
                                        </span>
                                        <input className="admin-search-input" value={d.languages_other} onChange={(e) => set('languages_other', e.target.value)} placeholder="Other (comma-separated)" maxLength={120} aria-label="Other languages" />
                                    </div>
                                </div>
                            )}
                        </section>

                        {/* ── Media ── */}
                        <section className="fleet-sec">
                            <h3><Images size={16} /> Photos &amp; videos {mediaCount > 0 && <span className="fleet-count">{mediaCount}</span>}</h3>
                            <MediaManager
                                vehicleId={d.id}
                                coverId={d.cover_media_id}
                                canEdit={canEdit && !ro}
                                canDelete={canDelete && !ro}
                                ensureVehicle={ensureVehicle}
                                onCoverChange={onCoverChange}
                                onCountChange={setMediaCount}
                            />
                        </section>

                        {/* ── Notes ── */}
                        <section className="fleet-sec">
                            <h3><StickyNote size={16} /> Notes &amp; tags</h3>
                            {ro ? (
                                <>
                                    <p className="fleet-notes">{d.notes || '—'}</p>
                                    {d.tags.length > 0 && <div className="fleet-tags">{d.tags.map((t) => <span key={t} className="fleet-tag">{t}</span>)}</div>}
                                </>
                            ) : (
                                <div className="fleet-fields">
                                    <label className="fleet-field fleet-span2"><span>Notes</span><textarea className="admin-search-input" rows={4} value={d.notes} onChange={(e) => set('notes', e.target.value)} maxLength={4000} style={{ resize: 'vertical' }} /></label>
                                    <div className="fleet-field fleet-span2">
                                        <span>Tags</span>
                                        <div className="fleet-tags">
                                            {d.tags.map((t) => <span key={t} className="fleet-tag">{t}<button type="button" aria-label={`Remove tag ${t}`} onClick={() => set('tags', d.tags.filter((x) => x !== t))}><X size={11} /></button></span>)}
                                            <input className="fleet-tag-input" value={tagInput} placeholder="Add tag, press Enter" maxLength={40} aria-label="Add tag"
                                                onChange={(e) => (e.target.value.endsWith(',') ? addTag(e.target.value) : setTagInput(e.target.value))}
                                                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(tagInput); } }}
                                                onBlur={() => tagInput && addTag(tagInput)} />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </section>
                    </div>

                    {!ro && (
                        <footer className="fleet-drawer-foot">
                            <button type="button" className="admin-btn-secondary" onClick={close}>Cancel</button>
                            <button type="submit" className="admin-btn-primary" disabled={saving}>{saving ? 'Saving…' : d.id ? 'Save changes' : 'Save vehicle'}</button>
                        </footer>
                    )}
                </form>
            </aside>
        </div>
    );
}
