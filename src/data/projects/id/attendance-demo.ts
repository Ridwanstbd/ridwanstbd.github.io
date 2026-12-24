import type { ProjectTranslation } from "@/types/project";

export const attendanceDemo: ProjectTranslation = {
  title: "Absensi yang tetap jalan saat internet mati",
  card: {
    problem:
      "Karyawan datang tepat waktu, tetapi aplikasinya gagal. Ia tercatat telat dan gajinya dipotong.",
    solution: "Demo yang bisa Anda coba sendiri, sebagai karyawan dan sebagai HR.",
    result: "",
  },
  role: "Perancang produk dan pengembang, dengan bantuan AI",
  period: "Des 2026",
  problem:
    "Karyawan Anda datang tepat waktu, tetapi aplikasi absennya gagal. Ia tercatat telat, gajinya dipotong, dan HR yang harus menangani protesnya. Keluhan seperti ini sering muncul di ulasan publik aplikasi HR di Indonesia.",
  solution:
    "Demo yang bisa Anda coba sendiri, sebagai karyawan dan sebagai HR. Lihat apa yang terjadi saat internet mati, lokasi terbaca salah, atau sistem terganggu di hari gajian. Semua gangguannya hanya simulasi.",
  result: "Bisa langsung dicoba dari HP atau laptop, tanpa daftar atau instal",
  stack: "HTML, CSS, JavaScript tanpa framework, localStorage, Cloudflare Pages",
  coverAlt:
    'Demo HadirPasti menampilkan HP karyawan dan layar HR berdampingan, dengan satu absen berstatus "Perlu ditinjau"',
  decisions: [
    {
      title: "Demo langsung terbuka, tanpa membuat akun",
      role: "Keputusan saya",
      context:
        "Pemilik usaha harus bisa mencoba demo kapan saja, tanpa membuat janji atau menunggu dipandu. Demo ini juga tidak boleh memakan biaya bulanan hanya supaya tetap bisa dibuka.",
      options: [
        "Membangunnya seperti aplikasi lengkap dengan database pusat (React dan Supabase)",
        "Membuat satu halaman yang menyimpan data contoh di perangkat masing-masing pengunjung",
      ],
      reason:
        "Anda klik link-nya dan langsung mencoba. Apa pun yang Anda coba tidak memengaruhi pengunjung lain. Konsekuensinya, dua perangkat tidak bisa berbagi data, jadi HP karyawan dan layar HR ditampilkan di halaman yang sama.",
    },
    {
      title: "Jangan hukum karyawan saat HP salah membaca lokasi",
      role: "Keputusan saya",
      context:
        "HP bisa menunjukkan karyawan berada jauh dari tempat kerja, padahal ia sudah sampai. Kalau sistem terlalu ketat, karyawan yang jujur dirugikan. Kalau terlalu longgar, HR tidak tahu absen mana yang perlu dicek.",
      options: [
        "Menolak semua absen yang terbaca terlalu jauh",
        "Menerima semua absen tanpa diperiksa",
        'Menerima absennya, tetapi memberi tanda "perlu ditinjau" untuk HR',
      ],
      reason:
        "Absen karyawan tetap tercatat, dan keputusan akhirnya ada di tangan HR, bukan mesin. Konsekuensinya, HR punya sedikit tambahan absen untuk dicek.",
    },
  ],
  smallerCalls: [
    "Anda bisa mengunduh contoh file gaji yang bisa dibuka di Excel dan contoh slip gaji PDF. Semua nama, jam, dan angka gajinya fiktif.",
    "Ini demo, bukan produk jadi. Demo ini belum menghubungkan beberapa perangkat, mengenali wajah, atau menghitung PPh 21 dan BPJS.",
  ],
};
