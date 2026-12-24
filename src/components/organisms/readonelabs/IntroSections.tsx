import { FileCheck2 } from "lucide-react";
import { AnimatedWords } from "@/components/atoms/AnimatedWords";
import { IconWrap } from "@/components/atoms/IconWrap";
import { Reveal } from "@/components/atoms/Reveal";
import { company, content } from "@/data/readonelabs";
import { stagger } from "@/lib/stagger";
import type { Lang } from "@/types/lang";
import { HeroGlow } from "./MotionEffects";

export function HeroSection({ lang }: { lang: Lang }) {
  const { hero, cta, contractPoints } = content[lang];

  return (
    <Reveal as="section" className="glass-card hero" id="atas">
      <HeroGlow />
      <div className="hero-copy">
        <h1 className="hero-title">
          <AnimatedWords text={hero.title} />
        </h1>
        <p className="hero-subtitle">{hero.subtitle}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#kontak">
            {cta}
          </a>
          <a className="btn btn-secondary" href="#legalitas">
            {hero.checkLegality}
          </a>
        </div>
      </div>
      <Reveal effect="right" delay={0.2} className="surface contract">
        <h2 className="card-title">{hero.contractTitle}</h2>
        <ol>
          {contractPoints.map(({ icon, text }, index) => (
            <Reveal as="li" key={text} effect="right" delay={0.35 + index * 0.1}>
              <IconWrap icon={icon} accent="emerald" soft />
              <span>{text}</span>
            </Reveal>
          ))}
        </ol>
      </Reveal>
    </Reveal>
  );
}

export function IdentityStrip({ lang }: { lang: Lang }) {
  const { identity } = content[lang];

  return (
    <Reveal as="section" className="glass-card identity" aria-label={identity.label}>
      <strong>{company.legalName}</strong>
      <span>
        NIB <strong className="mono">{company.nib}</strong>
      </span>
      <span className="with-icon">
        <FileCheck2 size={16} aria-hidden="true" />
        {identity.note}
      </span>
    </Reveal>
  );
}

export function DoubtsSection({ lang }: { lang: Lang }) {
  const { doubtsTitle, doubts } = content[lang];

  return (
    <Reveal as="section" className="glass-card" id="keraguan">
      <h2>{doubtsTitle}</h2>
      <div className="grid-3">
        {doubts.map(({ icon, accent, title, text }, index) => (
          <Reveal as="article" key={title} effect="tilt" delay={stagger(index)} className="surface">
            <IconWrap icon={icon} accent={accent} soft />
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </Reveal>
  );
}

export function StepsSection({ lang }: { lang: Lang }) {
  const { stepsTitle, steps } = content[lang];

  return (
    <Reveal as="section" className="glass-card split">
      <h2>{stepsTitle}</h2>
      <ol className="timeline">
        {steps.map(({ icon, accent, title, text }, index) => (
          <Reveal as="li" key={title} effect="right" delay={index * 0.12} className="timeline-item">
            {index < steps.length - 1 && (
              <Reveal
                as="span"
                effect="draw"
                delay={0.3 + index * 0.12}
                className="timeline-line"
                aria-hidden="true"
              />
            )}
            <IconWrap icon={icon} accent={accent} soft />
            <div className="timeline-content">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Reveal>
  );
}
