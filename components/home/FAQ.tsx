import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/animations/FadeIn";
import { Accordion } from "@/components/ui/Accordion";
import { faqs } from "@/data/faq";

export function FAQ() {
  return (
    <section className="pad bg-alt">
      <Container>
        <FadeIn>
          <SectionTitle center eyebrow="Good to Know" title="Frequently asked questions" />
        </FadeIn>
        <FadeIn delay={0.08}>
          <Accordion items={faqs} />
        </FadeIn>
      </Container>
    </section>
  );
}
