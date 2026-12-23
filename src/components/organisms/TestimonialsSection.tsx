import { Grid } from "@/components/atoms/Grid";
import { Section } from "@/components/molecules/Section";
import { EmptyTestimonialCard, TestimonialCard } from "@/components/molecules/TestimonialCard";
import { hideTestimonialsWhenEmpty, testimonials } from "@/data/testimonials";

export function TestimonialsSection() {
  const isEmpty = testimonials.length === 0;
  if (isEmpty && hideTestimonialsWhenEmpty) return null;

  return (
    <Section id="testimonials" title="What clients say">
      <Grid minColumn={320}>
        {isEmpty
          ? [1, 2].map((number) => <EmptyTestimonialCard key={number} number={number} />)
          : testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
      </Grid>
    </Section>
  );
}
