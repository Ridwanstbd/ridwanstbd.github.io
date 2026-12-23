import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Container.module.css";

interface ContainerProps {
  narrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function Container({ narrow, className, children }: ContainerProps) {
  return <div className={cx(styles.container, narrow && styles.narrow, className)}>{children}</div>;
}
