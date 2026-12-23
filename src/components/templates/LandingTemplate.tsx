import type { ReactNode } from "react";
import { LegalSection } from "@/components/organisms/LegalSection";
import { SiteFooter } from "@/components/organisms/SiteFooter";
import { StickyCta } from "@/components/organisms/StickyCta";

/** Kerangka halaman: isi utama, footer, teks legal, dan CTA melayang. */
export function LandingTemplate({ children }: { children: ReactNode }) {
  return (
    <>
      <main>{children}</main>
      <SiteFooter />
      <LegalSection />
      <StickyCta watchId="hero" />
    </>
  );
}
