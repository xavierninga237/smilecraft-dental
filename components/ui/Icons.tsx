import type { ReactElement, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  width: 28,
  height: 28,
};

export function ToothIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5.5C9.5 3 5 3.5 5 8c0 3 1 5 1.5 8 .3 1.8.5 4 2 4s1.3-2.5 2-4.5c.3-.9.7-1 1.5-1s1.2.1 1.5 1c.7 2 .5 4.5 2 4.5s1.7-2.2 2-4c.5-3 1.5-5 1.5-8 0-4.5-4.5-5-7-2.5Z" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2l2.4 5.8L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.6-1.2L12 2Z" />
    </svg>
  );
}

export function ImplantIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 2v20M9 6h6M8 11h8M9 16h6" />
    </svg>
  );
}

export function BracesIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8h16M4 8v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M8 8V6M12 8V5M16 8V6" />
    </svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function EmergencyIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 22s-8-4.5-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-8 11-8 11Z" />
      <path d="M12 7v5M9.5 9.5h5" />
    </svg>
  );
}

const map: Record<string, (p: IconProps) => ReactElement> = {
  tooth: ToothIcon,
  sparkles: SparkleIcon,
  implant: ImplantIcon,
  braces: BracesIcon,
  clock: ClockIcon,
  emergency: EmergencyIcon,
};

export function ServiceIcon({ name, ...props }: { name: string } & IconProps) {
  const Cmp = map[name] ?? ToothIcon;
  return <Cmp {...props} />;
}
