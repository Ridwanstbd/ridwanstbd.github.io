import { Box } from "@/components/atoms/Box";
import { PriceText } from "@/components/atoms/PriceText";
import { Section } from "@/components/molecules/Section";

export function PricingSection() {
  return (
    <Section id="offer" title="Pricing" narrow>
      <Box>
        <ul>
          <li>
            <PriceText />
          </li>
          <li>
            Pay the way that suits you: hourly, monthly contract, milestones, or a fixed price per
            project
          </li>
        </ul>
      </Box>
    </Section>
  );
}
