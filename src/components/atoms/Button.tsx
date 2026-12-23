import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";
import styles from "./Button.module.css";

type Variant = "primary" | "outline";
type StyleProps = { variant?: Variant; compact?: boolean };

function classes({ variant = "primary", compact }: StyleProps, className?: string) {
  return cx(styles.button, styles[variant], compact && styles.compact, className);
}

export function Button({
  variant,
  compact,
  className,
  ...props
}: ComponentProps<"button"> & StyleProps) {
  return <button type="button" className={classes({ variant, compact }, className)} {...props} />;
}

export function ButtonLink({
  variant,
  compact,
  className,
  ...props
}: ComponentProps<"a"> & StyleProps) {
  return <a className={classes({ variant, compact }, className)} {...props} />;
}
