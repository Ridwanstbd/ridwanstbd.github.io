import type { Metadata } from "next";
import { site } from "@/data/site";
import type { Lang } from "@/types/lang";

export function pageMetadata(lang: Lang): Metadata {
  const { name, jobTitle, description, price } = site[lang];
  return { title: `${jobTitle} — ${name}`, description: `${description} ${price}.` };
}
