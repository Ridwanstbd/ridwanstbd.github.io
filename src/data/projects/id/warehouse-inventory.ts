import type { ProjectTranslation } from "@/types/project";

export const warehouseInventory: ProjectTranslation = {
  title: "Stok beberapa gudang yang harus selalu cocok",
  card: {
    problem:
      "Barang tersebar di beberapa gudang, dan jumlahnya harus tetap benar setiap kali ada yang masuk, keluar, atau pindah.",
    solution:
      "Sistem stok dengan 9 modul, termasuk penyesuaian stok dan laporan PDF. Jumlah stok berubah bersama setiap pergerakan barang.",
    result: "Dipakai setiap hari sejak Januari 2024.",
  },
  role: "Developer tunggal untuk PT Eleanor Project Global Indonesia (Eleanor Farm), bekerja langsung dengan pemilik usaha",
  period: "Jan 2024 – Okt 2024, dirawat sejak itu",
  problem: "Stok tersebar di beberapa gudang dan harus tetap benar setelah setiap pergerakan.",
  solution:
    "9 modul termasuk penyesuaian stok dan laporan PDF; saldo stok diperbarui oleh trigger MySQL dalam transaksi yang sama.",
  result: "Dipakai setiap hari di production sejak Januari 2024",
  stack: "PHP, trigger MySQL, laporan PDF",
  decisions: [
    {
      title: "Pisahkan data produk dari stok per gudang",
      role: "Keputusan saya",
      context:
        "Dua keluhan ternyata punya akar masalah yang sama. Mengubah harga produk membuat stoknya menjadi nol. Setelah gudang ditambah, sebagian SKU tidak berkurang saat barang keluar. Detail produk dan stok berada di satu baris data dan diubah lewat satu form, padahal satu kolom stok tidak bisa menggambarkan beberapa gudang.",
      options: [
        "Menambal setiap bug di form",
        "Memisahkan datanya: tabel produk (SKU, nama, deskripsi, harga) dan tabel stok gudang (SKU, ID gudang, jumlah)",
      ],
      reason:
        "Stok melekat pada pasangan produk dan gudang, bukan pada produk saja. Bug harga memang saya tambal dulu karena mendesak, tetapi tambalan tidak akan membuat multi-gudang berjalan. Pemilik usaha khawatir datanya hilang, jadi saya membuat cadangan data sebelum migrasi dan memastikan seluruh riwayat masuk/keluar tetap utuh.",
    },
    {
      title: "Simpan saldo stok di database, bukan di kode aplikasi",
      role: "Keputusan saya",
      context:
        "Setiap barang masuk, keluar, dan penyesuaian harus mengubah saldo, dan saldo tidak boleh menyimpang dari riwayat pergerakan.",
      options: [
        "Memperbarui saldo di setiap controller yang mencatat pergerakan",
        "Trigger MySQL yang memperbarui saldo dalam transaksi yang sama dengan pergerakannya",
      ],
      reason:
        'Trigger tidak bisa terlewat karena satu baris yang lupa ditulis di fitur baru. Saat saya kemudian menambahkan "menghapus transaksi keluar mengembalikan stok", saldonya tetap benar tanpa menyentuh semua jalur kode.',
    },
  ],
  smallerCalls: [
    "Harga modal dan margin hanya terlihat oleh super admin. Staf tidak membutuhkannya, dan pemilik usaha tidak ingin membagikannya.",
    "Harga sama di semua gudang, jadi halaman produk menampilkan satu harga dan daftar gudang yang punya barangnya.",
    "Harga diubah dari desimal ke bilangan bulat. Rupiah tidak memakai sen, dan angka desimalnya membingungkan staf.",
    "Notifikasi pergerakan dikirim ke Telegram, dengan stok masuk dan stok keluar sebagai pesan terpisah supaya mudah dibaca sekilas.",
  ],
  lesson:
    "Saya akan memisahkan produk dan stok sejak versi pertama. Bug harga itu sampai mengenai data asli, dan stok yang terlanjur menjadi nol harus dimasukkan ulang secara manual.",
};
