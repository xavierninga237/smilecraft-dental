"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import { useScroll } from "@/hooks/useScroll";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { MobileMenu } from "./MobileMenu";
import { MegaMenu } from "./MegaMenu";
import { Button } from "@/components/ui/Button";
import { cn, isActivePath } from "@/lib/utils";

export function Navbar() {
  const y = useScroll();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <nav className={cn("site-nav", y > 40 && "scrolled")} aria-label="Main">
        <div className="wrap">
          <Link href="/" className="brand" aria-label="SmileCraft Dental, home">
            <Image src="/images/logos/logo-mark.png" alt="" width={42} height={42} priority />
            <span className="wm">
              <b>Smile<span>Craft</span></b>
              <small>Dental</small>
            </span>
          </Link>

          <div className="navlinks">
            {NAV_LINKS.map((l) =>
              l.label === "Services" ? (
                <MegaMenu key={l.href} active={isActivePath(pathname, l.href)} />
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(isActivePath(pathname, l.href) && "active")}
                  aria-current={isActivePath(pathname, l.href) ? "page" : undefined}
                >
                  {l.label}
                </Link>
              )
            )}
          </div>

          <div className="nav-r">
            <ThemeSwitcher />
            <Button variant="gold" book className="nav-book">Book Appointment</Button>
            <button
              className={cn("burger", menuOpen && "is-open")}
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
