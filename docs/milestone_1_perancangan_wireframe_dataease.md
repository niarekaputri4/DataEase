# MILESTONE 1: PERANCANGAN DESAIN — DATAEASE

**Nama Aplikasi:** DataEase (*Statistical Calculation Assistant*)  
**Tagline:** *Data Made Easy*  
**Tema:** Website Alat Bantu Hitung Spesifik (Statistika Dasar)  
**Target Pengguna:** Pelajar, Mahasiswa Umum, dan Pengguna yang membutuhkan perhitungan statistika dasar.

---

## 1. Analisis Kebutuhan Aplikasi

### Kebutuhan Fungsional
1. **Beranda (`index.html`):** Memperkenalkan identitas DataEase, menampilkan tombol mulai cepat, kartu fitur 3 kalkulator utama, keunggulan aplikasi, dan navigasi ke seluruh halaman.
2. **Kalkulator Statistika Deskriptif (`deskriptif.html`):** Input data tunggal (dipisahkan koma atau baris baru), opsi **Sampel (n-1)** vs **Populasi (n)** untuk varians & standar deviasi, perhitungan Mean, Median, Modus, Min, Max, Range, Varians, Standar Deviasi, tabel hasil, interpretasi bahasa sederhana, visualisasi Diagram Batang (SVG/Canvas), tombol Hitung/Reset/Simpan Riwayat/Ekspor PDF, serta Panduan Penggunaan.
3. **Kalkulator Distribusi Frekuensi (`frekuensi.html`):** Input sekumpulan data numerik, pilihan jumlah kelas **Otomatis (Aturan Sturges: $k = 1 + 3.322 \log_{10} n$)** atau **Manual**, perhitungan jumlah data ($n$), Min, Max, Rentang, Jumlah Kelas, Panjang Interval Kelas, tabel distribusi frekuensi lengkap dengan Frekuensi Kumulatif, jaminan interval tidak tumpang tindih, visualisasi Histogram, interpretasi, tombol aksi, dan Panduan Penggunaan.
4. **Kalkulator Korelasi Pearson (`korelasi.html`):** Input dua variabel (X dan Y), validasi jumlah observasi X = Y, minimal 2 pasangan data, dan varian X/Y tidak konstan (nol). Menghitung jumlah pasangan ($n$), koefisien korelasi Pearson ($r \in [-1, +1]$), arah hubungan (positif/negatif/tidak ada), kekuatan hubungan, keterangan bahwa *korelasi tidak selalu menunjukkan hubungan sebab-akibat*, visualisasi Scatter Plot, tombol aksi, dan Panduan Penggunaan.
5. **Riwayat Perhitungan (`riwayat.html`):** Membaca data dari `localStorage`, menampilkan daftar seluruh riwayat (ID unik, jenis kalkulator, tanggal/waktu, ringkasan hasil), melihat detail hasil perhitungan, menghapus satu riwayat, menghapus seluruh riwayat, ekspor PDF, dan tombol kembali ke kalkulator.

### Kebutuhan Non-Fungsional & Teknis
- **Teknologi Wajib:** HTML5 semantik, CSS3 (Flexbox, Grid, Media Queries, `@media print`), Vanilla JavaScript (DOM manipulation, `localStorage`, SVG/Canvas chart, `window.print()`).
- **Tanpa Framework:** Tidak menggunakan React, Vue, Angular, Bootstrap, maupun Tailwind CSS pada kode produksi akhir.
- **Responsivitas:** Tampilan optimal di Desktop ($\ge 1024\text{px}$), Tablet ($768\text{px} - 1023\text{px}$), dan Smartphone ($< 768\text{px}$).

---

## 2. Sitemap Aplikasi

