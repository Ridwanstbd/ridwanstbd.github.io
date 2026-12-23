import type { ReactNode } from "react";
import styles from "./Highlight.module.css";

/** Angka atau hasil penting di tengah paragraf. */
export function Highlight({ children }: { children: ReactNode }) {
  return <span className={styles.highlight}>{children}</span>;
}
