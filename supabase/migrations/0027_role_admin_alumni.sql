-- ============================================================
-- 0027_role_admin_alumni.sql
-- Role khusus pengelola alumni
-- ============================================================

-- 1. Perbarui constraint role
alter table public.web_roles drop constraint if exists web_roles_role_check;
alter table public.web_roles
  add constraint web_roles_role_check
  check (role in ('superadmin','admin_web','admin_spmb','admin_alumni','editor'));

-- (kompatibilitas lama: 'admin' dipetakan ke superadmin oleh web_role())

-- 2. Alumni bisa dikelola superadmin, admin_web, dan admin_alumni
drop policy if exists "admin_kelola_alumni" on public.alumni;
create policy "admin_kelola_alumni" on public.alumni
  for all to authenticated
  using (public.web_role() in ('superadmin','admin_web','admin_alumni'))
  with check (public.web_role() in ('superadmin','admin_web','admin_alumni'));