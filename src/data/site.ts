import type { Lang } from "@/types/lang";

const email = "ridwansetiobudi77@gmail.com";

/** Format internasional tanpa "+" atau spasi. */
const whatsapp = "6285704412510";

const whatsappLink = (message: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

const shared = { name: "Ridwan Setio Budi", email };

const en = {
  ...shared,
  jobTitle: "Remote Fullstack Developer",
  description:
    "Remote fullstack developer for business systems: POS, inventory, e-commerce and mobile apps.",
  address: "Duwet Bendo, Magetan, East Java, Indonesia",
  price: "8–12 USD per hour, depending on scope",
  ctaLabel: "Message Me on WhatsApp",
  ctaHref: whatsappLink("Hi Ridwan, I saw your portfolio and would like to discuss a project: "),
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
  ctaLabel: "Bahas Proyek di WhatsApp",
  ctaHref: whatsappLink(
    "Halo Ridwan, saya sudah melihat portofolio Anda dan ingin membahas proyek: ",
  ),
  resultsDisclaimer:
    "Hasil setiap proyek berbeda, tergantung ruang lingkup, data, dan cara sistem dipakai.",
};

/** Identitas, kontak, dan harga. Ubah di sini, seluruh halaman ikut berubah. */
export const site: Record<Lang, typeof en> = { en, id };
