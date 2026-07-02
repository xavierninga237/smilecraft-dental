import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal, RevealItem } from "@/components/animations/Reveal";
import { FadeIn } from "@/components/animations/FadeIn";
import { ServiceIcon } from "@/components/ui/Icons";
import { services } from "@/data/services";

const slugLink = (slug: string) =>
  ["cosmetic", "implants", "whitening", "orthodontics", "emergency"].includes(slug)
    ? `/services/${slug}`
    : "/services";

export function Services() {
  return (
    <section className="pad" id="services">
      <Container>
        <FadeIn>
          <SectionTitle
            center
            eyebrow="What We Do"
            title={<>Complete Dental Care,<br />Under One Roof</>}
            lead="From routine check-ups to full smile transformations, every treatment is delivered with precision, comfort, and an obsessive attention to detail."
          />
        </FadeIn>
        <Reveal className="svc-grid" stagger={0.08}>
          {services.map((s) => (
            <RevealItem key={s.slug}>
              <Link href={slugLink(s.slug)} className="svc" style={{ display: "block" }}>
                <div className="ico"><ServiceIcon name={s.icon} /></div>
                <h3>{s.title}</h3>
                <p>{s.excerpt}</p>
                <span className="more">Learn more <ArrowRight size={15} /></span>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
