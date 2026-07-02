import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/animations/Reveal";
import { FadeIn } from "@/components/animations/FadeIn";
import { Insurance } from "@/components/home/Insurance";
import { FAQ } from "@/components/home/FAQ";
import { Button } from "@/components/ui/Button";
import { pricing } from "@/data/pricing";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(
  "Pricing & Insurance",
  "Honest, upfront pricing with flexible financing and most major insurance accepted.",
  "/pricing"
);

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing & Insurance"
        title="Honest, upfront pricing"
        lead="Starting prices for our most-requested treatments. Your personalized quote is always confirmed at consultation."
      />
      <section className="pad">
        <Container>
          <Reveal className="price-grid" stagger={0.07}>
            {pricing.map((p) => (
              <RevealItem key={p.name}>
                <div className={p.featured ? "price feat" : "price"}>
                  {p.featured && <span className="tagm">Most popular</span>}
                  <h4>{p.name}</h4>
                  <div className="amt">{p.price}</div>
                  <p>{p.note}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
          <FadeIn delay={0.1}>
            <div className="center" style={{ marginTop: 40 }}>
              <Button variant="gold" book>Book a free consultation</Button>
            </div>
          </FadeIn>
        </Container>
      </section>
      <Insurance />
      <FAQ />
    </>
  );
}
