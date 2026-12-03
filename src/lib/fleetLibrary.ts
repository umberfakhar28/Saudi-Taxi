/**
 * Admin → Fleet: the private fleet & driver library (supabase/sql/014).
 *
 * Shared types, limits and small helpers for the admin pages. Nothing in this
 * file, and nothing in those tables or the fleet-media bucket, is used by the
 * public site: plate numbers and driver WhatsApp numbers must never leave the
 * admin portal (no public pages, emails or GA4 events).
 */

/** Private Supabase Storage bucket. Paths: {vehicle_id}/images/… and {vehicle_id}/videos/… */
export const FLEET_BUCKET = 'fleet-media';

/** Signed URLs for viewing files in the admin: one hour. */
export const SIGNED_URL_TTL_SECONDS = 60 * 60;

/**
 * Supabase Free plan limits (checked 3 Dec 2026): 50 MB per uploaded file and
 * 1 GB of storage for the whole project. The bucket is created with the same
 * 50 MB cap (014). On the Pro plan, raise these two and the bucket's
 * file_size_limit together.
 */
export const PLAN_NAME = 'Supabase Free plan';
export const MAX_FILE_BYTES = 50 * 1024 * 1024;
export const STORAGE_QUOTA_BYTES = 1024 * 1024 * 1024;

/** Photos are converted to WebP in the browser before upload. */
export const IMAGE_MAX_EDGE = 2000;
export const THUMB_MAX_EDGE = 480;
export const WEBP_QUALITY = 0.85;

export const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'heic', 'heif'] as const;
export const VIDEO_EXTENSIONS = ['mp4', 'mov', 'webm'] as const;
export const VIDEO_MIME_BY_EXT: Record<string, string> = { mp4: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm' };
export const ACCEPT_ATTR = '.jpg,.jpeg,.png,.webp,.heic,.heif,.mp4,.mov,.webm,image/jpeg,image/png,image/webp,image/heic,image/heif,video/mp4,video/quicktime,video/webm';

export const DEFAULT_VEHICLE_TYPES = ['Sedan', 'Luxury Sedan', 'SUV', 'Luxury SUV', 'Van / Minibus', 'Bus', 'Other'];

export type VehicleStatus = 'available' | 'on_trip' | 'maintenance' | 'inactive';
export const STATUSES: { value: VehicleStatus; label: string }[] = [
    { value: 'available', label: 'Available' },
    { value: 'on_trip', label: 'On trip' },
    { value: 'maintenance', label: 'Maintenance' },
    { value: 'inactive', label: 'Inactive' },
];
export const statusLabel = (s: string) => STATUSES.find((x) => x.value === s)?.label ?? s;

export type CostUnit = 'trip' | 'day' | 'hour';
export const COST_UNITS: { value: CostUnit; label: string }[] = [
    { value: 'trip', label: 'per trip' },
    { value: 'day', label: 'per day' },
    { value: 'hour', label: 'per hour' },
];

export const LANGUAGES = ['Arabic', 'English', 'Urdu'];

export interface FleetRoute {
    /** Site route slug, or null for a custom route typed by hand. */
    slug: string | null;
    label: string;
    cost_override_sar: number | null;
}

export interface FleetVehicle {
    id: string;
    vehicle_type: string;
    seats: number;
    name: string | null;
    year: number | null;
    color: string | null;
    luggage: number | null;
    plate_number: string | null;
    status: VehicleStatus;
    city: string | null;
    area: string | null;
    maps_url: string | null;
    lat: number | null;
    lng: number | null;
    routes: FleetRoute[];
    driver_cost_sar: number | null;
    driver_cost_unit: CostUnit | null;
    driver_name: string | null;
    driver_whatsapp: string | null;
    driver_languages: string[];
    notes: string | null;
    tags: string[];
    cover_media_id: string | null;
    created_at: string;
    updated_at: string;
    created_by: string | null;
}

export interface FleetMedia {
    id: string;
    vehicle_id: string;
    kind: 'image' | 'video';
    storage_path: string;
    thumb_path: string | null;
    file_name: string | null;
    mime_type: string | null;
    size_bytes: number | null;
    width: number | null;
    height: number | null;
    duration_seconds: number | null;
    sort_order: number;
    public_approved: boolean;
    created_at: string;
}

/** A route the site already sells, offered in the Routes picker. */
export interface RouteOption { slug: string; label: string }

export function vehicleTitle(v: Pick<FleetVehicle, 'name' | 'vehicle_type'>): string {
    return v.name?.trim() || v.vehicle_type;
}

export function formatBytes(n: number | null | undefined): string {
    if (!n) return '0 B';
    const u = ['B', 'KB', 'MB', 'GB'];
    let i = 0;
    let x = n;
    while (x >= 1024 && i < u.length - 1) { x /= 1024; i++; }
    return `${x < 10 && i > 0 ? x.toFixed(1) : Math.round(x)} ${u[i]}`;
}

export function formatCost(v: Pick<FleetVehicle, 'driver_cost_sar' | 'driver_cost_unit'>): string {
    if (v.driver_cost_sar == null) return '';
    const unit = COST_UNITS.find((u) => u.value === v.driver_cost_unit)?.label ?? '';
    return `${Number(v.driver_cost_sar).toLocaleString('en-US')} SAR${unit ? ` ${unit}` : ''}`;
}

/**
 * Reads coordinates out of a pasted Google Maps link. Handles the long forms
 * (…/@24.71,46.67,15z, …!3d24.71!4d46.67, ?q=24.71,46.67, ?ll=…). Short links
 * (maps.app.goo.gl/…) carry no coordinates until opened, so they return null:
 * the link is still saved, and the pin can be set on the map.
 */
export function coordsFromMapsLink(url: string): { lat: number; lng: number } | null {
    const s = decodeURIComponent(url.trim());
    const patterns = [
        /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/,
        /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/,
        /[?&](?:q|query|ll|destination|center)=(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/,
    ];
    for (const re of patterns) {
        const m = s.match(re);
        if (m) {
            const lat = Number(m[1]);
            const lng = Number(m[2]);
            if (Math.abs(lat) <= 90 && Math.abs(lng) <= 180) return { lat, lng };
        }
    }
    return null;
}

/** File extension, lower case, without the dot. */
export function extOf(name: string): string {
    const i = name.lastIndexOf('.');
    return i < 0 ? '' : name.slice(i + 1).toLowerCase();
}

export type MediaKind = 'image' | 'video';
export function kindOf(file: File): MediaKind | null {
    const ext = extOf(file.name);
    if ((IMAGE_EXTENSIONS as readonly string[]).includes(ext)) return 'image';
    if ((VIDEO_EXTENSIONS as readonly string[]).includes(ext)) return 'video';
    return null;
}
