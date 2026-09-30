import { MapPin, Phone, Mail, Clock, CircleParking } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/animations/FadeIn";
import { OpenStatus } from "@/components/layout/OpenStatus";
import { SITE } from "@/lib/constants";
import { telHref } from "@/lib/utils";

export function Contact() {
  return (
    <section className="pad" id="contact">
      <Container>
        <FadeIn>
          <SectionTitle
            center
            eyebrow="Visit Us"
            title="Let's build your healthier smile"
            lead="Find us right in the city centre, with easy parking and a warm welcome waiting."
          />
        </FadeIn>
        <div className="contact-grid">
          <FadeIn>
            <div className="map-card">
              <div className="road r1" /><div className="road r2" /><div className="road r3" />
              <div className="pin"><div className="dot" /><div className="pulse" /></div>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="openmaps">
                <div><b>SmileCraft Dental</b><span>{SITE.address.line1}</span></div>
                <span className="btn btn-ghost btn-sm">Directions</span>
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
                <div>
                  <b>Phone</b>
                  <p>
                    <a href={telHref(SITE.phone)}>{SITE.phone}</a><br />
                    <a className="emg" href={telHref(SITE.emergencyPhone)}>Emergency: {SITE.emergencyPhone}</a>
                  </p>
                </div>
              </div>
              <div className="it">
                <div className="ic"><Mail size={20} /></div>
                <div><b>Email</b><p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p></div>
              </div>
              <div className="it">
                <div className="ic"><Clock size={20} /></div>
                <div>
                  <b>Hours</b>
                  <p className="hours">
                    {SITE.hours.map((h) => (
                      <span key={h.day}><span>{h.day}</span><span>{h.time}</span></span>
                    ))}
                  </p>
                  <OpenStatus className="status-pill" />
                </div>
              </div>
              <div className="it">
                <div className="ic"><CircleParking size={20} /></div>
                <div><b>Parking</b><p>Free on-site patient parking, with valet on weekdays.</p></div>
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
