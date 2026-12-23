import type { ProjectTranslation } from "@/types/project";

export const analyticsDashboard: ProjectTranslation = {
  title: "Dasbor analitik",
  role: "Developer di PT Sukses Sistem Nusantara (EstontInc), bersama seorang ketua proyek",
  period: "Mar 2025",
  problem:
    "Tim perlu melihat pertumbuhan pengguna, pemakaian AI, dan perubahan paket langganan di satu tempat.",
  solution:
    "5+ grafik pertumbuhan pengguna dan log pemakaian AI, termasuk grafik perpindahan paket yang logika perhitungannya saya rancang.",
  result: "Logika metrik khusus, bukan sekadar grafik",
  decisions: [
    {
      title: "Simpulkan paket dari jumlah yang dibayar",
      role: "Keputusan saya (rentang harga dari ketua proyek)",
      context:
        'Grafik harus menampilkan perpindahan bulanan→tahunan, tahunan→bulanan, dan "tetap", padahal tabel transaksi tidak punya kolom paket.',
      options: [
        "Menambah kolom paket dan mengisi data lama secara manual",
        "Mengelompokkan setiap transaksi berdasarkan rentang jumlahnya (bulanan atau tahunan)",
      ],
      reason:
        "Cara ini langsung berlaku untuk data yang sudah ada. Saya menjelaskan logikanya lewat rekaman layar sebelum masuk ke production.",
    },
    {
      title: 'Hitung "tetap" hanya saat perpanjangan',
      role: "Keputusan saya",
      context:
        'Ketua proyek bertanya: kalau seseorang membayar bulanan empat bulan berturut-turut, apakah bulan pertama dihitung "tetap"?',
      options: [
        'Menghitung setiap pembayaran bulanan sebagai "tetap bulanan"',
        'Menghitung "tetap" hanya kalau periode sebelumnya memakai paket yang sama',
      ],
      reason:
        "Bulan pertama adalah pelanggan baru, bukan pelanggan yang bertahan. Menghitungnya akan menggelembungkan angka retensi.",
    },
    {
      title: "Bandingkan bulan kalender penuh, bukan jumlah hari",
      role: "Keputusan ketua proyek; saya mengusulkan jumlah hari",
      context:
        "Filter tanggal membuat angka periode sebelumnya melompat dari 4 ke 27, karena Februari hanya punya 28 hari.",
      options: [
        "Membandingkan periode berdasarkan jumlah hari (usulan saya)",
        "Memeriksa apakah rentang yang dipilih adalah satu bulan kalender penuh",
      ],
      reason:
        "Pengguna berpikir dalam bulan, bukan hari. Angka yang bergeser mengikuti panjang bulan terlihat seperti bug bagi mereka.",
    },
  ],
  smallerCalls: [
    "Notifikasi error dikirim ke Discord hanya saat ada kegagalan. Permintaan baca tidak lagi mengirim pesan, jadi salurannya tetap enak dibaca.",
  ],
};
