import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal, RevealItem } from "@/components/animations/Reveal";
import { FadeIn } from "@/components/animations/FadeIn";
import { dentists } from "@/data/dentists";

export function Team() {
  return (
    <section className="pad bg-alt" id="team">
      <Container>
        <FadeIn>
          <SectionTitle
            center
            eyebrow="Meet Our Dentists"
            title="The specialists behind your smile"
            lead="A team chosen as much for their warmth as their skill. Board-certified, always learning and genuinely invested in you."
          />
        </FadeIn>
        <Reveal className="team-grid" stagger={0.08}>
          {dentists.map((d) => (
            <RevealItem key={d.slug}>
              <Link href={`/dentists#${d.slug}`} className="doc">
                <div className="ph">
                  <Image src={d.image} alt={d.name} width={720} height={840} sizes="(max-width: 640px) 78vw, (max-width: 1080px) 45vw, 280px" />
                  <span className="yrs">{d.years} years</span>
                </div>
                <div className="info">
                  <h3>{d.name}</h3>
                  <div className="sp">{d.specialty}</div>
                  <span className="vp">View profile <ArrowRight size={15} /></span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
