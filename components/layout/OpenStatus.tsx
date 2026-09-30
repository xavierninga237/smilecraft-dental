"use client";

import { useOpenStatus } from "@/hooks/useOpenStatus";
import { cn } from "@/lib/utils";

/** Small live badge: green dot when open, amber when closed. */
export function OpenStatus({ className }: { className?: string }) {
  const s = useOpenStatus();
  return (
    <span className={cn("status", s.ready && (s.open ? "is-open" : "is-closed"), className)} aria-live="polite">
      <span className="dot" aria-hidden />
      {s.label}
    </span>
  );
}
