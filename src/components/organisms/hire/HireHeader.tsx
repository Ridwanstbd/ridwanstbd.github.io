"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { ButtonLink } from "@/components/atoms/Button";
import languageStyles from "@/components/organisms/LanguageSwitch.module.css";
import { ThemeToggle } from "@/components/organisms/ThemeToggle";
import { hire, hirePaths, person } from "@/data/hire";
import { ui } from "@/data/ui";
import { cx } from "@/lib/cx";
import { languages } from "@/lib/languages";
import type { Lang } from "@/types/lang";
import styles from "./Hire.module.css";

/** Header halaman rekruter. Pengalih bahasanya menuju /hire/ dan /id/hire/, bukan beranda. */
export function HireHeader({ lang }: { lang: Lang }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { downloadCv, cvHref } = hire[lang];

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  return (
    <div className="header-wrap container">
      <header className={cx("site-header", scrolled && "is-scrolled")}>
        <a className="brand" href="#atas" aria-label={person.name}>
          <span className="brand-icon" aria-hidden="true">
            R
          </span>
          <span className={styles.brandName}>{person.name}</span>
        </a>
        <div className="header-actions">
          <nav className={languageStyles.switch} aria-label={ui[lang].languageSwitch}>
            {languages.map(({ code, label }) => (
              <a
                key={code}
                href={hirePaths[code]}
                hrefLang={code}
                lang={code}
                aria-label={label}
                aria-current={code === lang ? "page" : undefined}
                className={languageStyles.option}
              >
                {code.toUpperCase()}
              </a>
            ))}
          </nav>
          <ThemeToggle lang={lang} />
          <ButtonLink className={styles.headerCv} href={cvHref}>
            {downloadCv}
          </ButtonLink>
        </div>
      </header>
    </div>
  );
}
