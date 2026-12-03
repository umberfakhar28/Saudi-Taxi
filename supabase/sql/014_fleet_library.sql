-- =========================================================================
-- 014 — Private fleet & driver library (Admin → Fleet)
--
-- Additive only. Creates:
--   fleet_vehicle_types  the "Vehicle type" list (+ "Add new type")
--   fleet_vehicles       one row per vehicle, with its driver, base location,
--                        routes and driver cost
--   fleet_media          one row per uploaded image or video
--   storage bucket       fleet-media (PRIVATE) and its policies
--   fleet_media_usage()  total bytes in the bucket, for the Fleet page
--
-- Nothing here is readable without signing in: every policy is
-- `to authenticated` AND checks public.admin_rank() (supabase/sql/002), the
-- same role check the rest of the portal uses:
--   rank 1 supervisor  view
--   rank 2 manager     view, add, edit, upload
--   rank 3 admin       everything, including delete
-- The ADMIN_EMAIL owner has an admin_users row from 002, so rank 3.
--
-- The old `fleet` table (empty on 3 Dec 2026) is left as it is.
--
-- Room for later (not used yet):
--   fleet_media.public_approved — which photos may appear on the public
--   fleet page. A booking → vehicle link will be a nullable
--   bookings.fleet_vehicle_id column added when that feature is built.
--
-- Run in the Supabase SQL editor, then reload the schema cache (last line).
-- Rollback: 014_fleet_library_rollback.sql
-- =========================================================================

begin;

-- -------------------------------------------------------------------------
-- 1. Vehicle types
-- -------------------------------------------------------------------------
create table if not exists public.fleet_vehicle_types (
    name        text primary key check (length(btrim(name)) between 1 and 60),
    sort_order  int not null default 100,
    created_at  timestamptz not null default now(),
    created_by  uuid default auth.uid()
);

insert into public.fleet_vehicle_types (name, sort_order) values
    ('Sedan', 10), ('Luxury Sedan', 20), ('SUV', 30), ('Luxury SUV', 40),
    ('Van / Minibus', 50), ('Bus', 60), ('Other', 999)
on conflict (name) do nothing;

-- -------------------------------------------------------------------------
-- 2. Vehicles
-- -------------------------------------------------------------------------
create table if not exists public.fleet_vehicles (
    id                uuid primary key default gen_random_uuid(),

    -- Vehicle (type and seats are the only required fields: quick add)
    vehicle_type      text not null check (length(btrim(vehicle_type)) between 1 and 60),
    seats             int  not null check (seats between 1 and 99),
    name              text,                -- name / model, e.g. "GMC Yukon"
    year              int  check (year is null or year between 1950 and 2100),
    color             text,
    luggage           int  check (luggage is null or luggage between 0 and 200),
    plate_number      text,                -- admin-only, never public
    status            text not null default 'available'
                      check (status in ('available', 'on_trip', 'maintenance', 'inactive')),

    -- Base location
    city              text,
    area              text,
    maps_url          text,
    lat               double precision check (lat is null or lat between -90 and 90),
    lng               double precision check (lng is null or lng between -180 and 180),

    -- Routes: [{ "slug": "riyadh-to-bahrain-taxi-service" | null,
    --            "label": "Riyadh → Bahrain",
    --            "cost_override_sar": 450 | null }]
    -- slug is null for a custom route typed by hand.
    routes            jsonb not null default '[]'::jsonb
                      check (jsonb_typeof(routes) = 'array'),

    -- Driver & cost
    driver_cost_sar   numeric(10, 2) check (driver_cost_sar is null or driver_cost_sar >= 0),
    driver_cost_unit  text check (driver_cost_unit is null or driver_cost_unit in ('trip', 'day', 'hour')),
    driver_name       text,
    driver_whatsapp   text,                -- admin-only, never public
    driver_languages  text[] not null default '{}',

    notes             text,
    tags              text[] not null default '{}',

    cover_media_id    uuid,                -- FK added below (fleet_media)

    created_at        timestamptz not null default now(),
    updated_at        timestamptz not null default now(),
    created_by        uuid default auth.uid()
);

create index if not exists fleet_vehicles_created_at_idx on public.fleet_vehicles (created_at desc);
create index if not exists fleet_vehicles_status_idx on public.fleet_vehicles (status);

-- -------------------------------------------------------------------------
-- 3. Media (files live in the private bucket; this is the index)
-- -------------------------------------------------------------------------
create table if not exists public.fleet_media (
    id               uuid primary key default gen_random_uuid(),
    vehicle_id       uuid not null references public.fleet_vehicles (id) on delete cascade,
    kind             text not null check (kind in ('image', 'video')),
    storage_path     text not null unique,  -- {vehicle_id}/images/{uuid}.webp | {vehicle_id}/videos/{uuid}.mp4
    thumb_path       text,                  -- {vehicle_id}/images/{uuid}_thumb.webp (images only)
    file_name        text,                  -- original name, incl. folder path for folder uploads
    mime_type        text,
    size_bytes       bigint check (size_bytes is null or size_bytes >= 0),
    width            int,
    height           int,
    duration_seconds numeric(8, 2),
    sort_order       int not null default 0,
    public_approved  boolean not null default false,  -- later: allowed on the public fleet page
    created_at       timestamptz not null default now(),
    created_by       uuid default auth.uid()
);

create index if not exists fleet_media_vehicle_idx on public.fleet_media (vehicle_id, sort_order);

do $$
begin
    if not exists (select 1 from pg_constraint where conname = 'fleet_vehicles_cover_media_fk') then
        alter table public.fleet_vehicles
            add constraint fleet_vehicles_cover_media_fk
            foreign key (cover_media_id) references public.fleet_media (id) on delete set null;
    end if;
