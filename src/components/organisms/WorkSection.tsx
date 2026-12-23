"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { Grid } from "@/components/atoms/Grid";
import { SmallText } from "@/components/atoms/SmallText";
import { CategoryFilter } from "@/components/molecules/CategoryFilter";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import { Section } from "@/components/molecules/Section";
import { ui } from "@/data/ui";
import { projectHash } from "@/lib/project-hash";
import type { Lang } from "@/types/lang";
import type { LocalizedProject } from "@/types/project";
import { ProjectDialog } from "./ProjectDialog";
import styles from "./WorkSection.module.css";

const ALL = "All";
/** Jumlah kartu sebelum tombol "Show more projects". */
const INITIAL_COUNT = 6;

function setHash(hash: string) {
  history.replaceState(history.state, "", hash || location.pathname + location.search);
}

interface WorkSectionProps {
  lang: Lang;
  projects: LocalizedProject[];
}

export function WorkSection({ lang, projects }: WorkSectionProps) {
  const text = ui[lang].work;
  const [category, setCategory] = useState(ALL);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<LocalizedProject | null>(null);

  const categories = [ALL, ...new Set(projects.map((project) => project.category))];
  const filtered = projects.filter((project) => category === ALL || project.category === category);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL_COUNT);

  // Tombol Previous/Next mengikuti filter yang aktif.
  const browsable = filtered.filter((project) => project.decisions.length > 0);
  const position = selected ? browsable.indexOf(selected) : -1;

  // Buka modal kalau halaman dibuka lewat tautan langsung ke sebuah proyek.
  useEffect(() => {
    const openFromHash = () => {
      const match = projects.find((project) => projectHash(project) === location.hash);
      if (match?.decisions.length) {
        setCategory(ALL);
        setSelected(match);
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [projects]);

  function open(project: LocalizedProject) {
    setSelected(project);
    setHash(projectHash(project));
  }

  function close() {
    setSelected(null);
    setHash("");
  }

  function changeCategory(next: string) {
    setCategory(next);
    setShowAll(false);
  }

  const previous = browsable[position - 1];
  const next = position >= 0 ? browsable[position + 1] : undefined;

  return (
    <Section id="karya" title={text.title} soft>
      <p>{text.intro}</p>
      <CategoryFilter
        lang={lang}
        categories={categories}
        active={category}
        onChange={changeCategory}
      />
      <Grid>
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} lang={lang} onOpen={open} />
        ))}
      </Grid>
      {visible.length < filtered.length && (
        <Button className={styles.more} onClick={() => setShowAll(true)}>
          {text.showMore}
        </Button>
      )}
      <SmallText>{text.typesNote}</SmallText>
      <ProjectDialog
        lang={lang}
        project={selected}
        onClose={close}
        onPrevious={previous && (() => open(previous))}
        onNext={next && (() => open(next))}
      />
    </Section>
  );
}
