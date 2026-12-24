import type { Metadata } from "next";
import { company, content } from "@/data/readonelabs";
import type { Lang } from "@/types/lang";

export function pageMetadata(lang: Lang): Metadata {
  const { title, shareTitle, description, locale } = content[lang].metadata;
  return {
    title,
    description,
    openGraph: { type: "website", locale, title: shareTitle, description, siteName: company.brand },
    robots: { index: true, follow: true, "max-image-preview": "large" },
  };
}
