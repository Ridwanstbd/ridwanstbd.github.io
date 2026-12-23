import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./SmallText.module.css";

export function SmallText({ className, children }: { className?: string; children: ReactNode }) {
  return <p className={cx(styles.small, className)}>{children}</p>;
}
