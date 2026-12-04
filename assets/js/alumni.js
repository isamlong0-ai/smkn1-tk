import { CONFIG } from "./config.js";
import { getInfo, listDaftar, listAlumni, saveAlumni, saveLulusan } from "./api.js?v=15";
import { DATA_DIRI, AKTIFITAS, TRACK_FORMS, renderField, collectFields, kabupatenOptions } from "./tracer-config.js?v=3";
import { addCaptcha, checkCaptcha } from "./captcha.js?v=2";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

function toast(msg, type = "") {
  const el = document.createElement("div");
  el.className = `toast ${type}`; el.textContent = msg;
  $("#toastWrap").appendChild(el); setTimeout(() => el.remove(), 3500);
}
function escapeHtml(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }

let allAlumni = [];
let alumniStatusFilter = "semua";
let alumniSearchQuery = "";

function statusLabel(s) {
  return ({ kuliah:"Kuliah", kerja:"Bekerja", wirausaha:"Wirausaha", mencari:"Mencari Kerja", lainnya:"Lainnya", belum_dilacak:"Belum Dilacak" }[s] || s);
}

function kartuAlumni(a) {
  return `<article class="card"><div class="card-body">
    <div class="news-meta"><span class="badge cat">${escapeHtml(a.jurusan || "Umum")}</span><span>${a.tahun_lulus}</span></div>
    <h3 class="news-title">${escapeHtml(a.nama)}</h3>
    <p class="news-excerpt">${escapeHtml(statusLabel(a.status))}${a.institusi ? " — " + escapeHtml(a.institusi) : ""}${a.kota ? " (" + escapeHtml(a.kota) + ")" : ""}</p>
  </div></article>`;
}

function renderAlumni() {
  const grid = $("#alumniGrid");
  let data = allAlumni;
  if (alumniStatusFilter !== "semua") data = data.filter(a => a.status === alumniStatusFilter);
  if (alumniSearchQuery.trim()) {
    const q = alumniSearchQuery.toLowerCase();
    data = data.filter(a => (a.nama + " " + (a.jurusan||"") + " " + (a.institusi||"") + " " + (a.kota||"")).toLowerCase().includes(q));
  }
  if (data.length === 0) { grid.innerHTML = `<p style="color:var(--muted)">Belum ada alumni yang ditampilkan.</p>`; return; }
  grid.innerHTML = data.map(kartuAlumni).join("");
}

async function muatAlumni() {
  try {
    allAlumni = await listAlumni({ publishedOnly: true });
    renderAlumni();
  } catch (e) { $("#alumniGrid").innerHTML = `<p style="color:var(--muted)">Belum ada data alumni.</p>`; }
}

function initAlumniFilter() {
  const statuses = ["semua","kuliah","kerja","wirausaha","mencari","lainnya"];
  const labels = { semua:"Semua", kuliah:"Kuliah", kerja:"Kerja", wirausaha:"Wirausaha", mencari:"Mencari", lainnya:"Lainnya" };
  $("#alumniFilter").innerHTML = statuses.map(s => `<button class="chip ${s === alumniStatusFilter ? "active" : ""}" data-status="${s}">${labels[s]}</button>`).join("");
  $("#alumniFilter").querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
    alumniStatusFilter = b.dataset.status;
    initAlumniFilter();
    renderAlumni();
  }));
  $("#alumniSearch").addEventListener("input", (e) => { alumniSearchQuery = e.target.value; renderAlumni(); });
}

