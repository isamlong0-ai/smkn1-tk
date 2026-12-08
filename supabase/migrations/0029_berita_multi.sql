-- ============================================================
-- 0029_berita_multi.sql
-- Berita bisa lebih dari 1 foto
-- ============================================================
alter table public.web_berita
  add column if not exists fotos jsonb not null default '[]'::jsonb;