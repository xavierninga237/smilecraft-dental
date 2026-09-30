"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BeforeAfterCase {
  before: string;
  after: string;
  alt: string;
  title: string;
  detail: string;
}

export const cases: BeforeAfterCase[] = [
  {
    before: "/images/before-after/whitening-before.webp",
    after: "/images/before-after/whitening-after.webp",
    alt: "teeth whitening",
    title: "Professional whitening",
    detail: "One in-chair session",
  },
  {
    before: "/images/before-after/ortho-before.webp",
    after: "/images/before-after/ortho-after.webp",
    alt: "clear aligner orthodontics",
    title: "Clear aligner orthodontics",
    detail: "11 months of treatment",
  },
];

const clamp = (n: number) => Math.max(0, Math.min(100, n));

function Slider({ c, hint }: { c: BeforeAfterCase; hint?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);
  const touched = useRef(false);
  const anim = useRef(0);

  const stopHint = () => {
    touched.current = true;
    cancelAnimationFrame(anim.current);
  };

  const setFromX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(clamp(((clientX - r.left) / r.width) * 100));
  }, []);

  // A short "wiggle" the first time the slider scrolls into view, so people know it moves.
  useEffect(() => {
    if (!hint || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || touched.current) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1800;
        const tick = (t: number) => {
          if (touched.current) return;
          const k = Math.min(1, (t - start) / dur);
          setPos(50 + Math.sin(k * Math.PI * 2) * 22 * (1 - k));
          if (k < 1) anim.current = requestAnimationFrame(tick);
        };
        anim.current = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(anim.current); };
  }, [hint]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    stopHint();
    setDragging(true);
    setFromX(e.clientX);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => { if (dragging) setFromX(e.clientX); };
  const onUp = () => setDragging(false);

  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 4;
    const map: Record<string, number> = { ArrowLeft: pos - step, ArrowRight: pos + step, Home: 0, End: 100, PageDown: pos - 20, PageUp: pos + 20 };
    if (e.key in map) { e.preventDefault(); stopHint(); setPos(clamp(map[e.key])); }
  };

  const jump = (v: number) => { stopHint(); setPos(v); };

  return (
    <figure className="ba-item">
      <div
        className={cn("ba", dragging && "dragging")}
        ref={ref}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <Image src={c.after} alt={`After ${c.alt}`} fill sizes="(max-width: 780px) 100vw, 600px" draggable={false} />
        <div className="ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={c.before} alt={`Before ${c.alt}`} fill sizes="(max-width: 780px) 100vw, 600px" draggable={false} />
        </div>
        <span className="tag b" style={{ opacity: pos < 14 ? 0 : 1 }}>Before</span>
        <span className="tag a" style={{ opacity: pos > 86 ? 0 : 1 }}>After</span>
        <div className="handle" style={{ left: `${pos}%` }}>
          <div
            className="knob"
            role="slider"
            tabIndex={0}
            aria-label={`Compare before and after ${c.alt}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% before`}
            onKeyDown={onKey}
          >
            <ChevronLeft size={16} />
            <ChevronRight size={16} />
          </div>
        </div>
      </div>
      <figcaption className="ba-cap">
        <div>
          <b>{c.title}</b>
          <span>{c.detail}</span>
        </div>
        <div className="ba-toggle" role="group" aria-label="Quick view">
          <button onClick={() => jump(100)} className={cn(pos > 97 && "on")}>Before</button>
          <button onClick={() => jump(50)} className={cn(pos >= 3 && pos <= 97 && "on")}>Split</button>
          <button onClick={() => jump(0)} className={cn(pos < 3 && "on")}>After</button>
        </div>
      </figcaption>
    </figure>
  );
}

export function BeforeAfter({ hint = true }: { hint?: boolean }) {
  return (
    <div className="ba-grid">
      {cases.map((c, i) => <Slider key={c.before} c={c} hint={hint && i === 0} />)}
    </div>
  );
}
