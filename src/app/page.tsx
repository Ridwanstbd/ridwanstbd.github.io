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
import { LandingTemplate } from "@/components/templates/LandingTemplate";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <LandingTemplate>
      <HeroSection />
      <ProblemSection />
      <WorkSection projects={projects} />
      <BenefitsSection />
      <HowIWorkSection />
      <TestimonialsSection />
      <AboutSection />
      <PricingSection />
      <FaqSection />
      <ClosingSection />
    </LandingTemplate>
  );
}
