import { SmallText } from "@/components/atoms/SmallText";
import { cx } from "@/lib/cx";
import type { Decision } from "@/types/project";
import styles from "./DecisionItem.module.css";

export function DecisionItem({ number, decision }: { number: number; decision: Decision }) {
  return (
    <section className={styles.decision}>
      <h4>
        {number}. {decision.title}
      </h4>
      <SmallText>Role in this decision: {decision.role}</SmallText>
      <p>{decision.context}</p>
      <SmallText>
        <strong>Options I weighed</strong>
      </SmallText>
      <ul className={styles.options}>
        {decision.options.map(({ text, chosen }) => (
          <li key={text} className={cx(chosen && styles.chosen)}>
            <span className={styles.label}>{chosen ? "Chosen" : "Rejected"}</span>
            <span>{text}</span>
          </li>
        ))}
      </ul>
      <p className={styles.reason}>
        <strong>Why:</strong> {decision.reason}
      </p>
    </section>
  );
}
