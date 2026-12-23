import type { ProjectTranslation } from "@/types/project";

export const laravelToGo: ProjectTranslation = {
  title: "Migrasi API Laravel ke Go",
  role: "Di PT Sukses Sistem Nusantara (EstontInc): ketua proyek menetapkan tujuan dan batasan; saya mengerjakan migrasi dan verifikasinya",
  period: "Nov 2026",
  problem:
    "API Laravel production milik platform pendidikan kedokteran harus lebih cepat dan lebih hemat RAM, sementara sistem lain sudah bergantung pada bentuk responsnya yang persis.",
  solution:
    "Memigrasikan 295 endpoint ke Go dengan standard library (net/http dengan ServeMux Go 1.22+), di branch terpisah, dengan hasil pengujian didokumentasikan di README.",
  result:
    "295 endpoint digabungkan dan dirilis pada 28 November 2026, dengan integrasi yang ada tetap berjalan",
  stack: "Go (net/http), Redis, Laravel (asal)",
  decisions: [
    {
      title: "Standard library, bukan web framework",
      role: "Keputusan ketua proyek, saya yang mengerjakan",
      context:
        "Saya bertanya sebelum menulis kode: net/http, atau framework seperti Gin, Echo, atau chi?",
      options: [
        "Framework, supaya kode routing lebih cepat ditulis",
        "net/http dengan ServeMux bawaan",
      ],
      reason:
        "Lebih cepat dan lebih hemat RAM, sesuai tujuan migrasi, dan lebih sedikit dependensi yang bisa terkena CVE.",
    },
    {
      title: "Samakan dengan production, bukan dengan laptop saya",
      role: "Keputusan saya",
      context:
        "Perilakunya harus tetap identik. Lapisan cache yang berbeda dari production baru akan rusak setelah dirilis.",
      options: [
        "Memakai cache driver apa pun yang ada di lokal saya",
        "Menanyakan cache driver yang dipakai production (Redis) dan menyamakannya",
      ],
      reason: '"Perilaku identik" harus berarti identik dengan production.',
    },
    {
      title: "Sinkronkan ulang dengan kode lama sebelum menguji",
      role: "Keputusan saya",
      context: "Repo Laravel terus menerima perbaikan selama migrasi berlangsung.",
      options: [
        "Menguji terhadap salinan kode saat saya mulai",
        "Menarik Laravel terbaru, memindahkan perbaikan barunya ke Go, lalu menguji",
      ],
      reason:
        "Kalau tidak, versi Go diam-diam akan memunculkan lagi bug yang sudah pernah diperbaiki.",
    },
  ],
  lesson:
    "Saya akan membuat pengujian kontrak otomatis sejak hari pertama, yang membandingkan respons Laravel dan Go per endpoint. Dengan 295 endpoint, pengecekan manual itu lambat dan rawan salah.",
};
