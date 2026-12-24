# design.md

Spesifikasi gabungan dari defanolabs.com dan estontinc.com. Pakai file ini sebagai satu-satunya acuan.

**Aturan untuk AI atau developer**
- Ikuti nilai di bawah apa adanya. Jangan menambah warna, font, bayangan, atau animasi lain.
- Mode terang memakai bayangan tanpa garis. Mode gelap memakai garis tanpa bayangan. Jangan dicampur.
- Tanda ❓ berarti nilainya tidak diketahui. Tanyakan dulu, jangan menebak.
- Buat logo, gambar, dan teks sendiri. Jangan menyalin aset kedua situs sumber.

---

## 1. Warna

| Token | Terang | Gelap | Dipakai untuk |
|---|---|---|---|
| `bg` | `#E9EEF6` | `#0B0C0F` | Latar halaman |
| `card` | `#E9EEF6` | `#131518` | Kartu |
| `surface-alt` | `#E1E8F2` | `#1B1D21` | Latar gambar, kotak ikon |
| `heading` | `#0B2A6B` | `#ECEEF3` | Judul |
| `text` | `#1F2937` | `#ECEEF3` | Teks isi |
| `text-muted` | `#586174` | `#95989F` | Lead, keterangan |
| `brand` | `#2D6BFF` | `#4190FF` | Frasa aksen H1, ikon, tombol unggulan |
| `on-brand` | `#FFFFFF` | `#0B0C0F` | Teks di atas brand |
| `link` | `#1F58E6` | `#4190FF` | Link, eyebrow, hover |
| `primary` | `#0B2A6B` | `#ECEEF3` | Tombol utama, paket unggulan |
| `on-primary` | `#FFFFFF` | `#0B0C0F` | Teks di atas primary |
| `border` | transparan | `#24262A` | Garis kartu |
| `whatsapp` | `#03A14A` | `#37BB62` | Tombol WhatsApp |
| `on-whatsapp` | `#0B0C0F` | `#0B0C0F` | Teks tombol WhatsApp |
| `panel` | `#06173F` | `#131518` | Panel proses dan CTA |
| `destructive` | `#D40924` | `#DE3B3D` | Badge promo, error |

`brand` mode terang hanya untuk teks besar atau latar tombol. Untuk teks kecil pakai `link`.

---

## 2. Tipografi

- Utama: **Plus Jakarta Sans** (400, 500, 600)
- Aksen: **Instrument Serif Italic 400**, untuk satu frasa di H1 dan H2. Ukurannya 1,06em, letter-spacing -0,01em. Warna `brand` di H1, mengikuti judul di H2.

| Elemen | Desktop | Mobile | Berat | Letter-spacing |
|---|---|---|---|---|
| H1 | 68 / 71,4 px | 41,6 / 43,68 px | 600 | -0,025em |
| H2 | 44 / 48,4 px | 30 / 36 px | 600 | -0,025em |
| Harga, angka statistik | 36 / 40 px | ❓ | 600 | -0,025em |
| H3 portfolio | 24 / 32 px | ❓ | 600 | -0,025em |
| H3 proses | 20 / 28 px | ❓ | 600 | -0,025em |
| H3 kartu | 18 / 24,75 px | 18 / 24,75 px | 600 | -0,025em |
| Lead | 18 / 29,25 px | ❓ | 400 | normal |
| Tombol | 15 / 22,5 px | ❓ | 500 | normal |
| Teks kartu | 14 / 22,75 px | ❓ | 400 | normal |
| Navigasi | 14 / 20 px | Menu hamburger | 400 | normal |
| Eyebrow | 14 / 20 px | ❓ | 600 | normal |
| Badge | 11 / 16,5 px | ❓ | 500 | normal |

---

## 3. Spasi dan radius

Unit dasar 4 px.

