import { Photo } from "@/components/atoms/Photo";
import { PriceText } from "@/components/atoms/PriceText";
import { SmallText } from "@/components/atoms/SmallText";
import { WhatsappCta } from "@/components/molecules/WhatsappCta";
import { Section } from "@/components/molecules/Section";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import styles from "./HeroSection.module.css";

export function HeroSection({ lang }: { lang: Lang }) {
  const text = ui[lang].hero;

  return (
    <Section id="hero" soft>
      <div className={styles.layout}>
        <div>
          <h1>{text.title}</h1>
          <p>{text.intro}</p>
          <p>
            <PriceText lang={lang} />
          </p>
          <WhatsappCta lang={lang} />
          <SmallText>{text.ctaNote}</SmallText>
          <p>
            <a href="#karya">{text.workLink}</a>
          </p>
        </div>
        <div className={styles.media}>
          <Photo
            src="/img/hero-image.webp"
            alt={text.imageAlt}
            width={2304}
            height={1728}
            plain
            eager
            className={styles.image}
          />
        </div>
      </div>
    </Section>
  );
}
