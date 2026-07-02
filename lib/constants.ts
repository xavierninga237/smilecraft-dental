export const SITE = {
  name: "SmileCraft Dental",
  tagline: "Crafting Healthy, Confident Smiles",
  description:
    "A premium dental clinic blending advanced technology with compassionate care — cosmetic dentistry, implants, whitening, orthodontics and emergency care.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://smilecraftdental.com",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "(800) 555-0199",
  emergencyPhone: process.env.NEXT_PUBLIC_EMERGENCY_PHONE ?? "(800) 555-0911",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@smilecraftdental.com",
  address: {
    line1: "120 Wellesley Avenue, Suite 300",
    line2: "Downtown · CA 90210",
  },
  hours: [
    { day: "Monday – Friday", time: "8:00 AM – 7:00 PM" },
    { day: "Saturday", time: "9:00 AM – 3:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    x: "https://x.com",
    youtube: "https://youtube.com",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Dentists", href: "/dentists" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
] as const;

export const INSURERS = [
  "Delta Dental", "Cigna", "MetLife", "Aetna", "Guardian", "UnitedHealthcare", "Humana",
] as const;
