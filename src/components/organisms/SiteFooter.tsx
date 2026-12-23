import { Container } from "@/components/atoms/Container";
import { SmallText } from "@/components/atoms/SmallText";
import { legalDocuments } from "@/data/legal";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import styles from "./SiteFooter.module.css";

export function SiteFooter({ lang }: { lang: Lang }) {
  const { name, jobTitle, address, email, resultsDisclaimer } = site[lang];

  return (
    <footer className={styles.footer}>
      <Container>
        <p>
          <strong>{name}</strong> · {jobTitle}
        </p>
        <p>
          {ui[lang].about.address} {address}
        </p>
        <p>Email: {email}</p>
        <p>
          {legalDocuments[lang].map(({ id, title }, index) => (
            <span key={id}>
              {index > 0 && " · "}
              <a href={`#${id}`}>{title}</a>
            </span>
          ))}
        </p>
        <SmallText className={styles.small}>{resultsDisclaimer}</SmallText>
        <SmallText className={styles.small}>© 2026 {name}</SmallText>
      </Container>
    </footer>
  );
}
