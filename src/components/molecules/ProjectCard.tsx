import { CopyText } from "@/components/atoms/CopyText";
import { Photo } from "@/components/atoms/Photo";
import { SmallText } from "@/components/atoms/SmallText";
import { ui } from "@/data/ui";
import { cx } from "@/lib/cx";
import type { Lang } from "@/types/lang";
import type { LocalizedProject } from "@/types/project";
import { DemoLink } from "./DemoLink";
import { ProjectBadges } from "./ProjectBadges";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: LocalizedProject;
  lang: Lang;
  onOpen: (project: LocalizedProject) => void;
}

export function ProjectCard({ project, lang, onOpen }: ProjectCardProps) {
  const { title, cover, problem, solution, result, stack, link } = project;
  const text = ui[lang].project;
  const decisionCount = project.decisions.length;

  return (
    <article className={cx(styles.card, decisionCount > 0 && styles.clickable)}>
      {cover !== "none" && (
        <Photo
          src={cover === "placeholder" ? undefined : cover}
          alt={project.coverAlt ?? `${text.screenshot}: ${title}`}
          width={800}
          height={450}
          className={styles.cover}
        />
      )}
      <ProjectBadges project={project} lang={lang} />
      <h3>{title}</h3>
      <dl>
        <dt>{text.problem}</dt>
        <dd>{problem}</dd>
        <dt>{text.solution}</dt>
        <dd>{solution}</dd>
      </dl>
      {result && <p className={styles.result}>{result}</p>}
      <p className={styles.stack}>{stack}</p>
      {link && (
        <SmallText>
          {text.checkIt} <CopyText>{link}</CopyText>
        </SmallText>
      )}
      <DemoLink project={project} lang={lang} className={styles.demo} />
      {decisionCount > 0 && (
        <>
          <button
            type="button"
            className={styles.open}
            aria-haspopup="dialog"
            onClick={() => onOpen(project)}
          >
            {text.openDecisions} &rarr;
          </button>
          <p className={styles.count}>{text.decisionCount(decisionCount)}</p>
        </>
      )}
    </article>
  );
}
