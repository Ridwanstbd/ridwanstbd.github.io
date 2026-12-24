import type { ProjectTranslation } from "@/types/project";

export const affiliateSystem: ProjectTranslation = {
  title: "Pengecekan afiliasi TikTok yang memakan satu jam",
  /** Tambahkan nama usaha tempat sistem ini dipakai kalau sudah pasti. */
  typeLabel: "Proyek skripsi",
  card: {
    problem: "Supervisor pemasaran mengecek aktivitas afiliasi satu per satu secara manual.",
    solution: "Dasbor yang menghitung untung-rugi kerja sama afiliasi dan terhubung ke data kurir.",
    result: "Dari 1 jam menjadi 10 menit per pengecekan.",
  },
  role: "Developer tunggal untuk PT Eleanor Project Global Indonesia (Eleanor Farm), bekerja langsung dengan pemilik usaha",
  period: "Feb – Jul 2026",
  problem:
    "Supervisor pemasaran mengecek aktivitas afiliasi secara manual; setiap putaran memakan waktu sekitar satu jam.",
  solution:
    "Dasbor analisis ROI dengan integrasi API kurir, dibangun dari awal sampai akhir dengan UML dan proses Waterfall (skripsi, Mar–Jul 2026).",
  result: "1 jam → 10 menit per pengecekan (−83%) · SUS 91,35 (Sangat Baik, 21 responden)",
  stack: "Laravel, MySQL, API kurir",
  decisions: [
    {
      title: "Pastikan masalah sebenarnya sebelum membangun apa pun",
      role: "Keputusan saya",
      context:
        "Arahannya hanya satu kalimat: butuh sistem untuk mengelola afiliasi TikTok. Tafsiran pertama saya adalah alat pelaporan: admin mengunggah laporan CSV dari TikTok, backend mengolahnya, lalu dasbor menampilkan performanya.",
      options: [
        "Membangun impor CSV dan dasbor analitik berdasarkan tafsiran saya sendiri atas arahan itu",
        "Menuliskan asumsi saya, mengirimkannya ke pemilik usaha untuk dikoreksi, dan terus bertanya sampai masalah intinya jelas",
      ],
      reason:
        'Pemilik usaha mengoreksi saya: data penjualan sudah ada di sisi penjual, jadi impor CSV hanya akan menduplikasinya. Masalah sebenarnya ada di operasional. Permintaan sampel dan setoran link video dari afiliasi tercecer di berbagai chat WhatsApp. Ruang lingkupnya berubah dari "dasbor analitik" menjadi "alur permintaan sampel dan pelaporan video". Kalau saya membangun dari asumsi pertama, hasilnya adalah pengolah data yang tidak dibutuhkan siapa pun.',
    },
    {
      title: "Tanyakan aturan bisnisnya, jangan mengarang",
      role: "Keputusan saya",
      context:
        "Afiliasi yang melanggar aturan bisa masuk blacklist. Kode bisa memperlakukan blacklist sebagai permanen atau bisa direset, dan masing-masing pilihan mengubah cara kerja admin.",
      options: [
        "Memilih salah satu perilaku di kode dan membiarkan klien mengetahuinya belakangan",
        "Bertanya ke pemilik usaha sebelum mengerjakan: apakah blacklist bisa direset, atau permanen?",
      ],
      reason:
        "Ini kebijakan bisnis, bukan detail teknis. Kalau tebakan saya salah, masalahnya muncul begitu ada afiliasi pertama yang mengajukan keberatan.",
    },
  ],
  lesson:
    "Untuk setiap permintaan baru, sekarang saya menulis ringkasan masalah satu paragraf dan meminta persetujuan sebelum merancang satu layar pun.",
};
