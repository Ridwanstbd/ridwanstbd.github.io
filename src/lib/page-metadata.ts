import type { Metadata, Viewport } from "next";
import { company, content } from "@/data/readonelabs";
import { themeColors } from "@/lib/theme";
import type { Lang } from "@/types/lang";

export const pageViewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themeColors.light },
    { media: "(prefers-color-scheme: dark)", color: themeColors.dark },
  ],
};

export function pageMetadata(lang: Lang): Metadata {
  const { title, shareTitle, description, locale } = content[lang].metadata;
  return {
    title,
    description,
    openGraph: { type: "website", locale, title: shareTitle, description, siteName: company.brand },
    robots: { index: true, follow: true, "max-image-preview": "large" },
  };
}
