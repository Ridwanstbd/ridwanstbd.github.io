import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Grid.module.css";

interface GridProps {
  /** Lebar minimum kolom dalam px. */
  minColumn?: number;
  className?: string;
  children: ReactNode;
}

export function Grid({ minColumn = 300, className, children }: GridProps) {
  return (
    <div
      className={cx(styles.grid, className)}
      style={{ "--column": `${minColumn}px` } as CSSProperties}
    >
      {children}
    </div>
  );
}
