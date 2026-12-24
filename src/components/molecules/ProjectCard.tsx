"use client";

import { motion } from "framer-motion";
import { ArrowCircle } from "@/components/atoms/Arrow";
import { Photo } from "@/components/atoms/Photo";
import { SmallText } from "@/components/atoms/SmallText";
import { ui } from "@/data/ui";
import { cx } from "@/lib/cx";
import type { Lang } from "@/types/lang";
import type { LocalizedProject, ProjectCardText } from "@/types/project";
import { DemoLink } from "./DemoLink";
import { ProjectBadges } from "./ProjectBadges";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: LocalizedProject;
  lang: Lang;
  /** Kartu besar di baris pertama. */
  featured?: boolean;
  onOpen: (project: LocalizedProject) => void;
}

export function ProjectCard({ project, lang, featured, onOpen }: ProjectCardProps) {
  const { title, cover } = project;
  const { problem, solution, result, solutionLabel }: ProjectCardText = project.card ?? project;
  const text = ui[lang].project;
  const decisionCount = project.decisions.length;

  return (
    <motion.article
      className={cx("card", styles.card, featured && styles.featured)}
      initial="rest"
      animate="rest"
      whileHover={decisionCount > 0 ? "hover" : undefined}
    >
      {cover !== "none" && (
        <div className={styles.cover}>
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.03 } }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <Photo
              src={cover === "placeholder" ? undefined : cover}
              alt={project.coverAlt ?? `${text.screenshot}: ${title}`}
              width={800}
              height={450}
              className={styles.image}
            />
          </motion.div>
        </div>
      )}
      <ProjectBadges project={project} lang={lang} />
      <h3>{title}</h3>
      <dl>
        <dt>{text.problem}</dt>
        <dd>{problem}</dd>
        <dt>{solutionLabel ?? text.solution}</dt>
        <dd>{solution}</dd>
      </dl>
      {result && <p className={styles.result}>{result}</p>}
      <DemoLink project={project} lang={lang} className={styles.demo} />
      {decisionCount > 0 && (
        <div className={styles.footer}>
          <button
            type="button"
            className={styles.open}
            aria-haspopup="dialog"
            onClick={() => onOpen(project)}
          >
            {text.openDecisions}
            <ArrowCircle className={styles.circle} />
          </button>
          <SmallText>{text.decisionCount(decisionCount)}</SmallText>
        </div>
      )}
    </motion.article>
  );
}
