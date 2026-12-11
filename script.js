/* ====== PENGATURAN: ubah di sini saja ====== */
const APK = {
  url: "downloads/TrafficCounter.apk",  /* lokasi file APK di website */
  version: "1.0",
  android: "8.0+",
  size: ""                               /* contoh: "9.4 MB", kosongkan jika belum tahu */
};
/* =========================================== */

const ICONS = {"motor": "<svg viewBox=\"0 0 64 40\" aria-hidden=\"true\"><path d=\"M13,29 m-7,0 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M51,29 m-7,0 a7,7 0 1,0 14,0 a7,7 0 1,0 -14,0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M51,29 L44.5,14 L39.5,12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M13,29 L27,27.5 M28,31 L11,26.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"miter\"/><path d=\"M12,18.5 L26,18 L26,21.5 L13,22 Q10.5,22 10.5,20.2 Q10.5,18.7 12,18.5 Z\" fill=\"currentColor\"/><path d=\"M27.5,18 L31.5,14 Q32.5,13 34.5,13 L41.5,13 L43,16.5 Q40.5,19.5 35.5,20.5 L27.5,21.5 Z\" fill=\"currentColor\"/><path d=\"M25,23 L36,23 L35,30 L27,30 L25,27 Z\" fill=\"currentColor\"/><path d=\"M46,14 m-3,0 a3,3 0 1,0 6,0 a3,3 0 1,0 -6,0\" fill=\"currentColor\"/></svg>", "bus": "<svg viewBox=\"0 0 64 40\" aria-hidden=\"true\"><path d=\"M4,10 Q4,7 7,7 L55,7 Q60,7 60,12 L60,32 L55.5,32 A7.5,7.5 0 0 0 40.5,32 L23.5,32 A7.5,7.5 0 0 0 8.5,32 L4,32 Z M7.5,11 L15.5,11 L15.5,20 L7.5,20 Z M18,11 L26,11 L26,20 L18,20 Z M28.5,11 L36.5,11 L36.5,20 L28.5,20 Z M39,11 L46,11 L46,20 L39,20 Z M49,11 L56,11 L56,23 L49,23 Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path d=\"M16,32 m-5.5,0 a5.5,5.5 0 1,0 11,0 a5.5,5.5 0 1,0 -11,0 M16,32 m-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path d=\"M48,32 m-5.5,0 a5.5,5.5 0 1,0 11,0 a5.5,5.5 0 1,0 -11,0 M48,32 m-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0\" fill=\"currentColor\" fill-rule=\"evenodd\"/></svg>", "truk": "<svg viewBox=\"0 0 64 40\" aria-hidden=\"true\"><path d=\"M3,9 Q3,7 5,7 L37,7 Q39,7 39,9 L39,32 L36.5,32 A6.5,6.5 0 0 0 23.5,32 L20.5,32 A6.5,6.5 0 0 0 7.5,32 L3,32 Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path d=\"M41.5,14 L50,14 Q52,14 53.3,15.7 L58.5,22.5 Q60.5,23.5 60.5,26 L60.5,32 L58.5,32 A6.5,6.5 0 0 0 45.5,32 L41.5,32 Z M44.5,17.5 L49.5,17.5 Q50.5,17.5 51.2,18.4 L54,22 L44.5,22 Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path d=\"M14,32 m-4.8,0 a4.8,4.8 0 1,0 9.6,0 a4.8,4.8 0 1,0 -9.6,0 M14,32 m-1.8,0 a1.8,1.8 0 1,0 3.6,0 a1.8,1.8 0 1,0 -3.6,0\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path d=\"M30,32 m-4.8,0 a4.8,4.8 0 1,0 9.6,0 a4.8,4.8 0 1,0 -9.6,0 M30,32 m-1.8,0 a1.8,1.8 0 1,0 3.6,0 a1.8,1.8 0 1,0 -3.6,0\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path d=\"M52,32 m-4.8,0 a4.8,4.8 0 1,0 9.6,0 a4.8,4.8 0 1,0 -9.6,0 M52,32 m-1.8,0 a1.8,1.8 0 1,0 3.6,0 a1.8,1.8 0 1,0 -3.6,0\" fill=\"currentColor\" fill-rule=\"evenodd\"/></svg>", "sl": "<svg viewBox=\"0 0 64 40\" aria-hidden=\"true\"><path d=\"M14,28 m-8,0 a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M50,28 m-8,0 a8,8 0 1,0 16,0 a8,8 0 1,0 -16,0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"/><path d=\"M14,28 L30,28 L24,12 L14,28 M24,12 L43,12 L30,28 M43,12 L50,28 M43,12 L41,6.5 M37.5,6.5 L45,6.5 M20,9 L28,9\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34.6,14 L29.4,19.9 L32.2,19.9 L30.3,24.6 L35.9,18.4 L33,18.4 Z\" fill=\"currentColor\"/></svg>", "mobil": "<svg viewBox=\"0 0 64 40\" aria-hidden=\"true\"><path d=\"M4,32 L4,25 Q4,22 8,21.5 L17,20 L23,12.5 Q24,11 26,11 L40,11 Q42,11 43.5,12.5 L49,20 L57,21.5 Q60,22.5 60,26 L60,32 L55.5,32 A7.5,7.5 0 0 0 40.5,32 L23.5,32 A7.5,7.5 0 0 0 8.5,32 Z M24.5,20 L28,14.5 L33,14.5 L33,20 Z M36,14.5 L40,14.5 Q41,14.5 41.8,15.5 L45.5,20 L36,20 Z\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path d=\"M56,23 L59.5,23.5 L59.5,26 L56,26 Z\" fill=\"currentColor\"/><path d=\"M16,32 m-5.5,0 a5.5,5.5 0 1,0 11,0 a5.5,5.5 0 1,0 -11,0 M16,32 m-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0\" fill=\"currentColor\" fill-rule=\"evenodd\"/><path d=\"M48,32 m-5.5,0 a5.5,5.5 0 1,0 11,0 a5.5,5.5 0 1,0 -11,0 M48,32 m-2,0 a2,2 0 1,0 4,0 a2,2 0 1,0 -4,0\" fill=\"currentColor\" fill-rule=\"evenodd\"/></svg>"};
const UI = {
  download: '<path fill="currentColor" d="M19,9h-4V3H9v6H5l7,7 7,-7zM5,18v2h14v-2H5z"/>',
  undo: '<path fill="currentColor" d="M12.5,8c-2.65,0 -5.05,0.99 -6.9,2.6L2,7v9h9l-3.62,-3.62c1.39,-1.16 3.16,-1.88 5.12,-1.88 3.54,0 6.55,2.31 7.6,5.5l2.37,-0.78C21.08,11.03 17.15,8 12.5,8z"/>',
  reset: '<path fill="currentColor" d="M17.65,6.35C16.2,4.9 14.21,4 12,4c-4.42,0 -7.99,3.58 -7.99,8s3.57,8 7.99,8c3.73,0 6.84,-2.55 7.73,-6h-2.08c-0.82,2.33 -3.04,4 -5.65,4 -3.31,0 -6,-2.69 -6,-6s2.69,-6 6,-6c1.66,0 3.14,0.69 4.22,1.78L13,11h7V4l-2.35,2.35z"/>',
  left: '<path fill="currentColor" d="M20,11H7.83l5.59,-5.59L12,4l-8,8 8,8 1.41,-1.41L7.83,13H20v-2z"/>',
  up: '<path fill="currentColor" d="M4,12l1.41,1.41L11,7.83V20h2V7.83l5.58,5.59L20,12l-8,-8 -8,8z"/>',
  right: '<path fill="currentColor" d="M12,4l-1.41,1.41L16.17,11H4v2h12.17l-5.58,5.59L12,20l8,-8z"/>',
  check: '<path fill="currentColor" d="M9,16.17L4.83,12l-1.42,1.41L9,19 21,7l-1.41,-1.41z"/>',
  warn: '<path fill="currentColor" d="M1,21h22L12,2 1,21zM13,18h-2v-2h2v2zM13,14h-2v-4h2v4z"/>',
  sheet: '<path fill="currentColor" d="M19,3H5c-1.1,0 -2,0.9 -2,2v14c0,1.1 0.9,2 2,2h14c1.1,0 2,-0.9 2,-2V5c0,-1.1 -0.9,-2 -2,-2zM9,17H7v-5h2v5zM13,17h-2V7h2v10zM17,17h-2v-7h2v7z"/>',
  shield: '<path fill="currentColor" d="M12,1L3,5v6c0,5.55 3.84,10.74 9,12 5.16,-1.26 9,-6.45 9,-12V5l-9,-4zM10,17l-4,-4 1.41,-1.41L10,14.17l6.59,-6.59L18,9l-8,8z"/>',
  bolt: '<path fill="currentColor" d="M7,2v11h3v9l7,-12h-4l4,-8z"/>',
  wifi: '<path fill="currentColor" d="M1,9l2,2c4.97,-4.97 13.03,-4.97 18,0l2,-2C16.93,2.93 7.08,2.93 1,9zM9,17l3,3 3,-3c-1.65,-1.66 -4.34,-1.66 -6,0zM5,13l2,2c2.76,-2.76 7.24,-2.76 10,0l2,-2C15.14,9.14 8.87,9.14 5,13z"/>',
  pen: '<path fill="currentColor" d="M3,17.25V21h3.75L17.81,9.94l-3.75,-3.75L3,17.25zM20.71,7.04c0.39,-0.39 0.39,-1.02 0,-1.41l-2.34,-2.34c-0.39,-0.39 -1.02,-0.39 -1.41,0l-1.83,1.83 3.75,3.75 1.83,-1.83z"/>',
  lock: '<path fill="currentColor" d="M18,8h-1V6c0,-2.76 -2.24,-5 -5,-5S7,3.24 7,6v2H6c-1.1,0 -2,0.9 -2,2v10c0,1.1 0.9,2 2,2h12c1.1,0 2,-0.9 2,-2V10c0,-1.1 -0.9,-2 -2,-2zM12,17c-1.1,0 -2,-0.9 -2,-2s0.9,-2 2,-2 2,0.9 2,2 -0.9,2 -2,2zM15.1,8H8.9V6c0,-1.71 1.39,-3.1 3.1,-3.1 1.71,0 3.1,1.39 3.1,3.1v2z"/>',
  phone: '<path fill="currentColor" d="M17,1H7C5.9,1 5,1.9 5,3v18c0,1.1 0.9,2 2,2h10c1.1,0 2,-0.9 2,-2V3c0,-1.1 -0.9,-2 -2,-2zM12,22c-0.83,0 -1.5,-0.67 -1.5,-1.5S11.17,19 12,19s1.5,0.67 1.5,1.5S12.83,22 12,22zM17,18H7V4h10v14z"/>',
  school: '<path fill="currentColor" d="M5,13.18v4L12,21l7,-3.82v-4L12,17l-7,-3.82zM12,3L1,9l11,6 9,-4.91V17h2V9L12,3z"/>',
  map: '<path fill="currentColor" d="M20.5,3l-0.16,0.03L15,5.1 9,3 3.36,4.9c-0.21,0.07 -0.36,0.25 -0.36,0.48V20.5c0,0.28 0.22,0.5 0.5,0.5l0.16,-0.03L9,18.9l6,2.1 5.64,-1.9c0.21,-0.07 0.36,-0.25 0.36,-0.48V3.5c0,-0.28 -0.22,-0.5 -0.5,-0.5zM15,19l-6,-2.11V5l6,2.11V19z"/>',
  build: '<path fill="currentColor" d="M12,7V3H2v18h20V7H12zM6,19H4v-2h2v2zM6,15H4v-2h2v2zM6,11H4V9h2v2zM6,7H4V5h2v2zM10,19H8v-2h2v2zM10,15H8v-2h2v2zM10,11H8V9h2v2zM10,7H8V5h2v2zM20,19h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zM18,11h-2v2h2v-2zM18,15h-2v2h2v-2z"/>',
  store: '<path fill="currentColor" d="M20,4H4v2h16V4zM21,14v-2l-1,-5H4l-1,5v2h1v6h10v-6h4v6h2v-6h1zM12,18H6v-4h6v4z"/>'
};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const svg = (inner, vb = "0 0 24 24") => `<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;

/* ikon statis */
$$("svg[data-ui]").forEach(el => { el.setAttribute("viewBox", "0 0 24 24"); el.setAttribute("aria-hidden", "true"); el.innerHTML = UI[el.dataset.ui] || ""; });
$$("[data-icon]").forEach(el => { el.innerHTML = ICONS[el.dataset.icon]; });

/* pengaturan download */
const meta = `Versi ${APK.version} · Android ${APK.android}` + (APK.size ? ` · ${APK.size}` : "");
$$("[data-apk]").forEach(a => a.setAttribute("href", APK.url));
$$("[data-apk-meta]").forEach(e => e.textContent = meta);
$$("[data-apk-version]").forEach(e => e.textContent = APK.version);
if (APK.size) { $("[data-size-row]").hidden = false; $("[data-apk-size]").textContent = APK.size; }
$("#year").textContent = new Date().getFullYear();

/* tema */
const root = document.documentElement;
$("#themeBtn").addEventListener("click", () => {
  const isLight = root.dataset.theme ? root.dataset.theme === "light" : matchMedia("(prefers-color-scheme: light)").matches;
  const next = isLight ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("tc-theme", next); } catch (e) {}
});
try { const t = localStorage.getItem("tc-theme"); if (t === "light" || t === "dark") root.dataset.theme = t; } catch (e) {}

/* data kendaraan */
const V = [
  { k: "motor", n: "Motor", c: "#16a34a", soft: "#dcfce7", dark: "#15803d" },
  { k: "bus", n: "Bus", c: "#2563eb", soft: "#dbeafe", dark: "#1d4ed8" },
  { k: "truk", n: "Truk", c: "#f97316", soft: "#ffedd5", dark: "#ea580c" },
  { k: "sl", n: "Sepeda Listrik", c: "#8b5e3c", soft: "#f1e4d8", dark: "#6f4a2e" },
  { k: "mobil", n: "Mobil", c: "#dc2626", soft: "#fee2e2", dark: "#b91c1c" }
];
const NAMES = { motor: "Hijau", bus: "Biru", truk: "Oranye", sl: "Coklat", mobil: "Merah" };
const D = [["Belok Kiri", "left"], ["Lurus", "up"], ["Belok Kanan", "right"]];

$("#vehicleChips").innerHTML = V.map(v => `<span class="v-chip"><span style="background:${v.c}">${ICONS[v.k]}</span>${v.n}</span>`).join("");
$("#vlegend").innerHTML = V.map(v => `<div class="vl glass" style="--vc:${v.c}"><span class="sw">${ICONS[v.k]}</span><div><b>${v.n}</b><small>${NAMES[v.k]}</small></div></div>`).join("");

/* konten kartu */
const card = (ic, color, h, p) => `<article class="card glass"><span class="ico" style="--ic:${color}">${svg(UI[ic])}</span><h3>${h}</h3><p>${p}</p></article>`;
$("#benefits").innerHTML = [
  ["bolt", "#2563eb", "Cepat", "Satu sentuhan, tambah satu. Tombol besar, mudah ditekan sambil berdiri di lapangan."],
  ["check", "#16a34a", "Akurat", "Ada Undo untuk salah tap. Total per jenis dan total semua dihitung otomatis."],
  ["pen", "#f97316", "Tanpa kertas", "Tidak perlu tally manual dan tidak perlu mengetik ulang data."],
  ["sheet", "#16a34a", "Langsung jadi Excel", "Hasil tersimpan sebagai .xlsx di folder Download, siap dibuka di Excel atau Spreadsheet."],
  ["shield", "#2563eb", "Aman dari kehilangan data", "Hitungan tersimpan otomatis. Aplikasi tertutup atau HP mati mendadak, angka tidak hilang."],
  ["wifi", "#8b5e3c", "Bisa tanpa sinyal", "Berjalan offline sepenuhnya, cocok untuk lokasi tanpa jaringan."],
  ["lock", "#dc2626", "Privasi terjaga", "Tidak ada akun dan tidak ada pengiriman data ke server."],
  ["phone", "#1d4ed8", "Ringan", "Cocok di HP kelas menengah ke bawah, termasuk Infinix, itel, Tecno, dan Redmi."]
].map(a => card(...a)).join("");

$("#features").innerHTML = [
  ["check", "#2563eb", "Total otomatis", "Total per jenis kendaraan di tiap kartu, dan total seluruh kendaraan di header."],
  ["undo", "#16a34a", "Undo", "Batalkan hitungan terakhir satu per satu, berurutan dari yang terbaru."],
  ["reset", "#dc2626", "Reset dengan konfirmasi", "Semua angka kembali ke 0 setelah Anda mengonfirmasi, agar tidak tereset tidak sengaja."],
  ["shield", "#8b5e3c", "Simpan otomatis", "Angka disimpan di HP setiap kali ada tap dan dipulihkan saat aplikasi dibuka lagi."],
  ["sheet", "#16a34a", "Ekspor ke Excel", "Satu tombol. Nama file memuat tanggal dan jam, isi 15 kolom siap diolah."],
  ["phone", "#f97316", "Nyaman di lapangan", "Jam real-time, layar tetap menyala, getar halus tiap tap, dan tombol aksi di bawah dekat jempol."]
].map(a => card(...a)).join("");

$("#uses").innerHTML = [
  ["map", "#2563eb", "Survei lalu lintas", "Traffic counting dan classified count di persimpangan."],
  ["school", "#16a34a", "Tugas kuliah dan penelitian", "Teknik Sipil, Transportasi, Perencanaan Wilayah, hingga skripsi."],
  ["build", "#f97316", "Studi kelayakan dan Andalalin", "Analisis dampak lalu lintas skala kecil."],
  ["bolt", "#8b5e3c", "Dishub, konsultan, komunitas", "Butuh data volume kendaraan dengan cepat."],
  ["store", "#dc2626", "Pengamatan lokasi usaha", "Hitung kendaraan yang lewat di depan calon lokasi toko atau bengkel."]
].map(a => card(...a)).join("");

$("#faqList").innerHTML = [
  ["Apakah butuh internet?", "Tidak. Aplikasi berjalan sepenuhnya offline."],
  ["Ke mana file Excel disimpan?", "Ke folder Download di HP. Nama file memuat tanggal dan jam simpan."],
  ["Apakah data hilang kalau aplikasi ditutup?", "Tidak. Angka tersimpan otomatis dan muncul lagi saat aplikasi dibuka. Angka baru hilang jika Anda menekan Reset."],
  ["Salah tap, bagaimana?", "Tekan tombol Undo untuk membatalkan hitungan terakhir."],
  ["Bisa menghitung jenis kendaraan lain, misalnya sepeda atau becak?", "Versi " + APK.version + " mendukung 5 jenis: Motor, Bus, Truk, Sepeda Listrik, dan Mobil. Penambahan jenis dapat dipertimbangkan di versi berikutnya."],
  ["Apakah ada versi iPhone?", "Belum. Saat ini hanya Android."],
  ["Kenapa muncul peringatan saat install?", "APK dipasang dari luar Play Store, sehingga Android meminta izin Install dari sumber tidak dikenal. Ikuti panduan instalasi di atas."]
].map(([q, a]) => `<details class="glass"><summary>${q}</summary><p>${a}</p></details>`).join("");

/* tabel Excel contoh */
(function () {
  const sample = [[5, 12, 3], [1, 4, 0], [2, 6, 1], [0, 3, 1], [4, 9, 7]];
  const labels = ["Motor", "Bus", "Truk", "Sepeda Listrik", "Mobil"];
  let h = "<thead><tr>", b = "<tbody><tr>";
  labels.forEach((l, i) => D.forEach(([d], j) => { h += `<th scope="col">${l} ${d}</th>`; b += `<td>${sample[i][j]}</td>`; }));
  $("#xlsxTable").innerHTML = h + "</tr></thead>" + b + "</tr></tbody>";
})();

/* ====== Demo aplikasi interaktif ====== */
const counts = [[18, 42, 9], [2, 7, 1], [4, 11, 3], [3, 6, 2], [14, 35, 12]];
const initial = JSON.stringify(counts);
const undoStack = [];
const rowsEl = $("#aRows");
rowsEl.innerHTML = V.map((v, i) => `
  <div class="a-row">
    <div class="a-panel" style="background:${v.c}">${ICONS[v.k]}<b>${v.n}</b><em id="t${i}">Total 0</em></div>
    ${D.map(([dn, ar], j) => `<button type="button" class="a-cell" data-v="${i}" data-d="${j}" aria-label="${v.n} ${dn}" style="background:${v.soft};color:${v.dark}">${svg(UI[ar])}<b id="n${i}_${j}">0</b></button>`).join("")}
  </div>`).join("");

const toast = $("#aToast"); let tt;
function say(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove("show"), 1900); }
function paint() {
  let g = 0;
  counts.forEach((r, i) => { let t = 0; r.forEach((n, j) => { $("#n" + i + "_" + j).textContent = n; t += n; }); $("#t" + i).textContent = "Total " + t; g += t; });
  $("#aGrand").textContent = g;
}
rowsEl.addEventListener("click", e => {
  const b = e.target.closest(".a-cell"); if (!b) return;
  const i = +b.dataset.v, j = +b.dataset.d;
  counts[i][j]++; undoStack.push([i, j]); paint();
  b.classList.add("pop"); setTimeout(() => b.classList.remove("pop"), 110);
  if (navigator.vibrate) { try { navigator.vibrate(8); } catch (x) {} }
});
$("#aUndo").addEventListener("click", () => {
  const l = undoStack.pop();
  if (!l) { say("Belum ada hitungan yang bisa dibatalkan"); return; }
  if (counts[l[0]][l[1]] > 0) counts[l[0]][l[1]]--;
  paint(); say("Dibatalkan: " + V[l[0]].n + " - " + D[l[1]][0]);
});
let resetArmed = false, rt;
$("#aReset").addEventListener("click", () => {
  if (!resetArmed) { resetArmed = true; say("Tekan Reset sekali lagi untuk mengosongkan"); clearTimeout(rt); rt = setTimeout(() => resetArmed = false, 2500); return; }
  resetArmed = false; counts.forEach(r => r.fill(0)); undoStack.length = 0; paint(); say("Semua hitungan direset ke 0");
});
$("#aSave").addEventListener("click", () => {
  const p = n => String(n).padStart(2, "0"), d = new Date();
  say("Contoh: Traffic_" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + "_" + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds()) + ".xlsx (demo)");
});
paint();

function tick() {
  const d = new Date();
  $("#aTime").textContent = d.toLocaleTimeString("id-ID", { hour12: false }).replace(/\./g, ":");
  $("#aDate").textContent = d.toLocaleDateString("id-ID", { weekday: "long", day: "2-digit", month: "short", year: "numeric" });
}
tick(); setInterval(tick, 1000);
