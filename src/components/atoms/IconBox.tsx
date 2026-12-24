import type { LucideIcon } from "lucide-react";
import { cx } from "@/lib/cx";

interface IconBoxProps {
  icon: LucideIcon;
  /** Kotak 38px, bukan 46px. */
  small?: boolean;
}

/** Ikon dalam kotak cekung. Ukurannya dari docs/DESIGN.md 4.3 dan 4.8. */
export function IconBox({ icon: Icon, small }: IconBoxProps) {
  return (
    <span className={cx("icon-box", small && "small")} aria-hidden="true">
      <Icon size={small ? 18 : 20} strokeWidth={2} />
    </span>
  );
}
