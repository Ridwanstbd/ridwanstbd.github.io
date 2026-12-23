"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { Grid } from "@/components/atoms/Grid";
import { SmallText } from "@/components/atoms/SmallText";
import { CategoryFilter } from "@/components/molecules/CategoryFilter";
import { ProjectCard } from "@/components/molecules/ProjectCard";
import { Section } from "@/components/molecules/Section";
import { projectHash } from "@/lib/project-hash";
import type { Project } from "@/types/project";
import { ProjectDialog } from "./ProjectDialog";
import styles from "./WorkSection.module.css";

const ALL = "All";
/** Jumlah kartu sebelum tombol "Show more projects". */
const INITIAL_COUNT = 6;

function setHash(hash: string) {
  history.replaceState(history.state, "", hash || location.pathname + location.search);
}

export function WorkSection({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState(ALL);
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);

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

  function open(project: Project) {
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
    <Section id="karya" title="Selected work" soft>
      <p>
        Each project is written the same way: the problem, what I built, and what changed. Tap a
        project to see the technical decisions behind it: the options I weighed, what I chose, why,
        and what I&apos;d do differently. Each decision is labelled with my real role, so you can
        see which calls were mine and which came from a lead.
      </p>
      <CategoryFilter categories={categories} active={category} onChange={changeCategory} />
      <Grid>
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} onOpen={open} />
        ))}
      </Grid>
      {visible.length < filtered.length && (
        <Button className={styles.more} onClick={() => setShowAll(true)}>
          Show more projects
        </Button>
      )}
      <SmallText>
        &quot;Client project&quot; = built for a real client. &quot;Demo project&quot; = built by me
        to show a skill, not for a client. &quot;Research prototype&quot; = built at work to answer
        a technical question before a real product. Client source code stays private.
      </SmallText>
      <ProjectDialog
        project={selected}
        onClose={close}
        onPrevious={previous && (() => open(previous))}
        onNext={next && (() => open(next))}
      />
    </Section>
  );
}
