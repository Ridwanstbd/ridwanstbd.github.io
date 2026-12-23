import type { Lang } from "@/types/lang";

const en = [
  "Features you promised customers are still sitting in the backlog, and your own evenings disappear into code reviews?",
  "You hired a freelancer once, then spent weeks chasing updates and untangling code nobody else could read?",
  "The app works on the developer's laptop, but breaks the first day your staff actually use it?",
];

const id = [
  "Fitur yang Anda janjikan ke pelanggan masih tertahan di backlog, dan malam Anda habis untuk code review?",
  "Pernah menyewa freelancer, lalu berminggu-minggu mengejar kabar dan mengurai kode yang tidak bisa dibaca orang lain?",
  "Aplikasinya berjalan di laptop developer, tetapi rusak di hari pertama staf Anda benar-benar memakainya?",
];

export const problems: Record<Lang, string[]> = { en, id };
