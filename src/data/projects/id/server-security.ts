import type { ProjectTranslation } from "@/types/project";

export const serverSecurity: ProjectTranslation = {
  title: "Pemeriksaan keamanan server",
  role: "Di PT Sukses Sistem Nusantara (EstontInc): analisis oleh saya; ketua proyek yang menjalankan pembaruan",
  period: "Okt 2026",
  problem: "Server production menjalankan versi perangkat lunak yang sudah usang.",
  solution:
    "Mengidentifikasi versi PHP yang rentan, menulis langkah pembaruan, dan menetapkan versi minimum Node.js yang aman.",
  result: "2 server production tercakup",
  decisions: [
    {
      title: "Sebutkan dulu versi yang harus dipasang, baru jelaskan alasannya",
      role: "Keputusan saya, setelah mendapat masukan",
      context:
        "Untuk kerentanan zlib/Brotli di Node.js, tulisan pertama saya menjelaskan serangannya secara rinci. Ketua proyek meminta kesimpulannya: versi mana, diganti ke apa.",
      options: [
        "Penjelasan panjang tentang kerentanannya",
        "Versi minimum yang sudah ditambal per jalur rilis, ditambah mitigasi sementara sampai pembaruan dilakukan",
      ],
      reason:
        "Orang yang mengeksekusi butuh nomor versi, bukan kuliah. Mitigasinya adalah mematikan dekompresi permintaan di body parser dan menolak permintaan berenkode Brotli di reverse proxy.",
    },
    {
      title: "Periksa dampaknya sebelum membunyikan alarm",
      role: "Keputusan saya",
      context: "Muncul peringatan keamanan TLS untuk SDK Dart/Flutter.",
      options: [
        "Memperlakukannya sebagai hal mendesak di semua proyek",
        "Memeriksa teknologi kami lebih dulu",
      ],
      reason:
        "Semua aplikasi mobile kami memakai React Native, jadi kami tidak terdampak, dan tidak ada yang kehilangan satu hari kerja karenanya.",
    },
  ],
  lesson: "Mulai dari jawabannya, baru penjelasannya.",
};
