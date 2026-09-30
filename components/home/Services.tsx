import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal, RevealItem } from "@/components/animations/Reveal";
import { FadeIn } from "@/components/animations/FadeIn";
import { ServiceIcon } from "@/components/ui/Icons";
import { services, serviceHref } from "@/data/services";

export function ServiceGrid() {
  return (
    <Reveal className="svc-grid" stagger={0.08}>
      {services.map((s) => (
        <RevealItem key={s.slug}>
          <Link href={serviceHref(s.slug)} className="svc">
            <div className="ico"><ServiceIcon name={s.icon} /></div>
            <div className="svc-txt">
              <h3>{s.title}</h3>
              <p>{s.excerpt}</p>
              <span className="more">Learn more <ArrowRight size={15} /></span>
            </div>
          </Link>
        </RevealItem>
      ))}
    </Reveal>
  );
}

export function Services() {
  return (
    <section className="pad" id="services">
      <Container>
        <FadeIn>
          <SectionTitle
            center
            eyebrow="What We Do"
            title={<>Complete Dental Care,<br className="br-d" /> Under One Roof</>}
            lead="From routine check-ups to full smile makeovers, every treatment is done with precision, comfort and real attention to detail."
          />
        </FadeIn>
        <ServiceGrid />
      </Container>
    </section>
  );
}
