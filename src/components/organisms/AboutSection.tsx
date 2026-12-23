import { Box } from "@/components/atoms/Box";
import { CopyText } from "@/components/atoms/CopyText";
import { Grid } from "@/components/atoms/Grid";
import { Photo } from "@/components/atoms/Photo";
import { Section } from "@/components/molecules/Section";
import { about } from "@/data/about";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";
import styles from "./AboutSection.module.css";

export function AboutSection({ lang }: { lang: Lang }) {
  const text = ui[lang].about;
  const { bio, facts, proofs } = about[lang];
  const { name, address, email } = site[lang];

  return (
    <Section id="tentang-penjual" title={text.title} soft>
      <div className={styles.layout}>
        <Photo
          src="/img/profile.webp"
          alt={name}
          width={848}
          height={848}
          className={styles.photo}
        />
        <div>
          <h3>{name}</h3>
          <p>{bio}</p>
          <ul>
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <Grid minColumn={280}>
            <Box className={styles.box}>
              <p>
                <strong>{text.contact}</strong>
              </p>
              <ul>
                <li>
                  {text.address} {address}
                </li>
                <li>
                  Email: <CopyText>{email}</CopyText>
                </li>
              </ul>
            </Box>
            <Box className={styles.box}>
              <p>
                <strong>{text.proofs}</strong> {text.proofsNote}
              </p>
              <ul>
                {proofs.map(({ label, url }) => (
                  <li key={url}>
                    {label}: <CopyText>{url}</CopyText>
                  </li>
                ))}
              </ul>
            </Box>
          </Grid>
        </div>
      </div>
    </Section>
  );
}
