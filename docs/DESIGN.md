# Design System

> (landing page, studio kode, dll.) tidak ada di boilerplate, tetapi token, kelas, dan pola
> komponennya tetap berlaku — kelas CSS-nya masih tersedia di `app/globals.css`.

Dokumen ini mendefinisikan design system resmi aplikasi, diekstrak dari referensi visual `docs/template.html`.
Setiap file view pada `app/` dan `components/` wajib mengikuti aturan di dokumen ini.

## 1. Prinsip Desain

1. **Glassmorphism terang** — kartu "kaca susu" putih semi-transparan (`rgba(255,255,255,0.88)`), `backdrop-filter: blur(24px) saturate(180%)`, border putih transparan, shadow lembut, di atas canvas abu-biru `#eef2f7` dengan blob radial biru/hijau.
2. **Kedalaman lembut (soft depth)** — kedalaman dibuat dengan blur + shadow + glow gradient warna, tidak pernah dengan garis tebal.
3. **Sidebar mengambang** — sidebar tidak nempel ke tepi; ia "melayang" dengan inset 20px dan radius besar (22px).
4. **Accent penuh makna** — warna aksen menyampaikan status: biru (aksi/utama), emerald (sukses/published), rose (danger/expense), amber (warning/draft).
5. **Motion halus & bertingkat** — konten muncul dengan `fadeInUp` bergelombang (stalair 50–60ms), hover element terangkat/bergeser sedikit, easing `cubic-bezier(0.4,0,0.2,1)`; aksen dramatis memakai easing bounce.
6. **Light-only** — design system ini hanya light mode. Dilarang menambah utilitas `dark:`.

## 2. Design Tokens

### 2.1 Warna

| Token | Nilai | Pemakaian |
|---|---|---|
| `--primary-blue` | `#3b82f6` | Warna aksi utama, nav item aktif, ikon, fokus |
| `--primary-blue-soft` | `rgba(59,130,246,0.12)` | Background pill/badge/focus ring |
| `--primary-blue-glow` | `rgba(59,130,246,0.25)` | Box-shadow glow tombol & ikon |
| `--emerald` | `#10b981` | Sukses, published, trend naik |
| `--emerald-soft` | `rgba(16,185,129,0.12)` | Background emerald soft |
| `--rose` | `#f43f5e` | Danger, delete, trend turun, notifikasi |
| `--rose-soft` | `rgba(244,63,94,0.1)` | Background rose soft |
| `--amber` | `#f59e0b` | Warning, draft, pin |
| `--bg-canvas` | `#eef2f7` | Latar aplikasi |
| `--text-primary` | `#0f172a` | Judul, angka, teks penting |
| `--text-secondary` | `#475569` | Body text |
| `--text-tertiary` | `#94a3b8` | Placeholder, meta, label SECTION |

Gradient generatif:
- Aksi/brand: `linear-gradient(135deg, var(--primary-blue), #60a5fa)`
- Emerald: `linear-gradient(135deg, var(--emerald), #34d399)`
- Rose: `linear-gradient(135deg, var(--rose), #fb7185)`
- Amber: `linear-gradient(135deg, #f59e0b, #fbbf24)`

### 2.2 Glass

| Token | Nilai |
|---|---|
| `--glass-bg` | `rgba(255,255,255,0.88)` |
| `--glass-border` | `rgba(255,255,255,0.65)` |
| `--glass-shadow` | `0 8px 32px rgba(0,0,0,0.07)` |
| `--glass-shadow-lg` | `0 25px 50px -12px rgba(0,0,0,0.12)` |
| Blur | `blur(24px) saturate(180%)` (sidebar/header/kartu besar) |

Surface tersier (di dalam kartu): `rgba(255,255,255,0.5)`–`0.6` dengan border `rgba(0,0,0,0.05–0.06)` — dipakai untuk header tabel, baris, tombol ghost, input.

### 2.3 Tipografi

- Font: **Plus Jakarta Sans** (300–800), di-load via `next/font/google` pada `app/layout.tsx`.
- Base: `15px`, antialiased.
- Skala: hero-title 28px/800 (21px mobile) · stat-value 26px/800 (20px mobile) · card-title 17px/700 · body 13.5–14px/400-600 · label section 10.5px/700 uppercase + `letter-spacing: 0.12em` · meta/mono 11–11.5px.

