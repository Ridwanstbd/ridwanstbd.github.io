import { Section } from "@/components/molecules/Section";
import { problems } from "@/data/problems";
import styles from "./ProblemSection.module.css";

export function ProblemSection() {
  return (
    <Section id="problem" title="Sound familiar?" narrow>
      <ol className={styles.list}>
        {problems.map((problem) => (
          <li key={problem}>{problem}</li>
        ))}
      </ol>
      <p>
        Every week that drags on costs you money and time you could spend growing the business, or
        at home with your family.
      </p>
    </Section>
  );
}
