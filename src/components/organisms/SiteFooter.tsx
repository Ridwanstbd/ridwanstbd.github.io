import { Container } from "@/components/atoms/Container";
import { SmallText } from "@/components/atoms/SmallText";
import { legalDocuments } from "@/data/legal";
import { site } from "@/data/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <Container>
        <p>
          <strong>{site.name}</strong> · {site.jobTitle}
        </p>
        <p>Address: {site.address}</p>
        <p>Email: {site.email}</p>
        <p>
          {legalDocuments.map(({ id, title }, index) => (
            <span key={id}>
              {index > 0 && " · "}
              <a href={`#${id}`}>{title}</a>
            </span>
          ))}
        </p>
        <SmallText className={styles.small}>{site.resultsDisclaimer}</SmallText>
        <SmallText className={styles.small}>© 2026 {site.name}</SmallText>
      </Container>
    </footer>
  );
}
