# Naskah halaman /hire: Ridwan Setio Budi

## Petunjuk untuk AI

Tugas: buat halaman `/hire` (Inggris) dan `/id/hire` (Indonesia) di situs ridwanstbd.github.io.

- **Pembaca:** rekruter dan engineering manager, bukan pemilik usaha yang mencari jasa.
- **Tujuan:** pembaca memahami posisi, stack, dan bukti kerja Ridwan dengan cepat, lalu mengunduh CV atau menghubunginya.
- **Tampilan:** ikuti komponen, warna, font, mode terang/gelap, dan pengalih bahasa yang sudah ada di situs.
- **Teks:** pakai naskah di bawah apa adanya. Jangan menambah angka, teknologi, jabatan, atau klaim baru.
- **Data kosong:** teks berformat `[ISI: ...]` harus diisi Ridwan. Jika belum diisi, tanyakan kepadanya. Jangan mengarang dan jangan menerbitkan tanda itu.
- **Baris opsional:** hapus baris bertanda `(opsional)` jika datanya tidak ada.
- **Ajakan:** tombol di halaman ini hanya CV, kontak, GitHub, dan LinkedIn. Jangan pakai "Tell me your problem".
- **Navigasi:** tambahkan tautan "Hire me" / "Rekrut saya" di footer beranda.
- **Aksesibilitas:** satu H1 per halaman, urutan heading benar, tautan punya teks yang jelas.

## Data yang harus diisi

| Data                   | Nilai                                                                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Email                  | ridwansetiobudi77@gmail.com                                                                                                                                                    |
| WhatsApp               | +62 857-0441-2510                                                                                                                                                              |
| LinkedIn               | https://linkedin.com/in/ridwansetiobudi                                                                                                                                        |
| GitHub                 | https://github.com/ridwanstbd                                                                                                                                                  |
| File CV                | EN: https://drive.google.com/file/d/112gFuIPhVEpO3g-DaLjEFAHE0cEAQHLY/view?usp=sharing ID : https://drive.google.com/file/d/1wNNWIEMIdIGJIHkyGSjmwJmUy6Y49RyL/view?usp=sharing |
| Jenis kerja            | penuh waktu dan kontrak                                                                                                                                                        |
| Lokasi kerja           | Remote APAC juga bisa WFO Solo Raya dan Jawa Timur                                                                                                                             |
| Bisa mulai             | 7 Januari 2027                                                                                                                                                                 |
| Kampus dan tahun lulus | S1 TEKNIK INFORMATIKA, UNIVERSITAS PGRI MADIUN, 2026                                                                                                                           |

---

# VERSI INDONESIA (/id/hire)

## Metadata

- **Title:** Ridwan Setio Budi | Backend & Fullstack Developer
- **Description:** Backend dan fullstack developer dengan Laravel, Go, dan MySQL. Membangun sistem bisnis yang dipakai di production sejak Januari 2024.

## Hero

**H1:** Backend & Fullstack Developer untuk sistem yang dipakai setiap hari

Saya Ridwan Setio Budi. Sejak Januari 2024 saya membangun sistem stok, kasir, e-commerce, dan API, baik sendiri maupun bersama tim. Saya terbuka untuk posisi Backend atau Fullstack Developer.

- **Tombol utama:** Unduh CV
- **Tombol kedua:** Hubungi saya

**Info singkat**

- Lokasi: Magetan, Jawa Timur
- Jenis kerja: [ISI: penuh waktu / kontrak]
- Lokasi kerja: [ISI: remote / hybrid / bersedia pindah]
- Bisa mulai: [ISI: tanggal atau masa notice]

## Sekilas bukti

- **295 endpoint** dimigrasikan dari Laravel ke Go dan sudah di-deploy
- **9 modul** sistem stok multi-gudang, dipakai harian sejak Januari 2024
- **5 peran pengguna** dilayani satu API kasir

## Proyek pilihan

### 1. Migrasi API Laravel ke Go

**Peran:** Developer di PT Sukses Sistem Nusantara (EstontInc). Lead menetapkan tujuan dan batasan; saya mengerjakan migrasi dan verifikasi.
**Waktu:** November 2026
**Stack:** Go (net/http), Redis, Laravel

**Masalah:** API production sebuah platform pendidikan medis perlu lebih cepat dan hemat RAM, sementara sistem lain sudah bergantung pada bentuk responsnya.

**Yang saya kerjakan:** Memigrasikan 295 endpoint ke standard library Go, menyamakan cache dengan production, dan memindahkan perbaikan terbaru dari Laravel sebelum pengujian.

