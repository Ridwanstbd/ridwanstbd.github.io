"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";

const word = {
  hidden: { opacity: 0, y: "0.6em", filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45 } },
};

/** Teks yang muncul kata demi kata. */
export function AnimatedWords({ text }: { text: string }) {
  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.05 }}
    >
      {text.split(" ").map((item, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <motion.span data-reveal className="word" variants={word}>
            {item}
          </motion.span>
        </Fragment>
      ))}
    </motion.span>
  );
}
