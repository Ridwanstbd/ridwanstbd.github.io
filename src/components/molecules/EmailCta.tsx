import { ButtonLink } from "@/components/atoms/Button";
import { site } from "@/data/site";
import type { Lang } from "@/types/lang";

interface EmailCtaProps {
  lang: Lang;
  compact?: boolean;
  className?: string;
}

export function EmailCta({ lang, compact, className }: EmailCtaProps) {
  return (
    <ButtonLink href={site[lang].ctaHref} compact={compact} className={className}>
      {site[lang].ctaLabel}
    </ButtonLink>
  );
}
