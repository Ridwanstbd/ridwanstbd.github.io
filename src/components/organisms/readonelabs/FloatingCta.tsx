"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { content } from "@/data/readonelabs";
import { cx } from "@/lib/cx";
import type { Lang } from "@/types/lang";

/** Muncul setelah hero terlewati, hilang saat formulir kontak terlihat atau sudah lewat. */
export function FloatingCta({ lang }: { lang: Lang }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("atas");
    const contact = document.getElementById("kontak");
    if (!hero || !contact) return;

    let pastHero = false;
    let atContact = false;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const above = boundingClientRect.top < 0;
        if (target === contact) atContact = isIntersecting || above;
        else pastHero = !isIntersecting && above;
      }
      setVisible(pastHero && !atContact);
    });
    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <a className={cx("btn btn-primary floating-cta", visible && "visible")} href="#kontak">
      <MessageCircle size={16} aria-hidden="true" />
      {content[lang].cta}
    </a>
  );
}
