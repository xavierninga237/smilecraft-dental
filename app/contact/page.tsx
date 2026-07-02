import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Contact } from "@/components/home/Contact";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(
  "Contact",
  "Visit SmileCraft Dental — address, hours, parking and emergency contact. Book your appointment today.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's build your healthier smile"
        lead="Questions, bookings or emergencies — we're here and happy to help."
      />
      <Contact />
    </>
  );
}
