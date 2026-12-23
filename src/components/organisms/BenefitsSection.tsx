import { Grid } from "@/components/atoms/Grid";
import { SmallText } from "@/components/atoms/SmallText";
import { BenefitCard } from "@/components/molecules/BenefitCard";
import { Section } from "@/components/molecules/Section";
import { benefits } from "@/data/benefits";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import styles from "./BenefitsSection.module.css";

export function BenefitsSection({ lang }: { lang: Lang }) {
  return (
    <Section id="benefits" title={ui[lang].benefitsTitle}>
      <Grid minColumn={320} className={styles.grid}>
        {benefits[lang].map((benefit) => (
          <BenefitCard key={benefit.title} {...benefit} />
        ))}
      </Grid>
      <SmallText>{site[lang].resultsDisclaimer}</SmallText>
    </Section>
  );
}
