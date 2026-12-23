import { PriceText } from "@/components/atoms/PriceText";
import { WhatsappCta } from "@/components/molecules/WhatsappCta";
import { Section } from "@/components/molecules/Section";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";

export function ClosingSection({ lang }: { lang: Lang }) {
  const text = ui[lang].closing;

  return (
    <Section id="closing" title={text.title} narrow>
      <p>{text.text}</p>
      <p>
        <PriceText lang={lang} />
      </p>
      <WhatsappCta lang={lang} />
    </Section>
  );
}
