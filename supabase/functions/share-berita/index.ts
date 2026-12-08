import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY") || "";
const SITE_URL = (Deno.env.get("SITE_URL") || "https://smkn1telukkeramat.sch.id").replace(/\/$/, "");

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { persistSession: false } });

function esc(s: unknown): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function attr(s: unknown): string {
  return esc(s).replace(/`/g, "&#96;");
}

function plain(s: unknown): string {
  return String(s ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

Deno.serve(async (req) => {
  const reqUrl = new URL(req.url);
  const id = reqUrl.searchParams.get("id") || "";
  const target = `${SITE_URL}/berita.html?id=${encodeURIComponent(id)}`;

  let title = "Berita Sekolah";
  let description = "Berita dan kegiatan SMK Negeri 1 Teluk Keramat.";
  let image = `${SITE_URL}/assets/img/favicon/android-chrome-512x512.png`;

  if (id) {
    try {
      const { data } = await supabase
        .from("web_berita")
        .select("judul,ringkasan,isi,fotos,gambar_url")
        .eq("id", id)
        .eq("is_published", true)
        .maybeSingle();
      if (data) {
        title = data.judul || title;
        description = (data.ringkasan || plain(data.isi) || description).slice(0, 200);
        const fotos = Array.isArray(data.fotos) ? data.fotos : [];
        image = fotos[0] || data.gambar_url || image;
      }
    } catch (_e) { /* keep fallback */ }
  }

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <link rel="canonical" href="${attr(target)}">
  <meta property="og:title" content="${attr(title)}">
  <meta property="og:description" content="${attr(description)}">
  <meta property="og:image" content="${attr(image)}">
  <meta property="og:url" content="${attr(target)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="SMK Negeri 1 Teluk Keramat">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${attr(title)}">
  <meta name="twitter:description" content="${attr(description)}">
  <meta name="twitter:image" content="${attr(image)}">
  <meta http-equiv="refresh" content="0;url=${attr(target)}">
</head>
<body>
  <p>Mengalihkan ke <a href="${attr(target)}">${esc(title)}</a>...</p>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" },
  });
});