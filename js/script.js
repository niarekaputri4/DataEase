/* =========================================================
   DataEase — Logika program (Vanilla JavaScript)
   Isi: utilitas, tema gelap/terang, navigasi mobile, kalkulator
   (deskriptif, frekuensi, korelasi), grafik SVG, riwayat (localStorage).
   Halaman dikenali dari atribut <body data-halaman="...">.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Konstanta & utilitas ---------- */
  var KUNCI_RIWAYAT = "dataease_riwayat";
  var KUNCI_TEMA = "dataease_tema";
  var MAKS_RIWAYAT = 50;
  var SVG_NS = "http://www.w3.org/2000/svg";

  var NAMA_JENIS = {
    deskriptif: "Statistika Deskriptif",
    frekuensi: "Distribusi Frekuensi",
    korelasi: "Korelasi Pearson"
  };
  var HALAMAN_JENIS = {
    deskriptif: "deskriptif.html",
    frekuensi: "frekuensi.html",
    korelasi: "korelasi.html"
  };

  function $(selektor, akar) {
    return (akar || document).querySelector(selektor);
  }

  function $$(selektor, akar) {
    return Array.prototype.slice.call((akar || document).querySelectorAll(selektor));
  }

  /** Membuat elemen HTML: buat("div", {class: "x", text: "..."}, [anak]) */
  function buat(tag, atribut, anak) {
    var el = document.createElement(tag);
    Object.keys(atribut || {}).forEach(function (k) {
      if (k === "text") el.textContent = atribut[k];
      else el.setAttribute(k, atribut[k]);
    });
    (anak || []).forEach(function (a) {
      el.appendChild(a);
    });
    return el;
  }

  function ikon(nama) {
    var s = buat("span", { class: "material-symbols-outlined", "aria-hidden": "true", text: nama });
    return s;
  }

  /** Membuat elemen SVG */
  function svgEl(tag, atribut, teks) {
    var el = document.createElementNS(SVG_NS, tag);
    Object.keys(atribut || {}).forEach(function (k) {
      el.setAttribute(k, atribut[k]);
    });
    if (teks !== undefined) el.textContent = teks;
    return el;
  }

  function kosongkan(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function fmt(angka, desimal) {
    var d = desimal === undefined ? 2 : desimal;
    var s = Number(angka).toFixed(d);
    if (/^-0(\.0+)?$/.test(s)) s = s.slice(1);
    return s;
  }

  function fmtBertanda(angka, desimal) {
    var s = fmt(angka, desimal);
    return (Number(s) > 0 ? "+" : "") + s;
  }

  /* ---------- Toast (pemberitahuan singkat) ---------- */
  var timerToast = null;
  function toast(pesan) {
    var el = $("#toast");
    if (!el) {
      el = buat("div", { id: "toast", class: "toast", role: "status", "aria-live": "polite" });
      document.body.appendChild(el);
    }
    el.textContent = pesan;
    el.classList.add("show");
    clearTimeout(timerToast);
    timerToast = setTimeout(function () {
      el.classList.remove("show");
    }, 2600);
  }

  /* ---------- Pesan error formulir ---------- */
  function tampilkanError(pesan) {
    var el = $("#pesan-error");
    if (!el) return;
    kosongkan(el);
    el.appendChild(ikon("error"));
    el.appendChild(buat("span", { text: pesan }));
    el.hidden = false;
  }

  function sembunyikanError() {
    var el = $("#pesan-error");
    if (el) el.hidden = true;
    $$(".is-invalid").forEach(function (i) {
      i.classList.remove("is-invalid");
      i.removeAttribute("aria-invalid");
    });
  }

  function tandaiSalah(el) {
    el.classList.add("is-invalid");
    el.setAttribute("aria-invalid", "true");
    el.focus();
  }

  /* ---------- localStorage: Riwayat ---------- */
  var Riwayat = {
    baca: function () {
      try {
        var data = JSON.parse(localStorage.getItem(KUNCI_RIWAYAT));
        return Array.isArray(data) ? data : [];
      } catch (e) {
        return [];
      }
    },
    tulis: function (daftar) {
      try {
        localStorage.setItem(KUNCI_RIWAYAT, JSON.stringify(daftar));
        return true;
      } catch (e) {
        return false;
      }
    },
    tambah: function (item) {
      var daftar = Riwayat.baca();
      item.id = "H" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      item.waktu = new Date().toISOString();
      daftar.unshift(item);
      return Riwayat.tulis(daftar.slice(0, MAKS_RIWAYAT));
    },
    hapus: function (id) {
      Riwayat.tulis(
        Riwayat.baca().filter(function (h) {
          return h.id !== id;
        })
      );
    },
    hapusSemua: function () {
      Riwayat.tulis([]);
    }
  };

  function formatWaktu(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "-";
    return d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  /* ---------- Tema gelap / terang ---------- */
  function terapkanTema(tema) {
    document.documentElement.setAttribute("data-tema", tema);
    var tombol = $("#tombol-tema");
    if (tombol) {
      tombol.setAttribute("aria-pressed", tema === "dark" ? "true" : "false");
      tombol.setAttribute("aria-label", tema === "dark" ? "Beralih ke tema terang" : "Beralih ke tema gelap");
      var i = $(".material-symbols-outlined", tombol);
      if (i) i.textContent = tema === "dark" ? "light_mode" : "dark_mode";
    }
  }

  function initTema() {
    var tersimpan = null;
    try {
      tersimpan = localStorage.getItem(KUNCI_TEMA);
    } catch (e) {
      tersimpan = null;
    }
    var awal =
      tersimpan ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    terapkanTema(awal);

    var tombol = $("#tombol-tema");
    if (!tombol) return;
    tombol.addEventListener("click", function () {
      var baru = document.documentElement.getAttribute("data-tema") === "dark" ? "light" : "dark";
      terapkanTema(baru);
      try {
        localStorage.setItem(KUNCI_TEMA, baru);
      } catch (e) {
        /* abaikan bila penyimpanan tidak tersedia */
      }
    });
  }

  /* ---------- Navigasi mobile ---------- */
  function initNavigasi() {
    var tombol = $("#tombol-nav");
    var nav = $("#navigasi-utama");
    if (!tombol || !nav) return;

    function tutup() {
      nav.classList.remove("open");
      tombol.setAttribute("aria-expanded", "false");
      var i = $(".material-symbols-outlined", tombol);
      if (i) i.textContent = "menu";
    }

    tombol.addEventListener("click", function () {
      var buka = !nav.classList.contains("open");
      nav.classList.toggle("open", buka);
      tombol.setAttribute("aria-expanded", buka ? "true" : "false");
      var i = $(".material-symbols-outlined", tombol);
      if (i) i.textContent = buka ? "close" : "menu";
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") tutup();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768) tutup();
    });
  }

  /* ---------- Parsing & statistik dasar ---------- */
  var POLA_ANGKA = /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

  /** Mengubah teks "1, 2\n3" menjadi larik angka; mengembalikan {angka, token} atau {error}. */
  function parseAngka(teks) {
    var token = teks.split(/[\s,;]+/).filter(Boolean);
    if (token.length === 0) {
      return { error: "Data tidak boleh kosong. Masukkan minimal satu angka." };
    }
    var salah = token.filter(function (t) {
      return !POLA_ANGKA.test(t);
    });
    if (salah.length > 0) {
      var contoh = salah
        .slice(0, 3)
        .map(function (s) {
          return '"' + s + '"';
        })
        .join(", ");
      return {
        error:
          "Ada nilai yang bukan angka: " +
          contoh +
          (salah.length > 3 ? ", ..." : "") +
          ". Gunakan titik (.) untuk desimal dan pisahkan angka dengan koma atau baris baru."
      };
    }
    if (token.length > 1000) {
      return { error: "Jumlah data terlalu banyak (maksimal 1000 angka)." };
    }
    return { angka: token.map(Number), token: token };
  }

  function jumlah(arr) {
    return arr.reduce(function (a, b) {
      return a + b;
    }, 0);
  }

  function urutkan(arr) {
    return arr.slice().sort(function (a, b) {
      return a - b;
    });
  }

  function median(terurut) {
    var n = terurut.length;
    var tengah = Math.floor(n / 2);
    return n % 2 === 1 ? terurut[tengah] : (terurut[tengah - 1] + terurut[tengah]) / 2;
  }

  function modus(data) {
    var hitung = {};
    var maks = 0;
    data.forEach(function (v) {
      hitung[v] = (hitung[v] || 0) + 1;
      if (hitung[v] > maks) maks = hitung[v];
    });
    if (maks < 2) return { nilai: [], frekuensi: 1 };
    var nilai = Object.keys(hitung)
      .filter(function (k) {
        return hitung[k] === maks;
      })
      .map(Number)
      .sort(function (a, b) {
        return a - b;
      });
    return { nilai: nilai, frekuensi: maks };
  }

  /* =========================================================
     KALKULATOR 1 — STATISTIKA DESKRIPTIF
     ========================================================= */
  function hitungDeskriptif(data, populasi) {
    var n = data.length;
    var terurut = urutkan(data);
    var rata = jumlah(data) / n;
    var pembagi = populasi ? n : n - 1;
    var jkd = jumlah(
      data.map(function (v) {
        return Math.pow(v - rata, 2);
      })
    );
    var varians = jkd / pembagi;
    return {
      n: n,
      populasi: populasi,
      terurut: terurut,
      jumlah: jumlah(data),
      mean: rata,
      median: median(terurut),
      modus: modus(data),
      min: terurut[0],
      max: terurut[n - 1],
      rentang: terurut[n - 1] - terurut[0],
      varians: varians,
      sd: Math.sqrt(varians)
    };
  }

  function teksModus(m) {
    if (m.nilai.length === 0) return "Tidak ada modus";
    return m.nilai.map(function (v) { return fmt(v, 2).replace(/\.00$/, ""); }).join(", ") + " (" + m.frekuensi + "x)";
  }

  function interpretasiDeskriptif(h) {
    var jenis = h.populasi ? "populasi" : "sampel";
    var teks =
      "Rata-rata nilai adalah " + fmt(h.mean) + " dengan nilai tengah (median) " + fmt(h.median) + ". ";
    var selisih = Math.abs(h.mean - h.median);
    var skala = h.rentang === 0 ? 1 : h.rentang;
    if (selisih / skala < 0.05) {
      teks += "Selisih keduanya kecil, sehingga sebaran data cukup simetris. ";
    } else if (h.mean > h.median) {
      teks += "Rata-rata lebih besar dari median, artinya ada beberapa nilai besar yang menarik rata-rata ke atas. ";
    } else {
      teks += "Rata-rata lebih kecil dari median, artinya ada beberapa nilai kecil yang menarik rata-rata ke bawah. ";
    }
    teks += "Standar deviasi " + jenis + " sebesar " + fmt(h.sd) + " ";
    if (h.mean !== 0) {
      var kv = (h.sd / Math.abs(h.mean)) * 100;
      var tingkat = kv < 10 ? "rendah" : kv < 30 ? "sedang" : "tinggi";
      teks += "(" + fmt(kv, 1) + "% dari rata-rata) menunjukkan tingkat variasi antar data tergolong " + tingkat + ".";
    } else {
      teks += "menunjukkan seberapa jauh data menyebar dari rata-rata.";
    }
    return teks;
  }

  function barisDeskriptif(h) {
    var s = h.populasi ? "Populasi" : "Sampel";
    return [
      ["Jumlah Data (n)", String(h.n)],
      ["Jumlah Seluruh Nilai", fmt(h.jumlah)],
      ["Mean (Rata-rata)", fmt(h.mean)],
      ["Median (Nilai Tengah)", fmt(h.median)],
      ["Modus (Nilai Terbanyak)", teksModus(h.modus)],
      ["Minimum / Maksimum", fmt(h.min, 2).replace(/\.00$/, "") + " / " + fmt(h.max, 2).replace(/\.00$/, "")],
      ["Rentang (Range)", fmt(h.rentang)],
      ["Varians " + s + (h.populasi ? " (σ²)" : " (s²)"), fmt(h.varians)],
      ["Standar Deviasi " + s + (h.populasi ? " (σ)" : " (s)"), fmt(h.sd)]
    ];
  }

  /** Diagram batang untuk data tunggal (data terurut). */
  function gambarBatang(svg, terurut, nilaiModus) {
    kosongkan(svg);
    var n = terurut.length;
    var kiri = 40, kanan = 540, atas = 16, tinggi = 124;
    var lo = Math.min(0, terurut[0]);
    var hi = Math.max(0, terurut[n - 1]);
    if (hi === lo) hi = lo + 1;
    function y(v) {
      return atas + ((hi - v) / (hi - lo)) * tinggi;
    }
    var dasar = y(0);
    svg.appendChild(svgEl("line", { x1: kiri, y1: dasar, x2: kanan, y2: dasar, class: "c-axis" }));

    var slot = (kanan - kiri) / n;
    var lebar = Math.min(32, slot * 0.7);
    terurut.forEach(function (v, i) {
      var x = kiri + slot * i + (slot - lebar) / 2;
      var y1 = y(Math.max(v, 0));
      var y2 = y(Math.min(v, 0));
      var tinggiBatang = Math.max(y2 - y1, 1);
      var sorot = nilaiModus.indexOf(v) !== -1;
      var rect = svgEl("rect", {
        x: x.toFixed(1),
        y: y1.toFixed(1),
        width: lebar.toFixed(1),
        height: tinggiBatang.toFixed(1),
        rx: Math.min(4, lebar / 2),
        class: sorot ? "c-bar-hi" : "c-bar"
      });
      rect.appendChild(svgEl("title", {}, "Data ke-" + (i + 1) + ": " + v));
      svg.appendChild(rect);
      if (n <= 20) {
        svg.appendChild(
          svgEl(
            "text",
            {
              x: (x + lebar / 2).toFixed(1),
              y: 158,
              "text-anchor": "middle",
              class: "c-text" + (sorot ? " c-text-hi" : "")
            },
            String(v)
          )
        );
      }
    });
  }

  function initDeskriptif() {
    var form = $("#form-kalkulator");
    var input = $("#input-data");
    var hasil = $("#hasil");
    var kosong = $("#hasil-kosong");
    var btnSimpan = $("#btn-simpan");
    var terakhir = null;

    function aturSimpan(aktif) {
      btnSimpan.disabled = !aktif;
      btnSimpan.lastElementChild.textContent = aktif ? "Simpan ke Riwayat" : "Tersimpan";
    }

    function tampilkan(h, teksInput) {
      var tbody = $("#tabel-hasil");
      kosongkan(tbody);
      var baris = barisDeskriptif(h);
      baris.forEach(function (b) {
        tbody.appendChild(
          buat("tr", {}, [buat("td", { text: b[0] }), buat("td", { class: "num", text: b[1] })])
        );
      });
      $("#m-mean").textContent = fmt(h.mean);
      $("#m-median").textContent = fmt(h.median);
      $("#m-sd").textContent = fmt(h.sd);
      $("#label-sd").textContent = h.populasi ? "Std. Deviasi (σ)" : "Std. Deviasi (s)";
      $("#judul-tabel").textContent = "Tabel Hasil Perhitungan (n = " + h.n + ")";
      gambarBatang($("#grafik"), h.terurut, h.modus.nilai);
      var interpretasi = interpretasiDeskriptif(h);
      $("#interpretasi").textContent = interpretasi;

      terakhir = {
        jenis: "deskriptif",
        ringkasan:
          "n = " + h.n + " • Mean: " + fmt(h.mean) + " • Median: " + fmt(h.median) +
          " • Std. Deviasi: " + fmt(h.sd) + (h.populasi ? " (Populasi)" : " (Sampel)"),
        input: teksInput,
        rows: baris,
        interpretasi: interpretasi
      };
      aturSimpan(true);
      kosong.hidden = true;
      hasil.hidden = false;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      sembunyikanError();
      var teks = input.value.trim();
      var parsed = parseAngka(teks);
      if (parsed.error) {
        tampilkanError(parsed.error);
        tandaiSalah(input);
        return;
      }
      var populasi = $('input[name="mode"]:checked').value === "populasi";
      if (!populasi && parsed.angka.length < 2) {
        tampilkanError("Mode Sampel (n - 1) membutuhkan minimal 2 angka. Tambahkan data atau pilih mode Populasi.");
        tandaiSalah(input);
        return;
      }
      tampilkan(hitungDeskriptif(parsed.angka, populasi), teks.replace(/\s*\n\s*/g, ", "));
    });

    $("#btn-reset").addEventListener("click", function () {
      form.reset();
      sembunyikanError();
      hasil.hidden = true;
      kosong.hidden = false;
      terakhir = null;
    });

    $("#btn-contoh").addEventListener("click", function () {
      input.value = "72, 78, 80, 82, 85, 85, 88, 90, 92, 95";
      sembunyikanError();
      input.focus();
    });

    btnSimpan.addEventListener("click", function () {
      if (!terakhir) return;
      if (Riwayat.tambah(JSON.parse(JSON.stringify(terakhir)))) {
        aturSimpan(false);
        toast("Hasil disimpan ke Riwayat.");
      } else {
        toast("Gagal menyimpan: penyimpanan browser tidak tersedia.");
      }
    });

    $("#btn-ekspor").addEventListener("click", function () {
      window.print();
    });
  }

  /* =========================================================
     KALKULATOR 2 — DISTRIBUSI FREKUENSI
     ========================================================= */
  function jumlahDesimal(token) {
    var maks = 0;
    token.forEach(function (t) {
      var bagian = t.split(".");
      if (bagian[1]) maks = Math.max(maks, bagian[1].length);
    });
    return Math.min(maks, 4);
  }

  function hitungFrekuensi(data, token, otomatis, kManual) {
    var n = data.length;
    var d = jumlahDesimal(token);
    var skala = Math.pow(10, d);
    var bulat = data.map(function (v) {
      return Math.round(v * skala);
    });
    var terurut = urutkan(bulat);
    var minB = terurut[0];
    var maxB = terurut[n - 1];
    var rentang = maxB - minB;
    var k = otomatis ? Math.max(2, Math.round(1 + 3.322 * Math.log10(n))) : kManual;
    // Panjang interval dibulatkan ke atas agar seluruh data tercakup & kelas tidak tumpang tindih
    var interval = Math.ceil((rentang + 1) / k);

    var kelas = [];
    var kumulatif = 0;
    for (var j = 0; j < k; j++) {
      var bawah = minB + j * interval;
      var atas = bawah + interval - 1;
      var f = bulat.filter(function (v) {
        return v >= bawah && v <= atas;
      }).length;
      kumulatif += f;
      kelas.push({
        label: fmt(bawah / skala, d) + " – " + fmt(atas / skala, d),
        bawahLabel: fmt(bawah / skala, d),
        f: f,
        fk: kumulatif
      });
    }
    return {
      n: n,
      desimal: d,
      min: minB / skala,
      max: maxB / skala,
      rentang: rentang / skala,
      k: k,
      otomatis: otomatis,
      interval: interval / skala,
      kelas: kelas
    };
  }

  function interpretasiFrekuensi(h) {
    var fMaks = Math.max.apply(
      null,
      h.kelas.map(function (c) {
        return c.f;
      })
    );
    var tertinggi = h.kelas.filter(function (c) {
      return c.f === fMaks;
    });
    var persen = (fMaks / h.n) * 100;
    var d = h.desimal;
    var teks =
      "Dari " + h.n + " data dengan rentang " + fmt(h.rentang, d) + ", " +
      (h.otomatis ? "aturan Sturges" : "pengaturan manual") + " membagi data menjadi " + h.k +
      " kelas berinterval " + fmt(h.interval, d) + ". ";
    if (tertinggi.length === 1) {
      teks +=
        "Frekuensi tertinggi berada pada kelas " + tertinggi[0].label + " sebanyak " + fMaks +
        " data (" + fmt(persen, 1) + "%), sehingga sebagian besar nilai terkonsentrasi di kelas tersebut.";
    } else {
      teks +=
        "Frekuensi tertinggi (" + fMaks + " data atau " + fmt(persen, 1) + "% per kelas) dimiliki oleh " +
        tertinggi.length + " kelas, yaitu " +
        tertinggi.map(function (c) { return c.label; }).join("; ") + ".";
    }
    return teks;
  }

  function gambarHistogram(svg, kelas) {
    kosongkan(svg);
    var k = kelas.length;
    var kiri = 40, kanan = 540, dasar = 140, tinggi = 108;
    var fMaks = Math.max.apply(
      null,
      kelas.map(function (c) {
        return c.f;
      })
    );
    if (fMaks === 0) fMaks = 1;
    svg.appendChild(svgEl("line", { x1: kiri, y1: dasar, x2: kanan, y2: dasar, class: "c-axis" }));
    svg.appendChild(svgEl("line", { x1: kiri, y1: dasar - tinggi - 8, x2: kiri, y2: dasar, class: "c-axis" }));

    var lebar = (kanan - kiri) / k;
    kelas.forEach(function (c, i) {
      var h = (c.f / fMaks) * tinggi;
      var x = kiri + lebar * i;
      var rect = svgEl("rect", {
        x: x.toFixed(1),
        y: (dasar - h).toFixed(1),
        width: lebar.toFixed(1),
        height: Math.max(h, 0).toFixed(1),
        class: "c-hist"
      });
      rect.appendChild(svgEl("title", {}, "Kelas " + c.label + ": f = " + c.f));
      svg.appendChild(rect);
      svg.appendChild(
        svgEl(
          "text",
          { x: (x + lebar / 2).toFixed(1), y: (dasar - h - 6).toFixed(1), "text-anchor": "middle", class: "c-text c-text-hi" },
          String(c.f)
        )
      );
      var labelX = k <= 8 ? c.label : c.bawahLabel;
      if (k <= 14 || i % 2 === 0) {
        svg.appendChild(
          svgEl(
            "text",
            { x: (x + lebar / 2).toFixed(1), y: 160, "text-anchor": "middle", class: "c-text c-text-sm" },
            labelX
          )
        );
      }
    });
  }

  function initFrekuensi() {
    var form = $("#form-kalkulator");
    var input = $("#input-data");
    var inputK = $("#input-kelas");
    var hasil = $("#hasil");
    var kosong = $("#hasil-kosong");
    var btnSimpan = $("#btn-simpan");
    var terakhir = null;

    function aturSimpan(aktif) {
      btnSimpan.disabled = !aktif;
      btnSimpan.lastElementChild.textContent = aktif ? "Simpan ke Riwayat" : "Tersimpan";
    }

    function aturModeKelas() {
      var manual = $('input[name="mode-kelas"]:checked').value === "manual";
      inputK.disabled = !manual;
    }
    $$('input[name="mode-kelas"]').forEach(function (r) {
      r.addEventListener("change", aturModeKelas);
    });
    aturModeKelas();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      sembunyikanError();
      var teks = input.value.trim();
      var parsed = parseAngka(teks);
      if (parsed.error) {
        tampilkanError(parsed.error);
        tandaiSalah(input);
        return;
      }
      if (parsed.angka.length < 2) {
        tampilkanError("Distribusi frekuensi membutuhkan minimal 2 angka.");
        tandaiSalah(input);
        return;
      }
      var min = Math.min.apply(null, parsed.angka);
      var max = Math.max.apply(null, parsed.angka);
      if (min === max) {
        tampilkanError("Semua data bernilai sama, sehingga tidak dapat dikelompokkan ke dalam beberapa kelas.");
        tandaiSalah(input);
        return;
      }
      var otomatis = $('input[name="mode-kelas"]:checked').value === "otomatis";
      var kManual = 0;
      if (!otomatis) {
        var teksK = inputK.value.trim();
        kManual = Number(teksK);
        if (teksK === "" || !isFinite(kManual) || Math.floor(kManual) !== kManual || kManual < 2 || kManual > 20) {
          tampilkanError("Jumlah kelas manual harus berupa bilangan bulat antara 2 dan 20.");
          tandaiSalah(inputK);
          return;
        }
      }

      var h = hitungFrekuensi(parsed.angka, parsed.token, otomatis, kManual);
      var d = h.desimal;
      $("#m-n").textContent = String(h.n);
      $("#m-min").textContent = fmt(h.min, d);
      $("#m-max").textContent = fmt(h.max, d);
      $("#m-rentang").textContent = fmt(h.rentang, d);
      $("#m-interval").textContent = fmt(h.interval, d);
      $("#judul-tabel").textContent =
        "Tabel Distribusi Frekuensi (" + h.k + " Kelas" + (h.otomatis ? ", Sturges" : ", Manual") + ")";

      var tbody = $("#tabel-hasil");
      kosongkan(tbody);
      h.kelas.forEach(function (c, i) {
        tbody.appendChild(
          buat("tr", {}, [
            buat("td", { class: "num", text: String(i + 1) }),
            buat("td", { class: "num", text: c.label }),
            buat("td", { class: "num", text: String(c.f) }),
            buat("td", { class: "num", text: String(c.fk) })
          ])
        );
      });
      gambarHistogram($("#grafik"), h.kelas);
      var interpretasi = interpretasiFrekuensi(h);
      $("#interpretasi").textContent = interpretasi;

      var rows = [
        ["Jumlah Data (n)", String(h.n)],
        ["Minimum / Maksimum", fmt(h.min, d) + " / " + fmt(h.max, d)],
        ["Rentang", fmt(h.rentang, d)],
        ["Jumlah Kelas (k)", h.k + (h.otomatis ? " (Sturges)" : " (Manual)")],
        ["Panjang Interval (i)", fmt(h.interval, d)]
      ];
      h.kelas.forEach(function (c, i) {
        rows.push(["Kelas " + (i + 1) + ": " + c.label, "f = " + c.f + " • fk = " + c.fk]);
      });
      terakhir = {
        jenis: "frekuensi",
        ringkasan:
          "n = " + h.n + " • " + h.k + " Kelas (" + (h.otomatis ? "Sturges" : "Manual") + ") • Rentang: " +
          fmt(h.rentang, d) + " • Panjang Interval: " + fmt(h.interval, d),
        input: teks.replace(/\s*\n\s*/g, ", "),
        rows: rows,
        interpretasi: interpretasi
      };
      aturSimpan(true);
      kosong.hidden = true;
      hasil.hidden = false;
    });

    $("#btn-reset").addEventListener("click", function () {
      form.reset();
      aturModeKelas();
      sembunyikanError();
      hasil.hidden = true;
      kosong.hidden = false;
      terakhir = null;
    });

    $("#btn-contoh").addEventListener("click", function () {
      input.value = "52, 55, 58, 60, 62, 65, 67, 68, 70, 72, 74, 75, 77, 79, 81, 83, 85, 88, 90, 94";
      sembunyikanError();
      input.focus();
    });

    btnSimpan.addEventListener("click", function () {
      if (!terakhir) return;
      if (Riwayat.tambah(JSON.parse(JSON.stringify(terakhir)))) {
        aturSimpan(false);
        toast("Hasil disimpan ke Riwayat.");
      } else {
        toast("Gagal menyimpan: penyimpanan browser tidak tersedia.");
      }
    });

    $("#btn-ekspor").addEventListener("click", function () {
      window.print();
    });
  }

  /* =========================================================
     KALKULATOR 3 — KORELASI PEARSON
     ========================================================= */
  function hitungKorelasi(x, y) {
    var n = x.length;
    var mx = jumlah(x) / n;
    var my = jumlah(y) / n;
    var sxx = 0, syy = 0, sxy = 0;
    for (var i = 0; i < n; i++) {
      sxx += Math.pow(x[i] - mx, 2);
      syy += Math.pow(y[i] - my, 2);
      sxy += (x[i] - mx) * (y[i] - my);
    }
    var r = sxx === 0 || syy === 0 ? NaN : sxy / Math.sqrt(sxx * syy);
    if (r > 1) r = 1;
    if (r < -1) r = -1;
    return { n: n, mx: mx, my: my, sxx: sxx, syy: syy, sxy: sxy, r: r, b: sxy / sxx, a: my - (sxy / sxx) * mx };
  }

  function arahKorelasi(r) {
    if (Math.abs(r) < 0.1) return "Tidak Ada Hubungan Linear";
    return r > 0 ? "Positif (Searah)" : "Negatif (Berlawanan)";
  }

  function kekuatanKorelasi(r) {
    var a = Math.abs(r);
    if (a < 0.1) return "Hampir Tidak Ada";
    if (a < 0.2) return "Sangat Lemah";
    if (a < 0.4) return "Lemah";
    if (a < 0.6) return "Sedang";
    if (a < 0.8) return "Kuat";
    return "Sangat Kuat";
  }

  function interpretasiKorelasi(h) {
    var kekuatan = kekuatanKorelasi(h.r).toLowerCase();
    var teks;
    if (Math.abs(h.r) < 0.1) {
      teks =
        "Nilai r = " + fmtBertanda(h.r, 3) +
        " menunjukkan hampir tidak ada hubungan linear antara X dan Y: perubahan X tidak diikuti pola perubahan Y yang searah maupun berlawanan.";
    } else if (h.r > 0) {
      teks =
        "Nilai r = " + fmtBertanda(h.r, 3) + " menunjukkan hubungan linear positif yang " + kekuatan +
        ": semakin tinggi nilai X, nilai Y cenderung ikut meningkat.";
    } else {
      teks =
        "Nilai r = " + fmtBertanda(h.r, 3) + " menunjukkan hubungan linear negatif yang " + kekuatan +
        ": semakin tinggi nilai X, nilai Y cenderung menurun.";
    }
    return teks;
  }

  function gambarScatter(svg, x, y, a, b) {
    kosongkan(svg);
    var kiri = 56, kanan = 540, atas = 16, bawah = 176;
    var minX = Math.min.apply(null, x), maxX = Math.max.apply(null, x);
    var minY = Math.min.apply(null, y), maxY = Math.max.apply(null, y);
    var padX = (maxX - minX) * 0.08 || 1;
    var padY = (maxY - minY) * 0.08 || 1;
    minX -= padX; maxX += padX; minY -= padY; maxY += padY;
    function px(v) { return kiri + ((v - minX) / (maxX - minX)) * (kanan - kiri); }
    function py(v) { return bawah - ((v - minY) / (maxY - minY)) * (bawah - atas); }

    // Garis bantu & sumbu
    [0, 0.5, 1].forEach(function (t) {
      var yy = bawah - t * (bawah - atas);
      svg.appendChild(svgEl("line", { x1: kiri, y1: yy, x2: kanan, y2: yy, class: t === 0 ? "c-axis" : "c-grid" }));
      svg.appendChild(
        svgEl("text", { x: kiri - 6, y: yy + 4, "text-anchor": "end", class: "c-text" }, fmt(minY + t * (maxY - minY), 1))
      );
      var xx = kiri + t * (kanan - kiri);
      svg.appendChild(
        svgEl("text", { x: xx, y: bawah + 16, "text-anchor": "middle", class: "c-text" }, fmt(minX + t * (maxX - minX), 1))
      );
    });
    svg.appendChild(svgEl("line", { x1: kiri, y1: atas, x2: kiri, y2: bawah, class: "c-axis" }));
    svg.appendChild(svgEl("text", { x: kanan, y: bawah + 30, "text-anchor": "end", class: "c-text" }, "X"));
    svg.appendChild(svgEl("text", { x: kiri + 8, y: atas + 10, class: "c-text" }, "Y"));

    // Garis tren linear (regresi)
    if (isFinite(a) && isFinite(b)) {
      svg.appendChild(
        svgEl("line", {
          x1: px(minX).toFixed(1), y1: py(a + b * minX).toFixed(1),
          x2: px(maxX).toFixed(1), y2: py(a + b * maxX).toFixed(1),
          class: "c-trend"
        })
      );
    }

    // Titik data
    x.forEach(function (xv, i) {
      var c = svgEl("circle", { cx: px(xv).toFixed(1), cy: py(y[i]).toFixed(1), r: 5, class: "c-dot" });
      c.appendChild(svgEl("title", {}, "(" + xv + ", " + y[i] + ")"));
      svg.appendChild(c);
    });
  }

  function initKorelasi() {
    var form = $("#form-kalkulator");
    var tbody = $("#baris-data");
    var hasil = $("#hasil");
    var kosong = $("#hasil-kosong");
    var btnSimpan = $("#btn-simpan");
    var terakhir = null;
    var MIN_BARIS = 2;
    var MAKS_BARIS = 100;

    function aturSimpan(aktif) {
      btnSimpan.disabled = !aktif;
      btnSimpan.lastElementChild.textContent = aktif ? "Simpan ke Riwayat" : "Tersimpan";
    }

    function nomori() {
      $$("tr", tbody).forEach(function (tr, i) {
        tr.cells[0].textContent = String(i + 1);
        $$("input", tr)[0].setAttribute("aria-label", "Nilai X baris " + (i + 1));
        $$("input", tr)[1].setAttribute("aria-label", "Nilai Y baris " + (i + 1));
        tr.querySelector("button").setAttribute("aria-label", "Hapus baris " + (i + 1));
      });
    }

    function tambahBaris(x, y) {
      var inX = buat("input", { type: "number", step: "any", class: "input", inputmode: "decimal" });
      var inY = buat("input", { type: "number", step: "any", class: "input", inputmode: "decimal" });
      if (x !== undefined) inX.value = x;
      if (y !== undefined) inY.value = y;
      var hapus = buat("button", { type: "button", class: "btn btn-outline btn-icon" }, [ikon("delete")]);
      hapus.addEventListener("click", function () {
        if ($$("tr", tbody).length <= MIN_BARIS) {
          tampilkanError("Minimal harus tersisa " + MIN_BARIS + " baris data.");
          return;
        }
        sembunyikanError();
        hapus.closest("tr").remove();
        nomori();
      });
      var tr = buat("tr", {}, [
        buat("td", { class: "num" }),
        buat("td", {}, [inX]),
        buat("td", {}, [inY]),
        buat("td", {}, [hapus])
      ]);
      tbody.appendChild(tr);
      nomori();
      return tr;
    }

    function isiBaris(pasangan) {
      kosongkan(tbody);
      pasangan.forEach(function (p) {
        tambahBaris(p[0], p[1]);
      });
    }

    isiBaris([[], [], []]);

    $("#btn-tambah").addEventListener("click", function () {
      if ($$("tr", tbody).length >= MAKS_BARIS) {
        tampilkanError("Jumlah baris maksimal " + MAKS_BARIS + " pasangan.");
        return;
      }
      sembunyikanError();
      var tr = tambahBaris();
      $$("input", tr)[0].focus();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      sembunyikanError();
      var xs = [], ys = [];
      var baris = $$("tr", tbody);
      for (var i = 0; i < baris.length; i++) {
        var inputs = $$("input", baris[i]);
        var ix = inputs[0], iy = inputs[1];
        if (ix.validity.badInput || iy.validity.badInput) {
          var salah = ix.validity.badInput ? ix : iy;
          tampilkanError("Baris " + (i + 1) + ": nilai harus berupa angka.");
          tandaiSalah(salah);
          return;
        }
        var sx = ix.value.trim(), sy = iy.value.trim();
        if (sx === "" && sy === "") continue; // baris kosong diabaikan
        if (sx === "" || sy === "") {
          tampilkanError("Baris " + (i + 1) + ": nilai X dan Y harus sama-sama terisi (jumlah observasi X dan Y harus sama).");
          tandaiSalah(sx === "" ? ix : iy);
          return;
        }
        xs.push(Number(sx));
        ys.push(Number(sy));
      }
      if (xs.length < 2) {
        tampilkanError("Korelasi membutuhkan minimal 2 pasangan data yang terisi lengkap.");
        var kosongPertama = $$("input", tbody).filter(function (el) { return el.value.trim() === ""; })[0];
        if (kosongPertama) tandaiSalah(kosongPertama);
        return;
      }
      var h = hitungKorelasi(xs, ys);
      if (h.sxx === 0) {
        tampilkanError("Seluruh nilai X sama (tidak bervariasi), sehingga korelasi tidak dapat dihitung. Ubah minimal satu nilai X.");
        return;
      }
      if (h.syy === 0) {
        tampilkanError("Seluruh nilai Y sama (tidak bervariasi), sehingga korelasi tidak dapat dihitung. Ubah minimal satu nilai Y.");
        return;
      }

      $("#m-r").textContent = fmtBertanda(h.r, 3);
      $("#m-arah").textContent = arahKorelasi(h.r);
      $("#m-kekuatan").textContent = kekuatanKorelasi(h.r);
      $("#judul-ringkasan").textContent = "Ringkasan Pasangan (n = " + h.n + ")";
      gambarScatter($("#grafik"), xs, ys, h.a, h.b);
      var interpretasi = interpretasiKorelasi(h);
      $("#interpretasi").textContent = interpretasi;

      terakhir = {
        jenis: "korelasi",
        ringkasan:
          "n = " + h.n + " Pasangan • r = " + fmtBertanda(h.r, 3) + " • " + arahKorelasi(h.r).split(" (")[0] + " " + kekuatanKorelasi(h.r),
        input: "X: [" + xs.join(", ") + "] • Y: [" + ys.join(", ") + "]",
        rows: [
          ["Jumlah Pasangan (n)", String(h.n)],
          ["Koefisien Pearson (r)", fmtBertanda(h.r, 3)],
          ["Arah Hubungan", arahKorelasi(h.r)],
          ["Kekuatan Hubungan", kekuatanKorelasi(h.r)],
          ["Rata-rata X / Y", fmt(h.mx) + " / " + fmt(h.my)],
          ["Persamaan Garis Tren", "Y = " + fmt(h.a, 3) + " " + (h.b < 0 ? "-" : "+") + " " + fmt(Math.abs(h.b), 3) + "X"]
        ],
        interpretasi:
          interpretasi + " Catatan: korelasi yang kuat tidak selalu menunjukkan hubungan sebab-akibat."
      };
      aturSimpan(true);
      kosong.hidden = true;
      hasil.hidden = false;
    });

    $("#btn-reset").addEventListener("click", function () {
      isiBaris([[], [], []]);
      sembunyikanError();
      hasil.hidden = true;
      kosong.hidden = false;
      terakhir = null;
    });

    $("#btn-contoh").addEventListener("click", function () {
      sembunyikanError();
      isiBaris([[2, 65], [3, 70], [4, 75], [5, 82], [6, 88], [7, 92]]);
    });

    btnSimpan.addEventListener("click", function () {
      if (!terakhir) return;
      if (Riwayat.tambah(JSON.parse(JSON.stringify(terakhir)))) {
        aturSimpan(false);
        toast("Hasil disimpan ke Riwayat.");
      } else {
        toast("Gagal menyimpan: penyimpanan browser tidak tersedia.");
      }
    });

    $("#btn-ekspor").addEventListener("click", function () {
      window.print();
    });
  }

  /* =========================================================
     HALAMAN RIWAYAT
     ========================================================= */
  function initRiwayat() {
    var daftarEl = $("#daftar-riwayat");
    var kosong = $("#riwayat-kosong");
    var btnHapusSemua = $("#btn-hapus-semua");
    var area = $("#detail-area");

    function tampilkanDetail(item) {
      kosongkan(area);
      var tbody = buat("tbody");
      (item.rows || []).forEach(function (b) {
        tbody.appendChild(buat("tr", {}, [buat("td", { text: b[0] }), buat("td", { class: "num", text: b[1] })]));
      });
      var tabel = buat("table", {}, [
        buat("thead", {}, [buat("tr", {}, [buat("th", { scope: "col", text: "Ukuran" }), buat("th", { scope: "col", class: "num", text: "Hasil" })])]),
        tbody
      ]);
      var tombolTutup = buat("button", { type: "button", class: "btn btn-outline btn-sm no-print" }, [ikon("close"), buat("span", { text: "Tutup Detail" })]);
      tombolTutup.addEventListener("click", function () {
        area.hidden = true;
      });
      var tombolCetak = buat("button", { type: "button", class: "btn btn-primary btn-sm no-print" }, [ikon("picture_as_pdf"), buat("span", { text: "Ekspor PDF" })]);
      tombolCetak.addEventListener("click", function () {
        cetakDetail(item);
      });

      var kartu = buat("section", { class: "card detail", "aria-label": "Detail perhitungan" }, [
        buat("div", { class: "result-head" }, [
          buat("div", {}, [
            buat("span", { class: "badge", text: NAMA_JENIS[item.jenis] || item.jenis }),
            buat("h2", { text: "Detail Perhitungan" }),
            buat("p", { class: "note", text: formatWaktu(item.waktu) })
          ]),
          buat("div", { class: "btn-row" }, [tombolCetak, tombolTutup])
        ]),
        buat("div", {}, [buat("h3", { text: "Data Masukan" }), buat("p", { class: "detail-input", text: item.input })]),
        buat("div", { class: "table-scroll" }, [tabel]),
        buat("div", { class: "card interpretation" }, [buat("h3", { text: "Interpretasi Hasil" }), buat("p", { text: item.interpretasi })])
      ]);
      area.appendChild(kartu);
      area.hidden = false;
      area.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function cetakDetail(item) {
      tampilkanDetail(item);
      document.body.classList.add("cetak-detail");
      var selesai = function () {
        document.body.classList.remove("cetak-detail");
        window.removeEventListener("afterprint", selesai);
      };
      window.addEventListener("afterprint", selesai);
      window.print();
    }

    function render() {
      var data = Riwayat.baca();
      kosongkan(daftarEl);
      kosong.hidden = data.length > 0;
      btnHapusSemua.hidden = data.length === 0;
      data.forEach(function (item) {
        var btnDetail = buat("button", { type: "button", class: "btn btn-outline btn-sm" }, [ikon("visibility"), buat("span", { text: "Lihat Detail" })]);
        var btnPdf = buat("button", { type: "button", class: "btn btn-outline btn-sm" }, [ikon("picture_as_pdf"), buat("span", { text: "Ekspor PDF" })]);
        var btnHapus = buat("button", { type: "button", class: "btn btn-danger btn-sm", "aria-label": "Hapus riwayat ini" }, [ikon("delete")]);
        btnDetail.addEventListener("click", function () { tampilkanDetail(item); });
        btnPdf.addEventListener("click", function () { cetakDetail(item); });
        btnHapus.addEventListener("click", function () {
          Riwayat.hapus(item.id);
          area.hidden = true;
          render();
          toast("Riwayat dihapus.");
        });

        var artikel = buat("article", { class: "card history-item" }, [
          buat("div", { class: "history-body" }, [
            buat("div", { class: "history-meta" }, [
              buat("span", { class: "badge", text: NAMA_JENIS[item.jenis] || item.jenis }),
              buat("time", { datetime: item.waktu, text: formatWaktu(item.waktu) })
            ]),
            buat("h2", { text: item.ringkasan }),
            buat("p", { text: "Input: " + item.input })
          ]),
          buat("div", { class: "history-actions" }, [btnDetail, btnPdf, btnHapus])
        ]);
        daftarEl.appendChild(artikel);
      });
    }

    btnHapusSemua.addEventListener("click", function () {
      if (window.confirm("Hapus seluruh riwayat perhitungan? Tindakan ini tidak dapat dibatalkan.")) {
        Riwayat.hapusSemua();
        area.hidden = true;
        render();
        toast("Seluruh riwayat dihapus.");
      }
    });

    render();
  }

  /* ---------- Inisialisasi per halaman ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTema();
    initNavigasi();
    var halaman = document.body.getAttribute("data-halaman");
    if (halaman === "deskriptif") initDeskriptif();
    else if (halaman === "frekuensi") initFrekuensi();
    else if (halaman === "korelasi") initKorelasi();
    else if (halaman === "riwayat") initRiwayat();
  });

  /* Diekspos untuk pengujian (tidak dipakai oleh antarmuka) */
  window.DataEase = {
    parseAngka: parseAngka,
    hitungDeskriptif: hitungDeskriptif,
    hitungFrekuensi: hitungFrekuensi,
    hitungKorelasi: hitungKorelasi,
    Riwayat: Riwayat
  };
})();
