import { ButtonLink } from "@/components/atoms/Button";
import { site } from "@/data/site";

export function EmailCta({ compact, className }: { compact?: boolean; className?: string }) {
  return (
    <ButtonLink href={site.ctaHref} compact={compact} className={className}>
      {site.ctaLabel}
    </ButtonLink>
  );
}
