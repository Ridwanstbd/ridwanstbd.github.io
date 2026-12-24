"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import type { ReactNode } from "react";

const smooth = [0.4, 0, 0.2, 1] as const;
const spring = { type: "spring", stiffness: 260, damping: 20 } as const;

/** Posisi awal dan akhir tiap gerakan. */
const effects = {
  up: {
    from: { opacity: 0, y: 40 },
    to: { opacity: 1, y: 0, transition: { duration: 0.6, ease: smooth } },
  },
  left: {
    from: { opacity: 0, x: -48 },
    to: { opacity: 1, x: 0, transition: { duration: 0.6, ease: smooth } },
  },
  right: {
    from: { opacity: 0, x: 48 },
    to: { opacity: 1, x: 0, transition: { duration: 0.6, ease: smooth } },
  },
  /** Kartu menegak dari posisi rebah. */
  tilt: {
    from: { opacity: 0, y: 36, rotateX: -28, transformPerspective: 900 },
    to: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transformPerspective: 900,
      transition: { duration: 0.7, ease: smooth },
    },
  },
  bounce: {
    from: { opacity: 0, y: 60, scale: 0.9 },
    to: { opacity: 1, y: 0, scale: 1, transition: { ...spring, damping: 16 } },
  },
  /** Ikon muncul sambil berputar. */
  pop: {
    from: { opacity: 0, scale: 0.3, rotate: -35 },
    to: { opacity: 1, scale: 1, rotate: 0, transition: { ...spring, damping: 14 } },
  },
  /** Garis tergambar dari atas ke bawah. */
  draw: {
    from: { opacity: 0, scaleY: 0, originY: 0 },
    to: { opacity: 1, scaleY: 1, originY: 0, transition: { duration: 0.7, ease: smooth } },
  },
} satisfies Record<string, { from: TargetAndTransition; to: TargetAndTransition }>;

export type RevealEffect = keyof typeof effects;

interface RevealProps {
  as?: "div" | "section" | "article" | "figure" | "li" | "span";
  effect?: RevealEffect;
  /** Jeda sebelum bergerak, dalam detik. Untuk kartu berjajar pakai `stagger(index)`. */
  delay?: number;
  id?: string;
  className?: string;
  "aria-label"?: string;
  "aria-hidden"?: "true";
  children?: ReactNode;
}

/** Elemen yang bergerak masuk sekali saat terlihat di layar. */
export function Reveal({ as = "div", effect = "up", delay = 0, ...props }: RevealProps) {
  const Tag = motion[as] as typeof motion.div;
  const { from, to } = effects[effect];

  return (
    <Tag
      data-reveal
      initial={from}
      whileInView={{ ...to, transition: { ...to.transition, delay } }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      {...props}
    />
  );
}
