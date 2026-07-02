"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/Container";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <section className="pad" style={{ paddingTop: 140 }}>
      <Container className="center">
        <span className="eyebrow">Something went wrong</span>
        <h1 className="h-sec">We hit an unexpected snag.</h1>
        <p className="lead" style={{ marginInline: "auto" }}>
          Please try again — if the problem persists, give us a call and we&apos;ll help you book directly.
        </p>
        <button onClick={reset} className="btn btn-gold" style={{ marginTop: 28 }}>Try again</button>
      </Container>
    </section>
  );
}
