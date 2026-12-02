// Konfigurasi pertanyaan Tracer Study (sumber: form-docx sekolah)
import { PROVINSI, KABUPATEN } from "../../spmb/assets/js/wilayah.js";
import { WILAYAH_DATA } from "../../spmb/assets/js/wilayah-data.js";

export function kabupatenOptions(provinsiName) {
  if (!provinsiName) return [];
  if (KABUPATEN[provinsiName]) return KABUPATEN[provinsiName];
  const p = PROVINSI.find(x => x.name === provinsiName);
  const data = p ? WILAYAH_DATA[p.code] : null;
  return data?.daftar ? data.daftar.map(x => x[1]) : [];
}
const YT = ["Ya", "Tidak"];
const KUALITAS4 = ["Sangat Tidak Baik", "Tidak Baik", "Baik", "Sangat Baik"];
const KECUKUPAN4 = ["Belum memenuhi", "Mendekati kebutuhan", "Memenuhi kebutuhan", "Melampaui kebutuhan"];
const DAMPAK4 = ["Sangat tidak berdampak", "Tidak berdampak", "Berdampak", "Sangat berdampak"];
const KESLARASAN4 = ["Sangat Tidak Selaras", "Tidak Selaras", "Selaras", "Sangat Selaras"];
const GAJI = ["Kurang dari Rp. 1.956.451,-", "Rp. 1.956.451 s.d Rp. 2.608.601,-", "Rp. 2.608.602 s.d Rp. 3.130.322,-", "Lebih dari Rp. 3.130.322,-"];
const GANTI = ["Belum pernah", "Satu kali", "Dua kali", "Tiga kali atau lebih"];

export const DATA_DIRI = [
  { key: "nama", label: "Nama Lengkap", type: "text", required: true },
  { key: "tahun_lulus", label: "Tahun Lulus", type: "number", required: true },
  { key: "jurusan", label: "Jurusan / Program Keahlian", type: "datalist", listId: "jurusanList", required: true },
  { key: "status_perkawinan", label: "Status Perkawinan", type: "select", options: ["Belum Menikah", "Menikah", "Lainnya"] },
  { key: "provinsi", label: "Provinsi Tempat Tinggal", type: "datalist", listId: "provinsiList", options: PROVINSI.map(p => p.name) },
  { key: "kabupaten", label: "Kab/Kota Tempat Tinggal", type: "datalist", listId: "kabList", dependsOn: "provinsi", options: [] },
  { key: "email", label: "Email", type: "email" },
  { key: "whatsapp", label: "No. HP/WhatsApp", type: "text" },
];

export const AKTIFITAS = [
  { key: "a1", label: "Apakah Anda sedang melanjutkan studi di perguruan tinggi?", type: "select", options: YT },
  { key: "a2", label: "Dalam seminggu terakhir, apakah Anda sedang bekerja atau berwirausaha?", type: "select", options: YT },
  { key: "a3", label: "Dalam seminggu terakhir, apakah Anda melakukan kegiatan minimal 1 jam untuk memperoleh pendapatan?", type: "select", options: YT },
  { key: "a4", label: "Dalam seminggu terakhir, apakah Anda membantu usaha/bisnis keluarga atau orang lain?", type: "select", options: YT },
  { key: "a5", label: "Apakah Anda memiliki pekerjaan/usaha tetapi sementara tidak dijalankan?", type: "select", options: YT },
  { key: "a6", label: "Apa bentuk kegiatan/pekerjaan yang Anda lakukan?", type: "select", options: [
    "Berwirausaha sendiri", "Berwirausaha dibantu pekerja tak dibayar", "Berwirausaha dibantu pekerja dibayar",
    "Membantu usaha keluarga", "Buruh/karyawan/pegawai", "Pekerja bebas"
  ] },
];

export const KULIAH = [
  { key: "nama_pt", label: "Nama Perguruan Tinggi / Universitas", type: "text", required: true },
  { key: "alamat_pt", label: "Alamat Perguruan Tinggi", type: "textarea" },
  { key: "fakultas", label: "Fakultas", type: "text" },
  { key: "prodi", label: "Jurusan / Prodi", type: "text" },
  { key: "jenjang", label: "Jenjang", type: "select", options: ["D3", "D4", "S1", "S2", "Lainnya"] },
  { key: "bulan_masuk", label: "Bulan dan Tahun Masuk Kuliah", type: "text" },
];

