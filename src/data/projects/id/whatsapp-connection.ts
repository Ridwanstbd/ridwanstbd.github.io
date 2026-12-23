import type { ProjectTranslation } from "@/types/project";

export const whatsappConnection: ProjectTranslation = {
  title: "Koneksi WhatsApp di dasbor e-commerce AI",
  role: "Developer di PT Sukses Sistem Nusantara (EstontInc), bersama seorang ketua proyek",
  period: "Agu 2025",
  problem:
    "QR code untuk menghubungkan akun WhatsApp selalu ditolak saat dipindai, padahal endpoint yang sama berjalan di Swagger.",
  solution:
    "Melacak bug sampai ke transformasi data buatan saya sendiri, lalu memperbaiki penanganan status, polling chat, dan edit varian produk di modul yang sama.",
  result: "Koneksi WhatsApp dan modul chat berjalan sebelum rilis klien",
  decisions: [
    {
      title: "Curigai transformasi buatan sendiri lebih dulu",
      role: "Keputusan saya, ketua proyek membantu mempersempit penyebabnya",
      context:
        "Swagger membuktikan backend-nya benar, jadi bug ada di antara respons API dan layar. Dugaan pertama saya, interval polling status, ternyata salah. Membuka URL QR secara manual lalu memindainya berhasil.",
      options: [
        "Tetap memakai komponen Image, dengan konfigurasi tambahan",
        "Menampilkan data QR persis seperti yang diterima, tanpa decodeURIComponent",
      ],
      reason:
        "QR code adalah data yang harus diteruskan apa adanya, bukan gambar untuk dioptimalkan. Langkah decode yang saya tambahkan justru merusaknya.",
    },
  ],
  smallerCalls: [
    "Status koneksi dibaca dari tingkat yang salah di respons (status, seharusnya data.status).",
    "Polling chat setiap 3 detik berbenturan dengan infinite scroll ke atas, dan endpoint riwayat terpanggil tiga kali. Keduanya sudah diperbaiki.",
    "Mengedit produk membuat ulang variannya dengan ID acak karena ID varian tidak ada di payload. Sekarang ID-nya dikirim, memakai PUT.",
    "Endpoint pembatalan pesanan hanya menerima dua status pertama. Saya mendokumentasikannya supaya tidak dikira bug frontend.",
  ],
  lesson:
    "Setiap transformasi yang saya tambahkan ke data API masuk ke sebuah daftar. Saat ada yang rusak, daftar itu yang pertama saya periksa.",
};
