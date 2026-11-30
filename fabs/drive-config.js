/**
 * FABS – Drive Config & Katalog Dokumen
 * BBPPMPV BBL
 * =====================================================
 * Catatan: Link Google Drive sudah diisi dari data yang diberikan.
 * Pastikan folder sudah di-share: "Anyone with the link – Viewer"
 * =====================================================
 */

const DRIVE_LINKS = {
  "SAKIP": {
    "TW I":    "https://drive.google.com/drive/folders/1ZxnwX96V-2djpEijrFAaYFabDvzJPZEC?usp=sharing",
    "TW II":   "https://drive.google.com/drive/folders/1vnhzmP5f3l8yLBXJqekVdcZo7ApQeilz?usp=sharing",
    "TW III":  "https://drive.google.com/drive/folders/1J90Eo-7o48JiYRdnn7ho3ufJOeLHcToB?usp=sharing",
    "TW IV":   "https://drive.google.com/drive/folders/1H5Q62efnloyB_KO5jVShn_ldOn1NaKE0?usp=sharing",
    "Tahunan": "https://drive.google.com/drive/folders/1kTqTovKA0eHID0HWECJyeSP4kjiNvqhb?usp=sharing"
  },
  "RBI": {
    "TW I":    "https://drive.google.com/drive/folders/1WDklxMODYyhz94RQpp8RNxMxFHDvC6V-?usp=sharing",
    "TW II":   "https://drive.google.com/drive/folders/1Fe1KFWTSXgdJPPzrmhav_SIgzianfzJN?usp=sharing",
    "TW III":  "https://drive.google.com/drive/folders/1LebKHj4M4_6QpHbjwBBWD-vMR5Nfvt7S?usp=sharing",
    "TW IV":   "https://drive.google.com/drive/folders/1XMptuqiBytr1Pib1R7iwXhuCTEwf8EVi?usp=sharing",
    "Tahunan": "https://drive.google.com/drive/folders/1l_8xPMtzPmdxSMYNXlQkq7CtGjYWn42W?usp=sharing"
  },
  "Penugasan Pimpinan": {
    "TW I":    "https://drive.google.com/drive/folders/1dQAkxfRISxywhHsraGJ2E-P-Dy09gaBu?usp=sharing",
    "TW II":   "https://drive.google.com/drive/folders/1PQJ6XALfeO6BLDYj_lh1NscjD7QFrDj3?usp=sharing",
    "TW III":  "https://drive.google.com/drive/folders/10nmvdsM88Pm0ssfvz46jfu3hHNylMCO8?usp=sharing",
    "TW IV":   "https://drive.google.com/drive/folders/1vtPWvRYMjSQJL1Wzx4ixEtCM9X_KErIH?usp=sharing",
    "Tahunan": "https://drive.google.com/drive/folders/1i1CJEqhSX-IW46DGKSdeRl1G8iogc6Gn?usp=sharing"
  },
  "Pengembangan Kompetensi SDM": {
    "TW I":    "https://drive.google.com/drive/folders/1GOLdFWh641ckeuyrxt-U-lVGatRR2y71?usp=sharing",
    "TW II":   "https://drive.google.com/drive/folders/1rYVhq5JCuwllnXd0RdTBtti5M2XB_KLq?usp=sharing",
    "TW III":  "https://drive.google.com/drive/folders/1BmMfvgx3xErxohC3YT9gLyLXcdcjB_aQ?usp=sharing",
    "TW IV":   "https://drive.google.com/drive/folders/1NNl6yN1knTrT7wS5hlZMUSTFW0ilEHC3?usp=sharing",
    "Tahunan": "https://drive.google.com/drive/folders/1oA4MksoiYdhYNJFTlJtrDavTnloJLvDQ?usp=sharing"
  },
  "IKPA": {
    "TW I":    "https://drive.google.com/drive/folders/1xrK1AbvGXS9MskMLgiJDugA9rsKg8GJn?usp=sharing",
    "TW II":   "https://drive.google.com/drive/folders/1Wlx8eZv93174Y2yfDetGalJCZMpmXy3s?usp=sharing",
    "TW III":  "https://drive.google.com/drive/folders/1vQb4Anlh4D4ofxONmHUnxHoHgNXFz0kt?usp=sharing",
    "TW IV":   "https://drive.google.com/drive/folders/1njpDSqwD2Mev1MlJpJDsHlw-1pSolaOm?usp=sharing",
    "Tahunan": "https://drive.google.com/drive/folders/1uBwGjwLXicS_v-vSZC07EFcJiMjLNUGs?usp=sharing"
  },
  "EKA": {
    "TW I":    "https://drive.google.com/drive/folders/1MZT_-45UnYfChgoKgpA3O5PQLk7BtC0l?usp=sharing",
    "TW II":   "https://drive.google.com/drive/folders/1sx8Y-61RM1GT7Y1XJ0VcC3qld9EKm2X1?usp=sharing",
    "TW III":  "https://drive.google.com/drive/folders/1FG9a_ofXFqJvFsFcv12iDsSKlelqabQ0?usp=sharing",
    "TW IV":   "https://drive.google.com/drive/folders/1pg761Fcqn82wpcWLZUw01Cajz9bdkY30?usp=sharing",
    "Tahunan": "https://drive.google.com/drive/folders/11XbKKCv838sPyNamPMLjqiT2lqCnDZbX?usp=sharing"
  }
};

