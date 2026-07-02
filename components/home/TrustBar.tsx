import { Users, ShieldCheck, Monitor, Activity } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/animations/FadeIn";

export function TrustBar() {
  return (
    <section className="trust">
      <Container>
        <FadeIn>
          <div className="trust-card">
            <div className="t">
              <div className="v"><span className="stars">★★★★★</span></div>
              <div className="v" style={{ fontSize: 24 }}>4.9/5</div>
              <div className="l">Patient Rating</div>
            </div>
            <div className="t">
              <div className="ic"><Users size={26} /></div>
              <div className="v">5,000<span className="gold">+</span></div>
              <div className="l">Happy Patients</div>
            </div>
            <div className="t">
              <div className="ic"><ShieldCheck size={26} /></div>
              <div className="v">15<span className="gold">+</span></div>
              <div className="l">Years Experience</div>
            </div>
            <div className="t">
              <div className="ic"><Monitor size={26} /></div>
              <div className="v" style={{ fontSize: 19, paddingTop: 4 }}>State-of-the-Art</div>
              <div className="l">Technology</div>
            </div>
            <div className="t">
              <div className="ic"><Activity size={26} /></div>
              <div className="v" style={{ fontSize: 19, paddingTop: 4 }}>Emergency</div>
              <div className="l">Care Available</div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
