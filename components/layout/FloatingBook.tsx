"use client";

import { Calendar } from "lucide-react";
import { useScroll } from "@/hooks/useScroll";
import { useBooking } from "@/components/forms/BookingProvider";
import { cn } from "@/lib/utils";

export function FloatingBook() {
  const y = useScroll();
  const booking = useBooking();
  return (
    <div className={cn("fab", y > 700 && "show")}>
      <button className="btn btn-gold" onClick={booking.open}>
        <Calendar size={17} /> Book Appointment
      </button>
    </div>
  );
}
