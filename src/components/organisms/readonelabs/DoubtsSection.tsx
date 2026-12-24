"use client";

import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { IconBox } from "@/components/atoms/IconBox";
import { Reveal } from "@/components/atoms/Reveal";
import { Section, SectionHead } from "@/components/molecules/Section";
import { content } from "@/data/readonelabs";
import { cx } from "@/lib/cx";
import { easeFaq, easeUi } from "@/lib/motion";
import type { Lang } from "@/types/lang";

const slide = { duration: 0.3, ease: easeFaq };
const body = {
  open: { height: "auto", visibility: "visible", transition: slide },
  // Disembunyikan setelah menutup, supaya pembaca layar melewatinya.
  closed: {
    height: 0,
    visibility: "hidden",
    transition: { ...slide, visibility: { delay: slide.duration, duration: 0 } },
  },
} as const;

/** Keraguan calon klien sebagai tanya jawab. Hanya satu jawaban yang terbuka. */
export function DoubtsSection({ lang }: { lang: Lang }) {
  const { doubtsTitle, doubts } = content[lang];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="keraguan">
      <div className="split">
        <SectionHead title={doubtsTitle} />
        <div className="faq">
          {doubts.map(({ icon, title, text }, index) => {
            const open = index === openIndex;
            const state = open ? "open" : "closed";
            return (
              <Reveal key={title}>
                <div className={cx("faq-item", open && "is-open")}>
                  <h3>
                    <button
                      type="button"
                      className="faq-question"
                      aria-expanded={open}
                      aria-controls={`jawaban-${index}`}
                      onClick={() => setOpenIndex(open ? null : index)}
                    >
                      <IconBox icon={icon} small />
                      <span>{title}</span>
                      <motion.span
                        className="faq-icon"
                        initial={false}
                        animate={{ rotate: open ? 45 : 0 }}
                        transition={{ duration: 0.3, ease: easeUi }}
                        aria-hidden="true"
                      >
                        <Plus size={20} />
                      </motion.span>
                    </button>
                  </h3>
                  <motion.div
                    id={`jawaban-${index}`}
                    className="faq-body"
                    initial={false}
                    animate={state}
                    variants={body}
                  >
                    <p>{text}</p>
                  </motion.div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
