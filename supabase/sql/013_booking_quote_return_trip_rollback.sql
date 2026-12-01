-- Rollback for 013: removes the return-trip columns from bookings and quotes.
-- Any return dates saved on bookings or quotes are lost. Invoices keep theirs.

begin;

alter table bookings drop constraint if exists bookings_trip_type_check;
alter table bookings drop column if exists trip_type;
alter table bookings drop column if exists return_date;
alter table bookings drop column if exists return_time;

alter table quotes drop constraint if exists quotes_trip_type_check;
alter table quotes drop column if exists trip_type;
alter table quotes drop column if exists return_date;
alter table quotes drop column if exists return_time;

commit;

notify pgrst, 'reload schema';
