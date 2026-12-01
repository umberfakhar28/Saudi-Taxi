'use client';

/**
 * Browser-side media handling for Admin → Fleet.
 *
 * Files go straight from the browser to Supabase Storage with the signed-in
 * user's own session (so the bucket's RLS policies decide), never through a
 * Vercel API route: no request-size limit to hit and no function CPU spent.
 * XMLHttpRequest rather than supabase-js upload(), because only XHR reports
 * upload progress and can be cancelled mid-file.
 */

import { createClient } from '@/utils/supabase/client';
import {
    FLEET_BUCKET, IMAGE_MAX_EDGE, THUMB_MAX_EDGE, WEBP_QUALITY, MAX_FILE_BYTES,
    VIDEO_MIME_BY_EXT, extOf, formatBytes, SIGNED_URL_TTL_SECONDS,
} from '@/lib/fleetLibrary';

export interface ConvertedImage {
    full: Blob;
    thumb: Blob;
    width: number;
    height: number;
}

async function decode(file: Blob): Promise<ImageBitmap> {
    return createImageBitmap(file, { imageOrientation: 'from-image' });
}

async function decodeAny(file: File): Promise<ImageBitmap> {
    try {
        return await decode(file);
    } catch (first) {
        const ext = extOf(file.name);
        if (ext !== 'heic' && ext !== 'heif') throw first;
        // Only Safari decodes HEIC natively. Elsewhere, convert with heic2any
        // (loaded on demand: it is large and most uploads never need it).
        const { default: heic2any } = await import('heic2any');
        const out = await heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 });
        return decode(Array.isArray(out) ? out[0] : out);
    }
}

function toWebp(bmp: ImageBitmap, maxEdge: number): Promise<{ blob: Blob; width: number; height: number }> {
    const scale = Math.min(1, maxEdge / Math.max(bmp.width, bmp.height));
    const width = Math.max(1, Math.round(bmp.width * scale));
    const height = Math.max(1, Math.round(bmp.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return Promise.reject(new Error('This browser cannot process images.'));
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bmp, 0, 0, width, height);
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            // A browser without a WebP encoder silently falls back to PNG.
            if (!blob || blob.type !== 'image/webp') reject(new Error('This browser cannot save WebP images. Use Chrome, Edge, Firefox or Safari 17+.'));
            else resolve({ blob, width, height });
        }, 'image/webp', WEBP_QUALITY);
    });
}

/** Any accepted photo → WebP (max 2000 px long side) + a small WebP thumbnail. */
export async function convertImage(file: File): Promise<ConvertedImage> {
    let bmp: ImageBitmap;
    try {
        bmp = await decodeAny(file);
    } catch {
        const ext = extOf(file.name);
        throw new Error(ext === 'heic' || ext === 'heif'
            ? 'Could not convert this HEIC photo. Export it as JPG and try again.'
            : 'Could not read this image. The file may be damaged.');
    }
    try {
        const full = await toWebp(bmp, IMAGE_MAX_EDGE);
        const thumb = await toWebp(bmp, THUMB_MAX_EDGE);
        if (full.blob.size > MAX_FILE_BYTES) throw new Error(`Image is still ${formatBytes(full.blob.size)} after conversion (limit ${formatBytes(MAX_FILE_BYTES)}).`);
        return { full: full.blob, thumb: thumb.blob, width: full.width, height: full.height };
    } finally {
        bmp.close();
    }
}

/** Video duration and size, read locally. Never blocks an upload for long. */
export function videoMeta(file: File): Promise<{ duration: number | null; width: number | null; height: number | null }> {
    return new Promise((resolve) => {
        const url = URL.createObjectURL(file);
        const v = document.createElement('video');
        const done = (d: number | null, w: number | null, h: number | null) => { URL.revokeObjectURL(url); resolve({ duration: d, width: w, height: h }); };
        const t = setTimeout(() => done(null, null, null), 4000);
        v.preload = 'metadata';
        v.onloadedmetadata = () => { clearTimeout(t); done(Number.isFinite(v.duration) ? v.duration : null, v.videoWidth || null, v.videoHeight || null); };
        v.onerror = () => { clearTimeout(t); done(null, null, null); };
        v.src = url;
    });
}

export function videoContentType(file: File): string {
    return VIDEO_MIME_BY_EXT[extOf(file.name)] ?? file.type;
}

export class UploadCancelled extends Error {
    constructor() { super('Cancelled'); }
}

/**
 * PUT-style upload of one object to the private bucket with progress.
 * Resolves when stored; rejects with UploadCancelled if aborted.
 */
export async function uploadObject(
    path: string,
    body: Blob,
    contentType: string,
    onProgress: (loaded: number, total: number) => void,
    signal: AbortSignal,
): Promise<void> {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;
    if (!token) throw new Error('Your session has expired. Sign in again.');
    const base = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const url = `${base}/storage/v1/object/${FLEET_BUCKET}/${path.split('/').map(encodeURIComponent).join('/')}`;

    await new Promise<void>((resolve, reject) => {
        if (signal.aborted) return reject(new UploadCancelled());
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url);
        xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        xhr.setRequestHeader('apikey', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
        xhr.setRequestHeader('Content-Type', contentType);
        xhr.setRequestHeader('x-upsert', 'false');
        xhr.setRequestHeader('cache-control', 'max-age=3600');
        xhr.upload.onprogress = (e) => { if (e.lengthComputable) onProgress(e.loaded, e.total); };
        xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) return resolve();
            let msg = `Upload failed (${xhr.status}).`;
            try {
                const j = JSON.parse(xhr.responseText);
                const m = String(j.message || j.error || '');
                if (/exceeded the maximum allowed size|too large|413/i.test(m) || xhr.status === 413) msg = `File is larger than the ${formatBytes(MAX_FILE_BYTES)} limit.`;
                else if (/mime/i.test(m)) msg = 'This file type is not allowed.';
                else if (/row-level security|unauthori[sz]ed|403/i.test(m)) msg = 'You do not have permission to upload.';
                else if (m) msg = m;
            } catch { /* keep the status message */ }
            reject(new Error(msg));
        };
        xhr.onerror = () => reject(new Error('Network error. Check the connection and retry.'));
        xhr.onabort = () => reject(new UploadCancelled());
        signal.addEventListener('abort', () => xhr.abort(), { once: true });
        xhr.send(body);
    });
}

export async function removeObjects(paths: string[]): Promise<string | null> {
    if (paths.length === 0) return null;
    const { error } = await createClient().storage.from(FLEET_BUCKET).remove(paths);
    return error ? error.message : null;
}

/**
 * Signed URLs, cached until shortly before they expire, so re-renders and
 * page changes do not ask Supabase again for the same file.
 */
const urlCache = new Map<string, { url: string; expires: number }>();

export async function signedUrls(paths: string[]): Promise<Record<string, string>> {
    const now = Date.now();
    const out: Record<string, string> = {};
    const missing: string[] = [];
    for (const p of new Set(paths.filter(Boolean))) {
        const hit = urlCache.get(p);
        if (hit && hit.expires - 60_000 > now) out[p] = hit.url;
        else missing.push(p);
    }
    if (missing.length) {
        const { data } = await createClient().storage.from(FLEET_BUCKET).createSignedUrls(missing, SIGNED_URL_TTL_SECONDS);
        for (const row of data ?? []) {
            if (row.signedUrl && row.path) {
                out[row.path] = row.signedUrl;
                urlCache.set(row.path, { url: row.signedUrl, expires: now + SIGNED_URL_TTL_SECONDS * 1000 });
            }
        }
    }
    return out;
}
