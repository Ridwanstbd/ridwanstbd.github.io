import { FaqItem } from "@/components/molecules/FaqItem";
import { Section } from "@/components/molecules/Section";
import { faqs } from "@/data/faqs";

export function FaqSection() {
  return (
    <Section id="faq" title="Questions clients usually ask" soft narrow>
      {faqs.map((faq) => (
        <FaqItem key={faq.question} {...faq} />
      ))}
    </Section>
  );
}
