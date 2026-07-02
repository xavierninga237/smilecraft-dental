"use client";

import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/Icons";
import { services } from "@/data/services";

const hasDetail = (slug: string) =>
  ["cosmetic", "implants", "whitening", "orthodontics", "emergency"].includes(slug);

export function MegaMenu() {
  return (
    <div className="has-mega">
      <Link href="/services">
        Services <ChevronDown className="chev" size={15} />
      </Link>
      <div className="mega" role="menu">
        {services.map((s) => (
          <Link
            key={s.slug}
            href={hasDetail(s.slug) ? `/services/${s.slug}` : "/services"}
            role="menuitem"
          >
            <span className="mi"><ServiceIcon name={s.icon} width={20} height={20} /></span>
            <span>
              <span className="mt">{s.title}</span>
              <span className="md">{s.excerpt.split(" ").slice(0, 7).join(" ")}…</span>
            </span>
          </Link>
        ))}
        <div className="mfoot">
          <span>Not sure what you need? Start with a free consultation.</span>
          <Link href="/services">All services <ArrowRight size={14} style={{ verticalAlign: -2 }} /></Link>
        </div>
      </div>
    </div>
  );
}
