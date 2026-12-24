"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";
import { accentWords } from "@/lib/accent-words";
import { cx } from "@/lib/cx";
import { easeText } from "@/lib/motion";

const word = {
  hidden: { opacity: 0, y: 51 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: easeText, delay: index * 0.05 },
  }),
};

/** Judul bagian yang muncul kata demi kata. */
export function SplitTitle({ text }: { text: string }) {
  return (
    <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }}>
      {accentWords(text).map((item, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <motion.span
            data-reveal
            className={cx("word", item.accent && "accent")}
            custom={index}
            variants={word}
          >
            {item.word}
          </motion.span>
        </Fragment>
      ))}
    </motion.h2>
  );
}
