import type { ReactNode } from "react";
import styles from "./FillIn.module.css";

/** Penanda kuning untuk teks yang masih harus diisi. */
export function FillIn({ children }: { children: ReactNode }) {
  return <span className={styles.fillIn}>{children}</span>;
}
