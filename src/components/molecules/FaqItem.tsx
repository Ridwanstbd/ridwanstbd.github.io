"use client";

import { useId, useState } from "react";
import type { Faq } from "@/data/faqs";
import styles from "./FaqItem.module.css";

export function FaqItem({ question, answer }: Faq) {
  const [open, setOpen] = useState(false);
  const answerId = useId();

  return (
    <div>
      <button
        type="button"
        className={styles.question}
        aria-expanded={open}
        aria-controls={answerId}
        onClick={() => setOpen(!open)}
      >
        {question}
      </button>
      <div id={answerId} className={styles.answer} hidden={!open}>
        {answer.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
