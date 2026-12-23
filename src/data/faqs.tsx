import type { ReactNode } from "react";
import type { Lang } from "@/types/lang";
import { site } from "./site";

export interface Faq {
  question: string;
  answer: ReactNode[];
}

const en: Faq[] = [
  {
    question: "How does a project work?",
    answer: [
      'I always start from your workflow and write down what "done" means before building anything.',
    ],
  },
  {
    question: "You're in Indonesia. How do time zones and communication work?",
    answer: [
      "I'm on GMT+7, which overlaps with business hours in Asia and Australia. I've worked remotely for 2+ years, with every change going through pull requests and code review.",
    ],
  },
  {
    question: "How much does it cost, and how do I pay?",
    answer: [
      `My rate is ${site.en.price}.`,
      "I follow the payment setup that works for you: hourly, a monthly contract, milestone payments, or a fixed price per project. We agree on it in writing before work starts.",
      "Transfer methods: Wise, PayPal, or another method that works for you.",
    ],
  },
  {
    question: "Will our code stay confidential?",
    answer: [
      "Yes. Client source code stays private. Code samples in my portfolio are short illustrative rewrites of the pattern, never client code.",
    ],
  },
  {
    question: "Can someone else maintain the system after you?",
    answer: [
      "That's the goal. I hand over API collections, clear commits and documentation, so another developer can pick up the work.",
    ],
  },
];

const id: Faq[] = [
  {
    question: "Bagaimana proses pengerjaan proyek?",
    answer: [
      'Saya selalu mulai dari alur kerja Anda dan menuliskan apa arti "selesai" sebelum membangun apa pun.',
    ],
  },
  {
    question: "Anda di Indonesia. Bagaimana dengan zona waktu dan komunikasi?",
    answer: [
      "Saya berada di GMT+7, yang beririsan dengan jam kerja di Asia dan Australia. Saya sudah bekerja remote selama 2+ tahun, dengan setiap perubahan melewati pull request dan code review.",
    ],
  },
  {
    question: "Berapa biayanya, dan bagaimana cara membayarnya?",
    answer: [
      `Tarif saya ${site.id.price}.`,
      "Saya mengikuti skema pembayaran yang cocok untuk Anda: per jam, kontrak bulanan, per milestone, atau harga tetap per proyek. Kita menyepakatinya secara tertulis sebelum pekerjaan dimulai.",
      "Metode transfer: Wise, PayPal, atau metode lain yang cocok untuk Anda.",
    ],
  },
  {
    question: "Apakah kode kami akan tetap rahasia?",
    answer: [
      "Ya. Source code klien tetap rahasia. Contoh kode di portofolio saya adalah tulisan ulang singkat untuk menggambarkan polanya, bukan kode klien.",
    ],
  },
  {
    question: "Apakah orang lain bisa merawat sistemnya setelah Anda?",
    answer: [
      "Memang itu tujuannya. Saya menyerahkan koleksi API, commit yang jelas, dan dokumentasi, sehingga developer lain bisa melanjutkan pekerjaannya.",
    ],
  },
];

export const faqs: Record<Lang, Faq[]> = { en, id };
