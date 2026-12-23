import type { Lang } from "@/types/lang";

const email = "ridwansetiobudi77@gmail.com";

const mailTo = (subject: string) =>
  `https://mail.google.com/mail/?view=cm&to=${email}&su=${encodeURIComponent(subject)}`;

const shared = { name: "Ridwan Setio Budi", email };

const en = {
  ...shared,
  jobTitle: "Remote Fullstack Developer",
  description:
    "Remote fullstack developer for business systems: POS, inventory, e-commerce and mobile apps.",
  address: "Duwet Bendo, Magetan, East Java, Indonesia",
  price: "8–12 USD per hour, depending on scope",
  ctaLabel: "Email Me About Your Project",
  ctaHref: mailTo("Remote Fullstack Developer Opportunity"),
  resultsDisclaimer:
    "Results vary by project, depending on scope, data and how the system is used.",
};

const id: typeof en = {
  ...shared,
  jobTitle: "Developer Fullstack Remote",
  description:
    "Developer fullstack remote untuk sistem bisnis: POS, inventaris, e-commerce, dan aplikasi mobile.",
  address: "Duwet Bendo, Magetan, Jawa Timur, Indonesia",
  price: "8–12 USD per jam, tergantung ruang lingkup",
  ctaLabel: "Email Saya tentang Proyek Anda",
  ctaHref: mailTo("Peluang untuk Developer Fullstack Remote"),
  resultsDisclaimer:
    "Hasil setiap proyek berbeda, tergantung ruang lingkup, data, dan cara sistem dipakai.",
};

/** Identitas, kontak, dan harga. Ubah di sini, seluruh halaman ikut berubah. */
export const site: Record<Lang, typeof en> = { en, id };
