import type { Lang } from "@/types/lang";

/** Teks blok proyek dan tombol bahasa. Teks halaman lainnya ada di data/readonelabs/. */
const en = {
  languageSwitch: "Change language",
  work: {
    title: "Selected work",
    intro:
      "Each project is written the same way: the problem, what I built, and what changed. Tap a project to see the technical decisions behind it: the options I weighed, what I chose, why, and what I'd do differently. Each decision is labelled with my real role, so you can see which calls were mine and which came from a lead.",
    filterLabel: "Filter projects by category",
    showMore: "Show more projects",
    typesNote:
      '"Client project" = built for a real client. "Demo project" = built by me to show a skill, not for a client. "Research prototype" = built at work to answer a technical question before a real product. Client source code stays private.',
  },
  project: {
    types: {
      "Client project": "Client project",
      "Demo project": "Demo project",
      "Research prototype": "Research prototype",
    },
    /** Kategori yang tidak terdaftar di sini tampil apa adanya. */
    categories: {} as Record<string, string>,
    problem: "Problem",
    solution: "What I built",
    result: "Result",
    stack: "Stack",
    checkIt: "Check it:",
    openDecisions: "See the decisions behind it",
    decisionCount: (count: number) =>
      `${count} key decision${count > 1 ? "s" : ""}, with the options I rejected`,
    screenshot: "Screenshot",
    demo: "Open demo",
    demoLabel: (title: string) => `Open demo: ${title} (opens in a new tab)`,
    share: "Share project",
    linkCopied: "Link copied:",
    copyLink: "Copy this link:",
  },
  dialog: {
    close: "Close project details",
    previous: "Previous project",
    next: "Next project",
    /** Label di layar HP. */
    previousShort: "Previous project",
    nextShort: "Next project",
    decisions: "Key decisions",
    smallerCalls: "Smaller calls in the same project",
    lesson: "What I'd do differently",
    role: "Role in this decision:",
    options: "Options I weighed",
    chosen: "Chosen",
    rejected: "Rejected",
    why: "Why:",
  },
};

const id: typeof en = {
  languageSwitch: "Ganti bahasa",
  work: {
    title: "Proyek pilihan",
    intro:
      "Setiap proyek ditulis dengan pola yang sama: masalahnya, apa yang saya bangun, dan apa yang berubah. Ketuk sebuah proyek untuk melihat keputusan teknis di baliknya: opsi yang saya pertimbangkan, apa yang saya pilih, alasannya, dan apa yang akan saya lakukan secara berbeda. Setiap keputusan diberi label peran saya yang sebenarnya, jadi Anda bisa melihat mana keputusan saya dan mana yang datang dari ketua proyek.",
    filterLabel: "Saring proyek berdasarkan kategori",
    showMore: "Tampilkan proyek lainnya",
    typesNote:
      '"Proyek klien" = dibuat untuk klien sungguhan. "Proyek demo" = saya buat untuk menunjukkan keahlian, bukan untuk klien. "Prototipe riset" = dibuat di tempat kerja untuk menjawab pertanyaan teknis sebelum menjadi produk sungguhan. Source code klien tetap rahasia.',
  },
  project: {
    types: {
      "Client project": "Proyek klien",
      "Demo project": "Proyek demo",
      "Research prototype": "Prototipe riset",
    },
    categories: {
      All: "Semua",
      Dashboard: "Dasbor",
      "Web app": "Aplikasi web",
      Security: "Keamanan",
    },
    problem: "Masalah",
    solution: "Yang saya bangun",
    result: "Hasil",
    stack: "Teknologi",
    checkIt: "Cek di:",
    openDecisions: "Lihat keputusan di baliknya",
    decisionCount: (count) => `${count} keputusan utama, beserta opsi yang saya tolak`,
    screenshot: "Tangkapan layar",
    demo: "Buka demo",
    demoLabel: (title) => `Buka demo: ${title} (terbuka di tab baru)`,
    share: "Bagikan proyek",
    linkCopied: "Link tersalin:",
    copyLink: "Salin link ini:",
  },
  dialog: {
    close: "Tutup detail proyek",
    previous: "Proyek sebelumnya",
    next: "Proyek berikutnya",
    previousShort: "Pryk sljtnya",
    nextShort: "Pryk brktnya",
    decisions: "Keputusan utama",
    smallerCalls: "Keputusan kecil di proyek yang sama",
    lesson: "Yang akan saya lakukan secara berbeda",
    role: "Peran dalam keputusan ini:",
    options: "Opsi yang saya pertimbangkan",
    chosen: "Dipilih",
    rejected: "Ditolak",
    why: "Alasannya:",
  },
};

export const ui: Record<Lang, typeof en> = { en, id };
