import { Photo } from "@/components/atoms/Photo";
import { PriceText } from "@/components/atoms/PriceText";
import { SmallText } from "@/components/atoms/SmallText";
import { EmailCta } from "@/components/molecules/EmailCta";
import { Section } from "@/components/molecules/Section";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  return (
    <Section id="hero" soft>
      <div className={styles.layout}>
        <div>
          <h1>
            Your backlog keeps growing. Hand the build to a developer who ships to production.
          </h1>
          <p>
            I&apos;m Ridwan, a remote fullstack developer (Laravel, Go, Node.js, React / Next.js,
            React Native). I build POS, inventory, e-commerce and mobile systems that real
            businesses use every day, not demos that stay on a laptop.
          </p>
          <p>
            <PriceText />
          </p>
          <EmailCta />
          <SmallText>
            Opens Gmail with my address and the subject already filled in. Just describe what you
            need and hit send.
          </SmallText>
          <p>
            <a href="#karya">See my work first</a>
          </p>
        </div>
        <div className={styles.media}>
          <Photo
            src="/img/hero-image.webp"
            alt="Affiliate dashboard on a laptop and its product catalogue on a phone"
            width={2304}
            height={1728}
            plain
            eager
            className={styles.image}
          />
        </div>
      </div>
    </Section>
  );
}