async function initAlumniForm() {
  const sel = $("#aJurusan");
  try {
    const items = await listDaftar("jurusan", true);
    if (items.length) sel.innerHTML = items.map(i => `<option value="${escapeHtml(i.judul)}">${escapeHtml(i.judul)}</option>`).join("");
    else throw new Error("none");
  } catch (e) {
    const fallback = ["Teknik Komputer dan Jaringan","Akuntansi","Desain Komunikasi Visual","Manajemen Perkantoran","Teknik Kendaraan Ringan","Agribisnis Tanaman Pangan dan Hortikultura","Bisnis Retail"];
    sel.innerHTML = fallback.map(j => `<option value="${j}">${j}</option>`).join("");
  }
  addCaptcha($("#alumniForm"));
  $("#alumniForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!checkCaptcha(e.target)) { toast("Verifikasi keamanan salah", "err"); return; }
    const payload = {
      nama: $("#aNama").value.trim(),
      tahun_lulus: parseInt($("#aTahun").value, 10),
      nisn: $("#aNisn").value.trim() || null,
      nis: $("#aNis").value.trim() || null,
      jurusan: $("#aJurusan").value,
      status: $("#aStatus").value,
      institusi: $("#aInstitusi").value.trim() || null,
      kota: $("#aKota").value.trim() || null,
      kontak: $("#aKontak").value.trim() || null,
      catatan: $("#aCatatan").value.trim() || null,
      is_published: false,
    };
    if (!payload.nama || !payload.tahun_lulus) { toast("Nama dan tahun lulus wajib", "err"); return; }
    if (!payload.nisn && !payload.nis) { toast("Isi NISN atau NIS/NIPD", "err"); return; }
    try {
      await saveAlumni(payload);
      toast("Data alumni terkirim, menunggu persetujuan admin", "ok");
      $("#alumniForm").reset();
    } catch (err) { toast(err.message || "Gagal mengirim", "err"); }
  });
}

let tracerData = {};

async function isiJurusanList() {
  const dl = document.getElementById("jurusanList");
  if (!dl) return;
  let opts = [];
  try { opts = (await listDaftar("jurusan", true)).map(x => x.judul); } catch (e) {}
  if (!opts.length) opts = ["Teknik Komputer dan Jaringan", "Akuntansi", "Desain Komunikasi Visual", "Manajemen Perkantoran", "Teknik Kendaraan Ringan", "Agribisnis Tanaman Pangan dan Hortikultura", "Bisnis Retail"];
  dl.innerHTML = opts.map(o => `<option value="${o}"></option>`).join("");
}

function bindWilayah(root) {
  root.querySelectorAll("input[data-provinsi]").forEach(kab => {
    const prov = root.querySelector(`input[name="${kab.dataset.provinsi}"]`);
    const dl = root.querySelector(`#${kab.dataset.list}`);
    if (!prov || !dl) return;
    const update = () => { dl.innerHTML = kabupatenOptions(prov.value || "").map(o => `<option value="${o}"></option>`).join(""); };
    prov.addEventListener("input", update);
    update();
  });
}

function renderStep1() {
  const wrap = $("#tracerStep1");
  wrap.innerHTML = `<form id="tracerForm1"><div class="form-grid">
    ${DATA_DIRI.map(f => renderField(f, tracerData[f.key] || "")).join("")}
    <div class="full"><h4 style="margin:8px 0 0;color:var(--navy)">Aktivitas Lulusan</h4></div>
    ${AKTIFITAS.map(f => renderField(f, tracerData.aktifitas?.[f.key] || "")).join("")}
  </div><div class="actions"><button class="btn btn-primary" type="submit">Lanjut</button></div></form>`;
  bindWilayah(wrap);
  $("#tracerForm1").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    DATA_DIRI.forEach(f => { tracerData[f.key] = (form.elements[f.key]?.value || "").trim(); });
    tracerData.aktifitas = collectFields(form, AKTIFITAS);
    $("#tracerStep1").style.display = "none";
    renderStepTrack();
  });
}

