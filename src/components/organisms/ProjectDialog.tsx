"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { type KeyboardEvent, useEffect, useRef } from "react";
import { Button } from "@/components/atoms/Button";
import { Photo } from "@/components/atoms/Photo";
import { SmallText } from "@/components/atoms/SmallText";
import { DecisionItem } from "@/components/molecules/DecisionItem";
import { DemoLink } from "@/components/molecules/DemoLink";
import { WhatsappCta } from "@/components/molecules/WhatsappCta";
import { ProjectBadges } from "@/components/molecules/ProjectBadges";
import { ProjectSummary } from "@/components/molecules/ProjectSummary";
import { ShareProject } from "@/components/molecules/ShareProject";
import { ui } from "@/data/ui";
import { easeUi } from "@/lib/motion";
import type { Lang } from "@/types/lang";
import type { LocalizedProject } from "@/types/project";
import styles from "./ProjectDialog.module.css";

interface ProjectDialogProps {
  lang: Lang;
  /** null = modal tertutup. */
  project: LocalizedProject | null;
  onClose: () => void;
  /** Kosong = tidak ada proyek sebelumnya/berikutnya. */
  onPrevious?: () => void;
  onNext?: () => void;
}

export function ProjectDialog({ lang, project, onClose, onPrevious, onNext }: ProjectDialogProps) {
  const text = ui[lang].dialog;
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
      <Button
        variant="secondary"
        iconOnly
        className={styles.close}
        aria-label={text.close}
        onClick={() => dialogRef.current?.close()}
      >
        <X size={18} aria-hidden="true" />
      </Button>
      <div ref={scrollRef} className={styles.scroll}>
        {project && (
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: easeUi }}
          >
            <ProjectDetail project={project} lang={lang} />
          </motion.div>
        )}
      </div>
      <div className={styles.nav}>
        <Button
          variant="secondary"
          aria-label={text.previous}
          disabled={!onPrevious}
          onClick={onPrevious}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span className={styles.long}>{text.previous}</span>
          <span className={styles.short}>{text.previousShort}</span>
        </Button>
        <WhatsappCta lang={lang} className={styles.cta} />
        <Button variant="secondary" aria-label={text.next} disabled={!onNext} onClick={onNext}>
          <span className={styles.long}>{text.next}</span>
          <span className={styles.short}>{text.nextShort}</span>
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      </div>
    </dialog>
  );
}

function ProjectDetail({ project, lang }: { project: LocalizedProject; lang: Lang }) {
  const text = ui[lang].dialog;
  const { title, role, period, cover, gallery = [], decisions, smallerCalls, lesson } = project;
  const screenshots = [...(cover.startsWith("/") ? [cover] : []), ...gallery];

  return (
    <>
      <header className={styles.header}>
        <ProjectBadges project={project} lang={lang} />
        <h2 id="detail-judul">{title}</h2>
        <SmallText>{[role, period].filter(Boolean).join(" · ")}</SmallText>
        <div className={styles.actions}>
          <DemoLink project={project} lang={lang} />
          {/* key: status "copied" tidak terbawa saat pindah proyek. */}
          <ShareProject key={title} project={project} lang={lang} />
        </div>
      </header>
      <ProjectSummary project={project} lang={lang} />
      {screenshots.map((src, index) => (
        <Photo
          key={src}
          src={src}
          alt={
            (src === cover && project.coverAlt) ||
            `${ui[lang].project.screenshot} ${index + 1}: ${title}`
          }
          width={2560}
          height={1600}
          className={styles.photo}
        />
      ))}
      <h3 className={styles.heading}>{text.decisions}</h3>
      {decisions.map((decision, index) => (
        <DecisionItem key={decision.title} number={index + 1} decision={decision} lang={lang} />
      ))}
      {smallerCalls && (
        <>
          <h3 className={styles.heading}>{text.smallerCalls}</h3>
          <ul className={styles.smallerCalls}>
            {smallerCalls.map((call) => (
              <li key={call}>{call}</li>
            ))}
          </ul>
        </>
      )}
      {lesson && (
        <div className={styles.lesson}>
          <p>
            <strong>{text.lesson}</strong>
          </p>
          <p>{lesson}</p>
        </div>
      )}
    </>
  );
}
