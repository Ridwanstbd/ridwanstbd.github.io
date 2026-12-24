export type ProjectType = "Client project" | "Demo project" | "Research prototype";

export interface DecisionOption {
  text: string;
  chosen: boolean;
}

export interface Decision {
  /** Keputusannya, ditulis sebagai kalimat singkat. */
  title: string;
  /** Peran yang jujur, mis. "My call" atau "Lead's call, I implemented it". */
  role: string;
  /** Apa masalahnya dan bagaimana penyebabnya ditemukan. */
  context: string;
  options: DecisionOption[];
  /** Kenapa opsi itu yang dipilih, dan kenapa opsi lain kalah. */
  reason: string;
}

export interface Project {
  title: string;
  /** Alamat tautan. Kosong = dari judul. Isi dengan alamat lama kalau judulnya diganti. */
  slug?: string;
  /** Kosong = kartu memakai teks yang sama dengan modal. */
  card?: ProjectCardText;
  /** Label pengganti tipe proyek, mis. "Thesis project". */
  typeLabel?: string;
  /** Proyek dummy WAJIB memakai "Demo project" supaya klien tidak tertipu. */
  type: ProjectType;
  /** Dipakai sebagai filter. Kategori baru otomatis muncul di filter. */
  category: string;
  role: string;
  period: string;
  problem: string;
  solution: string;
  /** Hasil nyata. Jangan mengarang angka. */
  result: string;
  stack: string;
  /** Alamat yang bisa dicek, ditampilkan sebagai teks. */
  link?: string;
  /** URL lengkap (https://...). Kalau diisi, tombol "Open demo" tampil di kartu dan modal. */
  demoUrl?: string;
  /** Path gambar di public/, "placeholder" (kotak abu-abu), atau "none" (tanpa gambar). */
  cover: string;
  /** Deskripsi gambar cover untuk pembaca layar. Kosong = memakai judul. */
  coverAlt?: string;
  /** Screenshot tambahan, tampil di modal setelah cover. */
  gallery?: string[];
  decisions: Decision[];
  /** Keputusan kecil lain, masing-masing satu kalimat. */
  smallerCalls?: string[];
  /** Yang akan dilakukan berbeda. */
  lesson?: string;
}

/** Teks kartu tanpa istilah teknis. Versi teknisnya tetap tampil di modal. */
export interface ProjectCardText extends Pick<Project, "problem" | "solution" | "result"> {
  /** Kosong = "Yang saya bangun". */
  solutionLabel?: string;
}

/** Teks terjemahan. Data lain (tipe, gambar, link, opsi terpilih) tetap diambil dari `Project`. */
export interface ProjectTranslation extends Pick<
  Project,
  "title" | "role" | "period" | "problem" | "solution" | "result" | "smallerCalls" | "lesson"
> {
  /** Kosong = sama dengan versi Inggris. */
  stack?: string;
  coverAlt?: string;
  /** Urutan keputusan dan opsi harus sama dengan versi Inggris. */
  decisions: (Omit<Decision, "options"> & { options: string[] })[];
  /** Wajib diisi kalau versi Inggrisnya diisi. */
  card?: ProjectCardText;
  typeLabel?: string;
}

export interface LocalizedProject extends Project {
  /** Dipakai di tautan, sama untuk semua bahasa. */
  slug: string;
}
