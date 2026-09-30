/**
 * Site-wide settings.
 * Every contact detail below is a neutral placeholder for this portfolio demo.
 * Swap them (or set the NEXT_PUBLIC_* env vars) when using the template for a real clinic.
 */
export const SITE = {
  name: "SmileCraft Dental",
  tagline: "Crafting Healthy, Confident Smiles",
  description:
    "A modern dental clinic that blends advanced technology with gentle, patient-first care. Cosmetic dentistry, implants, whitening, orthodontics and same-day emergency visits.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+1 (555) 555-0123",
  emergencyPhone: process.env.NEXT_PUBLIC_EMERGENCY_PHONE ?? "+1 (555) 555-0199",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@example.com",
  address: {
    line1: "123 Main Street, Suite 200",
    line2: "Your City, ST 00000",
  },
  mapsUrl: "https://maps.google.com/?q=123+Main+Street",
  /** Human-readable opening hours (used in the footer, contact block and drawer). */
  hours: [
    { day: "Monday to Friday", time: "8:00 AM to 7:00 PM" },
    { day: "Saturday", time: "9:00 AM to 3:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    instagram: "#",
    facebook: "#",
    x: "#",
    youtube: "#",
  },
} as const;

/**
 * Machine-readable opening hours used by the live "Open now" indicator.
 * Index = JS day (0 = Sunday). Times are 24h decimal hours, null = closed.
 */
export const OPENING_HOURS: ({ open: number; close: number } | null)[] = [
  null,
  { open: 8, close: 19 },
  { open: 8, close: 19 },
  { open: 8, close: 19 },
  { open: 8, close: 19 },
  { open: 8, close: 19 },
  { open: 9, close: 15 },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Dentists", href: "/dentists" },
  { label: "Results", href: "/testimonials" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
] as const;

/** Generic plan types, so the demo doesn't name real insurance companies. */
export const INSURERS = [
  "Most PPO plans", "Employer dental plans", "Dental HMO", "Medicare Advantage",
  "Family plans", "FSA & HSA cards", "Self-pay welcome",
] as const;
