import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { BeforeAfter } from "./BeforeAfter";

export function Results({ showMore = true }: { showMore?: boolean }) {
  return (
    <section className="pad" id="results">
      <Container>
        <FadeIn>
          <SectionTitle
            center
            eyebrow="Real Results"
            title="Before and after"
            lead="Drag the handle, or tap Before and After, to see how each smile changed."
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <BeforeAfter />
        </FadeIn>
        {showMore && (
          <div className="center" style={{ marginTop: 42 }}>
            <Button variant="ghost" href="/testimonials">See patient stories</Button>
          </div>
        )}
      </Container>
    </section>
  );
}