**Hasil:** Seluruh 295 endpoint di-merge dan di-deploy pada 28 November 2026. Integrasi yang ada tetap berjalan.

(opsional) **Performa:** RAM dari [ISI: sebelum] ke [ISI: sesudah], waktu respons dari [ISI: sebelum] ke [ISI: sesudah].

**Pelajaran:** Lain kali saya akan membuat contract test otomatis sejak hari pertama untuk membandingkan respons Laravel dan Go.

### 2. Sistem stok multi-gudang

**Peran:** Developer tunggal untuk PT Eleanor Project Global Indonesia, langsung dengan pemilik usaha
**Waktu:** Januari sampai Oktober 2024, dirawat sampai sekarang
**Stack:** PHP, MySQL triggers, laporan PDF

**Masalah:** Barang tersebar di beberapa gudang, dan jumlahnya harus tetap benar setiap kali barang masuk, keluar, atau pindah.

**Yang saya kerjakan:** Membangun 9 modul, memisahkan data produk dari stok per gudang, dan memperbarui saldo lewat trigger MySQL dalam transaksi yang sama.

**Hasil:** Dipakai setiap hari sejak Januari 2024.

**Pelajaran:** Data produk dan stok seharusnya saya pisahkan sejak versi pertama.

### 3. E-commerce berbasis WhatsApp

**Peran:** Developer tunggal untuk PT Eleanor Project Global Indonesia
**Waktu:** Juni 2024 sampai Oktober 2025
**Stack:** Laravel 11, Docker, API JNE
**Tautan:** https://eleanorfarm.com

**Masalah:** Ongkir, resi, dan voucher diurus manual karena penjualan dilakukan lewat chat.

**Yang saya kerjakan:** Login OTP WhatsApp, integrasi JNE untuk ongkir, resi, dan pelacakan, voucher QR, serta deployment dengan Docker.

**Hasil:** Dikirim melalui 35 pull request yang di-review.

## Proyek lain

- **API dan aplikasi kasir:** login JWT untuk 5 peran, scan barcode dengan kamera, dan cetak struk Bluetooth. CodeIgniter 4, React Native.
- **Sinkronisasi produk WordPress ke CMS:** sinkronisasi ulang tidak lagi membuat duplikat, dan item gagal tercatat. Laravel, WordPress REST API.
- **Sistem administrasi desa:** web lead tim KKN, lalu pekerjaan lanjutan berbayar. Live di desa.id sejak Juni 2026. Laravel 10, MySQL. https://luworo-madiunkab.desa.id

Tautan: **Lihat semua proyek** → `/id/#karya`

## Keahlian

- **Backend:** PHP, Laravel, CodeIgniter 4, Go, Node.js, REST API, JWT
- **Data:** MySQL (termasuk triggers), Redis
- **Mobile dan frontend:** React Native, Bootstrap
- **Deployment:** Docker, rilis Google Play
- **Integrasi:** kurir JNE, OTP WhatsApp, WordPress REST API

## Cara saya bekerja

- **Mencari akar masalah.** Saya memperbaiki sumber datanya, bukan hanya gejalanya.
- **Bertanya sebelum menulis kode.** Batasan dan kondisi production saya pastikan lebih dulu.
- **Menyampaikan batasan sejak awal.** Jika sebuah integrasi tidak bisa memenuhi kebutuhan, saya katakan sebelum membangunnya.

## Testimoni

> "He is a very reliable person who never leaves a task half done."
>
> Rizal Wiyono, CTO PT Sukses Sistem Nusantara

## Pendidikan

S1 Informatika, [ISI: nama kampus, tahun lulus]

## Penutup

**H2:** Sedang mencari Backend atau Fullstack Developer?

Kirim deskripsi posisinya. Saya senang membahas keputusan teknis di balik proyek mana pun di halaman ini.

- **Tombol:** Unduh CV
- **Tautan:** Email, WhatsApp, LinkedIn, GitHub

**Pesan awal WhatsApp:** Halo Ridwan, saya melihat halaman rekrutmen Anda dan ingin membahas posisi:

---

# ENGLISH VERSION (/hire)

## Metadata

- **Title:** Ridwan Setio Budi | Backend & Fullstack Developer
- **Description:** Backend and fullstack developer working with Laravel, Go and MySQL. Building business systems used in production since January 2024.

## Hero

**H1:** Backend & Fullstack Developer for systems people use every day

I'm Ridwan Setio Budi. Since January 2024 I've built stock, point-of-sale, e-commerce and API systems, both solo and in a team. I'm open to Backend or Fullstack Developer roles.

