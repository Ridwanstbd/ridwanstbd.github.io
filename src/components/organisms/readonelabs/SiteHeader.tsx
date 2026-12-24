"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, ButtonLink } from "@/components/atoms/Button";
import { LanguageSwitch } from "@/components/organisms/LanguageSwitch";
import { ThemeToggle } from "@/components/organisms/ThemeToggle";
import { company, content } from "@/data/readonelabs";
import { cx } from "@/lib/cx";
import { easeUi } from "@/lib/motion";
import type { Lang } from "@/types/lang";

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#atas" onClick={onClick}>
      <span className="brand-icon" aria-hidden="true">
        R
      </span>
      {company.brand}
    </a>
  );
}

const overlay = {
  open: { opacity: 1, visibility: "visible" },
  closed: { opacity: 0, transitionEnd: { visibility: "hidden" } },
} as const;

const drawer = {
  open: { x: "0%", visibility: "visible" },
  closed: { x: "-110%", transitionEnd: { visibility: "hidden" } },
} as const;

/** Header mengambang. Di layar kecil menunya menjadi drawer dengan overlay. */
export function SiteHeader({ lang }: { lang: Lang }) {
  const { menu, navigation, cta } = content[lang];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const state = open ? "open" : "closed";
  const close = () => setOpen(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 20));

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onResize = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const links = navigation.map(({ href, label }) => (
    <a key={href} className="nav-item" href={href} onClick={close}>
      {label}
    </a>
  ));

  return (
    <>
      <div className="header-wrap container">
        <header className={cx("site-header", scrolled && "is-scrolled")}>
          <Brand />
          <nav className="header-nav" aria-label={menu.label}>
            {links}
          </nav>
          <div className="header-actions">
            <div className="header-language">
              <LanguageSwitch lang={lang} />
            </div>
            <ThemeToggle lang={lang} />
            <ButtonLink className="header-cta" href="#kontak">
              {cta}
            </ButtonLink>
            <Button
              variant="secondary"
              iconOnly
              className="menu-toggle"
              aria-label={menu.open}
              aria-expanded={open}
              aria-controls="menu-drawer"
              onClick={() => setOpen(true)}
            >
              <Menu size={18} aria-hidden="true" />
            </Button>
          </div>
        </header>
      </div>
      {/* Di luar header: backdrop-filter header akan mengurung elemen fixed. */}
      <motion.div
        className="drawer-overlay"
        initial={false}
        animate={state}
        variants={overlay}
        transition={{ duration: 0.35, ease: easeUi }}
        onClick={close}
      />
      <motion.div
        id="menu-drawer"
        className="drawer"
        initial={false}
        animate={state}
        variants={drawer}
        transition={{ duration: 0.4, ease: easeUi }}
      >
        <div className="drawer-head">
          <Brand onClick={close} />
          <Button variant="secondary" iconOnly aria-label={menu.close} onClick={close}>
            <X size={18} aria-hidden="true" />
          </Button>
        </div>
        <nav aria-label={menu.label}>{links}</nav>
        <LanguageSwitch lang={lang} />
        <ButtonLink href="#kontak" onClick={close}>
          {cta}
        </ButtonLink>
      </motion.div>
    </>
  );
}
