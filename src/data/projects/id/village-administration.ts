import type { ProjectTranslation } from "@/types/project";

export const villageAdministration: ProjectTranslation = {
  title: "Sistem administrasi desa",
  role: "Penanggung jawab web di tim KKN (Nov – Des 2025), lalu pekerjaan lanjutan berbayar untuk pemerintah desa (Mei – Okt 2026)",
  period: "Nov 2025 – Okt 2026",
  problem:
    "Warga harus datang langsung untuk mengurus surat, dan isi website bergantung pada developer.",
  solution:
    "Surat diproses dari perangkat apa pun; staf mengelola sendiri 5 jenis konten. Berawal dari proyek KKN, lalu dikembangkan dengan modul informasi publik (PPID) sebagai pekerjaan berbayar terpisah.",
  result: "Aktif di domain resmi desa.id sejak Juni 2026",
  decisions: [
    {
      title: "Perangkat desa bisa menambah jenis surat baru tanpa developer",
      role: "Keputusan saya",
      context:
        "Warga harus datang ke kantor, mengisi data dengan tangan, menunggu staf mengetik surat, lalu kembali untuk mengambilnya. Statusnya tidak bisa dilacak dan data yang sama diketik ulang untuk setiap surat. Setelah tim KKN pergi, tidak akan ada developer di desa.",
      options: [
        "Satu form dan template yang ditanam di kode per jenis surat: cepat untuk beberapa yang pertama, tetapi setiap jenis baru butuh developer",
        "Template dinamis: staf mengunggah file Word berisi placeholder, menentukan kolom dan aturan lampirannya, lalu form permohonan dibuat dari definisi itu; surat .docx dihasilkan dengan PhpWord",
      ],
      reason:
        "Ukuran keberhasilannya adalah desa bisa terus menambah jenis surat setelah kami pergi. Staf sudah terbiasa bekerja dengan Word, jadi tata letak surat tetap di tangan mereka.",
    },
    {
      title: "Layani warga yang datang langsung lewat sistem yang sama",
      role: "Keputusan saya",
      context:
        "Sebagian warga tidak punya HP atau akun, tetapi permohonan mereka tetap perlu dicatat dan dilaporkan.",
      options: [
        "Tetap memakai kertas untuk warga yang datang langsung, di luar sistem",
        "Admin bisa mengajukan permohonan atas nama warga, langsung ditandai terverifikasi",
      ],
      reason:
        "Setiap surat melewati satu alur dan muncul di laporan, baik warga mengajukannya secara online maupun di loket.",
    },
    {
      title: "Notifikasi WhatsApp lewat link, bukan gateway",
      role: "Keputusan saya",
      context:
        "Warga perlu tahu saat suratnya siap atau ditolak, dan WhatsApp adalah yang benar-benar mereka baca.",
      options: [
        "WhatsApp gateway yang mengirim pesan otomatis",
        "Tombol yang membuka WhatsApp dengan pesan siap kirim",
      ],
      reason:
        "Gateway berarti biaya bulanan dan nomor khusus yang harus dirawat sendiri oleh desa. Konsekuensinya, staf tetap harus menekan tombol kirim sendiri, dan saya mendokumentasikan keterbatasan itu.",
    },
    {
      title: "Susun modul PPID berdasarkan undang-undang, bukan selera developer",
      role: "Keputusan saya, dengan perangkat desa sebagai klien",
      context:
        'Pekerjaan berbayar terpisah setelah proyek KKN. Desa wajib mempublikasikan informasi publik seperti anggaran, peraturan, dan laporan keuangan sesuai UU No. 14 Tahun 2008 tentang Keterbukaan Informasi Publik, tetapi dokumen itu belum pernah dipublikasikan dan sulit dicari. Arahan pertamanya hanya "fitur PPID". Sebelum memberi penawaran, saya bertanya apakah satu daftar biasa sudah cukup atau dokumen harus mengikuti kategori undang-undang. Klien memeriksa peraturannya dan bertanya ke desa lain yang PPID-nya sudah berjalan baik. Jawabannya adalah tiga klasifikasi dari undang-undang. Saya mengirim rancangan tampilan untuk disetujui sebelum menulis kode.',
      options: [
        "Form supaya staf membuat semua kategori sendiri: fleksibel, tetapi mereka mulai dari halaman kosong dan bisa salah klasifikasi",
        "Kategori yang saya tanam di kode: langsung siap, tetapi kaku kalau aturannya berubah",
        "Keduanya: struktur tiga tingkat (kategori → subkategori → dokumen PDF) yang sudah diisi 3 kategori dan 25 subkategori dari undang-undang, dan tetap bisa diubah staf",
      ],
      reason:
        "Desa memulai dengan struktur yang sudah sesuai peraturan, jadi staf tinggal mengunggah PDF ke tempat yang tepat, dan perubahan aturan tidak membutuhkan developer. Seeder-nya idempotent, jadi bisa dijalankan di production tanpa menduplikasi data.",
    },
  ],
  smallerCalls: [
    'Panduan suara untuk warga tunanetra memakai Web Speech API bawaan browser, tanpa library tambahan. Fitur ini dimatikan untuk admin, dan atas permintaan staf hanya membacakan isinya, tanpa awalan seperti "Link".',
    "Dokumen PPID punya status draf dan terbit; publik bisa melihat pratinjau PDF di modal atau mengunduhnya dengan nama file asli.",
    "Profil perangkat desa: alih-alih halaman profil yang panjang, saya mengusulkan CV berbentuk PDF yang dibuka dari kartu setiap pejabat. Hanya PDF yang diterima supaya bisa dibuka di modal, dan file Word ditolak dengan pesan yang jelas.",
    "Saya membantu desa menyewa hosting dan menghubungkannya ke domain desa.id lewat kementerian komunikasi, lalu menulis dokumen PRD dan FRS as-built dari source code untuk siapa pun yang merawatnya nanti.",
  ],
  lesson:
    "Saya akan menulis pengujian otorisasi otomatis sejak hari pertama: siapa yang boleh melihat dan mengubah permohonan siapa. Saat menulis dokumen as-built, peninjauan kode saya menemukan aturan akses yang perlu diperketat, dan memperbaikinya adalah langkah berikutnya. Saya juga akan menyepakati aturan tampilan (misalnya apakah subkategori kosong ditampilkan) bersamaan dengan rancangan pertama, karena yang satu itu berubah dua kali setelah rilis.",
};
