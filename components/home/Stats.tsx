import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/animations/FadeIn";
import { Counter } from "@/components/animations/Counter";

const stats = [
  { to: 5000, suf: "+", cap: "Patients treated" },
  { to: 15, suf: "+", cap: "Years of care" },
  { to: 98, suf: "%", cap: "Would recommend us" },
  { to: 12, suf: "", cap: "Specialist dentists" },
];

export function Stats() {
  return (
    <section className="pad-t" style={{ paddingBottom: 40 }}>
      <Container>
        <FadeIn>
          <SectionTitle center eyebrow="By the Numbers" title="Trusted by thousands of smiles" />
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.cap}>
                <div className="num"><Counter to={s.to} suffix={s.suf} /></div>
                <div className="cap">{s.cap}</div>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
