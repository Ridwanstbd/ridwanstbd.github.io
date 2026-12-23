import type { Lang } from "@/types/lang";

/** Judul bagian, label, dan teks tombol. */
const en = {
  languageSwitch: "Change language",
  hero: {
    title: "Your backlog keeps growing. Hand the build to a developer who ships to production.",
    intro:
      "I'm Ridwan, a remote fullstack developer (Laravel, Go, Node.js, React / Next.js, React Native). I build POS, inventory, e-commerce and mobile systems that real businesses use every day, not demos that stay on a laptop.",
    ctaNote:
      "Opens a WhatsApp chat with me and the first message already started. Just describe what you need and hit send.",
    workLink: "See my work first",
    imageAlt: "Affiliate dashboard on a laptop and its product catalogue on a phone",
  },
  problem: {
    title: "Sound familiar?",
    closing:
      "Every week that drags on costs you money and time you could spend growing the business, or at home with your family.",
  },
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
    decisions: "Key decisions",
    smallerCalls: "Smaller calls in the same project",
    lesson: "What I'd do differently",
    role: "Role in this decision:",
    options: "Options I weighed",
    chosen: "Chosen",
    rejected: "Rejected",
    why: "Why:",
  },
  benefitsTitle: "What changes when I'm on your project",
  howIWork: { title: "How I work", improvements: "What I'm still improving" },
  testimonials: {
    title: "What people I've worked with say",
    translated: "Translated from the original.",
    photoOf: (name: string) => `Photo of ${name}`,
    verify: "Verify:",
  },
  about: {
    title: "Who you'll be working with",
    contact: "Contact details",
    address: "Address:",
    proofs: "Work you can verify yourself",
    proofsNote: "(copy the address into your browser):",
  },
  pricing: {
    title: "Pricing",
    schemes:
      "Pay the way that suits you: hourly, monthly contract, milestones, or a fixed price per project",
  },
  faqTitle: "Questions clients usually ask",
  closing: {
    title: "Tell me what's stuck in your backlog",
    text: "A few lines is enough: what your business does, what you need built, and when you'd like it live.",
  },
};

const id: typeof en = {
  languageSwitch: "Ganti bahasa",
  hero: {
    title:
      "Backlog Anda terus menumpuk. Serahkan ke developer yang mengerjakannya sampai production.",
    intro:
      "Saya Ridwan, developer fullstack remote (Laravel, Go, Node.js, React / Next.js, React Native). Saya membangun sistem POS, inventaris, e-commerce, dan mobile yang dipakai bisnis sungguhan setiap hari, bukan demo yang hanya berjalan di laptop.",
    ctaNote:
      "Membuka chat WhatsApp dengan saya dan pesan pembuka yang sudah terisi. Cukup jelaskan kebutuhan Anda, lalu kirim.",
    workLink: "Lihat hasil kerja saya dulu",
    imageAlt: "Dasbor afiliasi di laptop dan katalog produknya di HP",
  },
  problem: {
    title: "Pernah mengalami ini?",
    closing:
      "Setiap minggu yang berlarut-larut memakan uang dan waktu yang bisa Anda pakai untuk mengembangkan bisnis, atau bersama keluarga di rumah.",
  },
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
    decisions: "Keputusan utama",
    smallerCalls: "Keputusan kecil di proyek yang sama",
    lesson: "Yang akan saya lakukan secara berbeda",
    role: "Peran dalam keputusan ini:",
    options: "Opsi yang saya pertimbangkan",
    chosen: "Dipilih",
    rejected: "Ditolak",
    why: "Alasannya:",
  },
  benefitsTitle: "Yang berubah saat saya mengerjakan proyek Anda",
  howIWork: { title: "Cara saya bekerja", improvements: "Yang masih saya perbaiki" },
  testimonials: {
    title: "Kata orang yang pernah bekerja dengan saya",
    translated: "Diterjemahkan dari teks aslinya dalam bahasa Inggris.",
    photoOf: (name) => `Foto ${name}`,
    verify: "Verifikasi:",
  },
  about: {
    title: "Dengan siapa Anda akan bekerja",
    contact: "Kontak",
    address: "Alamat:",
    proofs: "Hasil kerja yang bisa Anda cek sendiri",
    proofsNote: "(salin alamatnya ke browser):",
  },
  pricing: {
    title: "Harga",
    schemes:
      "Bayar dengan cara yang cocok untuk Anda: per jam, kontrak bulanan, per milestone, atau harga tetap per proyek",
  },
  faqTitle: "Pertanyaan yang sering diajukan klien",
  closing: {
    title: "Ceritakan apa yang tertahan di backlog Anda",
    text: "Beberapa baris saja cukup: apa bisnis Anda, apa yang perlu dibangun, dan kapan Anda ingin sistemnya mulai dipakai.",
  },
};

export const ui: Record<Lang, typeof en> = { en, id };
