---
name: "DataEase — Statistical Calculation Assistant"
description: "Sistem desain bersih, modern, dan terstruktur untuk aplikasi kalkulator statistika pelajar dan mahasiswa berbasis palet Navy Blue, Putih, dan Teal."
---

## Overview

DataEase adalah asisten perhitungan statistika ("Data Made Easy") yang dirancang untuk pelajar, mahasiswa umum, dan pengguna yang membutuhkan pengolahan data numerik secara cepat, akurat, dan mudah dipahami. Gaya visualnya memadukan **Corporate / Modern** dengan **Minimalism**: permukaan putih bersih untuk keterbacaan tabel dan grafik data, Navy Blue sebagai warna otoritas akademik dan navigasi utama, serta Teal sebagai aksen interaktif untuk tombol hitung dan sorotan hasil.

## Colors

Palet warna berpusat pada **Navy Blue** (`#0F294A` / `#00142F`) untuk header, identitas merek, dan tipografi utama, **Teal** (`#006A61` / `#0D9488`) untuk aksi utama kalkulasi dan aksen visualisasi data, serta latar belakang **Putih & Abu-abu Kebiruan Halus** (`#FFFFFF` dan `#F8F9FF`) agar angka, tabel distribusi, dan grafik tetap fokus tanpa gangguan visual.

- **Primary (Navy Blue):** Identitas utama DataEase, header navigasi, dan teks penekanan.
- **Secondary (Teal):** Tombol aksi utama ("Hitung", "Simpan Riwayat"), indikator aktif, dan elemen grafik.
- **Neutral & Surface:** Latar belakang putih bersih (`#FFFFFF`) pada kartu kalkulator dan abu-abu lembut (`#EFF4FF` / `#E5EEFF`) untuk hierarki kontainer.
- **Error:** Merah semantik (`#BA1A1A`) khusus untuk pesan validasi input kosong, non-numerik, atau jumlah pasangan X-Y tidak sama.

```yaml
colors:
  accent-teal: "#0D9488"
  navy-brand: "#0F294A"
  success: "#006A61"
  warning: "#9B6E44"
  light:
    primary: "#00142F"
    on-primary: "#FFFFFF"
    primary-container: "#0F294A"
    on-primary-container: "#D5E3FF"
    secondary: "#006A61"
    on-secondary: "#FFFFFF"
    secondary-container: "#86F2E4"
    on-secondary-container: "#00201D"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F8F9FF"
    on-background: "#0B1C30"
    surface: "#F8F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#EFF4FF"
    surface-container: "#E5EEFF"
    surface-container-high: "#DCE9FF"
    on-surface: "#0B1C30"
    on-surface-variant: "#44474E"
    outline: "#74777F"
    outline-variant: "#C4C6CF"
  dark:
    primary: "#B0C8F1"
    on-primary: "#183152"
    primary-container: "#0F294A"
    on-primary-container: "#D5E3FF"
    secondary: "#6BD8CB"
    on-secondary: "#003732"
    secondary-container: "#29A195"
    on-secondary-container: "#001D1A"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#031427"
    on-background: "#D3E4FE"
    surface: "#031427"
    surface-container-lowest: "#000F21"
    surface-container-low: "#0B1C30"
    surface-container: "#102034"
    surface-container-high: "#1B2B3F"
    on-surface: "#D3E4FE"
    on-surface-variant: "#C4C6CF"
    outline: "#8E9199"
    outline-variant: "#44474E"
```

## Typography

Sistem tipografi menggunakan kombinasi **Alatsi** untuk judul utama agar terasa tegas dan modern, **Instrument Sans** untuk seluruh teks antarmuka, label formulir, dan interpretasi hasil agar nyaman dibaca pada layar desktop maupun smartphone, serta **Spline Sans Mono** untuk angka hasil perhitungan, rumus, dan data numerik agar sejajar rapi (`tabular-nums`).

```yaml
typography:
  display-lg:
    fontFamily: "Alatsi"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alatsi"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alatsi"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Alatsi"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-metric:
    fontFamily: "Spline Sans Mono"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  mono-data:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Tata letak menggunakan **Fluid Grid** pada perangkat mobile (`< 768px`, 1 kolom dengan padding tepi `16px`) dan **Fixed-Max-Width Grid** pada desktop (`max-width: 1200px`, grid 12 kolom dengan gutter `24px`). Pada halaman kalkulator desktop, panel input dan panel hasil/visualisasi berdampingan (rasio 5:7), sedangkan pada mobile tersusun vertikal secara berurutan (Input -> Hasil -> Grafik -> Interpretasi -> Panduan).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarki kedalaman mengandalkan **Tonal Layers** dan **Low-Contrast Outlines** (`1px solid` menggunakan `outline-variant`) tanpa bayangan berat agar tampilan tetap bersih, akademik, dan mudah dicetak ke PDF. Kartu utama menggunakan latar putih murni (`surface-container-lowest`) di atas kanvas `surface` (`#F8F9FF`), sedangkan kotak ringkasan metrik dan panel panduan menggunakan `surface-container-low` (`#EFF4FF`).

## Shapes

Sudut membulat diterapkan secara konsisten untuk memberikan kesan ramah bagi pelajar sekaligus tetap profesional. Kartu utama dan kontainer tabel menggunakan radius `16px`, tombol dan kolom input menggunakan radius `8px`, sedangkan lencana status dan chip menggunakan `9999px` (pill).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transisi bersifat cepat dan fungsional—hanya menganimasikan warna, opasitas, dan transformasi ringan saat hover/focus tombol atau saat hasil perhitungan muncul. Tidak ada animasi dekoratif yang berulang.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Nada Bahasa:** Jelas, ramah pelajar, informatif, dan langsung pada inti (Bahasa Indonesia baku namun mudah dicerna).
- **Kapitalisasi:** *Title Case* untuk nama halaman dan judul bagian utama; *Sentence case* untuk deskripsi, pesan validasi, dan interpretasi hasil.
- **Label Tombol:** Gunakan kata kerja aktif yang menjelaskan hasil aksi (`Hitung Statistika`, `Simpan ke Riwayat`, `Ekspor PDF`, `Reset Data`).
- **Format Angka:** Gunakan pembulatan 2–4 angka desimal yang konsisten pada hasil statistika, serta tampilkan keterangan interpretasi dalam bahasa sederhana di bawah setiap hasil.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
