"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/animations/FadeIn";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const total = testimonials.length;
  const [idx, setIdx] = useState(0);
  const go = (i: number) => setIdx((i + total) % total);

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % total), 6000);
    return () => clearInterval(t);
  }, [total, idx]);

  return (
    <section className="pad">
      <Container>
        <FadeIn>
          <SectionTitle center eyebrow="Patient Stories" title="Loved by the people we treat" />
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="tst-wrap">
            <div className="tst-track">
              <div className="tst-row" style={{ transform: `translateX(${-idx * 100}%)` }}>
                {testimonials.map((t) => (
                  <div className="tst" key={t.name}>
                    <div className="tst-card">
                      <div className="stars">{"★".repeat(t.rating)}</div>
                      <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                      <div className="who">
                        <div className="av">{t.initials}</div>
                        <div><b>{t.name}</b><span>{t.treatment}</span></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="tst-nav">
              <button onClick={() => go(idx - 1)} aria-label="Previous"><ChevronLeft size={18} /></button>
              <div className="dots">
                {testimonials.map((t, i) => (
                  <i key={t.name} className={cn(i === idx && "on")} onClick={() => go(i)} />
                ))}
              </div>
              <button onClick={() => go(idx + 1)} aria-label="Next"><ChevronRight size={18} /></button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
