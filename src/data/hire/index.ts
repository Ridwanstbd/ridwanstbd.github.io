import type { Metadata } from "next";
import { content } from "@/data/readonelabs";
import type { Lang } from "@/types/lang";
import { en } from "./en";
import { id } from "./id";
import type { HireContent } from "./types";

/** Teks halaman /hire/ dan /id/hire/. Sumber: docs/hire.md. */
export const hire: Record<Lang, HireContent> = { en, id };

export const hirePaths: Record<Lang, string> = { en: "/hire/", id: "/id/hire/" };

export const person = {
  name: "Ridwan Setio Budi",
  email: "ridwansetiobudi77@gmail.com",
  linkedin: "https://linkedin.com/in/ridwansetiobudi",
  github: "https://github.com/ridwanstbd",
};

export function hireMetadata(lang: Lang): Metadata {
  const { title, description } = hire[lang].metadata;
  return {
    title,
    description,
    // openGraph dari layout diganti seluruhnya, bukan digabung.
    openGraph: { type: "website", locale: content[lang].metadata.locale, title, description },
  };
}
