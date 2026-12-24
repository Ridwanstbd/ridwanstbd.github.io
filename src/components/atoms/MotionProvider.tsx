"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Mengikuti setelan "kurangi gerakan" di perangkat pengunjung. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
