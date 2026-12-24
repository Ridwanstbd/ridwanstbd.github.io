"use client";

import { motion } from "framer-motion";
import type { ComponentProps } from "react";
import { cx } from "@/lib/cx";
import { easeUi } from "@/lib/motion";
import styles from "./Button.module.css";

interface StyleProps {
  variant?: "primary" | "secondary" | "whatsapp";
  /** Tombol bulat yang hanya berisi ikon. Wajib diberi `aria-label`. */
  iconOnly?: boolean;
}

const gestures = {
  initial: "rest",
  animate: "rest",
  whileHover: "hover",
  whileTap: { scale: 0.98 },
  transition: { duration: 0.15, ease: easeUi },
} as const;

function classes({ variant = "primary", iconOnly }: StyleProps, className?: string) {
  return cx(styles.button, styles[variant], iconOnly && styles.iconOnly, className);
}

export function Button({
  variant,
  iconOnly,
  className,
  ...props
}: ComponentProps<typeof motion.button> & StyleProps) {
  return (
    <motion.button
      type="button"
      {...gestures}
      className={classes({ variant, iconOnly }, className as string)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  iconOnly,
  className,
  ...props
}: ComponentProps<typeof motion.a> & StyleProps) {
  return (
    <motion.a
      {...gestures}
      className={classes({ variant, iconOnly }, className as string)}
      {...props}
    />
  );
}
