import { CopyText } from "@/components/atoms/CopyText";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import type { Project } from "@/types/project";
import styles from "./ProjectSummary.module.css";

export function ProjectSummary({ project, lang }: { project: Project; lang: Lang }) {
  const text = ui[lang].project;

  return (
    <dl className={styles.summary}>
      <dt>{text.problem}</dt>
      <dd>{project.problem}</dd>
      <dt>{text.solution}</dt>
      <dd>{project.solution}</dd>
      {project.result && (
        <>
          <dt>{text.result}</dt>
          <dd className={styles.result}>{project.result}</dd>
        </>
      )}
      <dt>{text.stack}</dt>
      <dd>{project.stack}</dd>
      {project.link && (
        <>
          <dt>{text.checkIt}</dt>
          <dd>
            <CopyText>{project.link}</CopyText>
          </dd>
        </>
      )}
    </dl>
  );
}
