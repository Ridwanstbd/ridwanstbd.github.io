"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { easeIntro } from "@/lib/motion";

interface IntroProps {
  as?: "div" | "h1" | "p" | "figure";
  /** Jeda dalam detik. */
  delay?: number;
  /** Gerakan visual hero: naik lebih jauh sambil membesar. */
  visual?: boolean;
  className?: string;
  children: ReactNode;
}

/** Isi hero yang naik saat halaman dibuka. */
export function Intro({ as = "div", delay = 0, visual, ...props }: IntroProps) {
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      data-reveal
      initial={visual ? { opacity: 0, y: 48, scale: 0.94 } : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: visual ? 1.4 : 1.2, ease: easeIntro, delay }}
      {...props}
    />
  );
}
