import { Reveal } from "@/components/atoms/Reveal";
import { FloatingCta } from "@/components/organisms/readonelabs/FloatingCta";
import {
  ContractSection,
  DoubtsSection,
  HeroSection,
  IdentityStrip,
  IntroductionSection,
  StepsSection,
  WhyNotAiSection,
} from "@/components/organisms/readonelabs/IntroSections";
import { MotionProvider, ScrollProgress } from "@/components/organisms/readonelabs/MotionEffects";
import { ServicesContact } from "@/components/organisms/readonelabs/ServicesContact";
import { SiteFooter } from "@/components/organisms/readonelabs/SiteFooter";
import { SiteHeader } from "@/components/organisms/readonelabs/SiteHeader";
import { LegalitySection, ProofSection } from "@/components/organisms/readonelabs/TrustSections";
import { WorkSection } from "@/components/organisms/WorkSection";
import { projects } from "@/data/projects";
import type { Lang } from "@/types/lang";

/** Halaman Readonelabs untuk setiap bahasa, mengikuti docs/DESIGN.md. */
export function ReadonelabsPage({ lang }: { lang: Lang }) {
  return (
    <MotionProvider>
      <ScrollProgress />
      <div className="page">
        <SiteHeader lang={lang} />
        <main>
          <HeroSection lang={lang} />
          <ContractSection lang={lang} />
          <IdentityStrip lang={lang} />
          <IntroductionSection lang={lang} />
          <DoubtsSection lang={lang} />
          <WhyNotAiSection lang={lang} />
          <StepsSection lang={lang} />
          <ProofSection lang={lang} />
          <Reveal className="glass-card work">
            <WorkSection lang={lang} projects={projects[lang]} />
          </Reveal>
          <ServicesContact lang={lang}>
            <LegalitySection lang={lang} />
          </ServicesContact>
        </main>
        <SiteFooter lang={lang} />
        <FloatingCta lang={lang} />
      </div>
    </MotionProvider>
  );
}