| Hal | Desktop | Mobile |
|---|---|---|
| Lebar kontainer | 1280 px | Penuh |
| Padding samping | 40 px | 16 px |
| Padding vertikal section | 112 px | 80 px |
| Kepala section ke grid | 48 px | ❓ |
| Gap grid kartu | 28 px | ❓ |
| Padding kartu | 32 px | 20 px |
| Padding panel besar | 112 × 80 px | ❓ |

Breakpoint: 640, 768, 1024, 1280 px. ❓ Tata letak tablet belum ditentukan.

| Radius | Nilai | Dipakai untuk |
|---|---|---|
| `sm` | 12 px | Item menu |
| `md` | 16 px | Thumbnail, kotak ikon |
| `lg` | 20 px | Gambar portfolio, langkah proses, kartu teknologi |
| `xl` | 24 px | Kartu utama |
| `2xl` | 40 px | Bingkai hero, panel proses, panel CTA |
| `full` | 9999 px | Tombol, badge, header |

---

## 4. Tombol

Pil penuh, tinggi 48 px, padding samping 24 px, gap ikon 8 px.

| Varian | Terang | Gelap | Hover |
|---|---|---|---|
| Primary | `primary` + bayangan `shadow-primary` | `primary` | Terang: latar `#1F58E6`, bayangan cekung. Gelap: opacity 0,9 |
| Secondary | Latar `card`, teks `heading`, bayangan `shadow-raised-sm` | Latar `#24262A` 30%, garis 1 px `border` | Terang: teks `link`, bayangan cekung. Gelap: latar `#24262A` 50% |
| Brand | `brand` | `brand` | Terang: latar `#1F58E6`. Gelap: opacity 0,9 |
| WhatsApp | `whatsapp` | `whatsapp` | Latar 90% |

---

## 5. Kartu dan bayangan

| Varian | Terang | Gelap |
|---|---|---|
| Standar | Latar `card`, radius 24, bayangan `shadow-raised` | Latar `card`, radius 24, garis 1 px `border` |
| Kecil (teknologi) | Radius 20, padding 20, bayangan `shadow-raised-sm` | Radius 20, padding 20, garis 1 px |
| Cekung (ikon, FAQ terbuka) | Bayangan `shadow-inset-sm` atau `shadow-inset` | Latar `surface-alt` |
| Unggulan (paket terbaik) | Latar `primary`, teks putih | Latar `primary`, teks `on-primary` |
| Panel besar | Latar `panel`, radius 40, teks putih | Latar `panel`, radius 40, garis 1 px |
| Langkah di dalam panel | Putih 7%, radius 20, padding 28 | Sama |

Kartu unggulan 12 px lebih tinggi di atas dan bawah pada desktop.

```css
/* Hanya mode terang */
--shadow-raised-sm: 4px 4px 10px #a3b1c96b, -4px -4px 10px #ffffffd9;
--shadow-raised:    7px 7px 16px #a3b1c96b, -7px -7px 16px #ffffffd9;
--shadow-inset-sm:  inset 2px 2px 5px #a3b1c96b, inset -2px -2px 5px #ffffffd9;
--shadow-inset:     inset 4px 4px 10px #a3b1c96b, inset -4px -4px 10px #ffffffd9;
--shadow-primary:   5px 5px 12px #0b2a6b47, -5px -5px 12px #ffffffd9;
```

---

## 6. Urutan section

| # | Section | Isi |
|---|---|---|
| 1 | Header | Pil mengambang: logo, menu, ganti tema, tombol konsultasi |
| 2 | Hero | Badge promo, H1, lead, 2 tombol, 4 poin, visual |
| 3 | Statistik dan klien | 4 angka, lalu nama klien berjalan |
| 4 | Layanan | Grid kartu |
| 5 | Mulai dari tujuan | Judul di kiri, 4 kartu di kanan |
| 6 | Portfolio | 2 kolom besar, lalu 4 kolom kecil |
| 7 | Harga | 3 paket, 1 unggulan |
| 8 | Kenapa kami | Kartu keunggulan |
| 9 | Proses kerja | Langkah bernomor di panel besar |
| 10 | Teknologi | Grid kartu kecil |
| 11 | FAQ | Judul di kiri, accordion di kanan |
| 12 | Artikel | 3 kartu |
| 13 | CTA | Panel besar, 2 tombol |
| 14 | Footer | 4 kolom, hak cipta |

