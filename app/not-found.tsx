import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="pad" style={{ paddingTop: 140 }}>
      <Container className="center">
        <span className="eyebrow">Error 404</span>
        <h1 className="h-sec" style={{ fontSize: "clamp(48px,9vw,110px)" }}>This page took a wrong turn.</h1>
        <p className="lead" style={{ marginInline: "auto" }}>
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back to a healthier smile.
        </p>
        <div style={{ marginTop: 32, display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          <Link href="/" className="btn btn-gold">Back to home</Link>
          <Link href="/contact" className="btn btn-ghost">Contact us</Link>
        </div>
      </Container>
    </section>
  );
}
