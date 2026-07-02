import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("Terms of Service", "The terms governing use of the SmileCraft Dental website.", "/terms");

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" />
      <section className="pad">
        <Container>
          <div className="prose">
            <p><em>This is a portfolio concept. The text below is placeholder content and not legal advice.</em></p>
            <h2>Use of this website</h2>
            <p>This site is provided for general information about our services. Content may change without notice and does not constitute medical advice.</p>
            <h2>Appointments</h2>
            <p>Submitting the booking form is a request, not a confirmed appointment. Our team will contact you to confirm availability.</p>
            <h2>Intellectual property</h2>
            <p>All branding, text and imagery on this site are used for demonstration within a design portfolio.</p>
            <h2>Limitation of liability</h2>
            <p>To the extent permitted by law, we are not liable for any loss arising from reliance on information presented on this website.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
