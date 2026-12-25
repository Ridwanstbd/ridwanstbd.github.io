import { Download, MessageCircle, MessageCircleQuestion, Search, TriangleAlert } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/atoms/Button";
import { CountUp } from "@/components/atoms/CountUp";
import { IconBox } from "@/components/atoms/IconBox";
import { Intro } from "@/components/atoms/Intro";
import { MotionProvider } from "@/components/atoms/MotionProvider";
import { ParallaxRing } from "@/components/atoms/ParallaxRing";
import { Reveal } from "@/components/atoms/Reveal";
import { TextLink } from "@/components/atoms/TextLink";
import { Section, SectionHead } from "@/components/molecules/Section";
import styles from "@/components/organisms/hire/Hire.module.css";
import { HireHeader } from "@/components/organisms/hire/HireHeader";
import { hire, person } from "@/data/hire";
import type { HireContent } from "@/data/hire/types";
import { whatsappLink } from "@/data/site";
import { accentWords } from "@/lib/accent-words";
import type { Lang } from "@/types/lang";

/** Urutannya sama dengan `principles` di data/hire. */
const principleIcons = [Search, MessageCircleQuestion, TriangleAlert];

const siteName = (url: string) => new URL(url).hostname;

function Hero({ text }: { text: HireContent }) {
  return (
    <Section id="atas" className="hero-section">
      <div className="hero">
        <div>
          <Intro as="h1">
            {accentWords(text.hero.title).map(({ word, accent }, index) => (
              <span key={index} className={accent ? "accent" : undefined}>
                {index > 0 && " "}
                {word}
              </span>
            ))}
          </Intro>
          <Intro as="p" className="lead" delay={0.09}>
            {text.hero.text}
          </Intro>
          <Intro className="hero-actions" delay={0.18}>
            <ButtonLink href={text.cvHref}>
              <Download size={16} aria-hidden="true" />
              {text.downloadCv}
            </ButtonLink>
            <ButtonLink variant="secondary" href="#kontak">
              <MessageCircle size={16} aria-hidden="true" />
              {text.contactMe}
            </ButtonLink>
          </Intro>
          <Intro className="hero-points" delay={0.27}>
            <h2>{text.factsTitle}</h2>
            <dl className={styles.facts}>
              {text.facts.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Intro>
        </div>
        <Intro className="hero-visual" visual delay={0.36}>
          <div className="hero-frame">
            <Image
              src="/img/profile.webp"
              alt={person.name}
              width={848}
              height={848}
              loading="eager"
            />
          </div>
        </Intro>
      </div>
    </Section>
  );
}

function Projects({ text }: { text: HireContent }) {
  const { labels } = text;

  return (
    <Section id="proyek">
      <SectionHead title={text.projectsTitle} />
      <div className="grid">
        {text.projects.map((project) => (
          <Reveal key={project.title}>
            <article className={`card ${styles.project}`}>
              <div>
                <h3>{project.title}</h3>
                <dl className={styles.details}>
                  <div>
                    <dt>{labels.role}</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt>{labels.when}</dt>
                    <dd>{project.when}</dd>
                  </div>
                  <div>
                    <dt>{labels.stack}</dt>
                    <dd>{project.stack}</dd>
                  </div>
                  {project.link && (
                    <div>
                      <dt>{labels.link}</dt>
                      <dd>
                        <a href={project.link}>{siteName(project.link)}</a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
              <dl className={styles.details}>
                <div>
                  <dt>{labels.problem}</dt>
                  <dd>{project.problem}</dd>
                </div>
                <div>
                  <dt>{labels.work}</dt>
                  <dd>{project.work}</dd>
                </div>
                <div>
                  <dt>{labels.result}</dt>
                  <dd className={styles.result}>{project.result}</dd>
                </div>
                {project.lesson && (
                  <div>
                    <dt>{labels.lesson}</dt>
                    <dd>{project.lesson}</dd>
                  </div>
                )}
              </dl>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Halaman rekruter untuk setiap bahasa. Isi dan urutannya mengikuti docs/hire.md. */
export function HirePage({ lang }: { lang: Lang }) {
  const text = hire[lang];

  return (
    <MotionProvider>
      <HireHeader lang={lang} />
      <main>
        <Hero text={text} />
        <Section id="bukti">
          <SectionHead title={text.proofTitle} />
          <div className="grid grid-3">
            {text.proofs.map(({ stat, text: detail }, index) => (
              <Reveal key={stat} index={index}>
                <div className="card">
                  <strong className="stat">
                    <CountUp text={stat} />
                  </strong>
                  <p>{detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
        <Projects text={text} />
        <Section id="proyek-lain">
          <SectionHead title={text.moreTitle} />
          <div className="grid grid-3">
            {text.more.map(({ title, text: detail, stack, link }, index) => (
              <Reveal key={title} index={index}>
                <article className={`card ${styles.more}`}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                  {link && <a href={link}>{siteName(link)}</a>}
                  <p className={styles.stack}>{stack}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className={styles.after}>
            <TextLink href={text.allProjects.href}>{text.allProjects.label}</TextLink>
          </div>
        </Section>
        <Section id="keahlian">
          <div className="split">
            <SectionHead title={text.skillsTitle} />
            <Reveal>
              <div className="card">
                <dl className={styles.details}>
                  {text.skills.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </Section>
        <Section id="cara-kerja">
          <div className="panel">
            <SectionHead title={text.principlesTitle} />
            <ul className="grid grid-3">
              {text.principles.map(({ title, text: detail }, index) => (
                <Reveal as="li" key={title} index={index}>
                  <div className="step">
                    <IconBox icon={principleIcons[index]} />
                    <div>
                      <h3>{title}</h3>
                      <p>{detail}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </Section>
        <Section id="latar-belakang">
          <div className={styles.background}>
            <div className="split">
              <SectionHead title={text.testimonialTitle} />
              <Reveal as="figure">
                <div className="card quote">
                  <blockquote lang="en">
                    “He is a very reliable person who never leaves a task half done.”
                  </blockquote>
                  <figcaption>
                    <strong>Rizal Wiyono</strong>, {text.testimonialSource}
                  </figcaption>
                </div>
              </Reveal>
            </div>
            <div className="split">
              <SectionHead title={text.educationTitle} />
              <Reveal>
                <div className="card">
                  <div className={styles.education}>{text.education}</div>
                </div>
              </Reveal>
            </div>
          </div>
        </Section>
        <Section id="kontak">
          <div className="panel contact">
            <ParallaxRing />
            <SectionHead title={text.closing.title} lead={text.closing.text} />
            <div className={styles.closing}>
              <ButtonLink className={styles.cv} href={text.cvHref}>
                <Download size={16} aria-hidden="true" />
                {text.downloadCv}
              </ButtonLink>
              <ul className={styles.links}>
                <li>
                  <a href={`mailto:${person.email}`}>Email</a>
                </li>
                <li>
                  <a href={whatsappLink(text.whatsappMessage)}>WhatsApp</a>
                </li>
                <li>
                  <a href={person.linkedin}>LinkedIn</a>
                </li>
                <li>
                  <a href={person.github}>GitHub</a>
                </li>
              </ul>
            </div>
          </div>
        </Section>
      </main>
      <footer className={`container ${styles.footer}`}>© 2026 {person.name}</footer>
    </MotionProvider>
  );
}
