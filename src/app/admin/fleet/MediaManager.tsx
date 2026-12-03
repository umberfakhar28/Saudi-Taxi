'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
    UploadCloud, FolderUp, ImagePlus, Star, Trash2, Play, X, RotateCcw, ChevronLeft, ChevronRight,
    CheckCircle2, AlertCircle, Loader2, Film,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { useFeedback } from '@/components/admin/AdminFeedback';
import {
    type FleetMedia, MAX_FILE_BYTES, ACCEPT_ATTR, kindOf, extOf, formatBytes,
} from '@/lib/fleetLibrary';
import { convertImage, videoMeta, videoContentType, uploadObject, removeObjects, signedUrls, UploadCancelled } from './mediaClient';

type QStatus = 'queued' | 'converting' | 'uploading' | 'saving' | 'done' | 'error' | 'cancelled';
interface QItem {
    key: string;
    file: File;
    kind: 'image' | 'video';
    label: string;
    status: QStatus;
    progress: number;
    error?: string;
}

/** Uploads at a time: enough to keep the line busy without starving the browser. */
const CONCURRENCY = 3;
let keySeq = 0;

/** Files inside a folder dropped onto the zone (Chrome, Edge, Firefox, Safari). */
async function filesFromDrop(dt: DataTransfer): Promise<File[]> {
    const entries = [...dt.items].map((i) => (i.kind === 'file' ? i.webkitGetAsEntry?.() : null)).filter(Boolean) as FileSystemEntry[];
    if (entries.length === 0) return [...dt.files];
    const out: File[] = [];
    const walk = async (entry: FileSystemEntry, prefix: string): Promise<void> => {
        if (entry.isFile) {
            const file = await new Promise<File>((res, rej) => (entry as FileSystemFileEntry).file(res, rej));
            Object.defineProperty(file, 'fleetRelPath', { value: prefix + file.name });
            out.push(file);
        } else if (entry.isDirectory) {
            const reader = (entry as FileSystemDirectoryEntry).createReader();
            // readEntries returns at most ~100 entries per call: read until empty.
            for (;;) {
                const batch = await new Promise<FileSystemEntry[]>((res, rej) => reader.readEntries(res, rej));
                if (batch.length === 0) break;
                for (const e of batch) await walk(e, `${prefix}${entry.name}/`);
            }
        }
    };
    for (const e of entries) await walk(e, '');
    return out;
}

const relPath = (f: File) => (f as File & { fleetRelPath?: string }).fleetRelPath || f.webkitRelativePath || f.name;

/** Hidden system files a folder upload should skip without complaint. */
const isJunk = (name: string) => /^(\.|thumbs\.db$|desktop\.ini$)/i.test(name.split('/').pop() || '');

