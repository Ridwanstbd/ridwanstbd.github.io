import type { HireContent } from "./types";

export const id: HireContent = {
  metadata: {
    title: "Ridwan Setio Budi | Backend & Fullstack Developer",
    description:
      "Backend dan fullstack developer dengan Laravel, Go, dan MySQL. Membangun sistem bisnis yang dipakai di production sejak Januari 2024.",
  },
  downloadCv: "Unduh CV",
  cvHref: "https://drive.google.com/uc?export=download&id=1wNNWIEMIdIGJIHkyGSjmwJmUy6Y49RyL",
  contactMe: "Hubungi saya",
  whatsappMessage: "Halo Ridwan, saya melihat halaman rekrutmen Anda dan ingin membahas posisi: ",
  hero: {
    title: "Backend & Fullstack Developer untuk sistem yang *dipakai setiap hari*",
    text: "Saya Ridwan Setio Budi. Sejak Januari 2024 saya membangun sistem stok, kasir, e-commerce, dan API, baik sendiri maupun bersama tim. Saya terbuka untuk posisi Backend atau Fullstack Developer.",
  },
  factsTitle: "Info singkat",
  facts: [
    { label: "Lokasi", value: "Magetan, Jawa Timur" },
    { label: "Jenis kerja", value: "Penuh waktu dan kontrak" },
    { label: "Lokasi kerja", value: "Remote APAC, juga bisa WFO Solo Raya dan Jawa Timur" },
    { label: "Bisa mulai", value: "7 Januari 2027" },
  ],
  proofTitle: "Sekilas *bukti*",
  proofs: [
    { stat: "295 endpoint", text: "dimigrasikan dari Laravel ke Go dan sudah di-deploy" },
    { stat: "9 modul", text: "sistem stok multi-gudang, dipakai harian sejak Januari 2024" },
    { stat: "5 peran pengguna", text: "dilayani satu API kasir" },
  ],
  projectsTitle: "Proyek *pilihan*",
  labels: {
    role: "Peran",
    when: "Waktu",
    stack: "Stack",
    link: "Tautan",
    problem: "Masalah",
    work: "Yang saya kerjakan",
    result: "Hasil",
    lesson: "Pelajaran",
  },
  projects: [
    {
      title: "Migrasi API Laravel ke Go",
      role: "Developer di PT Sukses Sistem Nusantara (EstontInc). Lead menetapkan tujuan dan batasan; saya mengerjakan migrasi dan verifikasi.",
      when: "November 2026",
      stack: "Go (net/http), Redis, Laravel",
      problem:
        "API production sebuah platform pendidikan medis perlu lebih cepat dan hemat RAM, sementara sistem lain sudah bergantung pada bentuk responsnya.",
      work: "Memigrasikan 295 endpoint ke standard library Go, menyamakan cache dengan production, dan memindahkan perbaikan terbaru dari Laravel sebelum pengujian.",
      result:
        "Seluruh 295 endpoint di-merge dan di-deploy pada 28 November 2026. Integrasi yang ada tetap berjalan.",
      lesson:
        "Lain kali saya akan membuat contract test otomatis sejak hari pertama untuk membandingkan respons Laravel dan Go.",
    },
    {
      title: "Sistem stok multi-gudang",
      role: "Developer tunggal untuk PT Eleanor Project Global Indonesia, langsung dengan pemilik usaha",
      when: "Januari sampai Oktober 2024, dirawat sampai sekarang",
      stack: "PHP, MySQL triggers, laporan PDF",
      problem:
        "Barang tersebar di beberapa gudang, dan jumlahnya harus tetap benar setiap kali barang masuk, keluar, atau pindah.",
      work: "Membangun 9 modul, memisahkan data produk dari stok per gudang, dan memperbarui saldo lewat trigger MySQL dalam transaksi yang sama.",
      result: "Dipakai setiap hari sejak Januari 2024.",
      lesson: "Data produk dan stok seharusnya saya pisahkan sejak versi pertama.",
    },
    {
      title: "E-commerce berbasis WhatsApp",
      role: "Developer tunggal untuk PT Eleanor Project Global Indonesia",
      when: "Juni 2024 sampai Oktober 2025",
      stack: "Laravel 11, Docker, API JNE",
      link: "https://eleanorfarm.com",
      problem:
        "Ongkir, resi, dan voucher diurus manual karena penjualan dilakukan lewat chat.",
      work: "Login OTP WhatsApp, integrasi JNE untuk ongkir, resi, dan pelacakan, voucher QR, serta deployment dengan Docker.",
      result: "Dikirim melalui 35 pull request yang di-review.",
    },
  ],
  moreTitle: "Proyek *lain*",
  more: [
    {
      title: "API dan aplikasi kasir",
      text: "Login JWT untuk 5 peran, scan barcode dengan kamera, dan cetak struk Bluetooth.",
      stack: "CodeIgniter 4, React Native",
    },
    {
      title: "Sinkronisasi produk WordPress ke CMS",
      text: "Sinkronisasi ulang tidak lagi membuat duplikat, dan item gagal tercatat.",
      stack: "Laravel, WordPress REST API",
    },
    {
      title: "Sistem administrasi desa",
      text: "Web lead tim KKN, lalu pekerjaan lanjutan berbayar. Live di desa.id sejak Juni 2026.",
      stack: "Laravel 10, MySQL",
      link: "https://luworo-madiunkab.desa.id",
    },
  ],
  allProjects: { label: "Lihat semua proyek", href: "/id/#karya" },
  skillsTitle: "Keahlian",
  skills: [
    { label: "Backend", value: "PHP, Laravel, CodeIgniter 4, Go, Node.js, REST API, JWT" },
    { label: "Data", value: "MySQL (termasuk triggers), Redis" },
    { label: "Mobile dan frontend", value: "React Native, Bootstrap" },
    { label: "Deployment", value: "Docker, rilis Google Play" },
    { label: "Integrasi", value: "kurir JNE, OTP WhatsApp, WordPress REST API" },
  ],
  principlesTitle: "Cara saya *bekerja*",
  principles: [
    {
      title: "Mencari akar masalah",
      text: "Saya memperbaiki sumber datanya, bukan hanya gejalanya.",
    },
    {
      title: "Bertanya sebelum menulis kode",
      text: "Batasan dan kondisi production saya pastikan lebih dulu.",
    },
    {
      title: "Menyampaikan batasan sejak awal",
      text: "Jika sebuah integrasi tidak bisa memenuhi kebutuhan, saya katakan sebelum membangunnya.",
    },
  ],
  testimonialTitle: "Testimoni",
  testimonialSource: "CTO PT Sukses Sistem Nusantara",
  educationTitle: "Pendidikan",
  education: "S1 Teknik Informatika, Universitas PGRI Madiun, 2026",
  closing: {
    title: "Sedang mencari *Backend atau Fullstack Developer?*",
    text: "Kirim deskripsi posisinya. Saya senang membahas keputusan teknis di balik proyek mana pun di halaman ini.",
  },
};
