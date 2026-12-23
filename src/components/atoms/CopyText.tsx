import type { ReactNode } from "react";
import styles from "./CopyText.module.css";

/** Alamat yang ditampilkan sebagai teks untuk disalin, bukan tautan. */
export function CopyText({ children }: { children: ReactNode }) {
  return <span className={styles.copyText}>{children}</span>;
}
