import { Section } from "@/components/molecules/Section";
import { problems } from "@/data/problems";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import styles from "./ProblemSection.module.css";

export function ProblemSection({ lang }: { lang: Lang }) {
  const text = ui[lang].problem;

  return (
    <Section id="problem" title={text.title} narrow>
      <ol className={styles.list}>
        {problems[lang].map((problem) => (
          <li key={problem}>{problem}</li>
        ))}
      </ol>
      <p>{text.closing}</p>
    </Section>
  );
}
