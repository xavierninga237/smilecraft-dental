"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface Item { q: string; a: string; }

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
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
            <div className="ans" style={{ maxHeight: isOpen ? 320 : 0 }}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
