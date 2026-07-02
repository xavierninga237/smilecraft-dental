import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/animations/Reveal";
import { ServiceIcon } from "@/components/ui/Icons";
import { CTA } from "@/components/home/CTA";
import { services } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(
  "Services",
  "Complete dental care under one roof — general, cosmetic, implants, whitening, orthodontics and emergency care.",
  "/services"
);

const hasDetail = (slug: string) =>
  ["cosmetic", "implants", "whitening", "orthodontics", "emergency"].includes(slug);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete dental care under one roof"
        lead="Whatever your smile needs — from a routine clean to a full transformation — our specialists have it covered."
      />
      <section className="pad">
        <Container>
          <Reveal className="svc-grid" stagger={0.07}>
            {services.map((s) => (
              <RevealItem key={s.slug}>
                <Link href={hasDetail(s.slug) ? `/services/${s.slug}` : "/services"} className="svc" style={{ display: "block" }}>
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
      <CTA />
    </>
  );
}
