import { MapPin, Phone, Mail, Clock, Lock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { SITE } from "@/lib/constants";

export function Contact() {
  return (
    <section className="pad" id="contact">
      <Container>
        <FadeIn>
          <SectionTitle
            center
            eyebrow="Visit Us"
            title="Let's build your healthier smile"
            lead="Find us in the heart of downtown — with easy parking and a warm welcome waiting."
          />
        </FadeIn>
        <div className="contact-grid">
          <FadeIn>
            <div className="map-card">
              <div className="road r1" /><div className="road r2" />
              <div className="pin"><div className="dot" /><div className="pulse" /></div>
              <a
                href="https://maps.google.com/?q=SmileCraft+Dental"
                target="_blank"
                rel="noopener noreferrer"
                className="openmaps"
              >
                <div><b>SmileCraft Dental</b><br /><span>{SITE.address.line1}</span></div>
                <span className="btn btn-ghost" style={{ padding: "10px 16px" }}>Directions</span>
              </a>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="info-list">
              <div className="it">
                <div className="ic"><MapPin size={20} /></div>
                <div><b>Address</b><p>{SITE.address.line1}<br />{SITE.address.line2}</p></div>
              </div>
              <div className="it">
                <div className="ic"><Phone size={20} /></div>
                <div><b>Phone</b><p>{SITE.phone}<br /><span className="emg">Emergency: {SITE.emergencyPhone}</span></p></div>
              </div>
              <div className="it">
                <div className="ic"><Mail size={20} /></div>
                <div><b>Email</b><p>{SITE.email}</p></div>
              </div>
              <div className="it">
                <div className="ic"><Clock size={20} /></div>
                <div><b>Hours</b><p>Mon–Fri · 8:00 AM – 7:00 PM<br />Saturday · 9:00 AM – 3:00 PM · Sun closed</p></div>
              </div>
              <div className="it">
                <div className="ic"><Lock size={20} /></div>
                <div><b>Parking</b><p>Free on-site patient parking &amp; valet on weekdays.</p></div>
              </div>
            </div>
            <div style={{ marginTop: 24 }}>
              <Button variant="primary" book className="w-full justify-center">Book your appointment</Button>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
