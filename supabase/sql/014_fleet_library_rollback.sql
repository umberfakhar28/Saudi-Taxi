-- Rollback for 014_fleet_library.sql.
-- WARNING: deletes every fleet vehicle and media row and the fleet-media
-- bucket policies. Empty the bucket first (Storage → fleet-media → select
-- all → delete), or the files stay behind with no rows pointing at them.

begin;

drop policy if exists fleet_media_objects_select on storage.objects;
drop policy if exists fleet_media_objects_insert on storage.objects;
drop policy if exists fleet_media_objects_update on storage.objects;
drop policy if exists fleet_media_objects_delete on storage.objects;

drop function if exists public.fleet_media_usage();

alter table if exists public.fleet_vehicles drop constraint if exists fleet_vehicles_cover_media_fk;
drop table if exists public.fleet_media;
drop table if exists public.fleet_vehicles;
drop table if exists public.fleet_vehicle_types;
drop function if exists public.fleet_touch_updated_at();

commit;

-- Finally delete the (empty) bucket in the dashboard: Storage → fleet-media
-- → Delete bucket. Supabase blocks deleting storage rows directly in SQL.

notify pgrst, 'reload schema';
