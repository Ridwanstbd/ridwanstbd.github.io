"use client";

import { Send } from "lucide-react";
import { type FormEvent, type ReactNode, useState } from "react";
import { Button } from "@/components/atoms/Button";
import { IconBox } from "@/components/atoms/IconBox";
import { ParallaxRing } from "@/components/atoms/ParallaxRing";
import { Reveal } from "@/components/atoms/Reveal";
import { TextLink } from "@/components/atoms/TextLink";
import { Section, SectionHead } from "@/components/molecules/Section";
import { content, type ProblemKey } from "@/data/readonelabs";
import { whatsappLink } from "@/data/site";
import type { Lang } from "@/types/lang";

interface ServicesContactProps {
  lang: Lang;
  /** Blok di antara layanan dan formulir. */
  children?: ReactNode;
}

/** Layanan dan formulir kontak. Satu komponen karena tautan layanan mengisi pilihan di formulir. */
export function ServicesContact({ lang, children }: ServicesContactProps) {
  const { servicesTitle, services, priceNote, problems, contact } = content[lang];
  const [problem, setProblem] = useState<ProblemKey>("cashier");

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    location.href = whatsappLink(
      contact.message({
        problem: problems[problem],
        business: String(data.get("usaha")),
        story: String(data.get("cerita")),
      }),
    );
  }

  return (
    <>
      <Section id="layanan">
        <SectionHead title={servicesTitle} />
        <div className="grid grid-services">
          {services.map((service, index) => (
            <Reveal key={service.title} index={index % 3}>
              <article className="card service">
                <IconBox icon={service.icon} />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                {service.price && <strong>{service.price}</strong>}
                <TextLink href="#kontak" onClick={() => setProblem(service.problem)}>
                  {service.link}
                </TextLink>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="note price-note">{priceNote}</p>
      </Section>
      {children}
      <Section id="kontak">
        <div className="panel contact">
          <ParallaxRing />
          <SectionHead title={contact.title} lead={contact.text} />
          <Reveal>
            <form className="card form" onSubmit={send}>
              <label>
                {contact.problem}
                <select
                  value={problem}
                  onChange={(event) => setProblem(event.target.value as ProblemKey)}
                >
                  {Object.entries(problems).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {contact.business}
                <input type="text" name="usaha" required placeholder={contact.businessExample} />
              </label>
              <label>
                {contact.story}
                <textarea name="cerita" rows={4} required placeholder={contact.storyExample} />
              </label>
              <Button type="submit" variant="whatsapp">
                <Send size={16} aria-hidden="true" />
                {contact.send}
              </Button>
              <p className="note">{contact.note}</p>
            </form>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
