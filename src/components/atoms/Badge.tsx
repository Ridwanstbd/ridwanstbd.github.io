import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Badge.module.css";

interface BadgeProps {
  tone?: "default" | "warning";
  children: ReactNode;
}

export function Badge({ tone = "default", children }: BadgeProps) {
  return <span className={cx(styles.badge, tone === "warning" && styles.warning)}>{children}</span>;
}