export const BEKERJA = [
  { key: "bekerja_sebelum_lulus", label: "Apakah Anda telah bekerja sebelum lulus SMK?", type: "select", options: YT },
  { key: "lokasi_kerja", label: "Lokasi tempat bekerja", type: "select", options: ["Dalam Negeri", "Luar Negeri"] },
  { key: "bulan_pertama", label: "Bulan dan tahun pertama kali bekerja setelah lulus", type: "text" },
  { key: "provinsi_kerja", label: "Provinsi tempat bekerja", type: "datalist", listId: "provinsiKerjaList", options: PROVINSI.map(p => p.name) },
  { key: "kab_kerja", label: "Kab/Kota tempat bekerja", type: "datalist", listId: "kabKerjaList", dependsOn: "provinsi_kerja", options: [] },
  { key: "jabatan", label: "Nama pekerjaan/jabatan/posisi saat ini", type: "text" },
  { key: "nama_tempat", label: "Nama tempat Anda bekerja", type: "text" },
  { key: "nama_atasan", label: "Nama atasan langsung", type: "text" },
  { key: "jabatan_atasan", label: "Jabatan/Posisi atasan langsung", type: "text" },
  { key: "kontak_atasan", label: "Email/nomor kontak atasan (tidak wajib)", type: "text" },
  { key: "jenis_instansi", label: "Jenis instansi/lembaga/perusahaan", type: "select", options: [
    "Instansi pemerintah", "Lembaga internasional", "Lembaga Non-profit", "Lembaga profit", "Koperasi",
    "Usaha perorangan", "Rumah tangga"
  ] },
  { key: "fasilitas_kerja", label: "Fasilitas di tempat kerja", type: "checks", options: [
    "Jaminan sosial", "Hak cuti tanpa potong upah", "Perjanjian/kontrak kerja", "Tidak ada semua pilihan"
  ] },
  { key: "jam_kerja", label: "Rata-rata jam kerja per minggu", type: "text" },
  { key: "gaji", label: "Gaji/upah per bulan", type: "select", options: GAJI },
  { key: "ganti_pekerjaan", label: "Berapa kali ganti pekerjaan sejak lulus?", type: "select", options: GANTI },
  { key: "cara_dapat_kerja", label: "Cara mendapat pekerjaan pertama (boleh lebih dari satu)", type: "checks", options: [
    "Mitra industri SMK", "Pusat karir/Bursa kerja SMK", "Magang/Prakerin/PKL", "Ikatan alumni",
    "Iklan media", "Job fair", "Dinas ketenagakerjaan", "Orang tua/famili/teman", "Lainnya"
  ] },
  { key: "cara_lain", label: "Lainnya (tuliskan)", type: "text" },
  { key: "keselarasan", label: "Keselarasan pekerjaan dengan kompetensi di SMK", type: "select", options: KESLARASAN4 },
];

export const UMPAN_BALIK_BEKERJA = [
  { key: "alasan_smk", label: "Alasan memilih pendidikan di SMK (boleh lebih dari satu)", type: "checks", options: [
    "Ingin cepat mendapat pekerjaan", "Keinginan sendiri", "Diajak teman", "Keinginan orang tua/keluarga",
    "Tidak diterima di sekolah lain", "Lainnya"
  ] },
  { key: "durasi_prakerin", label: "Total durasi Prakerin/PKL di SMK", type: "select", options: ["Kurang dari 6 bulan", "6 bulan", "Lebih dari 6 bulan"] },
  { key: "kualitas_tempat", label: "Kualitas tempat Prakerin/PKL", type: "select", options: KUALITAS4 },
  { key: "kesesuaian_tugas", label: "Kesesuaian tugas Prakerin/PKL dengan keahlian", type: "select", options: KUALITAS4 },
  { key: "bimbingan", label: "Bimbingan selama Prakerin/PKL", type: "select", options: KUALITAS4 },
  { key: "monitoring", label: "Monitoring/kunjungan guru selama Prakerin/PKL", type: "select", options: KUALITAS4 },
  { key: "sertifikat", label: "Memiliki sertifikat kompetensi dari industri/LSP?", type: "select", options: YT },
  { key: "nama_sertifikat", label: "Nama sertifikat kompetensi", type: "text" },
  ...[
    "Fasilitas pembelajaran", "Pembelajaran teori", "Pembelajaran praktik/keterampilan", "Bimbingan karir",
    "Budaya kerja", "Bahasa asing", "Teknologi Informasi", "Etika", "Kejujuran", "Tanggung jawab",
    "Kedisiplinan", "Komunikasi", "Penyelesaian masalah", "Kerja sama tim"
  ].map((label, i) => ({ key: "k" + (i + 1), label: `Kualitas SMK - ${label}`, type: "select", options: KECUKUPAN4 })),
  { key: "dampak_pendapatan", label: "Dampak sertifikat terhadap pendapatan", type: "select", options: DAMPAK4 },
  { key: "dampak_kerja", label: "Dampak sertifikat terhadap kemudahan memperoleh pekerjaan", type: "select", options: DAMPAK4 },
];

