import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("Privacy Policy", "How SmileCraft Dental collects, uses and protects your information.", "/privacy-policy");

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="pad">
        <Container>
          <div className="prose">
            <p><em>This is a portfolio concept. The text below is placeholder content and not legal advice.</em></p>
            <h2>Information we collect</h2>
            <p>When you book an appointment or contact us, we may collect your name, phone number, email and any details you choose to share about your dental needs.</p>
            <h2>How we use your information</h2>
            <p>We use your information solely to schedule appointments, respond to enquiries and provide the care you request. We never sell your data.</p>
            <h2>Data protection</h2>
            <p>We apply reasonable technical and organisational measures to protect your information against unauthorised access, loss or misuse.</p>
            <h2>Your rights</h2>
            <ul>
              <li>Request a copy of the information we hold about you</li>
              <li>Ask us to correct or delete your information</li>
              <li>Withdraw consent for communications at any time</li>
            </ul>
            <h2>Contact</h2>
            <p>For any privacy questions, email hello@smilecraftdental.com.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
