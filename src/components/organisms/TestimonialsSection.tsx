import { Grid } from "@/components/atoms/Grid";
import { Section } from "@/components/molecules/Section";
import { TestimonialCard } from "@/components/molecules/TestimonialCard";
import { testimonials } from "@/data/testimonials";
import { ui } from "@/data/ui";
import type { Lang } from "@/types/lang";

export function TestimonialsSection({ lang }: { lang: Lang }) {
  if (testimonials.length === 0) return null;

  return (
    <Section id="testimonials" title={ui[lang].testimonials.title}>
      <Grid minColumn={320}>
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} lang={lang} {...testimonial} />
        ))}
      </Grid>
    </Section>
  );
}
