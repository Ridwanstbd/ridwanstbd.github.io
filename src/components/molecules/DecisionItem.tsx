import { Badge } from "@/components/atoms/Badge";
import { SmallText } from "@/components/atoms/SmallText";
import { ui } from "@/data/ui";
import { cx } from "@/lib/cx";
import type { Lang } from "@/types/lang";
import type { Decision } from "@/types/project";
import styles from "./DecisionItem.module.css";

interface DecisionItemProps {
  number: number;
  decision: Decision;
  lang: Lang;
}

export function DecisionItem({ number, decision, lang }: DecisionItemProps) {
  const text = ui[lang].dialog;

  return (
    <section className={styles.decision}>
      <h4>
        {number}. {decision.title}
      </h4>
      <SmallText>
        {text.role} {decision.role}
      </SmallText>
      <p>{decision.context}</p>
      <SmallText>
        <strong>{text.options}</strong>
      </SmallText>
      <ul className={styles.options}>
        {decision.options.map(({ text: option, chosen }) => (
          <li key={option} className={cx(chosen && styles.chosen)}>
            <Badge tone={chosen ? "strong" : "default"}>
              {chosen ? text.chosen : text.rejected}
            </Badge>
            <span>{option}</span>
          </li>
        ))}
      </ul>
      <p>
        <strong>{text.why}</strong> {decision.reason}
      </p>
    </section>
  );
}
