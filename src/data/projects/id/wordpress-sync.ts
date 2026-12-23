import type { ProjectTranslation } from "@/types/project";

export const wordpressSync: ProjectTranslation = {
  title: "Sinkronisasi produk WordPress ke CMS",
  role: "Developer di PT Sukses Sistem Nusantara (EstontInc), bersama seorang ketua proyek",
  period: "Mei 2025",
  problem:
    "Di marketplace aset desain, produk disinkronkan dari API WordPress ke CMS Laravel: sebagian gagal diimpor, server selalu melaporkan berhasil, sinkronisasi besar terkena timeout, dan klien khawatir ada duplikat.",
  solution:
    "Memperbaiki data di sumbernya, mengganti timeout tetap dengan pengambilan per halaman, menampilkan error yang sebenarnya, dan membuat sinkronisasi ulang idempotent.",
  result:
    "Menjalankan ulang sinkronisasi tidak lagi membuat duplikat, dan item yang gagal muncul di riwayat sinkronisasi",
  decisions: [
    {
      title: "Perbaiki data sumber, bukan melonggarkan skema",
      role: "Diagnosis saya, keputusan bersama ketua proyek",
      context:
        "Log menunjukkan pelanggaran foreign key pada collection_id = 0. API mengirim produk tanpa kategori.",
      options: [
        "Membuat relasinya nullable supaya semuanya bisa diimpor",
        "API melewati produk tanpa kategori, dan hal itu dilaporkan ke pemilik API",
      ],
      reason:
        "CMS penuh produk tanpa kategori lebih buruk daripada laporan singkat berisi item yang dilewati.",
    },
    {
      title: "Ambil data per halaman, bukan menaikkan timeout",
      role: "Keputusan ketua proyek setelah peninjauan",
      context: "Awalnya saya menaikkan timeout tetap. Ketua proyek menolaknya saat peninjauan.",
      options: [
        "Timeout tetap yang lebih besar",
        "Pengambilan per halaman atau AJAX, dengan overlay loading yang mencegah pindah halaman di tengah sinkronisasi",
      ],
      reason: "Timeout yang lebih besar hanya menunda kegagalan seiring katalog bertambah.",
    },
    {
      title: "Berhenti melaporkan berhasil saat sinkronisasi gagal",
      role: "Keputusan saya",
      context:
        "Controller selalu mengembalikan 200, jadi sinkronisasi yang gagal terlihat berhasil di server.",
      options: [
        "Membiarkannya, dan melakukan debug dari laporan pengguna",
        "try/catch dengan respons error yang sebenarnya, ditambah log kegagalan per item di riwayat sinkronisasi",
      ],
      reason:
        "Status 200 yang menyesatkan membuat kami menebak lebih lama daripada waktu yang dibutuhkan bug itu sendiri.",
    },
  ],
  smallerCalls: [
    "Menjalankan ulang sinkronisasi mengganti data lama, bukan menambahinya, jadi produk tidak terduplikasi.",
    "API key dipindahkan dari kode ke .env.",
  ],
  lesson:
    "Setiap endpoint yang saya tulis sekarang mengembalikan kode status yang jujur sejak hari pertama.",
};