function renderStepTrack() {
  const wrap = $("#tracerStepTrack");
  wrap.style.display = "";
  const tracks = [
    ["kuliah", "🎓", "Kuliah", "Melanjutkan studi di perguruan tinggi"],
    ["bekerja", "💼", "Bekerja", "Bekerja/bekerja + umpan balik"],
    ["wirausaha", "🚀", "Berwirausaha", "Menjalankan usaha sendiri"],
  ];
  wrap.innerHTML = `<h4 style="color:var(--navy)">Pilih Aktivitas Saat Ini</h4><p style="color:var(--muted);font-size:13px">Jawaban ini menentukan form lanjutan yang harus diisi.</p>
    <div class="dash-grid">${tracks.map(([k, ic, t, d]) => `<div class="dash-card" data-track="${k}"><div class="ic">${ic}</div><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`;
  wrap.querySelectorAll("[data-track]").forEach(el => el.addEventListener("click", () => {
    tracerData.track = el.dataset.track;
    wrap.style.display = "none";
    renderStep2();
  }));
}

function renderStep2() {
  const wrap = $("#tracerStep2");
  wrap.style.display = "";
  const cfg = TRACK_FORMS[tracerData.track];
  wrap.innerHTML = `<h3 style="color:var(--navy)">${cfg.title}</h3><form id="tracerForm2"><div class="form-grid">
    ${cfg.fields.map(f => renderField(f, tracerData.detail?.[f.key] || "")).join("")}
  </div><div class="actions">
    <button class="btn btn-outline" type="button" id="tracerKembali">Kembali</button>
    <button class="btn btn-primary" type="submit">Kirim Data Lulusan</button>
  </div></form>`;
  bindWilayah(wrap);
  addCaptcha($("#tracerForm2"));
  $("#tracerKembali").addEventListener("click", async () => {
    wrap.style.display = "none";
    $("#tracerStep1").style.display = "";
    renderStep1();
    await isiJurusanList();
  });
  $("#tracerForm2").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!checkCaptcha(e.target)) { toast("Verifikasi keamanan salah", "err"); return; }
    const detail = collectFields(e.target, cfg.fields);
    const payload = {
      nama: tracerData.nama,
      tahun_lulus: parseInt(tracerData.tahun_lulus, 10),
      jurusan: tracerData.jurusan,
      status_perkawinan: tracerData.status_perkawinan || null,
      provinsi: tracerData.provinsi || null,
      kabupaten: tracerData.kabupaten || null,
      email: tracerData.email || null,
      whatsapp: tracerData.whatsapp || null,
      aktifitas: tracerData.aktifitas || {},
      track: tracerData.track,
      detail: detail,
      umpan_balik: tracerData.track === "bekerja" ? detail : {},
    };
    try {
      await saveLulusan(payload);
      $("#tracerStep2").style.display = "none";
      $("#tracerSukses").style.display = "";
      $("#tracerSukses").textContent = "Terima kasih! Data lulusan berhasil dikirim dan akan diverifikasi admin.";
      tracerData = {};
      renderStep1();
    } catch (err) { toast(err.message || "Gagal mengirim data", "err"); }
  });
}

async function main() {
  // tabs
  $$("#alumniTabs .tab").forEach(t => t.addEventListener("click", () => {
    $$("#alumniTabs .tab").forEach(x => x.classList.remove("active"));
    t.classList.add("active");
    document.querySelectorAll(".tab-panel").forEach(p => p.style.display = "none");
    document.getElementById("panel-" + t.dataset.tab).style.display = "block";
  }));
  // toggle form
  try {
    const info = await getInfo();
    if (info.logo_url) { const lg = $("#navLogo"); if (lg) lg.src = info.logo_url; }
    const hero = $("#heroAlumni");
    if (hero) {
      if (info.hero_url) {
        hero.classList.add("has-image");
        hero.style.backgroundImage = `url("${info.hero_url}")`;
        hero.style.backgroundSize = "cover";
        hero.style.backgroundPosition = "center bottom";
      } else {
        hero.classList.remove("has-image");
        hero.style.backgroundImage = "";
      }
    }
    const lw = $("#lulusanFormWrap");
    if (lw) {
      if (info.lulusan_form_aktif === false) {
        lw.style.display = "none";
        $("#lulusanFormStatus").textContent = "Formulir Data Lulusan sedang ditutup oleh admin.";
      } else {
        $("#lulusanFormStatus").textContent = "Isi data diri, lalu pilih aktivitas untuk melanjutkan.";
      }
    }
    const wrap = $("#alumniFormWrap");
    if (info.alumni_form_aktif === false) {
      wrap.style.display = "none";
      $("#alumniFormStatus").textContent = "Formulir pendaftaran alumni sedang ditutup oleh admin.";
    } else {
      $("#alumniFormStatus").textContent = "Isi data Anda. Data akan tampil di direktori setelah disetujui admin.";
    }
  } catch (e) {}
  initAlumniFilter();
  await initAlumniForm();
  renderStep1();
  await isiJurusanList();
  await muatAlumni();
  // hamburger
  $("#hamburger").addEventListener("click", () => $("#menu").classList.toggle("open"));
  $$("#menu a").forEach(a => a.addEventListener("click", () => $("#menu").classList.remove("open")));
}

main();