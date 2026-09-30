"use client";
import { useEffect, useState } from "react";
import { OPENING_HOURS } from "@/lib/constants";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function fmt(h: number) {
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  const suffix = hr >= 12 ? "PM" : "AM";
  const h12 = hr % 12 === 0 ? 12 : hr % 12;
  return min ? `${h12}:${String(min).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
}

export interface OpenStatus {
  ready: boolean;
  open: boolean;
  label: string;
}

/** Works out "Open now, closes 7 PM" / "Closed, opens Monday 8 AM" from the visitor's clock. */
export function computeStatus(now = new Date()): Omit<OpenStatus, "ready"> {
  const day = now.getDay();
  const t = now.getHours() + now.getMinutes() / 60;
  const today = OPENING_HOURS[day];

  if (today && t >= today.open && t < today.close) {
    return { open: true, label: `Open now, closes ${fmt(today.close)}` };
  }
  if (today && t < today.open) {
    return { open: false, label: `Closed, opens today at ${fmt(today.open)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const next = OPENING_HOURS[d];
    if (next) {
      const when = i === 1 ? "tomorrow" : DAYS[d];
      return { open: false, label: `Closed, opens ${when} at ${fmt(next.open)}` };
    }
  }
  return { open: false, label: "Closed" };
}

/** Client-only (avoids a server/client clock mismatch) and refreshes every minute. */
export function useOpenStatus(): OpenStatus {
  const [state, setState] = useState<OpenStatus>({ ready: false, open: false, label: "See opening hours" });
  useEffect(() => {
    const update = () => setState({ ready: true, ...computeStatus() });
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);
  return state;
}
