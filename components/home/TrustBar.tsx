import { Users, ShieldCheck, Monitor, Activity, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/animations/FadeIn";

const items = [
  { icon: Star, value: "4.9/5", label: "Patient rating" },
  { icon: Users, value: "5,000+", label: "Happy patients" },
  { icon: ShieldCheck, value: "15+", label: "Years of experience" },
  { icon: Monitor, value: "3D", label: "Digital imaging" },
  { icon: Activity, value: "Same day", label: "Emergency visits" },
];

export function TrustBar() {
  return (
    <section className="trust">
      <Container>
        <FadeIn>
          <div className="trust-card">
            {items.map((it) => (
              <div className="t" key={it.label}>
                <div className="ic"><it.icon size={24} /></div>
                <div className="v">{it.value}</div>
                <div className="l">{it.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
