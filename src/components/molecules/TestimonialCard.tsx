import type { ReactNode } from "react";
import { CopyText } from "@/components/atoms/CopyText";
import { FillIn } from "@/components/atoms/FillIn";
import { Photo } from "@/components/atoms/Photo";
import { SmallText } from "@/components/atoms/SmallText";
import type { Testimonial } from "@/data/testimonials";
import styles from "./TestimonialCard.module.css";

function Card({
  photo,
  name,
  children,
}: {
  photo: ReactNode;
  name: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={styles.card}>
      {photo}
      <span className={styles.name}>{name}</span>
      {children}
    </div>
  );
}

export function TestimonialCard({ name, role, city, source, quote, photo }: Testimonial) {
  const info = [role, city].filter(Boolean).join(" · ");
  return (
    <Card
      name={name}
      photo={
        <Photo
          src={photo}
          alt={`Photo of ${name}`}
          width={600}
          height={400}
          className={styles.photo}
        />
      }
    >
      {info && <SmallText>{info}</SmallText>}
      <p>&ldquo;{quote}&rdquo;</p>
      {source && (
        <SmallText>
          Verify: <CopyText>{source}</CopyText>
        </SmallText>
      )}
    </Card>
  );
}

/** Kartu pengingat selama belum ada testimoni asli. */
export function EmptyTestimonialCard({ number }: { number: number }) {
  return (
    <Card
      name={<FillIn>[ISI: Client&apos;s real name]</FillIn>}
      photo={<Photo alt={`Testimonial Photo ${number}`} width={600} height={400} />}
    >
      <SmallText>
        <FillIn>[ISI: Role, company / city / source]</FillIn>
      </SmallText>
      <p>
        <FillIn>[ISI: Real testimonial text]</FillIn>
      </p>
    </Card>
  );
}
