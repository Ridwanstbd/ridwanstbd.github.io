import type { ReactNode } from "react";
import { SplitTitle } from "@/components/atoms/SplitTitle";
import { cx } from "@/lib/cx";

interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

/** Bagian halaman dengan jarak vertikal dan lebar kontainer yang seragam. */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cx("section", className)}>
      <div className="container">{children}</div>
    </section>
  );
}

/** Judul bagian dan keterangannya. Frasa aksen ditulis di antara tanda bintang. */
export function SectionHead({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="section-head">
      <SplitTitle text={title} />
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
