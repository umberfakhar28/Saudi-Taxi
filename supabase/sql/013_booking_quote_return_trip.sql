-- 013: return trip on bookings and quotes.
--
-- Owner, 1 Dec 2026: the admin panel needs a Return option on bookings and
-- quotes, as invoices already have (007_invoice_detail_fields.sql). Same
-- three columns, same meaning:
--   trip_type    'one-way' | 'return' (null = one-way, as for old rows)
--   return_date  the date of the return leg
--   return_time  the time of the return leg ("16:00", text like invoices)
--
-- Adds columns only; no existing row is changed. Nothing is sent.
-- Run once in the Supabase SQL Editor. Safe to run again.
-- Rollback: 013_booking_quote_return_trip_rollback.sql

begin;

alter table bookings add column if not exists trip_type text;
alter table bookings add column if not exists return_date date;
alter table bookings add column if not exists return_time text;

alter table quotes add column if not exists trip_type text;
alter table quotes add column if not exists return_date date;
alter table quotes add column if not exists return_time text;

do $$
begin
    if not exists (select 1 from pg_constraint where conname = 'bookings_trip_type_check') then
        alter table bookings add constraint bookings_trip_type_check
            check (trip_type is null or trip_type in ('one-way', 'return'));
    end if;
    if not exists (select 1 from pg_constraint where conname = 'quotes_trip_type_check') then
        alter table quotes add constraint quotes_trip_type_check
            check (trip_type is null or trip_type in ('one-way', 'return'));
    end if;
end $$;

commit;

-- Make the new columns visible to the API straight away.
notify pgrst, 'reload schema';
