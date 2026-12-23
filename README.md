# Ridwanstbd.github.io

Portofolio Ridwan Setio Budi. Dibangun dengan Next.js (App Router, TypeScript, CSS Modules) sebagai situs statis.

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
  app/                 layout, halaman, dan CSS global (warna, tipografi)
  components/
    atoms/             elemen dasar: Button, Badge, Photo, Container, ...
    molecules/         gabungan atom: ProjectCard, FaqItem, EmailCta, ...
    organisms/         bagian halaman: HeroSection, WorkSection, ProjectDialog, ...
    templates/         kerangka halaman: LandingTemplate
  data/                semua isi halaman
  lib/                 fungsi bantu
  types/               tipe data
public/img/            gambar
```

Komponen hanya mengimpor dari tingkat yang sama atau di bawahnya. Isi halaman tinggal di `data/`, bukan di komponen.

## Mengubah isi

| Yang diubah | File |
|---|---|
| Harga, email, teks tombol | `src/data/site.ts` |
| Proyek | satu file per proyek di `src/data/projects/`, lalu daftarkan di `index.ts` |
| Testimoni | `src/data/testimonials.ts` |
| FAQ | `src/data/faqs.tsx` |
| Profil | `src/data/about.ts` |
| Terms & Privacy | `src/data/legal.ts` |

Penjelasan tiap kolom proyek ada di `src/types/project.ts`.

## Deploy

Push ke `main` menjalankan `.github/workflows/deploy.yml`. Di GitHub, **Settings → Pages → Source** harus diatur ke **GitHub Actions**.
