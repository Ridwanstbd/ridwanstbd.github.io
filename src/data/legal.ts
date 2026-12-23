import type { Lang } from "@/types/lang";
import { site } from "./site";

export interface LegalDocument {
  id: string;
  title: string;
  clauses: { title: string; text: string }[];
}

// GANTI: tinjau ulang teks ini sebelum tayang
const en: LegalDocument[] = [
  {
    id: "syarat-ketentuan",
    title: "Terms & Conditions",
    clauses: [
      {
        title: "Provider.",
        text: `Services are provided by ${site.en.name}, Duwet Bendo, Magetan, Indonesia. Contact: ${site.en.email}.`,
      },
      {
        title: "How to order.",
        text: "Orders start by sending a WhatsApp message through the button on this page. Scope, price and schedule are agreed in writing before work begins.",
      },
      {
        title: "Price and payment.",
        text: `The rate is ${site.en.price}. The payment scheme follows the client's preference (hourly, monthly contract, milestones, or fixed price per project) and is agreed in writing before work begins.`,
      },
    ],
  },
  {
    id: "kebijakan-privasi",
    title: "Privacy Policy",
    clauses: [
      { title: "Data controller.", text: `${site.en.name}. Contact: ${site.en.email}.` },
      {
        title: "Data collected.",
        text: "This page has no forms. We only receive what you send yourself by WhatsApp or email, such as your name, phone number, email address and message. This page does not use analytics or advertising cookies, pixels or trackers. The WhatsApp button opens WhatsApp, which is run by Meta under its own privacy policy.",
      },
      {
        title: "How data is used.",
        text: "Only to reply to your enquiry, prepare a proposal, and deliver the agreed project.",
      },
      { title: "Not sold.", text: "Your data is never sold or rented to third parties." },
      {
        title: "Deletion.",
        text: `You can ask for your data to be deleted by emailing ${site.en.email}.`,
      },
    ],
  },
];

const id: LegalDocument[] = [
  {
    id: "syarat-ketentuan",
    title: "Syarat & Ketentuan",
    clauses: [
      {
        title: "Penyedia jasa.",
        text: `Jasa disediakan oleh ${site.id.name}, Duwet Bendo, Magetan, Indonesia. Kontak: ${site.id.email}.`,
      },
      {
        title: "Cara memesan.",
        text: "Pemesanan dimulai dengan mengirim pesan WhatsApp lewat tombol di halaman ini. Ruang lingkup, harga, dan jadwal disepakati secara tertulis sebelum pekerjaan dimulai.",
      },
      {
        title: "Harga dan pembayaran.",
        text: `Tarifnya ${site.id.price}. Skema pembayaran mengikuti pilihan klien (per jam, kontrak bulanan, per milestone, atau harga tetap per proyek) dan disepakati secara tertulis sebelum pekerjaan dimulai.`,
      },
    ],
  },
  {
    id: "kebijakan-privasi",
    title: "Kebijakan Privasi",
    clauses: [
      { title: "Pengendali data.", text: `${site.id.name}. Kontak: ${site.id.email}.` },
      {
        title: "Data yang dikumpulkan.",
        text: "Halaman ini tidak memiliki formulir. Kami hanya menerima apa yang Anda kirim sendiri lewat WhatsApp atau email, seperti nama, nomor telepon, alamat email, dan pesan Anda. Halaman ini tidak memakai cookie, pixel, atau pelacak untuk analitik maupun iklan. Tombol WhatsApp membuka WhatsApp, yang dijalankan oleh Meta dengan kebijakan privasinya sendiri.",
      },
      {
        title: "Penggunaan data.",
        text: "Hanya untuk membalas pertanyaan Anda, menyiapkan penawaran, dan mengerjakan proyek yang disepakati.",
      },
      {
        title: "Tidak dijual.",
        text: "Data Anda tidak pernah dijual atau disewakan ke pihak ketiga.",
      },
      {
        title: "Penghapusan.",
        text: `Anda bisa meminta data Anda dihapus dengan mengirim email ke ${site.id.email}.`,
      },
    ],
  },
];

export const legalDocuments: Record<Lang, LegalDocument[]> = { en, id };
