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
  const { legality } = content[lang];
  const rows = [
    { label: legality.companyName, value: company.legalName.toUpperCase() },
    { label: legality.nib, value: company.nib, mono: true },
    { label: legality.address, value: company.address },
  ].filter(({ value }) => value);

  return (
    <Reveal as="section" className="glass-card split" id="legalitas">
      <div>
        <h2>{legality.title}</h2>
        <p>{legality.intro}</p>
      </div>
      <div>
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
      </div>
    </Reveal>
  );
}
