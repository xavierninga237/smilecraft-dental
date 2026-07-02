"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Youtube, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/constants";

const explore = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Dentists", href: "/dentists" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Pricing", href: "/pricing" },
];

const serviceLinks = [
  { label: "General Dentistry", href: "/services" },
  { label: "Cosmetic Dentistry", href: "/services/cosmetic" },
  { label: "Dental Implants", href: "/services/implants" },
  { label: "Teeth Whitening", href: "/services/whitening" },
  { label: "Orthodontics", href: "/services/orthodontics" },
];

export function Footer() {
  return (
    <footer>
      <Container>
        <div className="f-grid">
          <div className="f-brand">
            <div className="b">
              <Image src="/images/logos/logo-mark.png" alt="SmileCraft Dental" width={46} height={46} />
              <b>Smile<span>Craft</span></b>
            </div>
            <p>Crafting healthy, confident smiles with advanced technology and compassionate, patient-first care.</p>
            <div className="f-soc">
              <a href={SITE.social.instagram} aria-label="Instagram"><Instagram size={18} /></a>
              <a href={SITE.social.facebook} aria-label="Facebook"><Facebook size={18} /></a>
              <a href={SITE.social.youtube} aria-label="YouTube"><Youtube size={18} /></a>
            </div>
          </div>

          <div>
            <h5>Explore</h5>
            <ul>{explore.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>

          <div>
            <h5>Services</h5>
            <ul>{serviceLinks.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>

          <div>
            <h5>Newsletter</h5>
            <p style={{ fontSize: 14 }}>Smile tips &amp; offers, occasionally. No spam.</p>
            <form className="news" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" aria-label="Email" />
              <button aria-label="Subscribe"><ArrowRight size={18} /></button>
            </form>
            <div style={{ marginTop: 22 }}>
              <h5 style={{ marginBottom: 12 }}>Hours</h5>
              <p style={{ fontSize: 14 }}>Mon–Fri 8AM–7PM · Sat 9AM–3PM</p>
            </div>
          </div>
        </div>

        <div className="f-bot">
          <span>© {new Date().getFullYear()} SmileCraft Dental. All rights reserved.</span>
          <span>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
