import { getInfo, getBerita, listBerita } from "./api.js?v=15";

const $ = (s, r = document) => r.querySelector(s);
function toast(msg, type = "") {
  const el = document.createElement("div");
  el.className = `toast ${type}`; el.textContent = msg;
  $("#toastWrap").appendChild(el); setTimeout(() => el.remove(), 3500);
}
function escapeHtml(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }

function socialShareUrl(id) {
  const base = "https://eyugtyqppolmynhxccot.supabase.co/functions/v1/share-berita";
  return `${base}?id=${encodeURIComponent(id)}`;
}

function setMeta(attr, name, content) {
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) { el = document.createElement("meta"); el.setAttribute(attr, name); document.head.appendChild(el); }
  el.setAttribute("content", content || "");
}

async function main() {
  const id = new URLSearchParams(location.search).get("id");
  const wrap = $("#beritaDetail");
  try { const info = await getInfo(); if (info.logo_url) { const lg = $("#navLogo"); if (lg) lg.src = info.logo_url; } } catch (e) {}
  if (!id) { wrap.innerHTML = "<p>Berita tidak ditemukan.</p>"; return; }
  try {
    const b = await getBerita(id);
    const tgl = new Date(b.tanggal).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
    const fotos = Array.isArray(b.fotos) && b.fotos.length ? b.fotos : (b.gambar_url ? [b.gambar_url] : []);
    const photosHtml = fotos.length
      ? `<div class="berita-photos" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;margin:14px 0 18px">${fotos.map((src, i) => `<img src="${src}" alt="" loading="lazy" style="width:100%;border-radius:12px;object-fit:cover;${i === 0 ? "grid-column:1/-1;max-height:460px" : ""}">`).join("")}</div>`
      : "";
    wrap.innerHTML = `
      ${photosHtml}
      <div class="news-meta" style="margin-bottom:10px"><span class="badge cat">${escapeHtml(b.kategori || "Umum")}</span><span>${tgl}</span>${b.penulis ? " &bull; " + escapeHtml(b.penulis) : ""}${fotos.length > 1 ? `<span class="badge">${fotos.length} foto</span>` : ""}</div>
      <h1 style="color:var(--navy);margin:0 0 12px">${escapeHtml(b.judul)}</h1>
      <div class="isi" style="white-space:pre-line;color:var(--ink-2);font-size:16px;line-height:1.8">${escapeHtml(b.isi || b.ringkasan || "")}</div>
      <div class="share-row" style="margin-top:18px;display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn btn-outline btn-sm" id="btnCopyLink">Salin Tautan</button>
        <button class="btn btn-outline btn-sm" id="btnCopySocialLink">Salin Tautan Preview Sosial</button>
        <a class="btn btn-outline btn-sm" id="btnWaShareSocial" target="_blank" rel="noopener">Bagikan ke WhatsApp</a>
      </div>
    `;
    document.title = (b.judul || "Berita") + " — SMKN 1 Teluk Keramat";
    const title = b.judul || "Berita";
    const desc = (b.ringkasan || b.isi || "").toString().replace(/\s+/g, " ").trim().slice(0, 200);
    const image = (Array.isArray(b.fotos) && b.fotos[0]) || b.gambar_url || "https://smkn1telukkeramat.sch.id/assets/img/favicon/android-chrome-512x512.png";
    const url = location.href;
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", desc);
    setMeta("property", "og:image", image);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", "article");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", desc);
    setMeta("name", "twitter:image", image);
    // canonical
    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) { canon = document.createElement("link"); canon.setAttribute("rel","canonical"); document.head.appendChild(canon); }
    canon.setAttribute("href", url);
    // share buttons
    const shareUrl = socialShareUrl(id);
    const copyLink = document.getElementById("btnCopyLink");
    if (copyLink) copyLink.onclick = async () => { try { await navigator.clipboard.writeText(url); } catch {} };
    const copySocial = document.getElementById("btnCopySocialLink");
    if (copySocial) copySocial.onclick = async () => { try { await navigator.clipboard.writeText(shareUrl); } catch {} };
    const waSocial = document.getElementById("btnWaShareSocial");
    if (waSocial) waSocial.href = `https://wa.me/?text=${encodeURIComponent(title + " " + shareUrl)}`;
    // related
    try {
      const { data } = await listBerita({ kategori: b.kategori, limit: 4, publishedOnly: true });
      const rel = data.filter(x => x.id !== b.id).slice(0, 3);
      if (rel.length) {
        $("#beritaRelated").innerHTML = `<h4>Berita Terkait</h4>` + rel.map(r => `
          <div class="related-item" data-id="${r.id}">
            <div class="ri-title">${escapeHtml(r.judul)}</div>
            <div class="ri-date">${new Date(r.tanggal).toLocaleDateString("id-ID", { day:"2-digit", month:"short", year:"numeric" })}</div>
          </div>`).join("");
        $("#beritaRelated").querySelectorAll(".related-item").forEach(el => el.addEventListener("click", () => location.href = `berita.html?id=${el.dataset.id}`));
      }
    } catch (e) {}
  } catch (e) {
    wrap.innerHTML = "<p>Berita tidak ditemukan atau belum dipublikasikan.</p>";
  }
  // hamburger
  const hb = $("#hamburger");
  if (hb) hb.addEventListener("click", () => $("#menu").classList.toggle("open"));
}

main();