end $$;

-- updated_at
create or replace function public.fleet_touch_updated_at()
returns trigger language plpgsql as $fn$
begin
    new.updated_at := now();
    return new;
end;
$fn$;

drop trigger if exists fleet_vehicles_touch on public.fleet_vehicles;
create trigger fleet_vehicles_touch before update on public.fleet_vehicles
    for each row execute function public.fleet_touch_updated_at();

-- -------------------------------------------------------------------------
-- 4. Row Level Security — portal users only, by role
-- -------------------------------------------------------------------------
alter table public.fleet_vehicle_types enable row level security;
alter table public.fleet_vehicles      enable row level security;
alter table public.fleet_media         enable row level security;

-- No anon access at all, not even through grants.
revoke all on public.fleet_vehicle_types, public.fleet_vehicles, public.fleet_media from anon;

drop policy if exists fleet_types_select on public.fleet_vehicle_types;
drop policy if exists fleet_types_insert on public.fleet_vehicle_types;
drop policy if exists fleet_types_delete on public.fleet_vehicle_types;
create policy fleet_types_select on public.fleet_vehicle_types for select to authenticated using (public.admin_rank() >= 1);
create policy fleet_types_insert on public.fleet_vehicle_types for insert to authenticated with check (public.admin_rank() >= 2);
create policy fleet_types_delete on public.fleet_vehicle_types for delete to authenticated using (public.admin_rank() >= 3);

drop policy if exists fleet_vehicles_select on public.fleet_vehicles;
drop policy if exists fleet_vehicles_insert on public.fleet_vehicles;
drop policy if exists fleet_vehicles_update on public.fleet_vehicles;
drop policy if exists fleet_vehicles_delete on public.fleet_vehicles;
create policy fleet_vehicles_select on public.fleet_vehicles for select to authenticated using (public.admin_rank() >= 1);
create policy fleet_vehicles_insert on public.fleet_vehicles for insert to authenticated with check (public.admin_rank() >= 2);
create policy fleet_vehicles_update on public.fleet_vehicles for update to authenticated using (public.admin_rank() >= 2) with check (public.admin_rank() >= 2);
create policy fleet_vehicles_delete on public.fleet_vehicles for delete to authenticated using (public.admin_rank() >= 3);

drop policy if exists fleet_media_select on public.fleet_media;
drop policy if exists fleet_media_insert on public.fleet_media;
drop policy if exists fleet_media_update on public.fleet_media;
drop policy if exists fleet_media_delete on public.fleet_media;
create policy fleet_media_select on public.fleet_media for select to authenticated using (public.admin_rank() >= 1);
create policy fleet_media_insert on public.fleet_media for insert to authenticated with check (public.admin_rank() >= 2);
create policy fleet_media_update on public.fleet_media for update to authenticated using (public.admin_rank() >= 2) with check (public.admin_rank() >= 2);
create policy fleet_media_delete on public.fleet_media for delete to authenticated using (public.admin_rank() >= 3);

-- -------------------------------------------------------------------------
-- 5. Storage: private bucket + policies
--    50 MB per file = the Supabase Free plan's per-file ceiling (a bucket
--    cannot go above the project's global limit). Images arrive as WebP
--    (converted in the browser); videos as MP4, MOV or WebM.
-- -------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fleet-media', 'fleet-media', false, 52428800,
        array['image/webp', 'video/mp4', 'video/quicktime', 'video/webm'])
on conflict (id) do update
    set public = false,
        file_size_limit = excluded.file_size_limit,
        allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists fleet_media_objects_select on storage.objects;
drop policy if exists fleet_media_objects_insert on storage.objects;
drop policy if exists fleet_media_objects_update on storage.objects;
drop policy if exists fleet_media_objects_delete on storage.objects;
create policy fleet_media_objects_select on storage.objects for select to authenticated
    using (bucket_id = 'fleet-media' and public.admin_rank() >= 1);
create policy fleet_media_objects_insert on storage.objects for insert to authenticated
    with check (bucket_id = 'fleet-media' and public.admin_rank() >= 2);
create policy fleet_media_objects_update on storage.objects for update to authenticated
    using (bucket_id = 'fleet-media' and public.admin_rank() >= 2)
    with check (bucket_id = 'fleet-media' and public.admin_rank() >= 2);
create policy fleet_media_objects_delete on storage.objects for delete to authenticated
    using (bucket_id = 'fleet-media' and public.admin_rank() >= 3);

-- -------------------------------------------------------------------------
-- 6. Bucket usage for the Fleet page (portal users only)
-- -------------------------------------------------------------------------
create or replace function public.fleet_media_usage()
returns table (total_bytes bigint, file_count bigint)
language sql
stable
security definer
set search_path = public, storage
as $fn$
    select coalesce(sum((o.metadata ->> 'size')::bigint), 0)::bigint,
           count(*)::bigint
      from storage.objects o
     where o.bucket_id = 'fleet-media'
       and public.admin_rank() >= 1;
$fn$;

revoke all on function public.fleet_media_usage() from public, anon;
grant execute on function public.fleet_media_usage() to authenticated;

commit;

notify pgrst, 'reload schema';

-- =========================================================================
-- Verification (run after):
--   select id, public, file_size_limit, allowed_mime_types from storage.buckets where id = 'fleet-media';
--   select tablename, policyname, cmd, roles::text from pg_policies
--    where tablename in ('fleet_vehicle_types','fleet_vehicles','fleet_media')
--       or policyname like 'fleet_media_objects_%' order by tablename, cmd;
--   -- Expect: public = false; every policy's roles = {authenticated}.
-- =========================================================================