Tombol WhatsApp mengambang di kanan bawah.

---

## 7. Animasi

| Animasi | Class atau atribut | Nilai |
|---|---|---|
| Teks hero | `.intro` | Naik 28 px, 1,2 detik. Jeda H1 0, lead 0,09, tombol 0,18, poin 0,27 detik |
| Visual hero | `.intro-visual` | Naik 48 px, skala 0,94 → 1, 1,4 detik, jeda 0,36 detik |
| Judul section | `data-split` | Muncul kata demi kata, naik 51 px, 0,9 detik, jeda 0,05 detik per kata |
| Kartu | `.reveal` + `--i` | Naik 20 px, 0,5 detik, jeda 0,08 detik per kartu |
| Angka statistik | `data-count` | Menghitung naik dari 0, 1,6 detik |
| Klien berjalan | `.marquee` | 40 detik, linear, isi digandakan |
| Header | `.is-scrolled` | Setelah 20 px: latar 90%, blur 24 px, 0,3 detik |
| FAQ | `.faq-item.is-open` | 0,3 detik, ikon berputar 45°, hanya satu terbuka |
| Tombol WhatsApp | `.is-shown` | Muncul setelah 500 px, skala 0,8 → 1 |
| Hiasan CTA | `data-parallax` | Bergeser ke atas sampai 82 px saat digulir |
| Hover tombol | – | Terang 0,6 detik, gelap 0,15 detik. Ditekan: `scale(.98)` |
| Hover panah | – | Panah link geser 4 px, 0,6 detik. Panah dalam lingkaran berputar 45°, 0,3 detik |
| Hover gambar | – | Skala 1,03, 0,7 detik, ease-out |

Semua animasi masuk hanya berjalan satu kali. Pasang `.reveal` pada pembungkus kartu, bukan pada kartunya, supaya jeda tidak ikut memperlambat hover.

```css
:root { --ease-intro: cubic-bezier(.16,1,.3,1); --ease-ui: cubic-bezier(.4,0,.2,1); --ease-text: cubic-bezier(.21,.47,.32,.98); }

@keyframes intro-rise { from { opacity: 0; transform: translateY(28px); } }
@keyframes intro-grow { from { opacity: 0; transform: translateY(48px) scale(.94); } }
@keyframes marquee { to { transform: translateX(-50%); } }

.intro { animation: intro-rise 1.2s var(--ease-intro) var(--delay, 0s) both; }
.intro-visual { animation: intro-grow 1.4s var(--ease-intro) .36s both; }
.marquee { display: flex; width: max-content; animation: marquee 40s linear infinite; }

.js .reveal { opacity: 0; transform: translateY(20px);
  transition: opacity .5s var(--ease-ui), transform .5s var(--ease-ui);
  transition-delay: calc(var(--i, 0) * 80ms); }
.js .reveal.is-visible { opacity: 1; transform: none; }

.js [data-split] .word { display: inline-block; opacity: 0; transform: translateY(51px);
  transition: opacity .9s var(--ease-text), transform .9s var(--ease-text);
  transition-delay: calc(var(--w) * 50ms); }
.js [data-split].is-visible .word { opacity: 1; transform: none; }

.site-header { transition: background-color .3s var(--ease-ui), border-color .3s var(--ease-ui), box-shadow .3s var(--ease-ui); }
.site-header.is-scrolled { background: color-mix(in srgb, var(--bg) 90%, transparent); backdrop-filter: blur(24px); }

.faq-body { display: grid; grid-template-rows: 0fr; visibility: hidden;
  transition: grid-template-rows .3s cubic-bezier(.22,1,.36,1), visibility .3s; }
.faq-body > div { overflow: hidden; }
.faq-item.is-open .faq-body { grid-template-rows: 1fr; visibility: visible; }
.faq-icon { transition: rotate .3s var(--ease-ui); }
.faq-item.is-open .faq-icon { rotate: 45deg; }

.wa-float { opacity: 0; scale: .8; visibility: hidden; transition: opacity .3s, scale .3s var(--ease-ui), visibility .3s; }
.wa-float.is-shown { opacity: 1; scale: 1; visibility: visible; }

@media (prefers-reduced-motion: reduce) {
  .intro, .intro-visual, .marquee { animation: none; }
  .js .reveal, .js [data-split] .word { opacity: 1; transform: none; transition: none; }
}
```

