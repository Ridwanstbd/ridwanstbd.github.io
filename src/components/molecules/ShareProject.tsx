"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button";
import { CopyText } from "@/components/atoms/CopyText";
import { SmallText } from "@/components/atoms/SmallText";
import { ui } from "@/data/ui";
import { projectHash } from "@/lib/project-hash";
import type { Lang } from "@/types/lang";
import type { LocalizedProject } from "@/types/project";
import styles from "./ShareProject.module.css";

/** Menyalin tautan yang membuka halaman ini dengan modal proyek langsung terbuka. */
export function ShareProject({ project, lang }: { project: LocalizedProject; lang: Lang }) {
  const text = ui[lang].project;
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);

  async function share() {
    // pathname memuat bahasa halaman (/ atau /id/), jadi tautan terbuka dalam bahasa yang sama.
    const url = location.origin + location.pathname + projectHash(project);
    setLink(url);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard ditolak browser: tautan tetap tampil untuk disalin manual.
      setCopied(false);
    }
  }

  return (
    <div className={styles.share}>
      <Button variant="secondary" onClick={share}>
        {text.share}
      </Button>
      <div role="status">
        {link && (
          <SmallText>
            {copied ? text.linkCopied : text.copyLink} <CopyText>{link}</CopyText>
          </SmallText>
        )}
      </div>
    </div>
  );
}
