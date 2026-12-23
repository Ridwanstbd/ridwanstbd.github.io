import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Box.module.css";

interface BoxProps {
  tone?: "default" | "note";
  className?: string;
  children: ReactNode;
}

export function Box({ tone = "default", className, children }: BoxProps) {
  return (
    <div className={cx(styles.box, tone === "note" && styles.note, className)}>{children}</div>
  );
}
