import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/animations/Reveal";
import { Results } from "@/components/home/Results";
import { Stars } from "@/components/home/Testimonials";
import { CTA } from "@/components/home/CTA";
import { testimonials } from "@/data/testimonials";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(
  "Results & Patient Stories",
  "Before and after smile transformations and reviews from the SmileCraft community.",
  "/testimonials"
);

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results & Stories"
        title="Smiles we're proud of"
        lead="Compare treatment results side by side, then hear from the people behind them."
      />
      <Results showMore={false} />
      <section className="pad bg-alt">
        <Container>
          <div className="center">
            <span className="eyebrow">Patient Stories</span>
            <h2 className="h-sec">In their own words</h2>
          </div>
          <Reveal className="review-grid" stagger={0.07}>
            {testimonials.map((t) => (
              <RevealItem key={t.name}>
                <article className="review">
                  <Stars n={t.rating} />
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <div className="who">
                    <div className="av">{t.initials}</div>
                    <div><b>{t.name}</b><span>{t.treatment}</span></div>
                  </div>
                </article>
              </RevealItem>
            ))}
          </Reveal>
        </Container>
      </section>
      <CTA />
    </>
  );
}