```js
const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
root.classList.add("js");

// Pecah judul per kata. Elemen di dalamnya, misalnya <em>, tetap utuh.
document.querySelectorAll("[data-split]").forEach((el) => {
  let w = 0;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) texts.push(walker.currentNode);
  texts.forEach((node) => {
    // Tanda baca setelah <em> ikut ke kata sebelumnya agar tidak turun baris sendiri
    const mark = w && node.textContent.match(/^[^\s\p{L}\d]+/u);
    if (mark) {
      [...el.querySelectorAll(".word")].pop().append(mark[0]);
      node.textContent = node.textContent.slice(mark[0].length);
    }
    const parts = node.textContent.split(/(\s+)/).filter(Boolean).map((t) => {
      if (/^\s+$/.test(t)) return document.createTextNode(" ");
      const s = document.createElement("span");
      s.className = "word";
      s.style.setProperty("--w", w++);
      s.textContent = t;
      return s;
    });
    node.replaceWith(...parts);
  });
});

// Hitung naik. Contoh: <span data-count="15">15</span>+
function countUp(el) {
  const end = Number(el.dataset.count), t0 = performance.now();
  const tick = (t) => {
    const p = Math.min(Math.max((t - t0) / 1600, 0), 1);
    el.textContent = Math.round(end * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add("is-visible");
    if (e.target.dataset.count && !calm) countUp(e.target);
    io.unobserve(e.target);
  }
});
document.querySelectorAll(".reveal, [data-split], [data-count]").forEach((el) => io.observe(el));

const onScroll = () => {
  document.querySelector(".site-header")?.classList.toggle("is-scrolled", scrollY > 20);
  document.querySelector(".wa-float")?.classList.toggle("is-shown", scrollY >= 500);
  if (!calm) document.querySelectorAll("[data-parallax]").forEach((el) => {
    const r = el.parentElement.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight - r.top) / (innerHeight + r.height), 0), 1);
    el.style.transform = `translateY(${-82 * p}px)`;
  });
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

document.querySelectorAll(".faq-item button").forEach((btn) => btn.addEventListener("click", () => {
  const item = btn.closest(".faq-item"), open = !item.classList.contains("is-open");
  document.querySelectorAll(".faq-item").forEach((i) => {
    const on = i === item && open;
    i.classList.toggle("is-open", on);
    i.querySelector("button").setAttribute("aria-expanded", on);
  });
}));
```

---

## 8. Yang belum pasti ❓

1. Nilai mobile bertanda ❓ dan tata letak tablet tidak diukur di situs sumber.
2. Animasi di mobile, menu mobile, dan pergantian tema tidak diukur.
3. Kurva animasi kartu, judul, dan FAQ adalah pendekatan dari hasil pengukuran, bukan kode asli.
4. Kurva dan durasi tombol WhatsApp mengambang adalah pilihan sendiri. Versi aslinya sedikit memantul.
5. Ukuran kotak ikon dan jarak di dalam kartu belum ditentukan.
6. Lisensi font belum diperiksa.
