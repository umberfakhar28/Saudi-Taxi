-- =========================================================================
-- 015 — Company invoices and booking nationality (Dec 2026 admin brief)
--
-- Additive only. Adds:
--   invoices.company_details   jsonb  the billing company printed on a
--                                     company invoice: name, license (CR),
--                                     address, VAT number, and which of them
--                                     are shown on the invoice
--   customers.company_details  jsonb  the same, kept with the customer so the
--                                     next invoice for them is pre-filled
--   bookings.nationality       text   optional, admin-only (never shown on
--                                     public pages, never sent to analytics)
--
-- All nullable with no default: existing rows are untouched, and nothing
-- that writes these tables today has to change. Until this has run, the
-- admin still saves personal invoices and bookings without a nationality;
-- only a company invoice or a nationality needs the new columns.
--
-- Idempotent — safe to run twice. Run in the Supabase SQL editor; the last
-- line reloads the PostgREST schema cache.
-- Rollback: 015_company_invoice_nationality_rollback.sql
-- =========================================================================

begin;

alter table invoices  add column if not exists company_details jsonb;
alter table customers add column if not exists company_details jsonb;
alter table bookings  add column if not exists nationality text;

do $$
begin
    -- A company is an object, never a bare string or array.
    if not exists (select 1 from pg_constraint where conname = 'invoices_company_details_object') then
        alter table invoices add constraint invoices_company_details_object
            check (company_details is null or jsonb_typeof(company_details) = 'object');
    end if;
    if not exists (select 1 from pg_constraint where conname = 'customers_company_details_object') then
        alter table customers add constraint customers_company_details_object
            check (company_details is null or jsonb_typeof(company_details) = 'object');
    end if;
    -- Longest country name in the list is under 40 characters.
    if not exists (select 1 from pg_constraint where conname = 'bookings_nationality_length') then
        alter table bookings add constraint bookings_nationality_length
            check (nationality is null or char_length(nationality) <= 60);
    end if;
end $$;

commit;

notify pgrst, 'reload schema';