### 2.4 Radius, Spacing, Layout Metrik

| Token | Nilai |
|---|---|
| `--radius-lg` | 14px (input kecil, tombol kecil, ikon wrap, nav item) |
| `--radius-xl` | 18px (tombol besar, input utama) |
| `--radius-2xl` | 22px (kartu, sidebar, header) |
| `--sidebar-width` | 270px (250px ≤1280px) |
| `--header-height` | 72px |
| Inset sidebar | `left/top/bottom: 20px` |
| Gap konten | 20px antar kartu |
| Padding kartu | 24px (18px mobile) · hero 32px (22px mobile) |

### 2.5 Easing & Durasi

| Token | Nilai |
|---|---|
| `--ease-smooth` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--ease-bounce` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Transisi standar | `0.25s var(--ease-smooth)` |
| Transisi kartu | `0.35s` |
| Sidebar drawer | `0.4s var(--ease-smooth)` |
| Keyframes | `fadeInUp`: opacity 0→1, translateY 18px→0, `0.55s` |

## 3. Shell Layout (`AppShell`)

```
┌──────────────────────────────────────────────┐
│ ╭─sidebar──────╮  ╭─header (sticky, glass)─╮ │
│ │ ● EGOS       │  │ [menu] [search] [×] [▾]│ │
│ │ MAIN         │  ╰────────────────────────╯ │
│ │ ▣ Dashboard  │  ╭─content──────────────────╮│
│ │ ▢ Landing    │  │ hero / stat-card / ...    ││
│ │ ▢ Aktivitas  │  │                           ││
│ ╰──────────────╯  ╰───────────────────────────╯│
└──────────────────────────────────────────────┘
```

- **Sidebar**: fixed, inset 20px, glass, kolom; scroll vertical tersembunyi.
  - Brand: ikon kotak 40px gradient biru + nama brand 20px/800 gradient teks (`#0f172a → #3b82f6`), dipisah border bawah `rgba(0,0,0,0.06)`.
  - Grup nav: label uppercase 10.5px lalu daftar item.
  - Nav item: `padding: 10px 12px`, radius 14px, ikon 18px `opacity .7` (aktif/hover → 1), teks 13.5px/500.
  - Nav item aktif: bg `--primary-blue-soft`, teks `--primary-blue`, indikator bar gradient 3×18px di kiri (scaleY bounce). Hover: bg biru 6% + `translateX(3px)`.
- **Header**: sticky `top: 20px`, tinggi 72px, glass, radius 22px.
  - Kiri: menu-toggle (mobile saja) + search input.
  - Kanan: tombol ikon 40px (notif + badge titik rose 7px), blok user (nama + email/role), avatar 34px gradient emerald dengan inisial.
- **Main**: `margin-left: calc(var(--sidebar-width) + 40px)`, padding 20px, kolom gap 20px.

### Mobile (≤860px)

- Sidebar jadi drawer: `translateX(calc(-100% - 30px))`; saat `.open` → kembali, shadow-lg.
- Overlay full-screen `rgba(15,23,42,0.35)` + `blur(4px)`, fade in/out 0.35s.
- Menu-toggle tampil, main `margin-left: 0; padding: 16px`, label company disembunyikan.
- Klik item nav / overlay menutup drawer; resize >860px mereset state.

## 4. Komponen

### 4.1 Glass Card

Kartu dasar semua konten: bg `--glass-bg`, border `--glass-border`, radius 22px, blur, shadow, padding 24px. Header dalam kartu: judul 17px/700 + aksi kanan (opsional legend/chips).

### 4.2 Hero Section

Kartu glass 32px padding dengan `hero-glow` (radial biru blur 50px, 380px, kanan). Berisi:
- `hero-title` 28px/800 (letter-spacing -0.5px)
- `hero-subtitle` 14px secondary
- `hero-actions`: baris tombol gap 10px

### 4.3 Stat Card

