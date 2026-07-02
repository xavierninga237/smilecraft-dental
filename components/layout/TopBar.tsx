import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/constants";
import { telHref } from "@/lib/utils";

export function TopBar() {
  return (
    <div className="topbar">
      <Container>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 42, gap: 18 }}>
          <div className="tb-l" style={{ display: "flex", gap: 22, alignItems: "center" }}>
            <a href={telHref(SITE.phone)}><Phone size={14} style={{ verticalAlign: -2, marginRight: 5, opacity: 0.8 }} />{SITE.phone}</a>
            <a href="/contact"><span className="dot" />Open Today · 8AM – 7PM</a>
          </div>
          <div className="tb-r" style={{ display: "flex", gap: 18, alignItems: "center" }}>
            <a href="/contact">Emergency Care Available 24/7</a>
          </div>
        </div>
      </Container>
    </div>
  );
}
