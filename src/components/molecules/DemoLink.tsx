import { ArrowUpRight } from "lucide-react";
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
      variant="secondary"
      className={className}
      href={project.demoUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ui[lang].project.demoLabel(project.title)}
    >
      {ui[lang].project.demo}
      <ArrowUpRight size={16} aria-hidden="true" />
    </ButtonLink>
  );
}
