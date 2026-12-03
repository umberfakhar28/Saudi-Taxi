import { NextResponse } from 'next/server';
import { createAdminClient } from '@/utils/supabase/admin';
import { audit, guard, isUuid, badRequest, notFound, serverError } from '@/utils/adminApi';
import { FLEET_BUCKET } from '@/lib/fleetLibrary';

/** Hard stop for a stuck call (docs/perf/perf-report.md, fix F4). */
export const maxDuration = 15;

/**
 * DELETE /api/admin/fleet/:id — Admin only.
 *
 * Deletes a fleet vehicle AND every file it has in the private fleet-media
 * bucket. Done here, with the service-role client, so the files cannot be
 * left behind: the paths come from both the fleet_media rows and a listing
 * of the vehicle's two folders (catching any file whose row was never
 * written, e.g. an upload interrupted between the file and the row).
 * Storage is cleared first; if that fails nothing is deleted and the admin
 * can retry. Uploads never pass through this route (they go browser →
 * Supabase); this only sends a short list of paths.
 */
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
    const gate = await guard('fleet.delete');
    if (!gate.ok) return gate.response;

    const { id } = await params;
    if (!isUuid(id)) return badRequest('Invalid vehicle id.');

    try {
        const supabase = createAdminClient();
        const { data: vehicle, error: readError } = await supabase
            .from('fleet_vehicles')
            .select('id, name, vehicle_type')
            .eq('id', id)
            .maybeSingle();
        if (readError) return serverError('fleet delete: read vehicle', readError);
        if (!vehicle) return notFound('Vehicle not found.');

        const { data: media, error: mediaError } = await supabase
            .from('fleet_media')
            .select('storage_path, thumb_path')
            .eq('vehicle_id', id);
        if (mediaError) return serverError('fleet delete: read media', mediaError);

        const paths = new Set<string>();
        for (const m of media ?? []) {
            if (m.storage_path) paths.add(m.storage_path);
            if (m.thumb_path) paths.add(m.thumb_path);
        }
        const bucket = supabase.storage.from(FLEET_BUCKET);
        for (const folder of ['images', 'videos']) {
            for (let offset = 0; ; offset += 1000) {
                const { data: listed, error } = await bucket.list(`${id}/${folder}`, { limit: 1000, offset });
                if (error) return serverError('fleet delete: list files', error);
                for (const f of listed ?? []) if (f.id) paths.add(`${id}/${folder}/${f.name}`);
                if (!listed || listed.length < 1000) break;
            }
        }

        const all = [...paths];
        for (let i = 0; i < all.length; i += 500) {
            const { error } = await bucket.remove(all.slice(i, i + 500));
            if (error) return serverError('fleet delete: remove files', error);
        }

        // fleet_media rows go with the vehicle (on delete cascade).
        const { error: deleteError } = await supabase.from('fleet_vehicles').delete().eq('id', id);
        if (deleteError) return serverError('fleet delete: delete vehicle', deleteError);

        const label = vehicle.name || vehicle.vehicle_type;
        await audit(gate.identity, 'fleet_vehicle', id, 'delete', `Deleted fleet vehicle "${label}" and ${all.length} file(s)`);
        return NextResponse.json({ ok: true, filesRemoved: all.length });
    } catch (error) {
        return serverError('fleet delete', error);
    }
}
