import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { OpenStatus } from "./OpenStatus";
import { SITE } from "@/lib/constants";
import { telHref } from "@/lib/utils";

export function TopBar() {
  return (
    <div className="topbar">
      <Container>
        <div className="tb-row">
          <div className="tb-l">
            <a href={telHref(SITE.phone)} className="tb-phone">
              <Phone size={14} aria-hidden />
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="tb-mail">
              <Mail size={14} aria-hidden />
              {SITE.email}
            </a>
          </div>
          <div className="tb-r">
            <OpenStatus />
            <Link href="/services/emergency" className="tb-emg">Emergency care available</Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
