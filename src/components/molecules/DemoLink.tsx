import { ButtonLink } from "@/components/atoms/Button";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import type { Project } from "@/types/project";

interface DemoLinkProps {
  project: Project;
  lang: Lang;
  className?: string;
}

/** Tombol demo untuk semua tipe proyek. Tidak tampil kalau demoUrl kosong. */
export function DemoLink({ project, lang, className }: DemoLinkProps) {
  if (!project.demoUrl) return null;

  return (
    <ButtonLink
      variant="outline"
      className={className}
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui[lang].project.demoLabel(project.title)}
    >
      {ui[lang].project.demo} &#8599;
    </ButtonLink>
  );
}
