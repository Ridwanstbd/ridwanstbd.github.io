import type { Lang } from "@/types/lang";

export interface Testimonial {
  /** Nama asli pemberi testimoni. */
  name: string;
  /** Jabatan dan perusahaan, mis. "CTO, Acme Pty Ltd". */
  role?: string;
  /** Kota/negara, mis. "Sydney, Australia". */
  city?: string;
  /** Tempat testimoni bisa dicek, mis. "Upwork". */
  source?: string;
  /** Kalimat ASLI, jangan dikarang. */
  quote: string;
  /** Terjemahan kutipan, tampil dengan keterangan bahwa itu terjemahan. */
  translations?: Partial<Record<Lang, string>>;
  /** Path foto di public/. Kosong = tanpa foto. */
  photo?: string;
}

/** Selama kosong, seluruh bagian testimoni tidak tampil. */
export const testimonials: Testimonial[] = [
  {
    name: "Rizal Wiyono",
    role: "CTO, PT Sukses Sistem Nusantara (EstontInc)",
    source: "linkedin.com/in/ridwansetiobudi",
    quote:
      "I am happy to recommend Ridwan. He is a very reliable person who never leaves a task half done. Ridwan is also proactive, often taking relevant and impactful initiatives, and is always open to learning new things. His solution-oriented and growth-minded attitude makes him a valuable asset to any team.",
    translations: {
      id: "Saya dengan senang hati merekomendasikan Ridwan. Ia orang yang sangat bisa diandalkan dan tidak pernah meninggalkan tugas setengah jadi. Ridwan juga proaktif, sering mengambil inisiatif yang relevan dan berdampak, dan selalu terbuka untuk mempelajari hal baru. Sikapnya yang berorientasi pada solusi dan terus berkembang menjadikannya aset berharga bagi tim mana pun.",
    },
    photo: "/img/rizal-wiyono.webp",
  },
];
