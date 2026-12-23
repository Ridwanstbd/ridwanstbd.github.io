import type { Lang } from "@/types/lang";

const principlesEn = [
  {
    title: "Separate frontend from backend before changing code.",
    text: "I compare against Swagger, curl or Postman first, so I fix the side that is actually broken.",
  },
  {
    title: "Protect the contract and the data.",
    text: "I'd rather fix the data source than loosen a relation, and API responses don't change during a migration.",
  },
  {
    title: "Prefer changes that can be undone.",
    text: "For example, an extra permission through a grant/revoke seeder instead of a rewritten workflow.",
  },
  {
    title: "Report limits honestly.",
    text: "If an API doesn't provide the data yet, I report it instead of filling the gap with fake data. If research says \"this can't be done\", I tell you that too.",
  },
  {
    title: "Show the evidence.",
    text: "I explain logic and results with screen recordings, READMEs and API documentation.",
  },
];

const improvementsEn = [
  "Visual accuracy against Figma designs. It's the correction I've received most often, so I now check element by element.",
  "Asking for help sooner. I once spent a full day on a bug that took 15 minutes of pairing to solve.",
  "Putting the conclusion first. Readers need the answer before the explanation.",
];

const principlesId: typeof principlesEn = [
  {
    title: "Pisahkan masalah frontend dan backend sebelum mengubah kode.",
    text: "Saya membandingkan dengan Swagger, curl, atau Postman lebih dulu, supaya yang saya perbaiki adalah sisi yang memang rusak.",
  },
  {
    title: "Jaga kontrak dan datanya.",
    text: "Saya lebih memilih memperbaiki sumber data daripada melonggarkan relasi, dan respons API tidak berubah selama migrasi.",
  },
  {
    title: "Utamakan perubahan yang bisa dibatalkan.",
    text: "Misalnya, izin tambahan lewat seeder beri/cabut, bukan menulis ulang alur kerja.",
  },
  {
    title: "Laporkan batasan dengan jujur.",
    text: 'Kalau API belum menyediakan datanya, saya melaporkannya, bukan menutupinya dengan data palsu. Kalau hasil riset menunjukkan "ini tidak bisa dilakukan", itu juga saya sampaikan.',
  },
  {
    title: "Tunjukkan buktinya.",
    text: "Saya menjelaskan logika dan hasil dengan rekaman layar, README, dan dokumentasi API.",
  },
];

const improvementsId = [
  "Ketepatan visual terhadap desain Figma. Ini koreksi yang paling sering saya terima, jadi sekarang saya memeriksanya elemen demi elemen.",
  "Meminta bantuan lebih cepat. Saya pernah menghabiskan satu hari penuh untuk bug yang selesai dalam 15 menit pairing.",
  "Menaruh kesimpulan di depan. Pembaca butuh jawabannya sebelum penjelasannya.",
];

export const principles: Record<Lang, typeof principlesEn> = { en: principlesEn, id: principlesId };

export const improvements: Record<Lang, string[]> = { en: improvementsEn, id: improvementsId };
