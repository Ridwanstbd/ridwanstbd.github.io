import type { Lang } from "@/types/lang";

const en = {
  bio: 'I\'m a fullstack developer who builds business systems end to end: the backend, the web dashboard and the mobile app. Most of my work is point-of-sale, inventory, e-commerce and Android apps that real teams use every day. I like starting from the problem, writing down what "done" means, and shipping in small pull requests you can review.',
  facts: [
    "Fullstack developer, building production systems since January 2024",
    "Remote developer at PT Sukses Sistem Nusantara (EstontInc) since October 2024, on client projects in healthcare, education, e-commerce and energy",
    "Technical point of contact between clients and developers since July 2026",
    "Freelance developer for PT Eleanor Project Global Indonesia (Eleanor Farm and Shanie Hijab) since January 2024",
    "Stack: Laravel, Express / Sequelize, Go (net/http), React, Next.js, TypeScript, React Native (Expo), MySQL, PostgreSQL, Redis, Docker",
    "B.Comp. in Informatics, GPA 3.86",
    "Based in Magetan, East Java, Indonesia (GMT+7)",
  ],
  proofs: [
    { label: "Thesis, TikTok affiliate system", url: "eprint.unipma.ac.id/8297" },
    { label: "Village administration system (live)", url: "luworo-madiunkab.desa.id" },
    { label: "Eleanor Farm online store (live)", url: "eleanorfarm.com" },
    { label: "GitHub", url: "github.com/Ridwanstbd" },
    { label: "LinkedIn", url: "linkedin.com/in/ridwansetiobudi" },
  ],
};

const id: typeof en = {
  bio: 'Saya developer fullstack yang membangun sistem bisnis dari ujung ke ujung: backend, dasbor web, dan aplikasi mobile. Sebagian besar pekerjaan saya adalah point-of-sale, inventaris, e-commerce, dan aplikasi Android yang dipakai tim sungguhan setiap hari. Saya suka memulai dari masalahnya, menuliskan apa arti "selesai", dan mengirim hasil dalam pull request kecil yang bisa Anda review.',
  facts: [
    "Developer fullstack, membangun sistem production sejak Januari 2024",
    "Developer remote di PT Sukses Sistem Nusantara (EstontInc) sejak Oktober 2024, mengerjakan proyek klien di bidang kesehatan, pendidikan, e-commerce, dan energi",
    "Penghubung teknis antara klien dan developer sejak Juli 2026",
    "Developer freelance untuk PT Eleanor Project Global Indonesia (Eleanor Farm dan Shanie Hijab) sejak Januari 2024",
    "Teknologi: Laravel, Express / Sequelize, Go (net/http), React, Next.js, TypeScript, React Native (Expo), MySQL, PostgreSQL, Redis, Docker",
    "S.Kom. Informatika, IPK 3,86",
    "Berdomisili di Magetan, Jawa Timur, Indonesia (GMT+7)",
  ],
  proofs: [
    { label: "Skripsi, sistem afiliasi TikTok", url: "eprint.unipma.ac.id/8297" },
    { label: "Sistem administrasi desa (aktif)", url: "luworo-madiunkab.desa.id" },
    { label: "Toko online Eleanor Farm (aktif)", url: "eleanorfarm.com" },
    { label: "GitHub", url: "github.com/Ridwanstbd" },
    { label: "LinkedIn", url: "linkedin.com/in/ridwansetiobudi" },
  ],
};

export const about: Record<Lang, typeof en> = { en, id };