Kartu glass 22px padding, grid 4 kolom (2 kolom ≤1100px, 1 kolom ≤420px).
- Ikon wrap 46px radius 14px dengan gradient + glow (varian `blue|emerald|rose|amber`), ikon putih 20px.
- Trend pill (opsional): 11px ikon + teks 12px/700, radius penuh, bg soft emerald/rose.
- Value 26px/800 `--text-primary`; label 13px secondary.
- Stagger: item ke-2 `-8px`, ke-3 `+6px`, ke-4 `-4px` (desktop saja); hover → `translateY(-12px)` + shadow-lg + border biru 20%.
- Animasi masuk `fadeInUp` dengan delay 0.14/0.19/0.24/0.29s.

### 4.4 Tombol

| Class | Style |
|---|---|
| `.btn` | inline-flex, gap 7px, padding 10px 20px, radius 18px, 13.5px/600, transisi standar |
| `.btn-primary` | Gradient biru + putih + glow; hover: `translateY(-2px)` + glow besar |
| `.btn-secondary` | Glass putih 60% + border gelap 8%; hover: putih penuh + border biru 20% + teks biru + lift |
| `.btn-ghost` | Surface-in-card: putih 60%, border 6%, radius 14px, teks secondary; hover putih + biru |
| `.btn-danger` | Border `rose` 40% + teks rose; hover bg `--rose-soft` |
| `.btn-sm` | Padding 5px 10px, 11.5px (aksi tabel) |
| Ukuran ikon tombol | 15–18px |

### 4.5 Input / Select / Textarea

- Tinggi 40px (select/search), radius 18px, bg `rgba(241,245,249,0.8)`, border gelap 6%, teks 13.5px.
- Fokus: bg putih + border biru 30% + ring `0 0 0 4px var(--primary-blue-soft)`.
- Textarea: sama tapi radius 14px, mono untuk kode, bg surface-in-card.
- Label di atas field: 12px/600 `--text-secondary`.

### 4.6 Badge & Status

| Status | Class | Style |
|---|---|---|
| Published / sukses | `badge-status badge-success` | bg `--emerald-soft`, teks emerald |
| Draft / pending | `badge-status badge-warn` | bg amber 10%, teks `#d97706` |
| Overdue / danger | `badge-status badge-danger` | bg `--rose-soft`, teks rose |
| Netral info | `badge-status badge-info` | bg blue-soft, teks blue |
| Netral abu | `badge-status badge-neutral` | bg `rgba(0,0,0,0.04)`, teks secondary |

Bentuk: inline-flex, padding 2px 8px (tekstual 11px/700) atau pill radius penuh; `badge-dot` = titik 7px rose ber-border putih (notifikasi).

### 4.7 Tabel (dalam kartu glass)

- Wrapper `.table-card`: kartu glass, overflow-x auto, tabel `min-width` sesuai kebutuhan.
- `thead`: bg `rgba(241,245,249,0.6)`, border bawah, teks 11px/600 uppercase tertiary, padding 12px 14px.
- Baris: border bawah `rgba(0,0,0,0.04)`, padding 12–14px, teks 13px; hover → bg putih 70%.
- Sel mono (slug/kode): font-mono 12px.
- Aksi baris: `btn-ghost btn-sm` + `btn-danger btn-sm` untuk delete.

### 4.8 Timeline / Feed aktivitas

Struktur `.timeline-item`: ikon bulat-kotak 38px (bg soft sesuai konteks) + konten kartu kecil (radius 14px, bg putih 50%, hover putih + geser 3px) + garis konektor gradient vertikal antar item.
- Meta baris: teks penting 13px/700 + badge status kanan.
- Sub-teks waktu 11.5px tertiary.

### 4.9 Modal

- Overlay: `rgba(15,23,42,0.35)` + `backdrop-filter: blur(4px)`, z-50, fade-in.
- Panel: kartu glass radius 22px, shadow-lg, max-width sesuai konten (sm 420px / lg 720px), max-height 90vh dengan body scroll.
- Header modal: judul 15px/700 + subtitle + tombol tutup ikon (ghost).
- Footer modal: baris kanan tombol `.btn-secondary` (batal) + `.btn-primary` (aksi).

### 4.10 Empty State

Kartu surface-in-card radius 18px, border dashed `rgba(0,0,0,0.08)`, padding 40px, tengah, ikon lucide 28px tertiary + judul 13.5px/600 + deskripsi 12.5px tertiary.

### 4.11 Chips (tag / domain)

Pill putih 60%, border gelap 8%, mono 11px, dengan tombol × (hover rose). Untuk tag aktif: bg blue-soft teks biru.

