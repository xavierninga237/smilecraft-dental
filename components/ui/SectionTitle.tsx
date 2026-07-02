import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  className?: string;
}

export function SectionTitle({ eyebrow, title, lead, center, className }: Props) {
  return (
    <div className={cn(center && "center", className)}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h-sec">{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