/**
 * Katalog dokumen untuk fitur pencarian
 * (isi link file spesifik jika ingin pratinjau per-file)
 */
const DAFTAR_DOKUMEN = [
  { id: 1, nama: "Laporan Kinerja TW IV 2025.pdf",         kategori: "SAKIP",                      periode: "TW IV",   tipe: "pdf",   tanggal: "28 Nov 2025", ukuran: "2.4 MB", link: "" },
  { id: 2, nama: "Dokumen Pendukung SAKIP.pdf",             kategori: "SAKIP",                      periode: "TW IV",   tipe: "pdf",   tanggal: "27 Nov 2025", ukuran: "1.8 MB", link: "" },
  { id: 3, nama: "Rencana Aksi 2026.xlsx",                  kategori: "RBI",                        periode: "TW I",    tipe: "excel", tanggal: "26 Nov 2025", ukuran: "540 KB", link: "" },
  { id: 4, nama: "Notula Rapat Koordinasi FABS.pdf",        kategori: "Penugasan Pimpinan",         periode: "TW IV",   tipe: "pdf",   tanggal: "25 Nov 2025", ukuran: "850 KB", link: "" },
  { id: 5, nama: "Laporan Realisasi Anggaran IKPA TW III.pdf", kategori: "IKPA",                   periode: "TW III",  tipe: "pdf",   tanggal: "15 Okt 2025", ukuran: "1.2 MB", link: "" },
  { id: 6, nama: "Sertifikat Pelatihan Kompetensi SDM.pdf", kategori: "Pengembangan Kompetensi SDM", periode: "TW II", tipe: "pdf",   tanggal: "20 Agu 2025", ukuran: "3.1 MB", link: "" },
  { id: 7, nama: "Evaluasi Kinerja Anggaran (EKA) Tahunan.docx", kategori: "EKA",                  periode: "Tahunan", tipe: "word",  tanggal: "10 Jan 2026", ukuran: "920 KB", link: "" },
  { id: 8, nama: "Matriks Penilaian RBI.xlsx",              kategori: "RBI",                        periode: "Tahunan", tipe: "excel", tanggal: "05 Des 2025", ukuran: "1.5 MB", link: "" }
];

/**
 * Konversi link Google Drive biasa → embed URL untuk iframe
 */
function toEmbedUrl(url) {
  if (!url || url.trim() === "") return "";
  if (url.includes("embeddedfolderview")) return url;

  // Folder: /folders/FOLDER_ID
  const folderMatch = url.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch) {
    return "https://drive.google.com/embeddedfolderview?id=" + folderMatch[1] + "#grid";
  }

  // File: /file/d/FILE_ID
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) {
    return "https://drive.google.com/file/d/" + fileMatch[1] + "/preview";
  }

  return url;
}

/**
 * Kembalikan link asli untuk tombol Buka di Google Drive
 * — Karena kita langsung simpan rawLink, fungsi ini hanya fallback
 */
function getOriginalLink(url) {
  if (!url || url.trim() === "") return "#";
  return url; // Langsung kembalikan URL asli tanpa modifikasi
}
