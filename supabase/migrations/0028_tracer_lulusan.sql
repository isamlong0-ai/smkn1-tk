-- ============================================================
-- 0028_tracer_lulusan.sql
-- Modul Tracer Study / Data Lulusan
-- ============================================================

alter table public.web_info
  add column if not exists lulusan_form_aktif boolean not null default true;

create table if not exists public.lulusan (
  id uuid primary key default gen_random_uuid(),
  nisn text,
  nis text,
  nama text not null,
  jurusan text,
  tahun_lulus int,
  status_perkawinan text,
  provinsi text,
  kabupaten text,
  email text,
  whatsapp text,
  aktifitas jsonb not null default '{}'::jsonb,
  track text not null check (track in ('kuliah','bekerja','wirausaha')),
  detail jsonb not null default '{}'::jsonb,
  umpan_balik jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.lulusan enable row level security;

-- formulir publik: hanya insert
drop policy if exists "lulusan_submit_publik" on public.lulusan;
create policy "lulusan_submit_publik" on public.lulusan
  for insert to anon
  with check (
    nama is not null
    and tahun_lulus is not null
    and track in ('kuliah','bekerja','wirausaha')
  );

drop policy if exists "auth_baca_lulusan" on public.lulusan;
create policy "auth_baca_lulusan" on public.lulusan
  for select to authenticated
  using (public.web_role() in ('superadmin','admin_web','admin_alumni'));

drop policy if exists "admin_kelola_lulusan" on public.lulusan;
create policy "admin_kelola_lulusan" on public.lulusan
  for all to authenticated
  using (public.web_role() in ('superadmin','admin_web','admin_alumni'))
  with check (public.web_role() in ('superadmin','admin_web','admin_alumni'));

-- statistik agregat (aman untuk publik)
create or replace function public.lulusan_statistik()
returns table (jurusan text, track text, jumlah bigint)
language sql stable security definer set search_path = public as $$
  select coalesce(jurusan,'-') as jurusan, track, count(*) as jumlah
  from public.lulusan
  group by coalesce(jurusan,'-'), track;
$$;
grant execute on function public.lulusan_statistik() to anon, authenticated;