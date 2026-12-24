import type { LocalizedProject, Project, ProjectTranslation } from "@/types/project";

/** Slug selalu dari judul Inggris supaya tautan proyek sama di semua bahasa. */
function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Gabungkan data proyek dengan teks terjemahannya. Build gagal kalau jumlah isinya tidak sama. */
export function localizeProject(
  project: Project,
  translation?: ProjectTranslation,
): LocalizedProject {
  const slug = project.slug ?? toSlug(project.title);
  if (!translation) return { ...project, slug };

  const assertSame = (field: string, original?: unknown, translated?: unknown) => {
    const size = (value: unknown) => (Array.isArray(value) ? value.length : value ? 1 : 0);
    if (size(original) !== size(translated)) {
      throw new Error(`Terjemahan "${project.title}" tidak lengkap: ${field}`);
    }
  };
  assertSame("coverAlt", project.coverAlt, translation.coverAlt);
  assertSame("card", project.card, translation.card);
  assertSame("typeLabel", project.typeLabel, translation.typeLabel);
  assertSame("decisions", project.decisions, translation.decisions);
  assertSame("smallerCalls", project.smallerCalls, translation.smallerCalls);
  assertSame("lesson", project.lesson, translation.lesson);

  return {
    ...project,
    ...translation,
    slug,
    decisions: project.decisions.map((decision, index) => {
      const text = translation.decisions[index];
      assertSame(`options "${decision.title}"`, decision.options, text.options);
      return {
        ...text,
        options: decision.options.map(({ chosen }, i) => ({ chosen, text: text.options[i] })),
      };
    }),
  };
}
