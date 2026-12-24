import { ButtonLink } from "@/components/atoms/Button";
import { site } from "@/data/site";
import type { Lang } from "@/types/lang";

interface WhatsappCtaProps {
  lang: Lang;
  className?: string;
}

export function WhatsappCta({ lang, className }: WhatsappCtaProps) {
  return (
    <ButtonLink variant="whatsapp" href={site[lang].ctaHref} className={className}>
      {site[lang].ctaLabel}
    </ButtonLink>
  );
}
