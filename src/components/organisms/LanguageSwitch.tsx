"use client";

import type { MouseEvent } from "react";
import { ui } from "@/data/ui";
import { languages } from "@/lib/languages";
import type { Lang } from "@/types/lang";
import styles from "./LanguageSwitch.module.css";

/** Bagian yang sedang dibaca, supaya ganti bahasa tidak kembali ke atas. Hero = tanpa hash. */
function currentSectionHash() {
  const [, ...sections] = document.querySelectorAll("main > section[id]");
  const current = sections
    .filter((section) => section.getBoundingClientRect().top <= window.innerHeight / 2)
    .pop();
  return current ? `#${current.id}` : "";
}

/** Pindah ke halaman bahasa lain. Kanan bawah di HP, kanan atas di tablet dan desktop. */
export function LanguageSwitch({ lang }: { lang: Lang }) {
  function keepSection(event: MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.hash = currentSectionHash();
  }

  return (
    <nav className={styles.switch} aria-label={ui[lang].languageSwitch}>
      {languages.map(({ code, path, label }) => (
        <a
          key={code}
          href={path}
          hrefLang={code}
          lang={code}
          aria-label={label}
          aria-current={code === lang ? "page" : undefined}
          className={styles.option}
          onClick={keepSection}
        >
          {code.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
