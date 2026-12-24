"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Hiasan panel yang bergeser ke atas sampai 82px selama panel digulir. */
export function ParallaxRing() {
  const ref = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, calm ? 0 : -82]);

  return (
    <div ref={ref} className="rings" aria-hidden="true">
      <motion.div className="ring" style={{ y }} />
    </div>
  );
}
