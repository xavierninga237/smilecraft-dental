import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { SITE } from "@/lib/constants";
import { telHref } from "@/lib/utils";

export function CTA() {
  return (
    <section className="pad-t" style={{ paddingBottom: 0 }}>
      <Container>
        <FadeIn>
          <div className="cta-band">
            <span className="eyebrow">Ready When You Are</span>
            <h2>Ready to love your smile?</h2>
            <p>Book your visit today and take the first step toward a healthier, more confident you.</p>
            <div className="row">
              <Button variant="gold" book>Book Appointment</Button>
              <Button variant="light" href={telHref(SITE.phone)}><Phone size={16} /> {SITE.phone}</Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
