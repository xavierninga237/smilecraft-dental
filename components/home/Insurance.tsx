import { CreditCard, DollarSign, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal, RevealItem } from "@/components/animations/Reveal";
import { FadeIn } from "@/components/animations/FadeIn";
import { INSURERS } from "@/lib/constants";

const perks = [
  { icon: CreditCard, t: "Flexible financing", d: "Spread the cost with 0% interest monthly plans and in-house payment options." },
  { icon: DollarSign, t: "Transparent pricing", d: "You get a detailed quote before treatment starts. No surprise bills, ever." },
  { icon: BadgeCheck, t: "Insurance handled", d: "We file your claims directly and help you maximize your benefits." },
];

export function Insurance() {
  return (
    <section className="pad bg-alt">
      <Container>
        <FadeIn>
          <SectionTitle
            center
            eyebrow="Insurance & Payment"
            title="Care that works with your plan"
            lead="We work with most dental plans and offer flexible financing, so cost never stands between you and a healthy smile."
          />
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="ins-row">
            {INSURERS.map((i) => <span className="chip" key={i}>{i}</span>)}
          </div>
        </FadeIn>
        <Reveal className="pay-grid" stagger={0.08}>
          {perks.map((p) => (
            <RevealItem key={p.t}>
              <div className="pay">
                <div className="ico"><p.icon size={24} /></div>
                <h4>{p.t}</h4>
                <p>{p.d}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