export default function MediaManager({
    vehicleId, coverId, canEdit, canDelete, ensureVehicle, onCoverChange, onCountChange,
}: {
    vehicleId: string | null;
    coverId: string | null;
    canEdit: boolean;
    canDelete: boolean;
    /** Saves a new vehicle first (uploads need its id). Returns null if it could not. */
    ensureVehicle: () => Promise<string | null>;
    onCoverChange: (mediaId: string | null) => void;
    onCountChange?: (n: number) => void;
}) {
    const supabase = useMemo(() => createClient(), []);
    const { showToast, confirm } = useFeedback();
    const [media, setMedia] = useState<FleetMedia[]>([]);
    const [urls, setUrls] = useState<Record<string, string>>({});
    const [queue, setQueue] = useState<QItem[]>([]);
    const [rejected, setRejected] = useState<string[]>([]);
    const [dragOver, setDragOver] = useState(false);
    const [preview, setPreview] = useState<FleetMedia | null>(null);
    const [dragId, setDragId] = useState<string | null>(null);
    const controllers = useRef(new Map<string, AbortController>());
    const vidRef = useRef<string | null>(vehicleId);
    const mediaRef = useRef<FleetMedia[]>([]);
    const coverRef = useRef<string | null>(coverId);
    const fileInput = useRef<HTMLInputElement>(null);
    const folderInput = useRef<HTMLInputElement>(null);

    useEffect(() => { vidRef.current = vehicleId; }, [vehicleId]);
    useEffect(() => { mediaRef.current = media; onCountChange?.(media.length); }, [media, onCountChange]);
    useEffect(() => { coverRef.current = coverId; }, [coverId]);

    const sorted = useMemo(() => [...media].sort((a, b) => a.sort_order - b.sort_order || a.created_at.localeCompare(b.created_at)), [media]);

    // Load this vehicle's media.
    useEffect(() => {
        if (!vehicleId) { setMedia([]); return; }
        let active = true;
        supabase.from('fleet_media').select('*').eq('vehicle_id', vehicleId).order('sort_order').then(({ data, error }) => {
            if (!active) return;
            if (error) showToast('error', 'Could not load photos and videos.');
            setMedia((data as FleetMedia[]) ?? []);
        });
        return () => { active = false; };
    }, [vehicleId, supabase, showToast]);

    // Signed URLs for what is on screen (thumbnails; full files on preview).
    useEffect(() => {
        const paths = media.map((m) => m.thumb_path || (m.kind === 'image' ? m.storage_path : '')).filter(Boolean);
        if (paths.length === 0) return;
        let active = true;
        signedUrls(paths).then((u) => { if (active) setUrls((prev) => ({ ...prev, ...u })); });
        return () => { active = false; };
    }, [media]);

    useEffect(() => {
        if (!preview) return;
        let active = true;
        signedUrls([preview.storage_path]).then((u) => { if (active) setUrls((prev) => ({ ...prev, ...u })); });
        return () => { active = false; };
    }, [preview]);

    const patch = (key: string, p: Partial<QItem>) => setQueue((q) => q.map((it) => (it.key === key ? { ...it, ...p } : it)));

    const runOne = useCallback(async (item: QItem) => {
        const vid = vidRef.current;
        if (!vid) return;
        const ctrl = new AbortController();
        controllers.current.set(item.key, ctrl);
        const uploaded: string[] = [];
        try {
            const id = crypto.randomUUID();
            let row: Partial<FleetMedia>;
            if (item.kind === 'image') {
                patch(item.key, { status: 'converting', progress: 0 });
                const img = await convertImage(item.file);
                if (ctrl.signal.aborted) throw new UploadCancelled();
                const path = `${vid}/images/${id}.webp`;
                const thumb = `${vid}/images/${id}_thumb.webp`;
                const total = img.full.size + img.thumb.size;
                patch(item.key, { status: 'uploading' });
                await uploadObject(path, img.full, 'image/webp', (l) => patch(item.key, { progress: l / total }), ctrl.signal);
                uploaded.push(path);
                await uploadObject(thumb, img.thumb, 'image/webp', (l) => patch(item.key, { progress: (img.full.size + l) / total }), ctrl.signal);
                uploaded.push(thumb);
                row = { kind: 'image', storage_path: path, thumb_path: thumb, mime_type: 'image/webp', size_bytes: img.full.size + img.thumb.size, width: img.width, height: img.height };
            } else {
                if (item.file.size > MAX_FILE_BYTES) throw new Error(`Video is ${formatBytes(item.file.size)}; the limit is ${formatBytes(MAX_FILE_BYTES)} per file.`);
                const ext = extOf(item.file.name);
                const path = `${vid}/videos/${id}.${ext}`;
                const meta = await videoMeta(item.file);
                patch(item.key, { status: 'uploading', progress: 0 });
                await uploadObject(path, item.file, videoContentType(item.file), (l, t) => patch(item.key, { progress: l / t }), ctrl.signal);
                uploaded.push(path);
                row = { kind: 'video', storage_path: path, thumb_path: null, mime_type: videoContentType(item.file), size_bytes: item.file.size, width: meta.width, height: meta.height, duration_seconds: meta.duration ? Math.round(meta.duration * 100) / 100 : null };
            }
            patch(item.key, { status: 'saving', progress: 1 });
            const nextOrder = mediaRef.current.reduce((mx, m) => Math.max(mx, m.sort_order), -1) + 1;
            const { data, error } = await supabase.from('fleet_media')
                .insert({ ...row, id, vehicle_id: vid, file_name: item.label.slice(0, 300), sort_order: nextOrder })
                .select('*').single();
            if (error || !data) throw new Error('Saved the file but could not record it. Retry.');
            const saved = data as FleetMedia;
            mediaRef.current = [...mediaRef.current, saved];
            setMedia((m) => [...m, saved]);
            // The first photo becomes the cover automatically.
            if (saved.kind === 'image' && !coverRef.current) {
                coverRef.current = saved.id;
                const { error: coverErr } = await supabase.from('fleet_vehicles').update({ cover_media_id: saved.id }).eq('id', vid);
                if (!coverErr) onCoverChange(saved.id);
            }
            patch(item.key, { status: 'done', progress: 1 });
        } catch (e) {
            // Do not leave half an upload (a photo without its thumbnail, or a
            // file without its row) in the bucket.
            if (uploaded.length) await removeObjects(uploaded);
            if (e instanceof UploadCancelled) patch(item.key, { status: 'cancelled' });
            else patch(item.key, { status: 'error', error: e instanceof Error ? e.message : 'Upload failed.' });
        } finally {
            controllers.current.delete(item.key);
        }
    }, [supabase, onCoverChange]);

    // Queue runner: start queued items while fewer than CONCURRENCY are busy.
    useEffect(() => {
        const busy = queue.filter((q) => q.status === 'converting' || q.status === 'uploading' || q.status === 'saving').length;
        const next = queue.filter((q) => q.status === 'queued').slice(0, Math.max(0, CONCURRENCY - busy));
        if (next.length === 0 || !vidRef.current) return;
        for (const it of next) {
            patch(it.key, { status: 'converting' });
            runOne(it);
        }
    }, [queue, runOne]);

    const addFiles = useCallback(async (files: File[]) => {
        if (!canEdit || files.length === 0) return;
        const bad: string[] = [];
        const good: QItem[] = [];
        for (const f of files) {
            const name = relPath(f);
            if (isJunk(name)) continue;
            const kind = kindOf(f);
            if (!kind) { bad.push(name); continue; }
            good.push({ key: `q${++keySeq}`, file: f, kind, label: name, status: 'queued', progress: 0 });
        }
        setRejected(bad);
        if (good.length === 0) return;
        const vid = vidRef.current ?? (await ensureVehicle());
        if (!vid) return;
        vidRef.current = vid;
        setQueue((q) => [...q.filter((x) => x.status !== 'done' && x.status !== 'cancelled'), ...good]);
    }, [canEdit, ensureVehicle]);

    const cancel = (key: string) => {
        const c = controllers.current.get(key);
        if (c) c.abort();
        else patch(key, { status: 'cancelled' });
    };
    const cancelAll = () => queue.forEach((q) => { if (q.status !== 'done' && q.status !== 'error' && q.status !== 'cancelled') cancel(q.key); });
    const retry = (key: string) => patch(key, { status: 'queued', progress: 0, error: undefined });
    const retryAll = () => setQueue((q) => q.map((it) => (it.status === 'error' ? { ...it, status: 'queued', progress: 0, error: undefined } : it)));

    const setCover = async (m: FleetMedia) => {
        if (!vehicleId || !canEdit) return;
        const { error } = await supabase.from('fleet_vehicles').update({ cover_media_id: m.id }).eq('id', vehicleId);
        if (error) { showToast('error', 'Could not set the cover.'); return; }
        coverRef.current = m.id;
        onCoverChange(m.id);
    };

    const remove = async (m: FleetMedia) => {
        const ok = await confirm({ title: `Delete this ${m.kind}?`, body: `${m.file_name ?? 'This file'} will be removed from storage. This cannot be undone.`, confirmLabel: 'Delete' });
        if (!ok) return;
        const err = await removeObjects([m.storage_path, ...(m.thumb_path ? [m.thumb_path] : [])]);
        if (err) { showToast('error', 'Could not delete the file from storage.'); return; }
        const { error } = await supabase.from('fleet_media').delete().eq('id', m.id);
        if (error) { showToast('error', 'File removed, but its record could not be deleted.'); return; }
        setMedia((list) => list.filter((x) => x.id !== m.id));
        if (coverRef.current === m.id) {
            // The database clears the cover itself (on delete set null); pick the next photo.
            const next = sorted.find((x) => x.kind === 'image' && x.id !== m.id);
            coverRef.current = null;
            onCoverChange(null);
            if (next) await setCover(next);
        }
        if (preview?.id === m.id) setPreview(null);
    };

    /** Persist a new order: only rows whose position changed are written. */
    const saveOrder = async (list: FleetMedia[]) => {
        const changed = list.map((m, i) => ({ m, i })).filter(({ m, i }) => m.sort_order !== i);
        setMedia(list.map((m, i) => ({ ...m, sort_order: i })));
        const results = await Promise.all(changed.map(({ m, i }) => supabase.from('fleet_media').update({ sort_order: i }).eq('id', m.id)));
        if (results.some((r) => r.error)) showToast('error', 'Could not save the new order. Refresh and try again.');
    };
    const move = (id: string, delta: number) => {
        const list = [...sorted];
        const i = list.findIndex((m) => m.id === id);
        const j = i + delta;
        if (i < 0 || j < 0 || j >= list.length) return;
        [list[i], list[j]] = [list[j], list[i]];
        saveOrder(list);
    };
    const dropOn = (targetId: string) => {
        if (!dragId || dragId === targetId) return;
        const list = [...sorted];
        const from = list.findIndex((m) => m.id === dragId);
        const to = list.findIndex((m) => m.id === targetId);
        const [it] = list.splice(from, 1);
        list.splice(to, 0, it);
        setDragId(null);
        saveOrder(list);
    };

    const active = queue.filter((q) => q.status !== 'done' && q.status !== 'cancelled');
    const doneCount = queue.filter((q) => q.status === 'done').length;
    const errorCount = queue.filter((q) => q.status === 'error').length;
    const busyCount = queue.filter((q) => ['queued', 'converting', 'uploading', 'saving'].includes(q.status)).length;
    const images = media.filter((m) => m.kind === 'image').length;
    const videos = media.length - images;

    return (
        <div className="fleet-media">
            {canEdit && (
                <div
                    className={`fleet-drop ${dragOver ? 'is-over' : ''}`}
                    onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setDragOver(true); } }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={async (e) => {
                        if (!e.dataTransfer.types.includes('Files')) return;
                        e.preventDefault();
                        setDragOver(false);
                        addFiles(await filesFromDrop(e.dataTransfer));
                    }}
                >
                    <UploadCloud size={28} aria-hidden="true" />
                    <div className="fleet-drop-title">Drag photos, videos or a whole folder here</div>
                    <div className="fleet-drop-sub">
                        JPG, PNG, WebP, HEIC → saved as WebP (max 2000 px) · MP4, MOV, WebM up to {formatBytes(MAX_FILE_BYTES)} each
                    </div>
                    <div className="fleet-drop-actions">
                        <button type="button" className="admin-btn-secondary" onClick={() => fileInput.current?.click()}><ImagePlus size={15} /> Choose files</button>
                        <button type="button" className="admin-btn-secondary" onClick={() => folderInput.current?.click()}><FolderUp size={15} /> Upload folder</button>
                    </div>
                    <input ref={fileInput} type="file" multiple accept={ACCEPT_ATTR} hidden
                        onChange={(e) => { addFiles([...(e.target.files ?? [])]); e.target.value = ''; }} />
                    <input ref={folderInput} type="file" multiple hidden
                        {...({ webkitdirectory: '', directory: '' } as Record<string, string>)}
                        onChange={(e) => { addFiles([...(e.target.files ?? [])]); e.target.value = ''; }} />
                </div>
            )}

            {rejected.length > 0 && (
                <div className="fleet-notice is-error" role="alert">
                    <AlertCircle size={15} />
                    <div>
                        <strong>{rejected.length} file{rejected.length > 1 ? 's' : ''} skipped</strong>: only JPG, PNG, WebP, HEIC, MP4, MOV and WebM can be uploaded.
                        <div className="fleet-notice-list">{rejected.slice(0, 6).join(' · ')}{rejected.length > 6 ? ` · +${rejected.length - 6} more` : ''}</div>
                    </div>
                    <button type="button" className="admin-icon-btn" aria-label="Dismiss" onClick={() => setRejected([])}><X size={13} /></button>
                </div>
            )}

            {queue.length > 0 && (
                <div className="fleet-queue" aria-live="polite">
                    <div className="fleet-queue-head">
                        <span>
                            {busyCount > 0 ? <><Loader2 size={14} className="fleet-spin" /> Uploading {doneCount} of {queue.filter((q) => q.status !== 'cancelled').length}</> : <>Uploaded {doneCount}</>}
                            {errorCount > 0 && <span className="fleet-err-text"> · {errorCount} failed</span>}
                        </span>
                        <span style={{ display: 'flex', gap: '0.4rem' }}>
                            {errorCount > 0 && <button type="button" className="admin-btn-secondary fleet-btn-sm" onClick={retryAll}><RotateCcw size={13} /> Retry failed</button>}
                            {busyCount > 0 && <button type="button" className="admin-btn-secondary fleet-btn-sm" onClick={cancelAll}><X size={13} /> Cancel all</button>}
                            {busyCount === 0 && <button type="button" className="admin-btn-secondary fleet-btn-sm" onClick={() => setQueue([])}>Clear</button>}
                        </span>
                    </div>
                    <ul className="fleet-queue-list">
                        {(busyCount > 0 ? active : queue).concat(busyCount > 0 ? queue.filter((q) => q.status === 'done').slice(-3) : []).map((q) => (
                            <li key={q.key} className={`fleet-qrow is-${q.status}`}>
                                <span className="fleet-qicon">
                                    {q.status === 'done' ? <CheckCircle2 size={15} /> : q.status === 'error' ? <AlertCircle size={15} /> : q.kind === 'video' ? <Film size={15} /> : <ImagePlus size={15} />}
                                </span>
                                <span className="fleet-qname" title={q.label}>{q.label}</span>
                                <span className="fleet-qbar" aria-hidden="true"><span style={{ width: `${Math.round(q.progress * 100)}%` }} /></span>
                                <span className="fleet-qstate">
                                    {q.status === 'queued' && 'Waiting'}
                                    {q.status === 'converting' && 'Converting'}
                                    {q.status === 'uploading' && `${Math.round(q.progress * 100)}%`}
                                    {q.status === 'saving' && 'Saving'}
                                    {q.status === 'done' && 'Done'}
                                    {q.status === 'cancelled' && 'Cancelled'}
                                    {q.status === 'error' && <span className="fleet-err-text" title={q.error}>{q.error}</span>}
                                </span>
                                <span className="fleet-qact">
                                    {q.status === 'error' && <button type="button" className="admin-icon-btn" aria-label={`Retry ${q.label}`} onClick={() => retry(q.key)}><RotateCcw size={13} /></button>}
                                    {['queued', 'converting', 'uploading'].includes(q.status) && <button type="button" className="admin-icon-btn" aria-label={`Cancel ${q.label}`} onClick={() => cancel(q.key)}><X size={13} /></button>}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="fleet-media-head">
                <span>{images} photo{images === 1 ? '' : 's'} · {videos} video{videos === 1 ? '' : 's'}</span>
                {canEdit && media.length > 1 && <span className="fleet-hint">Drag to reorder · ★ sets the cover</span>}
            </div>

            {sorted.length === 0 ? (
                <div className="fleet-empty-media">{vehicleId ? 'No photos or videos yet.' : 'Photos and videos can be added as soon as the vehicle has a type and seats.'}</div>
            ) : (
                <ul className="fleet-grid">
                    {sorted.map((m, i) => {
                        const src = urls[m.thumb_path || (m.kind === 'image' ? m.storage_path : '')];
                        const isCover = coverId === m.id;
                        return (
                            <li
                                key={m.id}
                                className={`fleet-tile ${isCover ? 'is-cover' : ''} ${dragId === m.id ? 'is-dragging' : ''}`}
                                draggable={canEdit}
                                onDragStart={(e) => { setDragId(m.id); e.dataTransfer.effectAllowed = 'move'; }}
                                onDragOver={(e) => { if (dragId) e.preventDefault(); }}
                                onDrop={(e) => { if (dragId) { e.preventDefault(); e.stopPropagation(); dropOn(m.id); } }}
                                onDragEnd={() => setDragId(null)}
                            >
                                <button type="button" className="fleet-tile-view" onClick={() => setPreview(m)} aria-label={`Open ${m.file_name ?? m.kind}`}>
                                    {m.kind === 'image'
                                        // eslint-disable-next-line @next/next/no-img-element -- short-lived signed URL from a private bucket; next/image would proxy and cache it
                                        ? (src ? <img src={src} alt={m.file_name ?? 'Vehicle photo'} loading="lazy" draggable={false} /> : <span className="fleet-tile-ph" />)
                                        : <span className="fleet-tile-video"><Play size={26} /><span>{m.duration_seconds ? `${Math.floor(m.duration_seconds / 60)}:${String(Math.round(m.duration_seconds % 60)).padStart(2, '0')}` : 'Video'}</span></span>}
                                </button>
                                {isCover && <span className="fleet-cover-badge"><Star size={11} /> Cover</span>}
                                {canEdit && (
                                    <div className="fleet-tile-actions">
                                        <button type="button" aria-label="Move earlier" disabled={i === 0} onClick={() => move(m.id, -1)}><ChevronLeft size={14} /></button>
                                        {m.kind === 'image' && <button type="button" aria-label="Set as cover" className={isCover ? 'on' : ''} onClick={() => setCover(m)}><Star size={14} /></button>}
                                        {canDelete && <button type="button" aria-label="Delete" className="danger" onClick={() => remove(m)}><Trash2 size={14} /></button>}
                                        <button type="button" aria-label="Move later" disabled={i === sorted.length - 1} onClick={() => move(m.id, 1)}><ChevronRight size={14} /></button>
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}

            {preview && (
                <div className="fleet-lightbox" role="dialog" aria-modal="true" aria-label="Preview" onClick={() => setPreview(null)}>
                    <div className="fleet-lightbox-inner" onClick={(e) => e.stopPropagation()}>
                        <button type="button" className="fleet-lightbox-close" aria-label="Close preview" onClick={() => setPreview(null)}><X size={18} /></button>
                        {!urls[preview.storage_path] ? <Loader2 className="fleet-spin" size={28} /> : preview.kind === 'image'
                            // eslint-disable-next-line @next/next/no-img-element -- signed URL, see above
                            ? <img src={urls[preview.storage_path]} alt={preview.file_name ?? 'Vehicle photo'} />
                            : <video src={urls[preview.storage_path]} controls autoPlay playsInline />}
                        <div className="fleet-lightbox-cap">{preview.file_name} · {formatBytes(preview.size_bytes)}{preview.width ? ` · ${preview.width}×${preview.height}` : ''}</div>
                    </div>
                </div>
            )}
        </div>
    );
}
