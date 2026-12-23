"use client";

import { useEffect, useState } from "react";
import { WhatsappCta } from "@/components/molecules/WhatsappCta";
import type { Lang } from "@/types/lang";
import styles from "./StickyCta.module.css";

/** CTA di bawah layar HP/tablet, muncul setelah elemen `watchId` terlewati. */
export function StickyCta({ watchId, lang }: { watchId: string; lang: Lang }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById(watchId);
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting));
    observer.observe(target);
    return () => observer.disconnect();
  }, [watchId]);

  if (!visible) return null;
  return (
    <div className={styles.sticky} data-sticky-cta>
      <WhatsappCta lang={lang} className={styles.cta} />
    </div>
  );
}
