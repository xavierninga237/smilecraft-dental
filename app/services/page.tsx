import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { ServiceGrid } from "@/components/home/Services";
import { CTA } from "@/components/home/CTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(
  "Services",
  "Complete dental care under one roof: general, cosmetic, implants, whitening, orthodontics and emergency care.",
  "/services"
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete dental care under one roof"
        lead="Whatever your smile needs, from a routine clean to a full makeover, our specialists have it covered."
      />
      <section className="pad">
        <Container>
          <ServiceGrid />
        </Container>
      </section>
      <CTA />
    </>
  );
}
