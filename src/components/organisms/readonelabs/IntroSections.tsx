import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/atoms/Button";
import { IconBox } from "@/components/atoms/IconBox";
import { Intro } from "@/components/atoms/Intro";
import { Reveal } from "@/components/atoms/Reveal";
import { Section, SectionHead } from "@/components/molecules/Section";
import { content } from "@/data/readonelabs";
import { accentWords } from "@/lib/accent-words";
import type { Lang } from "@/types/lang";

export function HeroSection({ lang }: { lang: Lang }) {
  const { hero, cta, contractTitle, contractPoints } = content[lang];

  return (
    <Section id="atas" className="hero-section">
      <div className="hero">
        <div>
          <Intro as="h1">
            {accentWords(hero.title).map(({ word, accent }, index) => (
              <span key={index} className={accent ? "accent" : undefined}>
                {index > 0 && " "}
                {word}
              </span>
            ))}
          </Intro>
          <Intro as="p" className="lead" delay={0.09}>
            {hero.subtitle}
          </Intro>
          <Intro className="hero-actions" delay={0.18}>
            <ButtonLink href="#kontak">{cta}</ButtonLink>
            <ButtonLink variant="secondary" href={hero.secondary.href}>
              {hero.secondary.label}
            </ButtonLink>
          </Intro>
          <Intro className="hero-points" delay={0.27}>
            <h2>{contractTitle}</h2>
            <ol>
              {contractPoints.map(({ icon, text }) => (
                <li key={text}>
                  <IconBox icon={icon} small />
                  {text}
                </li>
              ))}
            </ol>
          </Intro>
        </div>
        <Intro as="figure" className="hero-visual" visual delay={0.36}>
          <div className="hero-frame">
            <Image
              src="/img/profile.webp"
              alt="Ridwan Setio Budi"
              width={848}
              height={848}
              loading="eager"
            />
          </div>
          <figcaption>{hero.photoCaption}</figcaption>
        </Intro>
      </div>
    </Section>
  );
}

export function IntroductionSection({ lang }: { lang: Lang }) {
  const { introduction } = content[lang];

  return (
    <Section>
      <div className="split">
        <SectionHead title={introduction.title} />
        <Reveal>
          <div className="card introduction">
            {introduction.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ButtonLink
              variant="secondary"
              className="introduction-action"
              href="https://linkedin.com/in/ridwansetiobudi"
            >
              {introduction.linkedin}
              <ExternalLink size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function StepsSection({ lang }: { lang: Lang }) {
  const { stepsTitle, steps } = content[lang];

  return (
    <Section>
      <div className="panel">
        <SectionHead title={stepsTitle} />
        <ol className="grid steps">
          {steps.map(({ icon, title, text }, index) => (
            <Reveal as="li" key={title} index={index}>
              <div className="step">
                <IconBox icon={icon} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
