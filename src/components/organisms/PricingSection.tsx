import { Box } from "@/components/atoms/Box";
import { PriceText } from "@/components/atoms/PriceText";
import { Section } from "@/components/molecules/Section";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";

export function PricingSection({ lang }: { lang: Lang }) {
  return (
    <Section id="offer" title={ui[lang].pricing.title} narrow>
      <Box>
        <ul>
          <li>
            <PriceText lang={lang} />
          </li>
          <li>{ui[lang].pricing.schemes}</li>
        </ul>
      </Box>
    </Section>
  );
}
