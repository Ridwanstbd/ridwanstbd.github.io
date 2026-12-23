"use client";

import { type KeyboardEvent, useEffect, useRef } from "react";
import { Box } from "@/components/atoms/Box";
import { Button } from "@/components/atoms/Button";
import { Photo } from "@/components/atoms/Photo";
import { SmallText } from "@/components/atoms/SmallText";
import { DecisionItem } from "@/components/molecules/DecisionItem";
import { DemoLink } from "@/components/molecules/DemoLink";
import { EmailCta } from "@/components/molecules/EmailCta";
import { ProjectBadges } from "@/components/molecules/ProjectBadges";
import { ProjectSummary } from "@/components/molecules/ProjectSummary";
import { ShareProject } from "@/components/molecules/ShareProject";
import type { Project } from "@/types/project";
import styles from "./ProjectDialog.module.css";

interface ProjectDialogProps {
  /** null = modal tertutup. */
  project: Project | null;
  onClose: () => void;
  /** Kosong = tidak ada proyek sebelumnya/berikutnya. */
  onPrevious?: () => void;
  onNext?: () => void;
}

export function ProjectDialog({ project, onClose, onPrevious, onNext }: ProjectDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
    scrollRef.current?.scrollTo(0, 0);
  }, [project]);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowLeft") onPrevious?.();
    if (event.key === "ArrowRight") onNext?.();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="detail-judul"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      // Klik di area gelap mengenai elemen dialog itu sendiri.
      onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
    >
      <button
        type="button"
        className={styles.close}
        aria-label="Close project details"
        onClick={() => dialogRef.current?.close()}
      >
        &times;
      </button>
      <div ref={scrollRef} className={styles.scroll}>
        {project && <ProjectDetail project={project} />}
      </div>
      <div className={styles.nav}>
        <Button variant="outline" disabled={!onPrevious} onClick={onPrevious}>
          &larr; Previous project
        </Button>
        <EmailCta compact className={styles.cta} />
        <Button variant="outline" disabled={!onNext} onClick={onNext}>
          Next project &rarr;
        </Button>
      </div>
    </dialog>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  const { title, role, period, cover, gallery = [], decisions, smallerCalls, lesson } = project;
  const screenshots = [...(cover.startsWith("/") ? [cover] : []), ...gallery];

  return (
    <>
      <header className={styles.header}>
        <ProjectBadges project={project} />
        <h2 id="detail-judul">{title}</h2>
        <SmallText>{[role, period].filter(Boolean).join(" · ")}</SmallText>
        <div className={styles.actions}>
          <DemoLink project={project} />
          {/* key: status "copied" tidak terbawa saat pindah proyek. */}
          <ShareProject key={title} project={project} />
        </div>
      </header>
      <ProjectSummary project={project} />
      {screenshots.map((src, index) => (
        <Photo
          key={src}
          src={src}
          alt={`Screenshot ${index + 1}: ${title}`}
          width={2560}
          height={1600}
        />
      ))}
      <h3>Key decisions</h3>
      {decisions.map((decision, index) => (
        <DecisionItem key={decision.title} number={index + 1} decision={decision} />
      ))}
      {smallerCalls && (
        <div className={styles.smallerCalls}>
          <h3>Smaller calls in the same project</h3>
          <ul>
            {smallerCalls.map((call) => (
              <li key={call}>{call}</li>
            ))}
          </ul>
        </div>
      )}
      {lesson && (
        <Box tone="note">
          <p>
            <strong>What I&apos;d do differently</strong>
          </p>
          <p>{lesson}</p>
        </Box>
      )}
    </>
  );
}
