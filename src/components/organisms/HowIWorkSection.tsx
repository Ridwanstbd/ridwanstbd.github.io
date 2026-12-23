import { Box } from "@/components/atoms/Box";
import { Section } from "@/components/molecules/Section";
import { improvements, principles } from "@/data/principles";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";

export function HowIWorkSection({ lang }: { lang: Lang }) {
  const text = ui[lang].howIWork;

  return (
    <Section id="how-i-work" title={text.title} soft narrow>
      <ol>
        {principles[lang].map(({ title, text }) => (
          <li key={title}>
            <strong>{title}</strong> {text}
          </li>
        ))}
      </ol>
      <Box>
        <h3>{text.improvements}</h3>
        <ul>
          {improvements[lang].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Box>
    </Section>
  );
}
