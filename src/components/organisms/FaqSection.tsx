import { FaqItem } from "@/components/molecules/FaqItem";
import { Section } from "@/components/molecules/Section";
import { faqs } from "@/data/faqs";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";

export function FaqSection({ lang }: { lang: Lang }) {
  return (
    <Section id="faq" title={ui[lang].faqTitle} soft narrow>
      {faqs[lang].map((faq) => (
        <FaqItem key={faq.question} {...faq} />
      ))}
    </Section>
  );
}
