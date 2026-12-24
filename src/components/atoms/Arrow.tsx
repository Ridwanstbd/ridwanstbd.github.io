"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { easeUi } from "@/lib/motion";

/** Panah tautan. Bergeser saat induknya (`initial="rest" whileHover="hover"`) disorot. */
export function Arrow() {
  return (
    <motion.span
      className="arrow"
      variants={{ rest: { x: 0 }, hover: { x: 4 } }}
      transition={{ duration: 0.6, ease: easeUi }}
      aria-hidden="true"
    >
      <ArrowRight size={16} />
    </motion.span>
  );
}

/** Panah di dalam lingkaran. Berputar saat induknya disorot. */
export function ArrowCircle({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden="true">
      <motion.span
        className="arrow"
        variants={{ rest: { rotate: 0 }, hover: { rotate: 45 } }}
        transition={{ duration: 0.3, ease: easeUi }}
      >
        <ArrowUpRight size={18} />
      </motion.span>
    </span>
  );
}