export const WIRAUSAHA = [
  { key: "lokasi_usaha", label: "Lokasi tempat usaha", type: "select", options: ["Dalam Negeri", "Luar Negeri"] },
  { key: "provinsi_usaha", label: "Provinsi usaha", type: "datalist", listId: "provinsiUsahaList", options: PROVINSI.map(p => p.name) },
  { key: "kab_usaha", label: "Kab/Kota usaha", type: "datalist", listId: "kabUsahaList", dependsOn: "provinsi_usaha", options: [] },
  { key: "bentuk_usaha", label: "Bentuk wirausaha", type: "select", options: ["Perseorangan", "Koperasi", "Firma", "CV", "PT", "Lainnya"] },
  { key: "bidang_usaha", label: "Bidang wirausaha", type: "text" },
  { key: "produk", label: "Produk usaha", type: "select", options: ["Barang", "Jasa", "Barang dan Jasa"] },
  { key: "tenaga_kerja", label: "Jumlah tenaga kerja dibayar", type: "select", options: ["1 s.d 4 orang", "5 s.d 19 orang", "20 s.d. 99 orang", "100 orang atau lebih"] },
  { key: "status_usaha", label: "Status kepemilikan usaha", type: "select", options: ["Milik Sendiri", "Milik bersama"] },
  { key: "mulai_usaha", label: "K mulai berwirausaha pertama kali setelah lulus", type: "text" },
  { key: "pendapatan", label: "Rata-rata pendapatan per bulan (6 bulan terakhir)", type: "select", options: GAJI },
  { key: "omset", label: "Rata-rata omset bulanan", type: "select", options: [
    "Kurang dari Rp. 25.000.000,-", "Rp. 25.000.000,- s.d Rp. 50.000.000,-",
    "Rp. 51.000.000,- s.d Rp. 100.000.000,-", "Lebih dari Rp. 100.000.000,-"
  ] },
  { key: "ganti_usaha", label: "Berapa kali berganti usaha sejak lulus?", type: "select", options: GANTI },
  { key: "alasan_ganti", label: "Alasan ganti usaha (boleh lebih dari satu)", type: "checks", options: [
    "Tidak sesuai keahlian", "Bangkrut", "Tidak berkembang", "Dapat pekerjaan lebih baik", "Lainnya"
  ] },
  ...[
    "Membaca peluang usaha", "Manajemen sumber daya", "Inovasi produk", "Pemasaran produk", "Perizinan usaha"
  ].map((label, i) => ({ key: "w" + (i + 1), label: `Kualitas kewirausahaan - ${label}`, type: "select", options: [
    "Belum memenuhi", "Mendekati kebutuhan", "Memenuhi kebutuhan", "Melampaui kebutuhan"
  ] })),
  { key: "keselarasan_usaha", label: "Keselarasan wirausaha dengan kompetensi di SMK", type: "select", options: KESLARASAN4 },
];

export const TRACK_FORMS = {
  kuliah: { title: "Form Lulusan Kuliah", fields: KULIAH },
  bekerja: { title: "Form Lulusan Bekerja + Umpan Balik", fields: [...BEKERJA, ...UMPAN_BALIK_BEKERJA] },
  wirausaha: { title: "Form Lulusan Berwirausaha", fields: WIRAUSAHA },
};

export function renderField(f, value = "") {
  const label = `<label style="display:block;font-size:13px;font-weight:600;margin-bottom:4px">${f.label}</label>`;
  if (f.type === "textarea") return `<div class="full field">${label}<textarea class="input" name="${f.key}" style="min-height:70px">${value || ""}</textarea></div>`;
  if (f.type === "select") return `<div class="field">${label}<select class="input" name="${f.key}"><option value="">- pilih -</option>${(f.options || []).map(o => `<option value="${o}" ${value === o ? "selected" : ""}>${o}</option>`).join("")}</select></div>`;
  if (f.type === "datalist") return `<div class="field">${label}<input class="input" list="${f.listId}" name="${f.key}" value="${value || ""}" autocomplete="off" ${f.dependsOn ? `data-provinsi="${f.dependsOn}" data-list="${f.listId}"` : ""}><datalist id="${f.listId}">${(f.options || []).map(o => `<option value="${o}"></option>`).join("")}</datalist></div>`;
  if (f.type === "checks") {
    const arr = Array.isArray(value) ? value : [];
    return `<div class="full field">${label}<div class="check-grid">${f.options.map(o => `<label><input type="checkbox" name="${f.key}" value="${o}" ${arr.includes(o) ? "checked" : ""}> <span>${o}</span></label>`).join("")}</div></div>`;
  }
  const type = f.type === "number" ? "number" : f.type === "email" ? "email" : "text";
  return `<div class="field">${label}<input class="input" type="${type}" name="${f.key}" value="${value || ""}"></div>`;
}

export function collectFields(form, fields) {
  const out = {};
  fields.forEach(f => {
    if (f.type === "checks") out[f.key] = Array.from(form.querySelectorAll(`input[name="${f.key}"]:checked`)).map(x => x.value);
    else out[f.key] = (form.elements[f.key]?.value || "").trim();
  });
  return out;
}
