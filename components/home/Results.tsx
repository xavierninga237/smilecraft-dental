import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { BeforeAfter } from "./BeforeAfter";

export function Results() {
  return (
    <section className="pad" id="results">
      <Container>
        <FadeIn>
          <SectionTitle
            center
            eyebrow="Real Results"
            title="Before & after transformations"
            lead="Drag the slider to see the difference our team makes. Every smile here belongs to a real treatment plan."
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="ba-grid"><BeforeAfter /></div>
        </FadeIn>
        <div className="center" style={{ marginTop: 42 }}>
          <Button variant="ghost" href="/testimonials">See more results</Button>
        </div>
      </Container>
    </section>
  );
}
