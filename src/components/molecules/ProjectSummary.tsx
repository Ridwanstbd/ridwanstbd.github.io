import type { Project } from "@/types/project";
import styles from "./ProjectSummary.module.css";

export function ProjectSummary({ project }: { project: Project }) {
  return (
    <dl className={styles.summary}>
      <dt>Problem</dt>
      <dd>{project.problem}</dd>
      <dt>What I built</dt>
      <dd>{project.solution}</dd>
      {project.result && (
        <>
          <dt>Result</dt>
          <dd className={styles.result}>{project.result}</dd>
        </>
      )}
      <dt>Stack</dt>
      <dd>{project.stack}</dd>
    </dl>
  );
}
