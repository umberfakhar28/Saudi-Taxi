-- Rollback for 015: removes the company and nationality columns.
-- Company details saved on invoices and customers, and nationalities saved
-- on bookings, are lost. Invoices already issued as PDFs are not affected.

begin;

alter table invoices  drop constraint if exists invoices_company_details_object;
alter table customers drop constraint if exists customers_company_details_object;
alter table bookings  drop constraint if exists bookings_nationality_length;

alter table invoices  drop column if exists company_details;
alter table customers drop column if exists company_details;
alter table bookings  drop column if exists nationality;

commit;

notify pgrst, 'reload schema';
