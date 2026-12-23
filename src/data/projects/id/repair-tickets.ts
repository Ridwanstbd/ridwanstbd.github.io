import type { ProjectTranslation } from "@/types/project";

export const repairTickets: ProjectTranslation = {
  title: "Sistem inventaris & tiket perbaikan",
  role: "Developer di PT Sukses Sistem Nusantara (EstontInc), bersama seorang ketua proyek",
  period: "Apr – Agu 2026",
  problem:
    "Empat peran pengguna harus mengelola suku cadang habis pakai dan tiket perbaikan tanpa saling mengganggu.",
  solution:
    "Akses berbasis peran dan CRUD untuk suku cadang habis pakai, diuji per modul dan per peran.",
  result: "9 bug ditemukan dan diperbaiki sebelum dirilis",
  decisions: [
    {
      title: "Uji setiap aksi sebagai setiap peran, dan catat akar masalahnya",
      role: "Keputusan saya",
      context:
        "Setelah perombakan besar di FE dan BE, sistem harus siap didemokan keesokan harinya.",
      options: [
        "Mencoba alur utama saja sebagai admin",
        "Menjalankan setiap aksi sebagai setiap peran, dan mencatat setiap bug beserta penyebab dan perbaikannya",
      ],
      reason:
        "Bug bersembunyi di peran yang tidak Anda pakai untuk login. Tiga contohnya: form yang gagal tanpa pesan karena kolom alamat divalidasi wajib tetapi tidak diberi tanda bintang; durasi kerja yang hilang karena blok $appends di Eloquent terhapus; teknisi yang tidak bisa memulai tiket karena arrived_at wajib diisi, diperbaiki dengan nilai bawaan di config.",
    },
    {
      title: "Beri jalan pintas tanpa mengubah alur kerja",
      role: "Keputusan saya",
      context:
        "Klien ingin admin gudang bisa menambah barang langsung, melewati alur persetujuan permintaan, tetapi meminta alurnya sendiri tetap sama.",
      options: [
        "Menulis ulang alur permintaan supaya bisa menambah langsung",
        "Memberi izin lewat sepasang seeder, satu untuk memberi dan satu untuk mencabut",
      ],
      reason:
        "Jalan pintas ini bisa dimatikan dengan satu perintah, tanpa rilis ulang atau perubahan kode, kalau klien berubah pikiran.",
    },
    {
      title: "Pilih suku cadang per unit fisik, bukan per produk",
      role: "Keputusan bersama ketua proyek",
      context:
        'Suku cadang habis pakai menggantikan kolom "kategori kerusakan" di tiket. Produk seperti UPS bisa punya beberapa unit, masing-masing dengan nomor seri dan status sendiri.',
      options: [
        "Daftar suku cadang terpisah yang tidak terhubung dengan produk yang ada",
        "Menghubungkan suku cadang ke produk yang ada, dan menampilkan unit yang tersedia berdasarkan nomor seri",
      ],
      reason:
        "Ketersediaan melekat pada unit fisiknya. Kalau yang dipilih produknya, sistem tidak tahu unit mana yang dipakai.",
    },
  ],
};
