"use client";

import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/Icons";
import { services, serviceHref } from "@/data/services";
import { cn } from "@/lib/utils";

export function MegaMenu({ active }: { active?: boolean }) {
  return (
    <div className="has-mega">
      <Link href="/services" className={cn(active && "active")} aria-haspopup="true">
        Services <ChevronDown className="chev" size={15} aria-hidden />
      </Link>
      <div className="mega" role="menu">
        {services.map((s) => (
          <Link key={s.slug} href={serviceHref(s.slug)} role="menuitem">
            <span className="mi"><ServiceIcon name={s.icon} width={20} height={20} /></span>
            <span>
              <span className="mt">{s.title}</span>
              <span className="md">{s.short}</span>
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
