"use client";

import { ArrowRight, Send } from "lucide-react";
import { type FormEvent, type ReactNode, useState } from "react";
import { IconWrap } from "@/components/atoms/IconWrap";
import { Reveal } from "@/components/atoms/Reveal";
import { content, type ProblemKey } from "@/data/readonelabs";
import { whatsappLink } from "@/data/site";
import { stagger } from "@/lib/stagger";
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
      <Reveal as="section" className="glass-card" id="layanan">
        <h2>{servicesTitle}</h2>
        <div className="grid-services">
          {services.map((service, index) => (
            <Reveal
              as="article"
              key={service.title}
              effect="bounce"
              delay={stagger(index, 5)}
              className="surface"
            >
              <IconWrap icon={service.icon} accent={service.accent} />
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              {service.price && <strong>{service.price}</strong>}
              <a className="text-link" href="#kontak" onClick={() => setProblem(service.problem)}>
                {service.link}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>
        <p className="note price-note">{priceNote}</p>
      </Reveal>
      {children}
      <Reveal as="section" className="glass-card split" id="kontak">
        <Reveal effect="left" delay={0.1}>
          <h2>{contact.title}</h2>
          <p>{contact.text}</p>
        </Reveal>
        <Reveal effect="right" delay={0.1}>
          <form className="surface form" onSubmit={send}>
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
            <button type="submit" className="btn btn-primary">
              <Send size={16} aria-hidden="true" />
              {contact.send}
            </button>
            <p className="note">{contact.note}</p>
          </form>
        </Reveal>
      </Reveal>
    </>
  );
}
