"use client";

import { Phone, Calendar, MapPin } from "lucide-react";
import { useBooking } from "@/components/forms/BookingProvider";
import { useScroll } from "@/hooks/useScroll";
import { SITE } from "@/lib/constants";
import { cn, telHref } from "@/lib/utils";

/** Thumb-friendly action bar pinned to the bottom of the screen on phones. */
export function MobileActionBar() {
  const booking = useBooking();
  const y = useScroll();
  return (
    <div className={cn("mbar", y > 320 && "show")} role="navigation" aria-label="Quick actions">
      <a href={telHref(SITE.phone)}><Phone size={18} /><span>Call</span></a>
      <button className="mbar-book" onClick={booking.open}><Calendar size={18} /><span>Book a visit</span></button>
      <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={18} /><span>Directions</span></a>
    </div>
  );
}
