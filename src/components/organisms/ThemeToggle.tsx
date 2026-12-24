"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/atoms/Button";
import { ui } from "@/data/ui";
import { easeUi } from "@/lib/motion";
import { chooseTheme, currentTheme, subscribeTheme } from "@/lib/theme";
import type { Lang } from "@/types/lang";

/** Ganti mode terang dan gelap. Tampil di header. */
export function ThemeToggle({ lang }: { lang: Lang }) {
  const theme = useSyncExternalStore(subscribeTheme, currentTheme, () => "light" as const);
  const dark = theme === "dark";
  const text = ui[lang].theme;
  const Icon = dark ? Sun : Moon;

  return (
    <Button
      variant="secondary"
      iconOnly
      aria-label={dark ? text.toLight : text.toDark}
      onClick={() => chooseTheme(dark ? "light" : "dark")}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          className="arrow"
          initial={{ opacity: 0, rotate: -45 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={{ opacity: 0, rotate: 45 }}
          transition={{ duration: 0.125, ease: easeUi }}
        >
          <Icon size={18} aria-hidden="true" />
        </motion.span>
      </AnimatePresence>
    </Button>
  );
}
