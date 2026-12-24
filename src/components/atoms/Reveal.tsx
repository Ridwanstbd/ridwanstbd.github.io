"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cardDelay, easeUi } from "@/lib/motion";

interface RevealProps {
  as?: "div" | "li" | "figure";
  /** Urutan kartu dalam barisnya, untuk jeda bertingkat. */
  index?: number;
  className?: string;
  children: ReactNode;
}

/** Pembungkus kartu yang muncul sekali saat terlihat di layar. */
export function Reveal({ as = "div", index = 0, ...props }: RevealProps) {
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      data-reveal
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: easeUi, delay: index * cardDelay }}
      {...props}
    />
  );
}
