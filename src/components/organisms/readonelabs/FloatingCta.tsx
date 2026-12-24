"use client";

import { useMotionValueEvent, useScroll } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/atoms/Button";
import { content } from "@/data/readonelabs";
import { easeUi } from "@/lib/motion";
import type { Lang } from "@/types/lang";

/** Muncul setelah halaman digulir 500px, hilang saat formulir kontak terlihat atau sudah lewat. */
export function FloatingCta({ lang }: { lang: Lang }) {
  const [scrolled, setScrolled] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const { scrollY } = useScroll();
  const visible = scrolled && !atContact;

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y >= 500));

  useEffect(() => {
    const contact = document.getElementById("kontak");
    if (!contact) return;
    const observer = new IntersectionObserver(([{ isIntersecting, boundingClientRect }]) =>
      setAtContact(isIntersecting || boundingClientRect.top < 0),
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <ButtonLink
      variant="whatsapp"
      className="floating-cta"
      href="#kontak"
      initial={false}
      animate={
        visible
          ? { opacity: 1, scale: 1, visibility: "visible" }
          : { opacity: 0, scale: 0.8, transitionEnd: { visibility: "hidden" } }
      }
      transition={{ duration: 0.3, ease: easeUi }}
    >
      <MessageCircle size={16} aria-hidden="true" />
      {content[lang].cta}
    </ButtonLink>
  );
}
