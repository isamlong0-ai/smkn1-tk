-- ============================================================
-- 0030_konsentrasi_detail.sql
-- Detail konsentrasi keahlian (info lanjutan per program)
-- ============================================================
alter table public.web_daftar
  add column if not exists detail jsonb not null default '{}'::jsonb;