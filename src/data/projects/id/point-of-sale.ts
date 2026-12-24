import type { ProjectTranslation } from "@/types/project";

export const pointOfSale: ProjectTranslation = {
  title: "Kasir yang cukup memakai satu HP",
  card: {
    problem:
      "Staf punya tugas berbeda-beda, dan kasir perlu memindai serta mencetak tanpa banyak alat.",
    solution:
      "Aplikasi kasir di HP dengan pemindaian barcode lewat kamera dan cetak struk Bluetooth. Hak akses dibedakan untuk 5 peran.",
    result: "Satu HP untuk memindai, menerima pembayaran, dan mencetak struk.",
  },
  role: "Developer tunggal untuk PT Eleanor Project Global Indonesia (Eleanor Farm & Shanie Hijab), bekerja langsung dengan pemilik usaha",
  period: "Mar 2024 – Okt 2026",
  problem:
    "Bisnis membutuhkan backend POS yang aman untuk berbagai peran staf, dan aplikasi kasir di HP yang bisa memindai dan mencetak.",
  solution:
    "REST API dengan login JWT untuk 5 peran, ditambah aplikasi kasir React Native dengan pemindaian barcode lewat kamera dan cetak struk Bluetooth.",
  result: "5 peran lewat satu API · 1 HP untuk memindai, checkout, dan mencetak",
  decisions: [
    {
      title: "Perbaiki cara struk dicetak, bukan ganti printernya",
      role: "Keputusan saya",
      context:
        "Versi pertama adalah kasir web, dan di laptop saya cetaknya lancar. Setelah dipasang di hosting, tombol cetak tidak berfungsi. Library cetaknya berkomunikasi dengan printer dari server. Di localhost, server dan printer ada di mesin yang sama, tetapi server hosting tidak bisa menjangkau printer yang ada di toko. Pemilik usaha bertanya apakah perlu membeli printer lain (sekitar Rp1 juta). Lalu muncul dua masalah kecil: driver 58 mm mencetak struk terlalu panjang sementara driver 80 mm memotongnya terlalu cepat, dan angka total terpotong karena kode saya mengabaikan margin yang ditambahkan printer.",
      options: [
        'Membeli printer lain yang "mendukung cetak dari web"',
        "Mencetak lewat browser, dengan layout dan margin disesuaikan dengan lebar kertas (sistem pertama)",
        "Aplikasi Android native yang terhubung langsung ke printer Bluetooth (sistem kedua, 2026)",
      ],
      reason:
        "Masalahnya ada di arsitektur: siapa yang bisa menjangkau printer. Merek printernya tidak ada hubungannya, jadi printer baru akan gagal dengan cara yang sama. Pemilik usaha bersyukur karena biaya itu bisa dihemat. Saya menyesuaikan struk dan label barcode 40 × 30 mm dengan area cetak masing-masing kertas. Untuk sistem kedua, saya memindahkan pemindaian dan pencetakan ke aplikasi HP, sehingga jarak antara server dan printer hilang sepenuhnya.",
    },
    {
      title: "Sesuaikan barcode dengan label, bukan membeli label lebih besar",
      role: "Keputusan saya",
      context:
        "Staf sudah mencetak banyak label ketika sebagian tidak bisa dipindai. Saya mengecek langsung di lokasi bersama admin. Kegagalan pertama ternyata bukan karena label: sistem tidak menampilkan semua barang, jadi label yang sudah dicetak masih bisa dipakai. Kegagalan berikutnya berasal dari SKU panjang dengan tanda hubung, yang membuat garis barcode terlalu rapat di label 58 mm.",
      options: [
        "Label lebih besar, yang berarti kertas baru dan mungkin printer baru",
        "Membatasi SKU di bawah 10 karakter tanpa tanda hubung",
        "Menambahkan input SKU manual sebagai cadangan saat pemindaian gagal",
      ],
      reason:
        "Format yang lebih pendek berjalan di perangkat yang sudah mereka punya. Input manual menjaga checkout tetap jalan saat label rusak, yang menurut pemilik usaha sering terjadi. Fitur cadangan itu diminta oleh pemilik usaha, dan saya menawarkannya sebagai tambahan kecil berbayar.",
    },
    {
      title: "Urutkan katalog sesuai cara staf mencari produk",
      role: "Keputusan saya",
      context:
        "Produk terlihat acak: ukuran M, lalu L, lalu M lagi. Urutannya memakai UUID yang memang acak, bukan urutan staf mengunggahnya.",
      options: [
        "Mengurutkan berdasarkan SKU",
        "Menanyakan cara klien menamai produk, lalu mengurutkan berdasarkan nama dengan 25–50 produk per halaman",
      ],
      reason:
        "Saya bertanya sebelum mengubah urutan, dan ternyata urutan SKU tidak mengikuti urutan nama. Mengurutkan berdasarkan nama membuat varian dari model yang sama tetap berdekatan.",
    },
    {
      title: "Bagikan gambar produk lewat API, bukan folder bersama",
      role: "Keputusan saya, berawal dari pertanyaan klien",
      context:
        "Kasir berjalan di domainnya sendiri dan membutuhkan foto produk dari aplikasi gudang. Kedua aplikasi memakai database yang sama, tetapi gambarnya berupa file di folder aplikasi gudang. Kasir bisa membaca teks dan angka, tetapi tidak bisa membaca filenya.",
      options: [
        "Menyalin file gambar ke aplikasi kasir",
        "Backend gudang menyediakan URL gambar lewat API",
      ],
      reason:
        "Satu sumber kebenaran untuk gambar. Foto yang diperbarui di gudang langsung muncul di kasir tanpa sinkronisasi.",
    },
  ],
  lesson:
    "Sebelum klien membeli perangkat, saya akan menguji cetak di hosting sebenarnya dengan printer pinjaman; di proyek ini printernya sudah dibeli sebelum saya tahu batasan library-nya. Saya juga akan menyepakati format SKU dengan klien sebelum label pertama dicetak dan memvalidasinya di form input, karena kali ini aturannya baru ada setelah ratusan label.",
};
