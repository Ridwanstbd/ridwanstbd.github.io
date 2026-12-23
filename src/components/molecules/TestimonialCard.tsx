import { CopyText } from "@/components/atoms/CopyText";
import { Photo } from "@/components/atoms/Photo";
import { SmallText } from "@/components/atoms/SmallText";
import type { Testimonial } from "@/data/testimonials";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import styles from "./TestimonialCard.module.css";

export function TestimonialCard({
  lang,
  name,
  role,
  city,
  source,
  quote,
  translations,
  photo,
}: Testimonial & { lang: Lang }) {
  const text = ui[lang].testimonials;
  const info = [role, city].filter(Boolean).join(" · ");
  const translation = translations?.[lang];

  return (
    <div className={styles.card}>
      <div className={styles.person}>
        {photo && (
          <Photo
            src={photo}
            alt={text.photoOf(name)}
            width={64}
            height={64}
            className={styles.photo}
          />
        )}
        <div>
          <span className={styles.name}>{name}</span>
          {info && <SmallText className={styles.info}>{info}</SmallText>}
        </div>
      </div>
      <p>&ldquo;{translation ?? quote}&rdquo;</p>
      {translation && <SmallText>{text.translated}</SmallText>}
      {source && (
        <SmallText>
          {text.verify} <CopyText>{source}</CopyText>
        </SmallText>
      )}
    </div>
  );
}
