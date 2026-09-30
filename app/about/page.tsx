import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { Stats } from "@/components/home/Stats";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(
  "About Us",
  "The story, mission and technology behind SmileCraft Dental.",
  "/about"
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SmileCraft"
        title="Our commitment to exceptional dental care"
        lead="A modern practice built on a simple belief: world-class dentistry should also feel calm, transparent and genuinely kind."
      />

      <section className="pad">
        <Container className="two">
          <FadeIn>
            <div className="story-img">
              <Image src="/images/clinic/working.webp" alt="Dentist caring for a patient" fill sizes="(max-width: 1080px) 100vw, 600px" style={{ objectFit: "cover" }} />
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <span className="eyebrow">Our Story</span>
            <h2 className="h-sec">Crafting confident smiles since 2009.</h2>
            <p className="lead" style={{ marginBottom: 16 }}>
              SmileCraft began with a single chair and a clear idea: great dentistry
              is equal parts science and care. Fifteen years on, we&apos;re a full-service
              clinic trusted by thousands of families and professionals.
            </p>
            <p style={{ color: "var(--body)" }}>
              Every detail, from our calming spaces to our same-day digital crowns,
              is designed to make excellent care feel effortless.
            </p>
            <div className="mv-grid">
              <div className="mv"><h3>Our Mission</h3><p>To deliver precise, gentle, lifelong dental care that patients actually look forward to.</p></div>
              <div className="mv"><h3>Our Vision</h3><p>To be the most trusted name in premium, patient-first dentistry in our community.</p></div>
            </div>
          </FadeIn>
        </Container>
      </section>

      <section className="pad bg-alt">
        <Container className="two">
          <FadeIn>
            <span className="eyebrow">Our Clinic & Technology</span>
            <h2 className="h-sec">Built for comfort, equipped for precision.</h2>
            <p className="lead" style={{ marginBottom: 0 }}>
              Our treatment rooms pair a calm, spa-like atmosphere with the latest dental
              technology, including 3D imaging, intraoral scanners and same-visit restorations.
              The result is treatment that is faster, gentler and remarkably accurate.
            </p>
            <div style={{ marginTop: 24 }}>
              <Button variant="primary" href="/services">Explore our services</Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="story-img">
              <Image src="/images/clinic/office.webp" alt="Modern clinic office" fill sizes="(max-width: 1080px) 100vw, 600px" style={{ objectFit: "cover" }} />
            </div>
          </FadeIn>
        </Container>
      </section>

      <Stats />
    </>
  );
}
