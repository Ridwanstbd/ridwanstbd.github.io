import type { ProjectTranslation } from "@/types/project";

export const playStoreRelease: ProjectTranslation = {
  title: "Rilis aplikasi rekaman padel di Google Play",
  card: {
    problem: "Aplikasi harus sampai ke pengguna dan selalu memakai versi terbaru.",
    solution: "Proses rilis ke Google Play dan 6 modul aplikasi, termasuk pemutar dan edit video.",
    result: "146 unduhan, dan 83% perangkat memakai versi terbaru setelah pembaruan.",
  },
  role: "Developer di PT Sukses Sistem Nusantara (EstontInc), bersama seorang ketua proyek",
  period: "Sep 2025 – Nov 2026",
  problem:
    "Aplikasi harus sampai ke pengguna dan selalu di versi terbaru; aplikasi padel membutuhkan rekaman yang dimulai dari tombol fisik di lapangan.",
  solution:
    "Alur rilis (build .aab, closed testing, Play Console) dan 6 modul: auth, pemutar video, edit video dasar, input skor, panel super-admin.",
  result: "146 unduhan · 83% perangkat memakai versi terbaru setelah pembaruan",
  decisions: [
    {
      title: "Catat error production, jangan menebak",
      role: "Keputusan saya",
      context:
        "Setelah dirilis, pembayaran masih mengarah ke sandbox payment gateway, sehingga pengguna tidak bisa membeli. Penyebab pertamanya adalah environment variable production yang tidak ada di build. Beberapa minggu kemudian, muncul error lain yang hanya terjadi di production. Di lokal semuanya berjalan.",
      options: [
        "Menebak penyebabnya, lalu build dan rilis ulang sampai hilang",
        "Merilis build yang mengirim error ke saluran Discord, lalu membaca error production yang sebenarnya",
      ],
      reason:
        "Setiap rilis Play Store melewati peninjauan, jadi setiap tebakan memakan satu hari. Log menunjukkan penyebab sebenarnya: ada build lain yang dibuat dari mesin tanpa environment yang sama. Sejak itu, variabel didaftarkan per environment dengan eas env, bukan disimpan di .env lokal masing-masing developer.",
    },
    {
      title: "Pilih library video yang masih dirawat untuk edit di dalam aplikasi",
      role: "Keputusan saya, dengan koreksi dari ketua proyek",
      context: "Pengguna perlu memotong klip, mematikan suaranya, dan menyimpannya ke galeri.",
      options: [
        "react-video-trimmer: ternyata hanya untuk web",
        "expo-av: sudah deprecated, seperti yang ditunjukkan ketua proyek",
        "expo-video bersama expo-video-thumbnails",
      ],
      reason:
        "Library ini masih dirawat dan berjalan di build Expo yang sudah kami punya, tanpa perlu eject ke kode native.",
    },
  ],
  lesson:
    "Saya pernah kehilangan password upload keystore Android, yang membuat pembaruan tertahan sampai kunci baru disetujui. Sekarang kredensial rilis disimpan di tempat bersama yang aman sejak hari pertama.",
};
