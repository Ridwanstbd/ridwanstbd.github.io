import type { ReactNode } from "react";
import { LanguageSwitch } from "@/components/organisms/LanguageSwitch";
import { LegalSection } from "@/components/organisms/LegalSection";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { StickyCta } from "@/components/organisms/StickyCta";
import type { Lang } from "@/types/lang";

/** Kerangka halaman: isi utama, footer, teks legal, tombol bahasa, dan CTA melayang. */
export function LandingTemplate({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <>
      <LanguageSwitch lang={lang} />
      <main>{children}</main>
      <SiteFooter lang={lang} />
      <LegalSection lang={lang} />
      <StickyCta watchId="hero" lang={lang} />
    </>
  );
}
