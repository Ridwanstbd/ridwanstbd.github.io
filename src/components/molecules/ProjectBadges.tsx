import { Badge } from "@/components/atoms/Badge";
import type { Project } from "@/types/project";
import styles from "./ProjectBadges.module.css";

export function ProjectBadges({ project }: { project: Project }) {
  return (
    <div className={styles.badges}>
      <Badge tone={project.type === "Client project" ? "default" : "warning"}>{project.type}</Badge>
      <Badge>{project.category}</Badge>
    </div>
  );
}
