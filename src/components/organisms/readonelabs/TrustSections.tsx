import { FileCheck2 } from "lucide-react";
import { CountUp } from "@/components/atoms/CountUp";
import { IconBox } from "@/components/atoms/IconBox";
import { Reveal } from "@/components/atoms/Reveal";
import { Section, SectionHead } from "@/components/molecules/Section";
import { company, content } from "@/data/readonelabs";
import type { Lang } from "@/types/lang";

export function ProofSection({ lang }: { lang: Lang }) {
  const { proof, proofs, identity } = content[lang];

  return (
    <Section id="bukti">
      <SectionHead title={proof.title} lead={proof.note} />
      <div className="grid">
        <div className="grid grid-3">
          {proofs.map(({ icon, title, text }, index) => (
            <Reveal key={title} index={index}>
              <div className="card">
                <IconBox icon={icon} />
                <strong className="stat">
                  <CountUp text={title} />
                </strong>
                <p>{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal as="figure">
          <div className="card quote">
            <blockquote>“{proof.quote}”</blockquote>
            <figcaption>
              <strong>Rizal Wiyono</strong>, {proof.quoteSource}
            </figcaption>
          </div>
        </Reveal>
        <Reveal>
          <section className="card identity" aria-label={identity.label}>
            <strong>{company.legalName}</strong>
            <span>
              NIB <strong className="mono">{company.nib}</strong>
            </span>
            <span>
              <FileCheck2 size={16} aria-hidden="true" />
              {identity.note}
            </span>
          </section>
        </Reveal>
      </div>
    </Section>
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
    <Section id="legalitas">
      <div className="split">
        <SectionHead title={legality.title} lead={legality.intro} />
        <Reveal>
          <div className="card">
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
      </div>
    </Section>
  );
}
