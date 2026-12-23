import { Grid } from "@/components/atoms/Grid";
import { SmallText } from "@/components/atoms/SmallText";
import { BenefitCard } from "@/components/molecules/BenefitCard";
import { Section } from "@/components/molecules/Section";
import { benefits } from "@/data/benefits";
import { site } from "@/data/site";
import styles from "./BenefitsSection.module.css";

export function BenefitsSection() {
  return (
    <Section id="benefits" title="What changes when I'm on your project">
      <Grid minColumn={320} className={styles.grid}>
        {benefits.map((benefit) => (
          <BenefitCard key={benefit.title} {...benefit} />
        ))}
      </Grid>
      <SmallText>{site.resultsDisclaimer}</SmallText>
    </Section>
  );
}
