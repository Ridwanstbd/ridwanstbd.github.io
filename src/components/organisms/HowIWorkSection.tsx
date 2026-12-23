import { Box } from "@/components/atoms/Box";
import { Section } from "@/components/molecules/Section";
import { improvements, principles } from "@/data/principles";

export function HowIWorkSection() {
  return (
    <Section id="how-i-work" title="How I work" soft narrow>
      <ol>
        {principles.map(({ title, text }) => (
          <li key={title}>
            <strong>{title}</strong> {text}
          </li>
        ))}
      </ol>
      <Box>
        <h3>What I&apos;m still improving</h3>
        <ul>
          {improvements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Box>
    </Section>
  );
}
