import type { Project } from "@/types/project";

/** Tautan langsung ke modal proyek, mis. #proyek-multi-warehouse-inventory-system */
export function projectHash(project: Project) {
  const slug = project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `#proyek-${slug}`;
}
