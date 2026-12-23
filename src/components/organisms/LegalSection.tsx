import { Container } from "@/components/atoms/Container";
import { legalDocuments } from "@/data/legal";
import type { Lang } from "@/types/lang";
import styles from "./LegalSection.module.css";

export function LegalSection({ lang }: { lang: Lang }) {
  return (
    <div className={styles.legal}>
      <Container narrow>
        {legalDocuments[lang].map(({ id, title, clauses }) => (
          <details key={id} id={id}>
            <summary>{title}</summary>
            <ol>
              {clauses.map((clause) => (
                <li key={clause.title}>
                  <strong>{clause.title}</strong> {clause.text}
                </li>
              ))}
            </ol>
          </details>
        ))}
      </Container>
    </div>
  );
}
