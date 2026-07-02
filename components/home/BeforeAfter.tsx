"use client";

import { useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Props { src: string; alt: string; caption: string; }

function Slider({ src, alt, caption }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [active, setActive] = useState(false);

  const set = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    setPos(p * 100);
  };
  const onDown = (e: PointerEvent) => { setActive(true); set(e.clientX); (e.target as Element).setPointerCapture?.(e.pointerId); };
  const onMove = (e: PointerEvent) => { if (active) set(e.clientX); };
  const onUp = () => setActive(false);

  return (
    <div>
      <div
        className="ba"
        ref={ref}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
      >
        <div className="after">
          <Image src={src} alt={`After — ${alt}`} fill style={{ objectFit: "cover" }} sizes="(max-width:780px) 100vw, 50vw" />
        </div>
        <div className="before" style={{ width: "100%", clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={src} alt={`Before — ${alt}`} fill style={{ objectFit: "cover", filter: "saturate(.9) brightness(.97)" }} sizes="(max-width:780px) 100vw, 50vw" />
        </div>
        <span className="tag b">Before</span>
        <span className="tag a">After</span>
        <div className="handle" style={{ left: `${pos}%` }}>
          <div className="knob">
            <ChevronLeft size={11} style={{ marginRight: -3 }} />
            <ChevronRight size={11} style={{ marginLeft: -3 }} />
          </div>
        </div>
      </div>
      <p className="ba-cap">{caption}</p>
    </div>
  );
}

export function BeforeAfter() {
  return (
    <>
      <Slider src="/images/before-after/whitening.webp" alt="whitening" caption="Professional whitening — single session" />
      <Slider src="/images/before-after/ortho.webp" alt="orthodontics" caption="Clear aligner orthodontics — 11 months" />
    </>
  );
}