### 4.12 Banner Pesan

- `.banner-success`: bg emerald-soft, teks emerald, ikon lucide, radius 14px.
- `.banner-danger`: bg rose-soft, teks rose.
- `.banner-warn`: bg amber 10%, teks `#b45309`.

## 5. Ikon

Library: **lucide-react** (`npm i lucide-react`). Ukuran default 15–18px, `strokeWidth: 2`. Warna mengikuti `currentColor`. Pemetaan umum: LayoutGrid (dashboard), Sprout/Pages (landing pages), Activity, LogOut, Search, Bell, ChevronDown, Menu/X, Plus, Download, Eye, Pencil, Copy, Pin/PinOff, Trash2, Code2, Image, Shield/Plus, Settings, Upload, Link, ExternalLink, CheckCircle2, AlertTriangle, Info, X, Sparkles, Wand2, FileCode.

## 6. Gerbang Halaman (mapping)

| Halaman / Komponen | Desain |
|---|---|
| `app/(app)/layout.tsx` + `components/layout/AppShell.tsx` | Shell §3: sidebar mengambang + header glass |
| `app/login/page.tsx` + `components/auth/LoginForm.tsx` | Sesi terpusat: kartu glass 420px tengah, brand gradient, input §4.5, tombol primary full, modal lupa password §4.9 |
| `app/page.tsx` | Galeri publik: shell minus nav, hero + grid kartu aset (thumbnail radius 14px, badge chips) |
| `dashboard/page.tsx` + `StatsCards.tsx` | Hero §4.2 → 4 StatCard §4.3 → kartu quick-view (info + CTA ke Aktivitas) |
| `activity/page.tsx` + `ActivityFeed.tsx` + `LimitSelector.tsx` | Kartu tabel §4.7; select 10/20/50 di header kartu |
| `landing-pages/page.tsx` + `LandingPagesTable.tsx` + `CreateLandingPageModal.tsx` | Hero + tombol primary → filter bar glass → tabel §4.7 → modal create §4.9 |
| `landing-pages/[id]/layout.tsx` + `StudioTabs.tsx` + `PublishToggle.tsx` | Header studio glass: nama/slug/status + aksi; tab pill aktif (style nav-item) |
| `kode/page.tsx` + `CodeEditorClient.tsx` + `AiPromptBuilder.tsx` | Toolbar tombol → panel editor dalam kartu glass (CodeMirror tema terang tetap), modal AI §4.9 |
| `media/page.tsx` + `MediaGridClient.tsx` | Kartu grid 2–3 kolom, tombol upload primary, aksi per kartu §4.4 |
| `keamanan/page.tsx` + `SecurityClient.tsx` | Accordion kartu glass per kategori (details/summary) + input tambah domain |
| `pengaturan/page.tsx` + `SeoSettingsForm.tsx` + `TrackingCodeTextarea.tsx` | Kartu settings glass: form §4.5, preview sosial sebagai kartu nested, chips domain, save bar |

## 7. Responsive

| Breakpoint | Perilaku |
|---|---|
| ≤1280px | sidebar 250px |
| ≤1100px | stat grid 2 kolom; hapus stagger `translateY` |
| ≤960px | grid dashboard/tabel panel jadi 1 kolom |
| ≤860px | sidebar drawer + overlay + menu-toggle; main full width; sembunyikan label user |
| ≤600px | hero 22px padding; title 21px; stat 16px padding; kartu 18px |
| ≤420px | stat grid 1 kolom; tombol header 36px |

## 8. Aturan Implementasi

1. Semua token & component-class berada di `app/globals.css` (CSS murni setelah `@import "tailwindcss"`). Boleh memakai utilitas Tailwind untuk layout kecil (flex/grid/gap), tetapi **kardus visual wajib class design system** (`.glass-card`, `.btn-*`, dst.).
2. Dilarang menulis nilai warna hex langsung di JSX — pakai token/class.
3. Dilarang `dark:` variants.
4. Logika state/data TIDAK berubah — redesign hanya lapisan presentasi.
5. Animasi masuk memakai class bentukan CSS (`.anim-*`) supaya bisa dipakai di Server Component tanpa JS.
6. Sidebar state mobile dikelola `AppShell` (client) dengan data atribut/kelas; overlay wajib menutup drawer saat diklik.
