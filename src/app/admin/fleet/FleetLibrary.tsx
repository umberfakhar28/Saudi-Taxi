'use client';

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import {
    Plus, RefreshCw, Search, LayoutGrid, List, Car, Users, MapPin, Eye, Pencil, Copy, Trash2,
    ChevronLeft, ChevronRight, HardDrive, Lock, Image as ImageIcon,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { useAdminAuth } from '@/components/admin/AdminAuthProvider';
import { useFeedback } from '@/components/admin/AdminFeedback';
import {
    type FleetVehicle, type FleetMedia, type RouteOption, type VehicleStatus,
    STATUSES, DEFAULT_VEHICLE_TYPES, STORAGE_QUOTA_BYTES, MAX_FILE_BYTES, PLAN_NAME,
    vehicleTitle, statusLabel, formatCost, formatBytes,
} from '@/lib/fleetLibrary';
import VehicleDrawer, { type Draft, emptyDraft, draftFrom } from './VehicleDrawer';
import { signedUrls } from './mediaClient';
import './fleet.css';

const PAGE_SIZE = 25;
type View = 'cards' | 'table';
/** Remounts the drawer with fresh state each time it opens. */
let drawerSeq = 0;
const nextKey = () => ++drawerSeq;

/** Card/table choice, remembered per browser (a convenience; falls back to cards). */
const viewListeners = new Set<() => void>();
function readView(): View {
    try { return localStorage.getItem('fleet.view') === 'table' ? 'table' : 'cards'; } catch { return 'cards'; }
}
function writeView(v: View) {
    try { localStorage.setItem('fleet.view', v); } catch { /* private mode: not remembered */ }
    viewListeners.forEach((l) => l());
}
const subscribeView = (l: () => void) => { viewListeners.add(l); return () => { viewListeners.delete(l); }; };

export default function FleetLibrary({ routeOptions, cities }: { routeOptions: RouteOption[]; cities: string[] }) {
    const supabase = useMemo(() => createClient(), []);
    const { allowed, ready } = useAdminAuth();
    const { showToast, confirm } = useFeedback();
    const canEdit = allowed('fleet.edit');
    const canDelete = allowed('fleet.delete');

    const [vehicles, setVehicles] = useState<FleetVehicle[]>([]);
    const [covers, setCovers] = useState<Record<string, string>>({});
    const [types, setTypes] = useState<string[]>(DEFAULT_VEHICLE_TYPES);
    const [usage, setUsage] = useState<{ bytes: number; files: number } | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [q, setQ] = useState('');
    const [fType, setFType] = useState('');
    const [fCity, setFCity] = useState('');
    const [fRoute, setFRoute] = useState('');
    const [fStatus, setFStatus] = useState('');
    const [pageState, setPageState] = useState({ key: '', page: 1 });
    const [drawer, setDrawer] = useState<{ draft: Draft; mode: 'view' | 'edit'; key: number } | null>(null);

    const view = useSyncExternalStore(subscribeView, readView, () => 'cards' as View);
    const changeView = writeView;

    const load = useCallback(async () => {
        const [veh, typ, use] = await Promise.all([
            supabase.from('fleet_vehicles').select('*').order('created_at', { ascending: false }),
            supabase.from('fleet_vehicle_types').select('name, sort_order').order('sort_order').order('name'),
            supabase.rpc('fleet_media_usage'),
        ]);
        setLoadError(null);
        if (veh.error) {
            setLoadError(/relation .* does not exist|schema cache|Could not find the table/i.test(veh.error.message)
                ? 'The fleet tables are not set up yet: run supabase/sql/014_fleet_library.sql in Supabase.'
                : 'Could not load the fleet. Refresh to try again.');
            setVehicles([]);
        } else {
            setVehicles((veh.data as FleetVehicle[]) ?? []);
        }
        if (!typ.error && typ.data?.length) setTypes(typ.data.map((t: { name: string }) => t.name));
        if (!use.error && use.data) {
            const row = Array.isArray(use.data) ? use.data[0] : use.data;
            if (row) setUsage({ bytes: Number(row.total_bytes) || 0, files: Number(row.file_count) || 0 });
        }
        setLoading(false);
    }, [supabase]);

    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch (same pattern as Customers); state is set once the requests resolve
    useEffect(() => { load(); }, [load]);

    // Cover thumbnails (signed, 1 hour) for the vehicles that have one.
    useEffect(() => {
        const ids = vehicles.map((v) => v.cover_media_id).filter(Boolean) as string[];
        if (ids.length === 0) return;
        let active = true;
        (async () => {
            const { data } = await supabase.from('fleet_media').select('id, thumb_path, storage_path').in('id', ids);
            const rows = (data ?? []) as Pick<FleetMedia, 'id' | 'thumb_path' | 'storage_path'>[];
            const urls = await signedUrls(rows.map((r) => r.thumb_path || r.storage_path));
            if (!active) return;
            const map: Record<string, string> = {};
            for (const r of rows) { const u = urls[r.thumb_path || r.storage_path]; if (u) map[r.id] = u; }
            setCovers(map);
        })();
        return () => { active = false; };
    }, [vehicles, supabase]);

    const routeLabels = useMemo(() => {
        const all = new Map<string, string>();
        for (const o of routeOptions) all.set(o.slug, o.label);
        for (const v of vehicles) for (const r of v.routes ?? []) all.set(r.slug ?? `custom:${r.label}`, r.label);
        return [...all.entries()].sort((a, b) => a[1].localeCompare(b[1]));
    }, [routeOptions, vehicles]);
    const cityList = useMemo(() => [...new Set([...cities, ...vehicles.map((v) => v.city).filter(Boolean) as string[]])].sort(), [cities, vehicles]);

    const filtered = useMemo(() => {
        const needle = q.trim().toLowerCase();
        return vehicles.filter((v) => {
            if (fType && v.vehicle_type !== fType) return false;
            if (fCity && v.city !== fCity) return false;
            if (fStatus && v.status !== fStatus) return false;
            if (fRoute && !(v.routes ?? []).some((r) => (r.slug ?? `custom:${r.label}`) === fRoute)) return false;
            if (needle) {
                const hay = [v.name, v.vehicle_type, v.driver_name, v.plate_number, v.color, v.area, v.city, ...(v.tags ?? [])].filter(Boolean).join(' ').toLowerCase();
                if (!hay.includes(needle)) return false;
            }
            return true;
        });
    }, [vehicles, q, fType, fCity, fStatus, fRoute]);

    // A new search or filter starts again at page 1.
    const filterKey = JSON.stringify([q, fType, fCity, fStatus, fRoute]);
    const page = pageState.key === filterKey ? pageState.page : 1;
    const setPage = (p: number) => setPageState({ key: filterKey, page: p });
    const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const current = Math.min(page, pageCount);
    const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
    const pageNumbers = [...new Set([1, current - 2, current - 1, current, current + 1, current + 2, pageCount])].filter((n) => n >= 1 && n <= pageCount).sort((a, b) => a - b);

    const byType = useMemo(() => {
        const m = new Map<string, number>();
        for (const v of vehicles) m.set(v.vehicle_type, (m.get(v.vehicle_type) ?? 0) + 1);
        return [...m.entries()].sort((a, b) => b[1] - a[1]);
    }, [vehicles]);
    const countStatus = (s: VehicleStatus) => vehicles.filter((v) => v.status === s).length;

    // ── actions ──
    const openNew = () => setDrawer({ draft: emptyDraft(), mode: 'edit', key: nextKey() });
    const openView = (v: FleetVehicle) => setDrawer({ draft: draftFrom(v, cities), mode: 'view', key: nextKey() });
    const openEdit = (v: FleetVehicle) => setDrawer({ draft: draftFrom(v, cities), mode: 'edit', key: nextKey() });
    const duplicate = (d: Draft) => setDrawer({
        draft: { ...d, id: null, name: d.name ? `${d.name} (copy)` : '', plate_number: '', cover_media_id: null },
        mode: 'edit', key: nextKey(),
    });

    const onSaved = (v: FleetVehicle) => setVehicles((list) => (list.some((x) => x.id === v.id) ? list.map((x) => (x.id === v.id ? v : x)) : [v, ...list]));

    const setStatus = async (v: FleetVehicle, status: VehicleStatus) => {
        const prev = v.status;
        setVehicles((list) => list.map((x) => (x.id === v.id ? { ...x, status } : x)));
        const { error } = await supabase.from('fleet_vehicles').update({ status }).eq('id', v.id);
        if (error) {
            setVehicles((list) => list.map((x) => (x.id === v.id ? { ...x, status: prev } : x)));
            showToast('error', 'Could not change the status.');
        }
    };

    const remove = async (v: FleetVehicle) => {
        const ok = await confirm({
            title: `Delete ${vehicleTitle(v)}?`,
            body: 'The vehicle, its driver details and all of its photos and videos will be deleted from storage. This cannot be undone.',
            confirmLabel: 'Delete vehicle',
        });
        if (!ok) return;
        const res = await fetch(`/api/admin/fleet/${v.id}`, { method: 'DELETE' });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) { showToast('error', body.error || 'Could not delete the vehicle.'); return; }
        setVehicles((list) => list.filter((x) => x.id !== v.id));
        showToast('success', `${vehicleTitle(v)} deleted${body.filesRemoved ? ` with ${body.filesRemoved} file${body.filesRemoved === 1 ? '' : 's'}` : ''}.`);
        const { data } = await supabase.rpc('fleet_media_usage');
        const row = Array.isArray(data) ? data[0] : data;
        if (row) setUsage({ bytes: Number(row.total_bytes) || 0, files: Number(row.file_count) || 0 });
    };

    const addType = async (name: string): Promise<boolean> => {
        if (types.some((t) => t.toLowerCase() === name.toLowerCase())) return true;
        const { error } = await supabase.from('fleet_vehicle_types').insert({ name, sort_order: 500 });
        if (error) { showToast('error', 'Could not add the type.'); return false; }
        setTypes((t) => [...t.filter((x) => x !== 'Other'), name, ...(t.includes('Other') ? ['Other'] : [])]);
        return true;
    };

    const closeDrawer = () => { setDrawer(null); load(); };

    const usagePct = usage ? Math.min(100, (usage.bytes / STORAGE_QUOTA_BYTES) * 100) : 0;
    const filtersOn = !!(q || fType || fCity || fRoute || fStatus);

    const rowActions = (v: FleetVehicle) => (
        <div className="fleet-actions">
            <button type="button" className="admin-icon-btn" title="View" aria-label={`View ${vehicleTitle(v)}`} onClick={() => openView(v)}><Eye size={14} /></button>
            {canEdit && <button type="button" className="admin-icon-btn" title="Edit" aria-label={`Edit ${vehicleTitle(v)}`} onClick={() => openEdit(v)}><Pencil size={14} /></button>}
            {canEdit && <button type="button" className="admin-icon-btn" title="Duplicate" aria-label={`Duplicate ${vehicleTitle(v)}`} onClick={() => duplicate(draftFrom(v, cities))}><Copy size={14} /></button>}
            {canDelete && <button type="button" className="admin-icon-btn danger" title="Delete" aria-label={`Delete ${vehicleTitle(v)}`} onClick={() => remove(v)}><Trash2 size={14} /></button>}
        </div>
    );
    const statusControl = (v: FleetVehicle) => canEdit ? (
        <select className={`fleet-status-select is-${v.status}`} value={v.status} aria-label={`Status of ${vehicleTitle(v)}`} onChange={(e) => setStatus(v, e.target.value as VehicleStatus)}>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
    ) : <span className={`fleet-status is-${v.status}`}>{statusLabel(v.status)}</span>;
    const routeChips = (v: FleetVehicle, max = 3) => {
        const r = v.routes ?? [];
        if (r.length === 0) return <span className="fleet-muted">No routes</span>;
        return <span className="fleet-chips">{r.slice(0, max).map((x) => <span key={`${x.slug}-${x.label}`} className="fleet-chip">{x.label}</span>)}{r.length > max && <span className="fleet-chip is-more">+{r.length - max}</span>}</span>;
    };

    return (
        <div className="fleet-page">
            <div className="fleet-titlebar">
                <div>
                    <h1 className="admin-page-title">Fleet &amp; Drivers</h1>
                    <p className="admin-page-sub" style={{ margin: 0 }}><Lock size={12} style={{ verticalAlign: '-1px' }} /> Private library, visible only to signed-in portal users.</p>
                </div>
                <div className="fleet-titlebar-actions">
                    <button type="button" className="admin-btn-secondary" onClick={() => { setLoading(true); load(); }}><RefreshCw size={15} /> Refresh</button>
                    {canEdit && <button type="button" className="admin-btn-primary" onClick={openNew}><Plus size={16} /> Add vehicle</button>}
                </div>
            </div>

            {/* Summary */}
            <div className="fleet-summary">
                <div className="fleet-stat"><span className="fleet-stat-n">{vehicles.length}</span><span className="fleet-stat-l">Vehicles</span></div>
                <div className="fleet-stat is-available"><span className="fleet-stat-n">{countStatus('available')}</span><span className="fleet-stat-l">Available</span></div>
                <div className="fleet-stat"><span className="fleet-stat-n">{countStatus('on_trip')}</span><span className="fleet-stat-l">On trip</span></div>
                <div className="fleet-stat"><span className="fleet-stat-n">{countStatus('maintenance')}</span><span className="fleet-stat-l">Maintenance</span></div>
                <div className="fleet-stat fleet-stat-wide">
                    <span className="fleet-stat-l">By type</span>
                    <span className="fleet-chips">{byType.length ? byType.map(([t, n]) => <button type="button" key={t} className={`fleet-chip is-btn ${fType === t ? 'is-on' : ''}`} onClick={() => setFType(fType === t ? '' : t)}>{t} · {n}</button>) : <span className="fleet-muted">—</span>}</span>
                </div>
                <div className="fleet-stat fleet-stat-wide" title={`${PLAN_NAME}: ${formatBytes(STORAGE_QUOTA_BYTES)} storage for the whole project, ${formatBytes(MAX_FILE_BYTES)} per file`}>
                    <span className="fleet-stat-l"><HardDrive size={12} /> Media storage</span>
                    <span className="fleet-usage-text"><strong>{usage ? formatBytes(usage.bytes) : '…'}</strong> of {formatBytes(STORAGE_QUOTA_BYTES)} · {usage?.files ?? 0} files</span>
                    <span className="fleet-usage-bar"><span style={{ width: `${usagePct}%` }} className={usagePct > 80 ? 'is-high' : ''} /></span>
                    <span className="fleet-muted fleet-small">{PLAN_NAME} · max {formatBytes(MAX_FILE_BYTES)} per video</span>
                </div>
            </div>

            {/* Filters */}
            <div className="admin-filter-bar fleet-filters">
                <div className="admin-search-wrap">
                    <Search size={16} className="admin-search-icon" />
                    <input className="admin-search-input" type="search" placeholder="Search name, model, driver, plate…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search vehicles" />
                </div>
                <select className="admin-filter-select" value={fType} onChange={(e) => setFType(e.target.value)} aria-label="Filter by type">
                    <option value="">All types</option>
                    {types.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                <select className="admin-filter-select" value={fCity} onChange={(e) => setFCity(e.target.value)} aria-label="Filter by city">
                    <option value="">All cities</option>
                    {cityList.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select className="admin-filter-select" value={fRoute} onChange={(e) => setFRoute(e.target.value)} aria-label="Filter by route">
                    <option value="">All routes</option>
                    {routeLabels.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
                <select className="admin-filter-select" value={fStatus} onChange={(e) => setFStatus(e.target.value)} aria-label="Filter by status">
                    <option value="">All statuses</option>
                    {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
                {filtersOn && <button type="button" className="admin-btn-secondary fleet-btn-sm" onClick={() => { setQ(''); setFType(''); setFCity(''); setFRoute(''); setFStatus(''); }}>Clear</button>}
                <div className="fleet-viewtoggle" role="group" aria-label="View">
                    <button type="button" aria-pressed={view === 'cards'} onClick={() => changeView('cards')}><LayoutGrid size={15} /> Cards</button>
                    <button type="button" aria-pressed={view === 'table'} onClick={() => changeView('table')}><List size={15} /> Table</button>
                </div>
            </div>

            {loadError && <div className="fleet-notice is-error" role="alert">{loadError}</div>}

            {loading && vehicles.length === 0 ? (
                <div className="fleet-empty">Loading fleet…</div>
            ) : filtered.length === 0 ? (
                <div className="fleet-empty">
                    {vehicles.length === 0 ? <>No vehicles yet.{canEdit && ready && <> <button type="button" className="admin-btn-primary" onClick={openNew}><Plus size={15} /> Add the first one</button></>}</> : 'No vehicles match these filters.'}
                </div>
            ) : view === 'cards' ? (
                <ul className="fleet-cards">
                    {rows.map((v) => (
                        <li key={v.id} className="fleet-card">
                            <button type="button" className="fleet-card-media" onClick={() => openView(v)} aria-label={`View ${vehicleTitle(v)}`}>
                                {v.cover_media_id && covers[v.cover_media_id]
                                    // eslint-disable-next-line @next/next/no-img-element -- short-lived signed URL from a private bucket
                                    ? <img src={covers[v.cover_media_id]} alt="" loading="lazy" />
                                    : <span className="fleet-card-ph"><ImageIcon size={26} /></span>}
                                <span className={`fleet-status is-${v.status} fleet-card-badge`}>{statusLabel(v.status)}</span>
                            </button>
                            <div className="fleet-card-body">
                                <div className="fleet-card-title">{vehicleTitle(v)}</div>
                                <div className="fleet-card-meta">
                                    <span><Car size={13} /> {v.vehicle_type}</span>
                                    <span><Users size={13} /> {v.seats} seats</span>
                                    {v.city && <span><MapPin size={13} /> {v.city}{v.area ? `, ${v.area}` : ''}</span>}
                                </div>
                                {routeChips(v)}
                                <div className="fleet-card-foot">
                                    <span className="fleet-cost">{formatCost(v) || <span className="fleet-muted">No cost set</span>}</span>
                                    <span className="fleet-card-driver">{v.driver_name || ''}</span>
                                </div>
                                <div className="fleet-card-actions">
                                    {statusControl(v)}
                                    {rowActions(v)}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="admin-table-wrap">
                    <table className="admin-table fleet-table">
                        <thead>
                            <tr><th>Vehicle</th><th>Seats</th><th>Base</th><th>Routes</th><th>Driver</th><th>Driver cost</th><th>Status</th><th><span className="sr-only">Actions</span></th></tr>
                        </thead>
                        <tbody>
                            {rows.map((v) => (
                                <tr key={v.id}>
                                    <td>
                                        <button type="button" className="fleet-table-vehicle" onClick={() => openView(v)}>
                                            <span className="fleet-table-thumb">
                                                {v.cover_media_id && covers[v.cover_media_id]
                                                    // eslint-disable-next-line @next/next/no-img-element -- signed URL
                                                    ? <img src={covers[v.cover_media_id]} alt="" loading="lazy" />
                                                    : <Car size={16} />}
                                            </span>
                                            <span><strong>{vehicleTitle(v)}</strong><small>{v.vehicle_type}{v.year ? ` · ${v.year}` : ''}{v.plate_number ? ` · ${v.plate_number}` : ''}</small></span>
                                        </button>
                                    </td>
                                    <td>{v.seats}</td>
                                    <td>{v.city ? <>{v.city}{v.area && <small className="fleet-muted"> · {v.area}</small>}</> : <span className="fleet-muted">—</span>}</td>
                                    <td>{routeChips(v, 2)}</td>
                                    <td>{v.driver_name || <span className="fleet-muted">—</span>}</td>
                                    <td>{formatCost(v) || <span className="fleet-muted">—</span>}</td>
                                    <td>{statusControl(v)}</td>
                                    <td>{rowActions(v)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {filtered.length > PAGE_SIZE && (
                <nav aria-label="Fleet pages" className="fleet-pager">
                    <div className="fleet-muted">Showing <strong>{(current - 1) * PAGE_SIZE + 1}–{Math.min(current * PAGE_SIZE, filtered.length)}</strong> of <strong>{filtered.length}</strong> vehicles</div>
                    <div className="fleet-pager-btns">
                        <button type="button" className="admin-btn-secondary fleet-btn-sm" disabled={current <= 1} onClick={() => setPage(current - 1)}><ChevronLeft size={15} /> Prev</button>
                        {pageNumbers.map((n, i) => (
                            <span key={n} className="fleet-inline">
                                {i > 0 && n - pageNumbers[i - 1] > 1 && <span className="fleet-muted">…</span>}
                                <button type="button" className={`fleet-pagenum ${n === current ? 'is-on' : ''}`} aria-current={n === current ? 'page' : undefined} onClick={() => setPage(n)}>{n}</button>
                            </span>
                        ))}
                        <button type="button" className="admin-btn-secondary fleet-btn-sm" disabled={current >= pageCount} onClick={() => setPage(current + 1)}>Next <ChevronRight size={15} /></button>
                    </div>
                </nav>
            )}

            {drawer && (
                <VehicleDrawer
                    key={drawer.key}
                    initial={drawer.draft}
                    initialMode={drawer.mode}
                    types={types}
                    routeOptions={routeOptions}
                    cities={cities}
                    canEdit={canEdit}
                    canDelete={canDelete}
                    onSaved={onSaved}
                    onClose={closeDrawer}
                    onAddType={addType}
                    onDuplicate={duplicate}
                />
            )}
        </div>
    );
}
