import { CopyText } from "@/components/atoms/CopyText";
import { Photo } from "@/components/atoms/Photo";
import { SmallText } from "@/components/atoms/SmallText";
import { cx } from "@/lib/cx";
import type { Project } from "@/types/project";
import { DemoLink } from "./DemoLink";
import { ProjectBadges } from "./ProjectBadges";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { title, cover, problem, solution, result, stack, link } = project;
  const decisionCount = project.decisions.length;

  return (
    <article className={cx(styles.card, decisionCount > 0 && styles.clickable)}>
      {cover !== "none" && (
        <Photo
          src={cover === "placeholder" ? undefined : cover}
          alt={`Screenshot: ${title}`}
          width={800}
          height={450}
          className={styles.cover}
        />
      )}
      <ProjectBadges project={project} />
      <h3>{title}</h3>
      <dl>
        <dt>Problem</dt>
        <dd>{problem}</dd>
        <dt>What I built</dt>
        <dd>{solution}</dd>
      </dl>
      {result && <p className={styles.result}>{result}</p>}
      <p className={styles.stack}>{stack}</p>
      {link && (
        <SmallText>
          Check it: <CopyText>{link}</CopyText>
        </SmallText>
      )}
      <DemoLink project={project} className={styles.demo} />
      {decisionCount > 0 && (
        <>
          <button
            type="button"
            className={styles.open}
            aria-haspopup="dialog"
            onClick={() => onOpen(project)}
          >
            See the decisions behind it &rarr;
          </button>
          <p className={styles.count}>
            {decisionCount} key decision{decisionCount > 1 && "s"}, with the options I rejected
          </p>
        </>
      )}
    </article>
  );
}
