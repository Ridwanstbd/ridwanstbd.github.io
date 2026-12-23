import { ButtonLink } from "@/components/atoms/Button";
import type { Project } from "@/types/project";

/** Tombol demo untuk semua tipe proyek. Tidak tampil kalau demoUrl kosong. */
export function DemoLink({ project, className }: { project: Project; className?: string }) {
  if (!project.demoUrl) return null;

  return (
    <ButtonLink
      variant="outline"
      className={className}
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open demo: ${project.title} (opens in a new tab)`}
    >
      Open demo &#8599;
    </ButtonLink>
  );
}
