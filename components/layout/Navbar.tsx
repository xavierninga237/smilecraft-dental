"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useScroll } from "@/hooks/useScroll";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { MobileMenu } from "./MobileMenu";
import { MegaMenu } from "./MegaMenu";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const y = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className={cn(y > 40 && "scrolled")}>
        <div className="wrap">
          <Link href="/" className="brand">
            <Image src="/images/logos/logo-mark.png" alt="SmileCraft Dental" width={42} height={42} priority />
            <span className="wm">
              <b>Smile<span>Craft</span></b>
              <small>Dental</small>
            </span>
          </Link>

          <div className="navlinks">
            {NAV_LINKS.map((l) =>
              l.label === "Services" ? (
                <MegaMenu key={l.href} />
              ) : (
                <Link key={l.href} href={l.href}>{l.label}</Link>
              )
            )}
          </div>

          <div className="nav-r">
            <ThemeSwitcher />
            <Button variant="gold" book>Book Appointment</Button>
            <button className="burger" onClick={() => setMenuOpen(true)} aria-label="Open menu">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
