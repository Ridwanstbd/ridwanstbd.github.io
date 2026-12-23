import type { ReactNode } from "react";
import { Container } from "@/components/atoms/Container";
import { cx } from "@/lib/cx";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  title?: string;
  /** Latar biru muda. */
  soft?: boolean;
  narrow?: boolean;
  children: ReactNode;
}

export function Section({ id, title, soft, narrow, children }: SectionProps) {
  return (
    <section id={id} className={cx(styles.section, soft && styles.soft)}>
      <Container narrow={narrow}>
        {title && <h2>{title}</h2>}
        {children}
      </Container>
    </section>
  );
}
