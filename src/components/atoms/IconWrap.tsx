import type { LucideIcon } from "lucide-react";
import { cx } from "@/lib/cx";
import { Reveal } from "./Reveal";
import type { Accent } from "@/data/readonelabs";

interface IconWrapProps {
  icon: LucideIcon;
  accent?: Accent;
  /** Latar lembut 38px, bukan gradient 46px. */
  soft?: boolean;
}

/** Ikon dalam kotak berwarna (docs/DESIGN.md 4.3 dan 4.8). Kelasnya ada di app/theme.css. */
export function IconWrap({ icon: Icon, accent = "blue", soft }: IconWrapProps) {
  return (
    <Reveal
      as="span"
      effect="pop"
      delay={0.25}
      className={cx("icon-wrap", soft && "icon-soft", `accent-${accent}`)}
      aria-hidden="true"
    >
      <Icon size={soft ? 18 : 20} strokeWidth={2} />
    </Reveal>
  );
}
