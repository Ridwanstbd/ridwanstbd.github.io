import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { AnimatedWords } from "@/components/atoms/AnimatedWords";
import { IconWrap } from "@/components/atoms/IconWrap";
import { Reveal } from "@/components/atoms/Reveal";
import { company, content } from "@/data/readonelabs";
import { stagger } from "@/lib/stagger";
import type { Lang } from "@/types/lang";

export function ProofSection({ lang }: { lang: Lang }) {
  const { proof, proofs } = content[lang];

  return (
    <section className="proof" id="bukti">
      <Reveal className="glass-card">
        <h2>{proof.title}</h2>
        <p className="note">{proof.note}</p>
      </Reveal>
      <div className="stat-grid">
        {proofs.map(({ icon, accent, title, text }, index) => (
          <Reveal
            key={title}
            effect="bounce"
            delay={stagger(index)}
            className="glass-card stat-card"
          >
            <IconWrap icon={icon} accent={accent} />
            <strong className="stat-value">{title}</strong>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
      <Reveal as="figure" className="glass-card quote">
        <blockquote>
          <AnimatedWords text={`“${proof.quote}”`} />
        </blockquote>
        <figcaption>
          <strong>Rizal Wiyono</strong>, {proof.quoteSource}
        </figcaption>
      </Reveal>
    </section>
  );
}

export function LegalitySection({ lang }: { lang: Lang }) {
  const { legality, person } = content[lang];
  const rows = [
    { label: legality.companyName, value: company.legalName.toUpperCase() },
    { label: legality.nib, value: company.nib, mono: true },
    { label: legality.address, value: company.address },
    { label: legality.payment, value: legality.paymentValue },
  ].filter(({ value }) => value);

  return (
    <section className="grid-2" id="legalitas">
      <Reveal effect="left" className="glass-card">
        <h2>{legality.title}</h2>
        <p>{legality.intro}</p>
        <dl className="legal-list">
          {rows.map(({ label, value, mono }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className={mono ? "mono" : undefined}>{value}</dd>
            </div>
          ))}
        </dl>
        <p>
          {legality.verifyBefore} <a href="https://oss.go.id">oss.go.id</a>
          {legality.verifyAfter}
        </p>
      </Reveal>
      <Reveal effect="right" className="glass-card person">
        <Image src="/img/profile.webp" alt="Ridwan Setio Budi" width={848} height={848} />
        <div>
          <h2>{person.title}</h2>
          {person.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a className="btn btn-secondary" href="https://linkedin.com/in/ridwansetiobudi">
            {person.linkedin}
            <ExternalLink size={16} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
