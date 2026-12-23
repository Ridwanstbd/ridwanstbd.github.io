import type { ProjectTranslation } from "@/types/project";

export const coursePlatformApi: ProjectTranslation = {
  title: "REST API untuk platform kursus bahasa Jepang",
  role: "Developer di PT Sukses Sistem Nusantara (EstontInc), bersama seorang ketua proyek",
  period: "Des 2025 – Feb 2026",
  problem: "Platform membutuhkan backend untuk unggah file dan pelacakan aktivitas belajar.",
  solution:
    "9+ endpoint Node.js termasuk unggah file dan pelacakan aktivitas belajar, diserahkan bersama koleksi Postman.",
  result: "Tanggapan positif dari klien saat peninjauan",
  decisions: [
    {
      title: "Simpan isi pelajaran sebagai data, bukan file unggahan",
      role: "Keputusan ketua proyek, saya yang mengerjakan",
      context:
        "Bagian-bagian kursus disusun di Excel. Pemahaman pertama saya adalah menyimpan file yang diunggah beserta path-nya.",
      options: [
        "Menyimpan file Excel dan path-nya",
        "Mengolah sheet saat diunggah dan menyimpan isinya sebagai JSON di data bagian tersebut",
      ],
      reason:
        "Aplikasi menampilkan dan mencari isinya. Tidak ada yang membutuhkan file aslinya, dan JSON bisa dibaca tanpa mengolah spreadsheet di setiap permintaan.",
    },
    {
      title: "Hitung durasi aktivitas di server saat aktivitas selesai",
      role: "Keputusan saya",
      context:
        "Aplikasi melacak berapa lama peserta belajar di satu bagian, dengan satu panggilan saat mulai dan satu saat selesai.",
      options: [
        "Membiarkan aplikasi mengirim durasinya",
        "Mencatat waktu mulai saat mulai, lalu menghitung durasi saat selesai",
      ],
      reason:
        "Kedua waktu dicatat oleh server, jadi durasinya tidak bisa meleset karena jam perangkat.",
    },
  ],
  smallerCalls: [
    "Saya sempat menambahkan Prisma, lalu ketua proyek meminta saya membatalkannya karena terlalu berat untuk proyek ini. Skrip migrasi yang sudah ada tetap dipakai.",
  ],
};
