import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/animations/Reveal";
import { CTA } from "@/components/home/CTA";
import { testimonials } from "@/data/testimonials";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(
  "Testimonials",
  "Patient success stories, reviews and smile transformations from the SmileCraft community.",
  "/testimonials"
);

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient Stories"
        title="Loved by the people we treat"
        lead="Real reviews from real patients — the heart of everything we do."
      />
      <section className="pad">
        <Container>
          <Reveal className="svc-grid" stagger={0.07}>
            {testimonials.map((t) => (
              <RevealItem key={t.name}>
                <div className="tst-card" style={{ textAlign: "left", height: "100%" }}>
                  <div className="stars">{"★".repeat(t.rating)}</div>
                  <blockquote style={{ fontSize: 19, textAlign: "left", margin: "18px 0 22px" }}>&ldquo;{t.quote}&rdquo;</blockquote>
                  <div className="who" style={{ justifyContent: "flex-start" }}>
                    <div className="av">{t.initials}</div>
                    <div><b>{t.name}</b><span>{t.treatment}</span></div>
                  </div>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </Container>
      </section>
      <CTA />
    </>
  );
}
