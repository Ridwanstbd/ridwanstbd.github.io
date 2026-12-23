"use client";

import { useEffect, useState } from "react";
import { EmailCta } from "@/components/molecules/EmailCta";
import styles from "./StickyCta.module.css";

/** CTA di bawah layar HP/tablet, muncul setelah elemen `watchId` terlewati. */
export function StickyCta({ watchId }: { watchId: string }) {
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
    <div className={styles.sticky}>
      <EmailCta className={styles.cta} />
    </div>
  );
}
