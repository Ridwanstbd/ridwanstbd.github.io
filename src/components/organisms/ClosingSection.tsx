import { PriceText } from "@/components/atoms/PriceText";
import { EmailCta } from "@/components/molecules/EmailCta";
import { Section } from "@/components/molecules/Section";

export function ClosingSection() {
  return (
    <Section id="closing" title="Tell me what's stuck in your backlog" narrow>
      <p>
        A few lines is enough: what your business does, what you need built, and when you&apos;d
        like it live.
      </p>
      <p>
        <PriceText />
      </p>
      <EmailCta />
    </Section>
  );
}
