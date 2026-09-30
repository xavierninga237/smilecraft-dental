"use client";

import { Calendar } from "lucide-react";
import { useScroll } from "@/hooks/useScroll";
import { useBooking } from "@/components/forms/BookingProvider";
import { cn } from "@/lib/utils";

/** Desktop and tablet only. Phones get the bottom action bar instead. */
export function FloatingBook() {
  const y = useScroll();
  const booking = useBooking();
  return (
    <div className={cn("fab", y > 700 && !booking.isOpen && "show")}>
      <button className="btn btn-gold" onClick={booking.open} tabIndex={y > 700 ? 0 : -1}>
        <Calendar size={17} /> Book Appointment
      </button>
    </div>
  );
}
