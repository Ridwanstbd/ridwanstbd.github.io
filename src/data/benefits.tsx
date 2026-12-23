import type { ReactNode } from "react";
import { Highlight } from "@/components/atoms/Highlight";
import type { Lang } from "@/types/lang";

export interface Benefit {
  title: string;
  paragraphs: ReactNode[];
}

const en: Benefit[] = [
  {
    title: "You review pull requests, not excuses",
    paragraphs: [
      <>
        For 2+ years I&apos;ve worked remotely with every change going through a pull request and
        code review. On one e-commerce build, the work shipped through{" "}
        <Highlight>35 reviewed pull requests</Highlight>.
      </>,
      'You see progress in small, readable steps. No silent weeks, no surprise "big reveal" at the end.',
    ],
  },
  {
    title: "Systems that are still running years later",
    paragraphs: [
      <>
        A multi-warehouse inventory system I built has been in daily production use{" "}
        <Highlight>since January 2024</Highlight>. I put the stock calculation in MySQL triggers, so
        the balance updates in the same transaction as every movement.
      </>,
      "It can't be skipped by a forgotten line of code. That's the kind of decision that keeps your support inbox quiet.",
    ],
  },
  {
    title: "Hours of manual work cut to minutes",
    paragraphs: [
      <>
        For a marketing supervisor who checked affiliate activity by hand, I built an ROI dashboard
        with a courier API integration. Each check went from{" "}
        <Highlight>1 hour to 10 minutes (−83%)</Highlight>, with a usability score of{" "}
        <Highlight>91.35 (Excellent)</Highlight>.
      </>,
      "Your team gets their afternoons back, and you stop paying people to copy numbers between tabs.",
    ],
  },
  {
    title: "Day one with real users doesn't fall apart",
    paragraphs: [
      <>
        I test every module the way each user role will use it. On one project, that caught{" "}
        <Highlight>9 bugs</Highlight> before go-live.
      </>,
      "When your staff log in for the first time, things work. You don't spend launch week apologising.",
    ],
  },
  {
    title: "Hardware, mobile and the messy integrations",
    paragraphs: [
      "I've built a phone cashier app that scans barcodes and prints receipts on a Bluetooth printer, a padel app where recording starts from a physical button on the court, and WhatsApp OTP login with courier API tracking.",
      "The parts most developers avoid are the parts I've already shipped.",
    ],
  },
];

const id: Benefit[] = [
  {
    title: "Anda me-review pull request, bukan alasan",
    paragraphs: [
      <>
        Selama 2+ tahun saya bekerja remote dengan setiap perubahan melewati pull request dan code
        review. Di satu proyek e-commerce, hasilnya dikirim lewat{" "}
        <Highlight>35 pull request yang di-review</Highlight>.
      </>,
      "Anda melihat kemajuan dalam langkah kecil yang mudah dibaca. Tidak ada minggu tanpa kabar, tidak ada kejutan besar di akhir.",
    ],
  },
  {
    title: "Sistem yang tetap berjalan bertahun-tahun kemudian",
    paragraphs: [
      <>
        Sistem inventaris multi-gudang yang saya bangun dipakai setiap hari di production{" "}
        <Highlight>sejak Januari 2024</Highlight>. Perhitungan stoknya saya taruh di trigger MySQL,
        jadi saldo diperbarui dalam transaksi yang sama dengan setiap pergerakan.
      </>,
      "Perhitungan itu tidak bisa terlewat karena satu baris kode yang lupa ditulis. Keputusan seperti inilah yang membuat kotak masuk support Anda tetap tenang.",
    ],
  },
  {
    title: "Kerja manual berjam-jam menjadi hitungan menit",
    paragraphs: [
      <>
        Untuk supervisor pemasaran yang mengecek aktivitas afiliasi secara manual, saya membangun
        dasbor ROI dengan integrasi API kurir. Setiap pengecekan turun dari{" "}
        <Highlight>1 jam menjadi 10 menit (−83%)</Highlight>, dengan skor usability{" "}
        <Highlight>91,35 (Sangat Baik)</Highlight>.
      </>,
      "Tim Anda mendapatkan kembali waktunya, dan Anda tidak lagi membayar orang untuk menyalin angka antar tab.",
    ],
  },
  {
    title: "Hari pertama dengan pengguna asli tidak berantakan",
    paragraphs: [
      <>
        Saya menguji setiap modul sesuai cara setiap peran pengguna akan memakainya. Di satu proyek,
        cara ini menangkap <Highlight>9 bug</Highlight> sebelum dirilis.
      </>,
      "Saat staf Anda login pertama kali, semuanya berjalan. Minggu peluncuran tidak habis untuk meminta maaf.",
    ],
  },
  {
    title: "Perangkat keras, mobile, dan integrasi yang rumit",
    paragraphs: [
      "Saya pernah membangun aplikasi kasir di HP yang memindai barcode dan mencetak struk di printer Bluetooth, aplikasi padel yang rekamannya dimulai dari tombol fisik di lapangan, dan login OTP WhatsApp dengan pelacakan lewat API kurir.",
      "Bagian yang dihindari kebanyakan developer adalah bagian yang sudah pernah saya selesaikan.",
    ],
  },
];

export const benefits: Record<Lang, Benefit[]> = { en, id };
