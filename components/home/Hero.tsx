"use client";

import Image from "next/image";
import { ArrowRight, Phone, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { useScroll } from "@/hooks/useScroll";
import { SITE } from "@/lib/constants";
import { telHref } from "@/lib/utils";

export function Hero() {
  const y = useScroll();
  const parallax = y < 900 ? y * 0.18 : 162;

  return (
    <header className="hero" id="home">
      <div className="hero-bg">
        <Image
          src="/images/hero/hero.webp"
          alt="Smiling patient at SmileCraft Dental"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover", transform: `translateY(${parallax}px) scale(1.04)` }}
        />
      </div>
      <Container>
        <div className="hero-content">
          <span className="eyebrow">Premium Dental Care</span>
          <h1>Your Confident<br />Smile Starts <em>Here.</em></h1>
          <p className="sub">
            Modern dentistry that pairs advanced technology with genuinely gentle
            care, so you can smile with complete confidence.
          </p>
          <div className="hero-cta">
            <Button variant="gold" book>Book Appointment <ArrowRight size={17} /></Button>
            <Button variant="light" href={telHref(SITE.phone)}><Phone size={17} /> Call Now</Button>
          </div>
          <div className="hero-proof">
            <span className="stars" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={15} fill="currentColor" strokeWidth={0} />)}
            </span>
            <span><b>4.9 out of 5</b> from 2,100+ patient reviews</span>
          </div>
        </div>
      </Container>
      <div className="scrollcue" aria-hidden><span className="m" />Scroll</div>
    </header>
  );
}
