"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import type { ReactNode } from "react";

/** Mengikuti setelan "kurangi gerakan" di perangkat pengunjung. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Garis di tepi atas layar yang memanjang sesuai posisi baca. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/** Cahaya biru di hero yang bergerak pelan. */
export function HeroGlow() {
  return (
    <motion.div
      className="hero-glow"
      aria-hidden="true"
      animate={{ x: [0, -140, -40, 0], y: [0, 50, 110, 0], scale: [1, 1.2, 0.95, 1] }}
      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
