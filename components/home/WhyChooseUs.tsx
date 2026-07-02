import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";

const advantages = [
  { t: "Experienced specialists", d: "A multidisciplinary team with decades of combined expertise." },
  { t: "Pain-free, gentle treatments", d: "Comfort-first techniques and sedation options for the anxious." },
  { t: "Latest equipment", d: "3D imaging, intraoral scanners, and same-day digital crowns." },
  { t: "Transparent pricing & flexible plans", d: "Clear quotes up front, with financing that fits your budget." },
];

export function WhyChooseUs() {
  return (
    <section className="pad bg-alt" id="about">
      <Container className="two">
        <FadeIn>
          <div className="why-img">
            <Image src="/images/clinic/clinic.webp" alt="Luxury modern dental clinic interior" width={1200} height={801} />
            <div className="badge">
              <span className="n">★ 4.9</span>
              <span className="x"><b style={{ color: "var(--ink)" }}>Rated by 2,100+ patients</b><br />across Google &amp; Healthgrades</span>
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.1}>
          <span className="eyebrow">Why SmileCraft</span>
          <h2 className="h-sec">Care that feels<br />as good as it looks.</h2>
          <p className="lead" style={{ marginBottom: 0 }}>
            We built SmileCraft around a simple idea: world-class dentistry should
            also be calm, transparent, and genuinely kind.
          </p>
          <ul className="adv">
            {advantages.map((a) => (
              <li key={a.t}>
                <span className="ck"><Check size={16} strokeWidth={2.4} /></span>
                <div><b>{a.t}</b><span>{a.d}</span></div>
              </li>
            ))}
          </ul>
          <Button variant="primary" href="/dentists">Meet our team</Button>
        </FadeIn>
      </Container>
    </section>
  );
}
