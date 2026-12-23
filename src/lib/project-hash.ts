import type { LocalizedProject } from "@/types/project";

/** Tautan langsung ke modal proyek, mis. #proyek-multi-warehouse-inventory-system */
export function projectHash(project: LocalizedProject) {
  return `#proyek-${project.slug}`;
}
