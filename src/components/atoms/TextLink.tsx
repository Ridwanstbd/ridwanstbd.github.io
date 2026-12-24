"use client";

import { motion } from "framer-motion";
import type { MouseEventHandler, ReactNode } from "react";
import { Arrow } from "./Arrow";

interface TextLinkProps {
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
}

/** Tautan teks dengan panah yang bergeser saat disorot. */
export function TextLink({ children, ...props }: TextLinkProps) {
  return (
    <motion.a className="text-link" initial="rest" animate="rest" whileHover="hover" {...props}>
      {children}
      <Arrow />
    </motion.a>
  );
}
