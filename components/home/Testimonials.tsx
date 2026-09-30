"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FadeIn } from "@/components/animations/FadeIn";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function Stars({ n, size = 16 }: { n: number; size?: number }) {
  return (
    <div className="stars" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} size={size} fill="currentColor" strokeWidth={0} />)}
    </div>
  );
}

export function Testimonials() {
  const total = testimonials.length;
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [drag, setDrag] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const width = useRef(1);
  const go = (i: number) => setIdx((i + total) % total);

  // Auto-advance, paused while hovering, focusing or dragging.
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % total), 6500);
    return () => clearInterval(t);
  }, [total, idx, paused]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    start.current = { x: e.clientX, y: e.clientY };
    width.current = e.currentTarget.offsetWidth || 1;
    setPaused(true);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    if (Math.abs(dx) > Math.abs(dy)) setDrag(dx);
  };
  const onUp = () => {
    if (!start.current) return;
    if (Math.abs(drag) > width.current * 0.18) go(idx + (drag < 0 ? 1 : -1));
    start.current = null;
    setDrag(0);
    setPaused(false);
  };

  return (
    <section className="pad">
      <Container>
        <FadeIn>
          <SectionTitle center eyebrow="Patient Stories" title="Loved by the people we treat" />
        </FadeIn>
        <FadeIn delay={0.1}>
          <div
            className="tst-wrap"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(idx - 1);
              if (e.key === "ArrowRight") go(idx + 1);
            }}
            role="region"
            aria-roledescription="carousel"
            aria-label="Patient reviews"
          >
            <div
              className="tst-track"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onPointerLeave={onUp}
            >
              <div
                className={cn("tst-row", drag !== 0 && "dragging")}
                style={{ transform: `translateX(calc(${-idx * 100}% + ${drag}px))` }}
              >
                {testimonials.map((t, i) => (
                  <div className="tst" key={t.name} aria-hidden={i !== idx} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${total}`}>
                    <div className="tst-card">
                      <Stars n={t.rating} size={18} />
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
              <button onClick={() => go(idx - 1)} aria-label="Previous review"><ChevronLeft size={18} /></button>
              <div className="dots">
                {testimonials.map((t, i) => (
                  <button
                    key={t.name}
                    className={cn(i === idx && "on")}
                    onClick={() => go(i)}
                    aria-label={`Show review ${i + 1}`}
                    aria-current={i === idx}
                  />
                ))}
              </div>
              <button onClick={() => go(idx + 1)} aria-label="Next review"><ChevronRight size={18} /></button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
