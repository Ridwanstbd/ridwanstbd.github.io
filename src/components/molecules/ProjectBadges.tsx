import { Badge } from "@/components/atoms/Badge";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import type { Project } from "@/types/project";
import styles from "./ProjectBadges.module.css";

export function ProjectBadges({ project, lang }: { project: Project; lang: Lang }) {
  const { types, categories } = ui[lang].project;

  return (
    <div className={styles.badges}>
      <Badge tone={project.type === "Client project" ? "default" : "warning"}>
        {types[project.type]}
      </Badge>
      <Badge>{categories[project.category] ?? project.category}</Badge>
    </div>
  );
}
