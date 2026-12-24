import { MotionProvider } from "@/components/atoms/MotionProvider";
import { DoubtsSection } from "@/components/organisms/readonelabs/DoubtsSection";
import { FloatingCta } from "@/components/organisms/readonelabs/FloatingCta";
import {
  HeroSection,
  IntroductionSection,
  StepsSection,
} from "@/components/organisms/readonelabs/IntroSections";
import { ServicesContact } from "@/components/organisms/readonelabs/ServicesContact";
import { SiteFooter } from "@/components/organisms/readonelabs/SiteFooter";
import { SiteHeader } from "@/components/organisms/readonelabs/SiteHeader";
import { LegalitySection, ProofSection } from "@/components/organisms/readonelabs/TrustSections";
import { WorkSection } from "@/components/organisms/WorkSection";
import { projects } from "@/data/projects";
import type { Lang } from "@/types/lang";

/** Halaman Readonelabs untuk setiap bahasa. Urutan bagiannya mengikuti docs/design-1.md. */
export function ReadonelabsPage({ lang }: { lang: Lang }) {
  return (
    <MotionProvider>
      <SiteHeader lang={lang} />
      <main>
        <HeroSection lang={lang} />
        <ProofSection lang={lang} />
        <ServicesContact lang={lang}>
          <WorkSection lang={lang} projects={projects[lang]} />
          <IntroductionSection lang={lang} />
          <StepsSection lang={lang} />
          <DoubtsSection lang={lang} />
          <LegalitySection lang={lang} />
        </ServicesContact>
      </main>
      <SiteFooter lang={lang} />
      <FloatingCta lang={lang} />
    </MotionProvider>
  );
}