- **Primary button:** Download CV
- **Secondary button:** Contact me

**Quick facts**

- Based in: Magetan, East Java, Indonesia
- Employment type: [ISI: full-time / contract]
- Work location: [ISI: remote / hybrid / open to relocation]
- Available from: [ISI: date or notice period]

## Proof at a glance

- **295 endpoints** migrated from Laravel to Go and deployed
- **9 modules** in a multi-warehouse stock system, used daily since January 2024
- **5 user roles** served by one point-of-sale API

## Selected projects

### 1. Laravel to Go API migration

**Role:** Developer at PT Sukses Sistem Nusantara (EstontInc). The lead set the goal and constraints; I did the migration and verification.
**When:** November 2026
**Stack:** Go (net/http), Redis, Laravel

**Problem:** The production API of a medical education platform needed to be faster and lighter on RAM, while other systems already depended on its exact responses.

**What I did:** Migrated 295 endpoints to Go's standard library, matched the production cache, and ported the latest Laravel fixes before testing.

**Result:** All 295 endpoints were merged and deployed on 28 November 2026, with existing integrations still running.

(opsional) **Performance:** RAM from [ISI: before] to [ISI: after], response time from [ISI: before] to [ISI: after].

**What I'd do differently:** Build automated contract tests on day one to compare Laravel and Go responses.

### 2. Multi-warehouse stock system

**Role:** Solo developer for PT Eleanor Project Global Indonesia, working directly with the owner
**When:** January to October 2024, maintained since
**Stack:** PHP, MySQL triggers, PDF reports

**Problem:** Goods were spread across several warehouses, and counts had to stay correct every time something came in, went out or moved.

**What I did:** Built 9 modules, separated product data from per-warehouse stock, and updated balances with MySQL triggers in the same transaction.

**Result:** In daily use since January 2024.

**What I'd do differently:** Separate product and stock data from version one.

### 3. WhatsApp-based e-commerce

**Role:** Solo developer for PT Eleanor Project Global Indonesia
**When:** June 2024 to October 2025
**Stack:** Laravel 11, Docker, JNE API
**Link:** https://eleanorfarm.com

**Problem:** Selling through chat meant shipping costs, waybills and vouchers were handled manually.

**What I did:** Built WhatsApp OTP login, JNE integration for shipping costs, waybills and tracking, QR vouchers, and Docker deployment.

**Result:** Delivered through 35 reviewed pull requests.

## More projects

- **Point-of-sale API and app:** JWT login for 5 roles, camera barcode scanning and Bluetooth receipt printing. CodeIgniter 4, React Native.
- **WordPress to CMS product sync:** re-running the sync no longer creates duplicates, and failed items are recorded. Laravel, WordPress REST API.
- **Village administration system:** web lead in a university community-service team, then paid follow-up work. Live on desa.id since June 2026. Laravel 10, MySQL. https://luworo-madiunkab.desa.id

Link: **See all projects** → `/#karya`

## Skills

- **Backend:** PHP, Laravel, CodeIgniter 4, Go, Node.js, REST APIs, JWT
- **Data:** MySQL (including triggers), Redis
- **Mobile and frontend:** React Native, Bootstrap
- **Deployment:** Docker, Google Play releases
- **Integrations:** JNE courier, WhatsApp OTP, WordPress REST API

## How I work

- **I look for the root cause.** I fix the data at its source, not just the symptom.
- **I ask before I write code.** I confirm constraints and production conditions first.
- **I raise limits early.** If an integration can't do what's needed, I say so before building on it.

## Testimonial

> "He is a very reliable person who never leaves a task half done."
>
> Rizal Wiyono, CTO of PT Sukses Sistem Nusantara

## Education

Bachelor's degree in Informatics, [ISI: university, graduation year]

## Closing

**H2:** Looking for a Backend or Fullstack Developer?

Send me the job description. I'm happy to talk through the technical decisions behind any project on this page.

- **Button:** Download CV
- **Links:** Email, WhatsApp, LinkedIn, GitHub

**WhatsApp opening message:** Hi Ridwan, I saw your hiring page and would like to discuss a role:

---

## Pemeriksaan sebelum terbit

- [ ] Tidak ada lagi teks `[ISI: ...]` atau `(opsional)` di halaman
- [ ] CV bisa diunduh dan semua tautan berfungsi
- [ ] Versi Indonesia dan Inggris memuat fakta yang sama
- [ ] Halaman nyaman dibaca di ponsel, dalam mode terang dan gelap
