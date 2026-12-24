import type { LucideIcon } from "lucide-react";

export interface IconItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

export type ProblemKey =
  "cashier" | "recap" | "marketplace" | "attendance" | "profile" | "abandoned" | "other";

/**
 * Seluruh teks halaman, satu objek per bahasa. Di judul, satu frasa di antara tanda bintang
 * (`Cek *sendiri*`) tampil dengan huruf aksen. Tanda baca setelahnya ikut di dalam bintang.
 */
export interface PageContent {
  metadata: { title: string; shareTitle: string; description: string; locale: string };
  menu: { label: string; open: string; close: string };
  /** `href` sama di semua bahasa supaya posisi baca ikut saat ganti bahasa. */
  navigation: { href: string; label: string }[];
  cta: string;
  hero: {
    title: string;
    subtitle: string;
    /** Tombol kedua. */
    secondary: { href: string; label: string };
    photoCaption: string;
  };
  contractTitle: string;
  contractPoints: { icon: LucideIcon; text: string }[];
  identity: { label: string; note: string };
  introduction: { title: string; paragraphs: string[]; linkedin: string };
  doubtsTitle: string;
  doubts: IconItem[];
  stepsTitle: string;
  steps: IconItem[];
  proof: { title: string; note: string; quote: string; quoteSource: string };
  proofs: IconItem[];
  legality: {
    title: string;
    intro: string;
    companyName: string;
    nib: string;
    address: string;
    /** Teks sebelum dan sesudah tautan oss.go.id. */
    verifyBefore: string;
    verifyAfter: string;
  };
  servicesTitle: string;
  /** `problem` otomatis terpilih di formulir saat tautannya diklik. */
  services: (IconItem & {
    link: string;
    problem: ProblemKey;
    /** Harga awal. Kosong = tidak tampil. */
    price?: string;
  })[];
  priceNote: string;
  /** Pilihan "Masalah utama" di formulir. */
  problems: Record<ProblemKey, string>;
  contact: {
    title: string;
    text: string;
    problem: string;
    business: string;
    businessExample: string;
    story: string;
    storyExample: string;
    send: string;
    note: string;
    message: (answers: { problem: string; business: string; story: string }) => string;
  };
  footer: { byline: string; home: string; warning: string; warningText: string };
}
