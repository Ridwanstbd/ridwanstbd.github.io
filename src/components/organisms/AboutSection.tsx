import { Box } from "@/components/atoms/Box";
import { CopyText } from "@/components/atoms/CopyText";
import { Grid } from "@/components/atoms/Grid";
import { Photo } from "@/components/atoms/Photo";
import { Section } from "@/components/molecules/Section";
import { about } from "@/data/about";
import { site } from "@/data/site";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <Section id="tentang-penjual" title="Who you'll be working with" soft>
      <div className={styles.layout}>
        <Photo
          src="/img/profile.webp"
          alt={site.name}
          width={848}
          height={848}
          className={styles.photo}
        />
        <div>
          <h3>{site.name}</h3>
          <p>{about.bio}</p>
          <ul>
            {about.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <Grid minColumn={280}>
            <Box className={styles.box}>
              <p>
                <strong>Contact details</strong>
              </p>
              <ul>
                <li>Address: {site.address}</li>
                <li>
                  Email: <CopyText>{site.email}</CopyText>
                </li>
              </ul>
            </Box>
            <Box className={styles.box}>
              <p>
                <strong>Work you can verify yourself</strong> (copy the address into your browser):
              </p>
              <ul>
                {about.proofs.map(({ label, url }) => (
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
