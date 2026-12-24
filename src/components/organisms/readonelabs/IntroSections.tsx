import { ExternalLink, FileCheck2 } from "lucide-react";
import Image from "next/image";
import { AnimatedWords } from "@/components/atoms/AnimatedWords";
import { IconWrap } from "@/components/atoms/IconWrap";
import { Reveal } from "@/components/atoms/Reveal";
import { company, content } from "@/data/readonelabs";
import { stagger } from "@/lib/stagger";
import type { Lang } from "@/types/lang";
import { HeroGlow } from "./MotionEffects";

export function HeroSection({ lang }: { lang: Lang }) {
  const { hero, cta } = content[lang];

  return (
    <Reveal as="section" className="glass-card hero" id="atas">
      <HeroGlow />
      <h1 className="hero-title">
        <AnimatedWords text={hero.title} />
      </h1>
      <figure className="hero-photo">
        <Image
          src="/img/profile.webp"
          alt="Ridwan Setio Budi"
          width={848}
          height={848}
          loading="eager"
        />
        <figcaption>{hero.photoCaption}</figcaption>
      </figure>
      <div className="hero-body">
        <p className="hero-subtitle">{hero.subtitle}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#kontak">
            {cta}
          </a>
          <a className="btn btn-secondary" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </div>
      </div>
    </Reveal>
  );
}

export function ContractSection({ lang }: { lang: Lang }) {
  const { contractTitle, contractPoints } = content[lang];

  return (
    <Reveal as="section" className="glass-card">
      <h2>{contractTitle}</h2>
      <ol className="contract">
        {contractPoints.map(({ icon, text }, index) => (
          <Reveal as="li" key={text} effect="right" delay={stagger(index, 4)} className="surface">
            <IconWrap icon={icon} accent="emerald" soft />
            <span>{text}</span>
          </Reveal>
        ))}
      </ol>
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

export function IntroductionSection({ lang }: { lang: Lang }) {
  const { introduction } = content[lang];

  return (
    <Reveal as="section" className="glass-card split">
      <h2>{introduction.title}</h2>
      <div>
        {introduction.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <a className="btn btn-secondary" href="https://linkedin.com/in/ridwansetiobudi">
          {introduction.linkedin}
          <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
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

export function WhyNotAiSection({ lang }: { lang: Lang }) {
  const { whyNotAi } = content[lang];

  return (
    <Reveal as="section" className="glass-card split">
      <h2>{whyNotAi.title}</h2>
      <div>
        {whyNotAi.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="closing">{whyNotAi.closing}</p>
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
