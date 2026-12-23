import type { Benefit } from "@/data/benefits";
import styles from "./BenefitCard.module.css";

export function BenefitCard({ title, paragraphs }: Benefit) {
  return (
    <div className={styles.card}>
      <h3>{title}</h3>
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}