```text
DataEase (index.html)
├── Beranda (index.html)
│   ├── Hero & CTA "Mulai Menghitung"
│   ├── Kartu Fitur Kalkulator (Deskriptif, Frekuensi, Korelasi)
│   └── Keunggulan Aplikasi & Footer
├── Statistika Deskriptif (deskriptif.html)
│   ├── Form Input Data + Pilihan Sampel/Populasi
│   ├── Tabel Hasil & Ringkasan Metrik
│   ├── Grafik Diagram Batang + Interpretasi Sederhana
│   └── Panduan Penggunaan & Rumus
├── Distribusi Frekuensi (frekuensi.html)
│   ├── Form Input Data + Pilihan Kelas (Sturges / Manual)
│   ├── Tabel Distribusi Frekuensi & Frekuensi Kumulatif
│   ├── Grafik Histogram + Interpretasi Sederhana
│   └── Panduan Penggunaan & Rumus
├── Korelasi Pearson (korelasi.html)
│   ├── Form Input Variabel X & Variabel Y
│   ├── Hasil Koefisien (r), Arah & Kekuatan Hubungan + Catatan Kausalitas
│   ├── Grafik Scatter Plot + Interpretasi Sederhana
│   └── Panduan Penggunaan & Rumus
└── Riwayat Perhitungan (riwayat.html)
    ├── Daftar Kartu/Tabel Riwayat (LocalStorage)
    ├── Panel Detail Hasil Perhitungan
    └── Aksi: Hapus Satu, Hapus Semua, Ekspor PDF, Kembali ke Kalkulator
```

---

## 3. User Flow Utama

1. **Alur Perhitungan Kalkulator:**  
   `Beranda` $\rightarrow$ Pilih Kalkulator (`Deskriptif` / `Frekuensi` / `Korelasi`) $\rightarrow$ Masukkan Data Numerik & Parameter $\rightarrow$ Klik **Hitung** $\rightarrow$ Validasi JS (jika gagal: tampilkan pesan error informatif; jika valid: tampilkan Tabel Hasil, Grafik SVG/Canvas, & Interpretasi) $\rightarrow$ Opsional: Klik **Simpan Riwayat** (`localStorage`) atau **Ekspor PDF** (`window.print()`).
2. **Alur Pengelolaan Riwayat:**  
   `Navbar: Riwayat` $\rightarrow$ `riwayat.html` memuat data dari `localStorage` $\rightarrow$ Pengguna melihat ringkasan atau klik **Lihat Detail** $\rightarrow$ Pengguna dapat memilih **Ekspor PDF**, **Hapus** item tertentu, atau **Hapus Semua Riwayat**.

---

## 4. Wireframe Struktural (Desktop & Mobile)

### A. Beranda (`index.html`)
- **Desktop:** Header horizontal (Logo DataEase + 5 Menu Navigasi) $\rightarrow$ Hero Section 2 kolom (Kiri: Judul, Tagline, Deskripsi, Tombol CTA; Kanan: Ilustrasi/Ringkasan Statistik) $\rightarrow$ Grid 3 Kolom Kartu Kalkulator $\rightarrow$ Grid 4 Kolom Keunggulan $\rightarrow$ Footer.
- **Mobile:** Header kompak (Logo + Tombol Menu Hamburger) $\rightarrow$ Hero 1 kolom $\rightarrow$ Kartu Kalkulator bertumpuk vertikal $\rightarrow$ Keunggulan bertumpuk $\rightarrow$ Footer.

### B. Halaman Kalkulator (`deskriptif.html`, `frekuensi.html`, `korelasi.html`)
- **Desktop:** Header + Judul Halaman $\rightarrow$ Layout Grid 2 Kolom (Kiri 40%: Form Input, Opsi Parameter, Tombol Hitung/Reset/Contoh Data; Kanan 60%: Ringkasan Metrik, Tabel Hasil, Grafik SVG/Canvas, Interpretasi, Tombol Simpan Riwayat & Ekspor PDF) $\rightarrow$ Bagian Bawah: Accordion/Kartu Panduan Penggunaan & Rumus.
- **Mobile:** 1 Kolom Vertikal berurutan: Input Form $\rightarrow$ Tombol Aksi $\rightarrow$ Ringkasan Metrik & Tabel $\rightarrow$ Grafik Responsif $\rightarrow$ Interpretasi $\rightarrow$ Panduan Penggunaan.

### C. Riwayat Perhitungan (`riwayat.html`)
- **Desktop:** Header + Toolbar ("Riwayat Perhitungan" + Tombol "Hapus Semua") $\rightarrow$ Daftar Kartu/Tabel Riwayat dengan kolom Jenis, Waktu, Ringkasan, dan Aksi (Detail, Ekspor PDF, Hapus).
- **Mobile:** Daftar Kartu Riwayat 1 kolom dengan badge jenis kalkulator, timestamp, ringkasan singkat, dan tombol aksi di bagian bawah kartu.
