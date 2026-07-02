"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useBooking } from "@/components/forms/BookingProvider";
import { cn } from "@/lib/utils";

type Variant = "primary" | "gold" | "ghost" | "light";

interface Props {
  children: ReactNode;
  variant?: Variant;
  href?: string;
  book?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
}

const cls: Record<Variant, string> = {
  primary: "btn btn-primary",
  gold: "btn btn-gold",
  ghost: "btn btn-ghost",
  light: "btn btn-light",
};

export function Button({
  children, variant = "primary", href, book, onClick, className, ariaLabel,
}: Props) {
  const booking = useBooking();
  const klass = cn(cls[variant], className);

  if (book) {
    return (
      <button className={klass} onClick={booking.open} aria-label={ariaLabel}>
        {children}
      </button>
    );
  }
  if (href) {
    const external = href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (external) {
      return <a href={href} className={klass} aria-label={ariaLabel}>{children}</a>;
    }
    return <Link href={href} className={klass} aria-label={ariaLabel}>{children}</Link>;
  }
  return <button className={klass} onClick={onClick} aria-label={ariaLabel}>{children}</button>;
}
