import { Badge } from "@/components/atoms/Badge";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import type { LocalizedProject } from "@/types/project";
import styles from "./ProjectBadges.module.css";

export function ProjectBadges({ project, lang }: { project: LocalizedProject; lang: Lang }) {
  const { types, categories } = ui[lang].project;

  return (
    <div className={styles.badges}>
      <Badge tone={project.type === "Client project" ? "default" : "warning"}>
        {project.typeLabel ?? types[project.type]}
      </Badge>
      <Badge>{categories[project.category] ?? project.category}</Badge>
    </div>
  );
}
