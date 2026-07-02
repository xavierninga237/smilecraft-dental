import Image from "next/image";
import type { Metadata } from "next";
import { Award } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { dentists } from "@/data/dentists";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(
  "Meet the Dentists",
  "Board-certified specialists chosen as much for their warmth as their skill.",
  "/dentists"
);

export default function DentistsPage() {
  return (
    <>
      <PageHero
        eyebrow="Meet the Dentists"
        title="The specialists behind your smile"
        lead="Experienced, certified and genuinely kind — get to know the people who'll care for you."
      />
      <section className="pad">
        <Container>
          {dentists.map((d, i) => (
            <FadeIn key={d.slug} delay={i * 0.04}>
              <article id={d.slug} className="profile" style={{ scrollMarginTop: 120 }}>
                <div className="pimg">
                  <Image src={d.image} alt={d.name} fill style={{ objectFit: "cover" }} sizes="300px" />
                </div>
                <div className="pbody">
                  <h3>{d.name}</h3>
                  <div className="sp">{d.specialty} · {d.years} years</div>
                  <p className="bio">{d.bio}</p>
                  <div className="cols">
                    <div>
                      <h5>Education</h5>
                      <ul>{d.education.map((e) => <li key={e}>{e}</li>)}</ul>
                    </div>
                    <div>
                      <h5>Specializations</h5>
                      <ul>{d.specializations.map((e) => <li key={e}>{e}</li>)}</ul>
                    </div>
                    <div>
                      <h5>Certifications</h5>
                      <ul>{d.certifications.map((e) => <li key={e}>{e}</li>)}</ul>
                    </div>
                    <div>
                      <h5>Languages</h5>
                      <ul>{d.languages.map((e) => <li key={e}>{e}</li>)}</ul>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
                    {d.awards.map((a) => (
                      <span key={a} style={{ display: "inline-flex", gap: 8, alignItems: "center", color: "var(--muted)", fontSize: 13.5 }}>
                        <Award size={16} style={{ color: "var(--gold-deep)" }} />{a}
                      </span>
                    ))}
                  </div>
                  <div style={{ marginTop: 22 }}>
                    <Button variant="primary" book>Book with {d.name.split(" ")[1]}</Button>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </Container>
      </section>
    </>
  );
}
