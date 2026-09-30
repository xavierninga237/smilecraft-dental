"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, ChevronDown, Phone, Mail, MapPin, Calendar, Moon, Sun } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { services, serviceHref } from "@/data/services";
import { ServiceIcon } from "@/components/ui/Icons";
import { useBooking } from "@/components/forms/BookingProvider";
import { useTheme } from "@/hooks/useTheme";
import { OpenStatus } from "./OpenStatus";
import { cn, isActivePath, telHref } from "@/lib/utils";

interface Props { open: boolean; onClose: () => void; }

export function MobileMenu({ open, onClose }: Props) {
  const booking = useBooking();
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [svcOpen, setSvcOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastPath = useRef(pathname);

  // Close when the route changes.
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  // Lock page scroll, close on Escape, move focus into the drawer.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => panelRef.current?.querySelector<HTMLElement>(".dr-close")?.focus(), 60);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);

  // Close automatically if the window grows to desktop size.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1101px)");
    const onChange = () => mq.matches && onClose();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [onClose]);

  return (
    <div className={cn("drawer", open && "open")} aria-hidden={!open}>
      <div className="dr-scrim" onClick={onClose} />
      <div
        className="dr-panel"
        id="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        ref={panelRef}
        inert={!open}
      >
        <div className="dr-head">
          <Link href="/" className="brand" onClick={onClose}>
            <Image src="/images/logos/logo-mark.png" alt="" width={36} height={36} />
            <span className="wm"><b>Smile<span>Craft</span></b><small>Dental</small></span>
          </Link>
          <button className="dr-close" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
        </div>

        <div className="dr-body">
          <OpenStatus className="dr-status" />

          <ul className="dr-links">
            {NAV_LINKS.map((l, i) => {
              const active = isActivePath(pathname, l.href);
              if (l.label === "Services") {
                return (
                  <li key={l.href} style={{ "--i": i } as CSSProperties}>
                    <div className={cn("dr-row", active && "active")}>
                      <Link href={l.href} onClick={onClose}>{l.label}</Link>
                      <button
                        className={cn("dr-exp", svcOpen && "on")}
                        onClick={() => setSvcOpen((v) => !v)}
                        aria-expanded={svcOpen}
                        aria-label="Show services"
                      >
                        <ChevronDown size={18} />
                      </button>
                    </div>
                    <div className={cn("dr-sub", svcOpen && "on")}>
                      <div>
                        {services.map((s) => (
                          <Link
                            key={s.slug}
                            href={serviceHref(s.slug)}
                            onClick={onClose}
                            className={cn(pathname === serviceHref(s.slug) && "active")}
                          >
                            <span className="mi"><ServiceIcon name={s.icon} width={18} height={18} /></span>
                            {s.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              }
              return (
                <li key={l.href} style={{ "--i": i } as CSSProperties}>
                  <Link
                    href={l.href}
                    onClick={onClose}
                    className={cn("dr-row", active && "active")}
                    aria-current={active ? "page" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="dr-quick">
            <a href={telHref(SITE.phone)}><Phone size={18} /><span>Call</span></a>
            <a href={`mailto:${SITE.email}`}><Mail size={18} /><span>Email</span></a>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin size={18} /><span>Directions</span></a>
            <button onClick={toggle} aria-label="Toggle dark mode">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
          </div>
        </div>

        <div className="dr-foot">
          <button className="btn btn-gold" onClick={() => { onClose(); booking.open(); }}>
            <Calendar size={17} /> Book Appointment
          </button>
          <p>Emergency line: <a href={telHref(SITE.emergencyPhone)}>{SITE.emergencyPhone}</a></p>
        </div>
      </div>
    </div>
  );
}
