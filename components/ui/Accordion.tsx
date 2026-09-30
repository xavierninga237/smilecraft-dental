"use client";

import { useRef, useState } from "react";
import { Plus } from "lucide-react";

interface Item { q: string; a: string; }

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  return (
    <div className="faq">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={isOpen ? "q open" : "q"}>
            <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
              {item.q}
              <span className="pm"><Plus size={16} strokeWidth={2.4} /></span>
            </button>
            <div
              className="ans"
              ref={(el) => { refs.current[i] = el; }}
              style={{ maxHeight: isOpen ? (refs.current[i]?.scrollHeight ?? 600) : 0 }}
            >
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
