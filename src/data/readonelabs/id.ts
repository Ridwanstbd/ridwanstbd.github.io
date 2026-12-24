import {
  AppWindow,
  Banknote,
  Boxes,
  Bug,
  CalendarClock,
  Clock,
  Code2,
  FileSpreadsheet,
  Globe,
  Handshake,
  KeyRound,
  LifeBuoy,
  MessageCircle,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Store,
  TrendingUp,
  UserX,
  Users,
} from "lucide-react";
import { company } from "./company";
import type { PageContent } from "./types";
import { withoutPeriod } from "./without-period";

export const id: PageContent = {
  metadata: {
    title: "Jasa Pembuatan Sistem & Aplikasi Usaha | Readonelabs",
    shareTitle: "Pernah kecewa dengan developer? Periksa saya dulu.",
    description:
      "Saya Ridwan, pembuat sistem kasir, stok, dan aplikasi usaha. Anda bicara langsung dengan saya. Bayar per tahap, kontrak atas nama PT.",
    locale: "id_ID",
  },
  menu: { label: "Menu utama", open: "Buka menu", close: "Tutup menu" },
  navigation: [
    { href: "#keraguan", label: "Keraguan" },
    { href: "#bukti", label: "Bukti" },
    { href: "#karya", label: "Proyek" },
    { href: "#layanan", label: "Layanan" },
    { href: "#legalitas", label: "Legalitas" },
    { href: "#kontak", label: "Kontak" },
  ],
  cta: "Ceritakan masalah Anda",
  hero: {
    title: "Pernah kecewa dengan developer? Periksa saya dulu.",
    subtitle:
      "Saya Ridwan. Saya membuat sistem untuk usaha yang sudah repot diurus dengan buku, Excel, dan chat. Anda bicara langsung dengan saya, dan kontraknya dengan PT Arta Harsika Niaga.",
    secondary: { href: "#bukti", label: "Lihat hasil kerja saya" },
    photoCaption: "Ridwan Setio Budi, pembuat sistem di Readonelabs",
  },
  contractTitle: "Yang saya tulis di kontrak",
  contractPoints: [
    { icon: Banknote, text: "Coba hasilnya dulu, baru bayar tahap itu" },
    { icon: Globe, text: "Domain, hosting, dan data atas nama Anda" },
    { icon: Code2, text: "Kode dan dokumentasi saya serahkan" },
    {
      icon: Bug,
      text: company.warrantyDays
        ? `Masa perbaikan bug gratis ${company.warrantyDays} hari`
        : "Masa perbaikan bug gratis",
    },
  ],
  identity: { label: "Identitas perusahaan", note: "Penawaran dan kontrak tertulis atas nama PT" },
  introduction: {
    title: "Yang membalas pesan Anda adalah yang membuat sistemnya",
    paragraphs: [
      "Saya Ridwan Setio Budi, S.Kom. Informatika, tinggal di Magetan, Jawa Timur. Saya membangun sistem usaha sejak Januari 2024, dan salah satunya masih dipakai klien setiap hari.",
      "Saya bekerja sendiri. Artinya, tidak ada sales yang menjanjikan sesuatu lalu melemparnya ke orang lain. Apa yang Anda ceritakan, saya dengar sendiri, saya kerjakan sendiri, dan saya pertanggungjawabkan sendiri.",
    ],
    linkedin: "Lihat profil LinkedIn saya",
  },
  doubtsTitle: "Anda wajar ragu. Ini jawaban saya.",
  doubts: [
    {
      icon: UserX,
      accent: "rose",
      title: "Bagaimana kalau Anda kabur setelah DP?",
      text: "Pekerjaan saya bagi per tahap. Anda mencoba hasil satu tahap dulu, lalu membayarnya sebelum tahap berikutnya dimulai. Uang Anda tidak pernah jauh mendahului pekerjaan saya.",
    },
    {
      icon: CalendarClock,
      accent: "blue",
      title: "Anda bekerja sendiri. Kalau sakit atau berhalangan?",
      text: "Saya kabari secepatnya, dan jadwalnya kita atur ulang bersama. Kalau saya tidak bisa melanjutkan, Anda tidak mulai dari nol. Kode, dokumentasi, dan semua akses sudah ada di tangan Anda, jadi developer lain bisa meneruskan.",
    },
    {
      icon: KeyRound,
      accent: "amber",
      title: "Bagaimana kalau domain dan data saya ditahan?",
      text: "Semuanya memakai nama Anda sejak hari pertama. Anda bebas pindah ke developer lain kapan saja.",
    },
    {
      icon: TrendingUp,
      accent: "rose",
      title: "Bagaimana kalau biayanya membengkak di tengah jalan?",
      text: "Isi pekerjaan dan harganya tertulis sebelum mulai. Permintaan baru saya hitung terpisah, dan baru saya kerjakan setelah Anda setuju.",
    },
    {
      icon: Users,
      accent: "blue",
      title: "Bagaimana kalau staf saya tidak mau memakainya?",
      text: "Saya buat layarnya mengikuti cara kerja mereka, lalu mereka berlatih dengan pekerjaan sendiri. Bagi saya, sistem yang tidak dipakai adalah sistem yang gagal.",
    },
    {
      icon: ShieldCheck,
      accent: "emerald",
      title: "Bagaimana kalau data usaha saya bocor?",
      text: "Akses saya batasi sesuai tugas, perubahan penting tercatat, dan cadangan data dibuat rutin. Cerita usaha dan kode Anda tidak saya bagikan.",
    },
    {
      icon: FileSpreadsheet,
      accent: "emerald",
      title: "Bagaimana kalau ternyata saya belum perlu sistem?",
      text: "Saya akan mengatakannya. Kalau Excel yang rapi masih cukup, itu yang saya sarankan.",
    },
  ],
  whyNotAi: {
    title: "Aplikasi bukan cuma soal koding",
    paragraphs: [
      "AI bisa membuat aplikasi yang terlihat jadi dalam sehari. Saya juga tidak menolak AI. Masalahnya baru muncul saat aplikasi itu dipakai sungguhan: dua kasir menjual barang terakhir bersamaan, staf membuka data yang bukan haknya, atau internet putus di tengah transaksi.",
      "AI menulis apa yang diminta. Tugas saya adalah memikirkan yang lupa diminta. Karena itu saya memakai Spec-Driven Development (SDD): aturan usaha, keamanan, dan kemungkinan gagal saya tulis dan sepakati dengan Anda dulu, baru sistemnya saya bangun.",
      "Setelah itu sistemnya saya uji dalam kondisi ramai, dan kodenya saya baca sendiri, termasuk bagian yang dibantu AI. Setiap pilihan saya jelaskan untung dan ruginya dengan bahasa biasa, lalu Anda ikut memutuskan.",
    ],
    closing:
      "Anda tidak hanya membayar kode. Anda membayar orang yang memikirkan apa yang bisa salah sebelum itu merugikan usaha Anda.",
  },
  stepsTitle: "Uang keluar setelah hasilnya Anda coba",
  steps: [
    {
      icon: MessageCircle,
      accent: "blue",
      title: "1. Cerita",
      text: "Anda jelaskan masalahnya. Saya bertanya balik dan memberi pendapat. Gratis.",
    },
    {
      icon: Handshake,
      accent: "blue",
      title: "2. Sepakat",
      text: "Isi pekerjaan, harga, jadwal, dan arti “selesai” ditulis di kontrak.",
    },
    {
      icon: Rocket,
      accent: "emerald",
      title: "3. Coba dan bayar",
      text: "Satu tahap selesai, Anda coba, lalu bayar. Diulang sampai tahap terakhir.",
    },
    {
      icon: LifeBuoy,
      accent: "emerald",
      title: "4. Pakai",
      text: "Saya latih staf Anda, serahkan semua akses, dan perbaiki bug selama masa garansi.",
    },
  ],
  proof: {
    title: "Hasil kerja saya dipakai, bukan hanya dipamerkan",
    note: "Hasil tiap usaha berbeda, tergantung data dan cara sistem dipakai.",
    quote:
      "Ia orang yang sangat bisa diandalkan dan tidak pernah meninggalkan tugas setengah jadi.",
    quoteSource: "CTO PT Sukses Sistem Nusantara, tentang Ridwan.",
  },
  proofs: [
    {
      icon: Boxes,
      accent: "blue",
      title: "Sejak Januari 2024",
      text: "Sistem stok multi-gudang buatan saya, dengan 9 modul, dipakai klien setiap hari.",
    },
    {
      icon: Clock,
      accent: "emerald",
      title: "1 jam jadi 10 menit",
      text: "Waktu supervisor untuk satu kali pengecekan aktivitas afiliasi TikTok.",
    },
    {
      icon: Smartphone,
      accent: "amber",
      title: "1 HP, 3 pekerjaan",
      text: "Aplikasi kasir yang memindai barcode, memproses pembayaran, dan mencetak struk.",
    },
  ],
  legality: {
    title: "Cek nama dan nomornya sendiri",
    intro:
      "Saya yang mengerjakan, PT yang bertanda tangan. Readonelabs adalah layanan pembuatan sistem dari PT Arta Harsika Niaga, jadi kontrak Anda jelas pihaknya.",
    companyName: "Nama perusahaan",
    nib: "Nomor Induk Berusaha",
    address: "Alamat",
    verifyBefore: "Cocokkan di",
    verifyAfter: ", situs resmi perizinan berusaha.",
  },
  servicesTitle: "Masalah apa yang ingin Anda bereskan?",
  /** Isi `price` (mis. "Mulai Rp5 juta") kalau harganya sudah ada. Yang kosong tidak tampil. */
  services: [
    {
      icon: Store,
      accent: "blue",
      title: "Catatan kasir dan gudang tidak pernah cocok",
      text: "Barang terjual di kasir, stok gudang ikut berubah.",
      link: "Ceritakan kasir dan stok gudang",
      problem: "cashier",
      price: "",
    },
    {
      icon: FileSpreadsheet,
      accent: "emerald",
      title: "Lembur untuk mencocokkan angka",
      text: "Nota, Excel, dan chat dicatat sekali, lalu laporannya tinggal dibuka.",
      link: "Ceritakan rekap manual",
      problem: "recap",
      price: "",
    },
    {
      icon: ShoppingBag,
      accent: "rose",
      title: "Omzet besar, sisanya habis dipotong",
      text: "Toko online sendiri untuk pembeli lama yang sudah percaya.",
      link: "Ceritakan potongan marketplace",
      problem: "marketplace",
      price: "",
    },
    {
      icon: CalendarClock,
      accent: "amber",
      title: "Datang tepat waktu, dihitung telat",
      text: "Absen tetap tersimpan saat internet mati, lalu diperiksa HR.",
      link: "Ceritakan absensi karyawan",
      problem: "attendance",
      price: "",
    },
    {
      icon: AppWindow,
      accent: "blue",
      title: "Klien meminta website, Anda mengirim Instagram",
      text: "Profil usaha yang siap diperiksa calon klien besar.",
      link: "Ceritakan profil perusahaan",
      problem: "profile",
      price: "",
    },
  ],
  priceNote:
    "Harga akhir tergantung jumlah lokasi, peran staf, dan data yang dipindahkan. Rinciannya saya tulis sebelum pekerjaan dimulai.",
  problems: {
    cashier: "Kasir dan stok gudang",
    recap: "Rekap manual",
    marketplace: "Potongan marketplace",
    attendance: "Absensi karyawan",
    profile: "Profil perusahaan",
    abandoned: "Pernah ditinggal developer",
    other: "Lainnya",
  },
  contact: {
    title: "Ceritakan masalah Anda ke saya",
    text: "Tidak perlu tahu istilah teknis. Tulis apa yang sering salah, siapa yang mengerjakannya, dan apa akibatnya. Saya balas sendiri, dengan pertanyaan lanjutan dan pendapat jujur.",
    problem: "Masalah utama",
    business: "Jenis usaha",
    businessExample: "Contoh: toko bangunan, 2 gudang",
    story: "Apa yang sering terjadi?",
    storyExample: "Contoh: tiap akhir bulan stok semen selalu selisih",
    send: "Kirim lewat WhatsApp",
    note: "Pesan akan terbuka di WhatsApp. Halaman ini tidak menyimpan data Anda.",
    message: ({ problem, business, story }) =>
      `Halo Mas Ridwan. Masalah saya: ${problem}. Usaha saya: ${withoutPeriod(business)}. Yang sering terjadi: ${withoutPeriod(story)}.`,
  },
  footer: {
    byline: "oleh Ridwan Setio Budi",
    home: "Beranda",
    warning: "Peringatan:",
    warningText:
      "Saya tidak melayani pembuatan aplikasi judi, game berkedok judi, atau aplikasi penipuan.",
  },
};
