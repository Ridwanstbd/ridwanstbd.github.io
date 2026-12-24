# Ridwanstbd.github.io

Situs Readonelabs (PT Arta Harsika Niaga) dan proyek Ridwan Setio Budi. Dibangun dengan Next.js (App Router, TypeScript, CSS Modules) sebagai situs statis.

## Perintah

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run typecheck
npm run build      # hasil statis di out/
```

## Struktur (atomic design)

```
src/
  app/                 layout, halaman, theme.css (token terang/gelap), globals.css (dasar dan bagian halaman)
  components/
    atoms/             elemen dasar: Button, Badge, Photo, Reveal, ...
    molecules/         gabungan atom: ProjectCard, DecisionItem, WhatsappCta, ...
    organisms/         bagian halaman: WorkSection, ProjectDialog, readonelabs/, ...
    templates/         kerangka halaman: ReadonelabsPage, RootDocument
  data/                semua isi halaman
  lib/                 fungsi bantu
  types/               tipe data
public/img/            gambar
```

Komponen hanya mengimpor dari tingkat yang sama atau di bawahnya. Isi halaman tinggal di `data/`, bukan di komponen.

## Mengubah isi

| Yang diubah                                        | File                                                                           |
| -------------------------------------------------- | ------------------------------------------------------------------------------ |
| Teks halaman                                       | `src/data/readonelabs/en.ts` dan `id.ts`                                       |
| Nama merek, NIB, email dan alamat PT, lama garansi | `src/data/readonelabs/company.ts`                                              |
| Harga awal layanan (kosong = tidak tampil)         | `price` di `src/data/readonelabs/en.ts` dan `id.ts`                            |
| Nomor WhatsApp, tombol WhatsApp di detail proyek   | `src/data/site.ts`                                                             |
| Teks blok proyek (judul, label, tombol)            | `src/data/ui.ts`                                                               |
| Proyek                                             | satu file per proyek di `src/data/projects/`, lalu daftarkan di `index.ts`     |
| Teks Indonesia proyek                              | file bernama sama di `src/data/projects/id/`, lalu daftarkan di `index.ts`-nya |

Penjelasan tiap kolom proyek ada di `src/types/project.ts`.

## Desain

Desain mengikuti `docs/design-1.md`. Nilai yang bertanda ❓ di sana diambil dari `docs/DESIGN.md`.

- **Tema.** Semua warna, bayangan, dan jarak ada di `app/theme.css`: `:root` untuk mode terang, `[data-theme="dark"]` untuk mode gelap. Pakai token, jangan menulis warna langsung di komponen. Tema awal mengikuti perangkat, dan pilihan pengunjung disimpan di `localStorage` (`lib/theme.ts`).
- **Gerak.** Semua gerakan memakai framer-motion lewat `Intro`, `Reveal`, `SplitTitle`, `CountUp`, `Arrow`, dan `ParallaxRing` di `components/atoms/`. CSS hanya mengurus perubahan warna dan bayangan.
- **Huruf aksen.** Di judul, frasa di antara tanda bintang (`"Cek nama dan nomornya *sendiri*"`) tampil dengan Instrument Serif Italic.

## Bahasa

Inggris ada di `/`, Indonesia di `/id/`. Keduanya memakai `components/templates/ReadonelabsPage.tsx` dengan prop `lang`. Teksnya ada di `data/readonelabs/en.ts` dan `id.ts`, dan gayanya sama untuk kedua bahasa. Teks Indonesia mengikuti `docs/naskah-readonelabs.md`, dan teks Inggris adalah terjemahannya.

Tautan proyek yang dibagikan memakai alamat halaman yang sedang dibuka, jadi bahasanya ikut terbawa: `/id/#proyek-...` selalu terbuka dalam bahasa Indonesia. Bagian `#proyek-...` dibuat dari judul Inggris (atau kolom `slug`) dan sama di kedua bahasa.

Kalau keputusan, opsi, atau catatan proyek ditambah di versi Inggris tetapi belum diterjemahkan, `npm run build` akan gagal dengan nama proyeknya.

## Deploy

Push ke `main` menjalankan `.github/workflows/deploy.yml`. Di GitHub, **Settings → Pages → Source** harus diatur ke **GitHub Actions**.
