"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { LanguageSwitch } from "@/components/organisms/LanguageSwitch";
import { company, content } from "@/data/readonelabs";
import { cx } from "@/lib/cx";
import type { Lang } from "@/types/lang";

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#atas" onClick={onClick}>
      <span className="brand-icon" aria-hidden="true">
        R
      </span>
      <span className="brand-name">{company.brand}</span>
    </a>
  );
}

/** Header mengambang. Di layar kecil menunya menjadi drawer dengan overlay. */
export function SiteHeader({ lang }: { lang: Lang }) {
  const { menu, navigation } = content[lang];
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 861px)");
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
      <motion.header
        data-reveal
        className="site-header"
        initial={{ opacity: 0, y: -100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
      >
        <Brand />
        <nav className="header-nav" aria-label={menu.label}>
          {links}
        </nav>
        <div className="header-actions">
          <LanguageSwitch lang={lang} />
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-label={menu.open}
            aria-expanded={open}
            aria-controls="menu-drawer"
            onClick={() => setOpen(true)}
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </motion.header>
      {/* Di luar header: backdrop-filter header akan mengurung elemen fixed. */}
      <div className={cx("drawer-overlay", open && "open")} onClick={close} />
      <div id="menu-drawer" className={cx("drawer", open && "open")}>
        <div className="drawer-head">
          <Brand onClick={close} />
          <button type="button" className="icon-button" aria-label={menu.close} onClick={close}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={menu.label}>{links}</nav>
      </div>
    </>
  );
}
