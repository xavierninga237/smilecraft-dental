"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Youtube, ArrowRight, Check, Phone, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/constants";
import { services, serviceHref } from "@/data/services";
import { telHref } from "@/lib/utils";

const explore = [
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Dentists", href: "/dentists" },
  { label: "Results & Stories", href: "/testimonials" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const onSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (e.currentTarget.checkValidity()) setSubscribed(true);
  };

  return (
    <footer>
      <Container>
        <div className="f-grid">
          <div className="f-brand">
            <div className="b">
              <Image src="/images/logos/logo-mark.png" alt="" width={46} height={46} />
              <b>Smile<span>Craft</span></b>
            </div>
            <p>Healthy, confident smiles through modern technology and gentle, patient-first care.</p>
            <ul className="f-contact">
              <li><MapPin size={15} /> {SITE.address.line1}, {SITE.address.line2}</li>
              <li><Phone size={15} /> <a href={telHref(SITE.phone)}>{SITE.phone}</a></li>
              <li><Mail size={15} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
            <div className="f-soc">
              <a href={SITE.social.instagram} aria-label="Instagram"><Instagram size={18} /></a>
              <a href={SITE.social.facebook} aria-label="Facebook"><Facebook size={18} /></a>
              <a href={SITE.social.youtube} aria-label="YouTube"><Youtube size={18} /></a>
            </div>
          </div>

          <div className="f-col">
            <h5>Explore</h5>
            <ul>{explore.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul>
          </div>

          <div className="f-col">
            <h5>Services</h5>
            <ul>{services.map((s) => <li key={s.slug}><Link href={serviceHref(s.slug)}>{s.title}</Link></li>)}</ul>
          </div>

          <div className="f-news">
            <h5>Newsletter</h5>
            <p>Smile tips and the odd offer. No spam.</p>
            {subscribed ? (
              <p className="news-ok" role="status"><Check size={16} /> Thanks, you&apos;re on the list.</p>
            ) : (
              <form className="news" onSubmit={onSubscribe}>
                <input type="email" required placeholder="Your email address" aria-label="Email address" />
                <button aria-label="Subscribe"><ArrowRight size={18} /></button>
              </form>
            )}
            <h5 className="f-hours-t">Opening hours</h5>
            <ul className="f-hours">
              {SITE.hours.map((h) => <li key={h.day}><span>{h.day}</span><span>{h.time}</span></li>)}
            </ul>
          </div>
        </div>

        <div className="f-bot">
          <span>© {new Date().getFullYear()} SmileCraft Dental. Portfolio demo: the clinic, people, reviews and contact details are fictional.</span>
          <span className="f-legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}
