"use client";

import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { useBooking } from "@/components/forms/BookingProvider";

interface Props { open: boolean; onClose: () => void; }

export function MobileMenu({ open, onClose }: Props) {
  const booking = useBooking();
  return (
    <div className={open ? "mobile open" : "mobile"}>
      <button className="mclose" onClick={onClose} aria-label="Close menu">✕</button>
      {NAV_LINKS.map((l) => (
        <Link key={l.href} href={l.href} onClick={onClose}>{l.label}</Link>
      ))}
      <button
        className="btn btn-gold"
        onClick={() => { onClose(); booking.open(); }}
      >
        Book Appointment
      </button>
    </div>
  );
}
