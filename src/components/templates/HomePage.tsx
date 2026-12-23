import { AboutSection } from "@/components/organisms/AboutSection";
import { BenefitsSection } from "@/components/organisms/BenefitsSection";
import { ClosingSection } from "@/components/organisms/ClosingSection";
import { FaqSection } from "@/components/organisms/FaqSection";
import { HeroSection } from "@/components/organisms/HeroSection";
import { HowIWorkSection } from "@/components/organisms/HowIWorkSection";
import { PricingSection } from "@/components/organisms/PricingSection";
import { ProblemSection } from "@/components/organisms/ProblemSection";
import { TestimonialsSection } from "@/components/organisms/TestimonialsSection";
import { WorkSection } from "@/components/organisms/WorkSection";
import { projects } from "@/data/projects";
import type { Lang } from "@/types/lang";
import { LandingTemplate } from "./LandingTemplate";

/** Susunan halaman utama, dipakai oleh setiap bahasa. */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <LandingTemplate lang={lang}>
      <HeroSection lang={lang} />
      <ProblemSection lang={lang} />
      <WorkSection lang={lang} projects={projects[lang]} />
      <BenefitsSection lang={lang} />
      <HowIWorkSection lang={lang} />
      <TestimonialsSection lang={lang} />
      <AboutSection lang={lang} />
      <PricingSection lang={lang} />
      <FaqSection lang={lang} />
      <ClosingSection lang={lang} />
    </LandingTemplate>
  );
}
