import { ButtonLink } from "@/components/atoms/Button";
import { site } from "@/data/site";
import type { Lang } from "@/types/lang";

interface WhatsappCtaProps {
  lang: Lang;
  compact?: boolean;
  className?: string;
}

export function WhatsappCta({ lang, compact, className }: WhatsappCtaProps) {
  return (
    <ButtonLink href={site[lang].ctaHref} compact={compact} className={className}>
      {site[lang].ctaLabel}
    </ButtonLink>
  );
}
