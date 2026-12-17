# DataEase — Statistical Calculation Assistant

*Data Made Easy.* Aplikasi web statis untuk menghitung statistika dasar (statistika deskriptif,
distribusi frekuensi, korelasi Pearson) beserta grafik, interpretasi bahasa sederhana, riwayat
perhitungan, dan ekspor PDF. Dibuat untuk Proyek Akhir Pemrograman Website
(HTML5, CSS3, dan Vanilla JavaScript — tanpa framework JS maupun framework CSS).

## Struktur Direktori

```
dataease/
├── index.html        Beranda
├── deskriptif.html   Kalkulator Statistika Deskriptif
├── frekuensi.html    Kalkulator Distribusi Frekuensi
├── korelasi.html     Kalkulator Korelasi Pearson
├── riwayat.html      Riwayat Perhitungan (localStorage)
├── css/style.css     Seluruh gaya, tata letak responsif, tema gelap/terang, gaya cetak
├── js/script.js      Logika perhitungan, DOM, validasi form, localStorage
├── assets/logo.svg   Logo & favicon
└── docs/             Dokumen desain (wireframe milestone 1 & design system)
```

## Cara Menjalankan

Buka `index.html` di browser (disarankan terhubung internet agar Google Fonts dan ikon
Material Symbols termuat). Tidak ada proses build atau instalasi.

## Fitur & Cara Kerja JavaScript

| Fitur | Penjelasan singkat |
|---|---|
| Manipulasi DOM dinamis | Tabel hasil, grafik SVG, dan daftar riwayat dibangun lewat `createElement`/`createElementNS`. Pada Korelasi, baris pasangan X–Y dapat ditambah dan dihapus. |
| Validasi form | Mendeteksi data kosong, nilai non-numerik, jumlah data kurang, jumlah kelas di luar 2–20, pasangan X–Y tidak lengkap, dan X/Y konstan. Pesan error informatif tampil dan kolom yang salah ditandai merah. |
| Statistika deskriptif | Mean, median, modus, min/max, rentang, varians & simpangan baku (sampel n−1 atau populasi n). |
| Distribusi frekuensi | Jumlah kelas otomatis (Sturges `k = 1 + 3,322·log10 n`) atau manual; interval dibulatkan ke atas sehingga kelas tidak tumpang tindih; frekuensi & frekuensi kumulatif; histogram. |
| Korelasi Pearson | Koefisien r, arah, kekuatan, garis tren, scatter plot, dan catatan bahwa korelasi bukan berarti sebab-akibat. |
| localStorage | "Simpan ke Riwayat" menyimpan hasil (maks. 50); halaman Riwayat dapat melihat detail, menghapus satu, atau menghapus semua. Preferensi tema juga disimpan. |
| Tema gelap/terang | Tombol di header; mengikuti preferensi sistem pada kunjungan pertama. |
| Ekspor PDF | `window.print()` dengan gaya `@media print`; pilih "Simpan sebagai PDF" pada dialog cetak. |

## Desain Responsif

Mobile (< 768 px): satu kolom dengan menu hamburger. Tablet (≥ 768 px): navigasi horizontal.
Desktop (≥ 1024 px): panel input dan hasil berdampingan (rasio 5:7). Menggunakan Flexbox, CSS Grid,
dan Media Queries.

## Catatan untuk Laporan

Lengkapi dengan screenshot wireframe (lihat `docs/milestone_1_perancangan_wireframe_dataease.md`) dan
screenshot hasil akhir pada tampilan Desktop serta Mobile.
