import type { Lang } from "@/types/lang";

/** Format internasional tanpa "+" atau spasi. */
const whatsapp = "6285704412510";

export const whatsappLink = (message: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

const en = {
  ctaLabel: "Message Me on WhatsApp",
  ctaHref: whatsappLink("Hi Ridwan, I saw your portfolio and would like to discuss a project: "),
};

const id: typeof en = {
  ctaLabel: "Bahas Proyek di WhatsApp",
  ctaHref: whatsappLink(
    "Halo Ridwan, saya sudah melihat portofolio Anda dan ingin membahas proyek: ",
  ),
};

/** Tombol WhatsApp di detail proyek. */
export const site: Record<Lang, typeof en> = { en, id };
