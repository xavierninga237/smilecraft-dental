import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "general",
    title: "General Dentistry",
    short: "Check-ups, cleanings and fillings",
    excerpt: "Thorough exams, cleanings, fillings and preventive care that keep your smile healthy for life.",
    icon: "tooth",
    description:
      "Routine, preventive and restorative care is the foundation of a healthy mouth. From your first check-up to ongoing maintenance, we focus on catching problems early and keeping every treatment gentle.",
    benefits: ["Early problem detection", "Gentle, thorough cleanings", "Tooth-coloured fillings", "Personalised home-care plans"],
    process: ["Full exam and digital X-rays", "Professional clean and polish", "Treatment plan if anything needs attention", "A preventive schedule that suits you"],
    duration: "45 to 60 minutes",
    recovery: "None, carry on with your day",
  },
  {
    slug: "cosmetic",
    title: "Cosmetic Dentistry",
    short: "Veneers, bonding and smile design",
    excerpt: "Veneers, bonding and smile design that bring out your natural features with balance and care.",
    icon: "sparkles",
    description:
      "Smile design that respects the face you already have. With porcelain veneers, bonding and gentle contouring, we aim for results that look effortless rather than obvious.",
    benefits: ["Natural-looking veneers", "Digital smile preview", "Stain-resistant materials", "Balanced, symmetrical results"],
    process: ["Smile consultation and photos", "Digital design and preview", "Preparation and temporaries", "Final placement and polish"],
    duration: "2 to 3 visits",
    recovery: "Minimal, with slight sensitivity for a few days",
  },
  {
    slug: "implants",
    title: "Dental Implants",
    short: "Permanent tooth replacement",
    excerpt: "Permanent, natural-looking tooth replacement using titanium implants and guided surgery.",
    icon: "implant",
    description:
      "Implants are the most reliable way to replace missing teeth. Every case is planned with 3D imaging, so your new tooth works and looks like the real thing for decades.",
    benefits: ["Looks and feels like a real tooth", "Protects the surrounding bone", "Guided, precise placement", "Built to last for decades"],
    process: ["3D scan and planning", "Implant placement", "Healing and integration", "Custom crown fitted"],
    duration: "3 to 6 months, in stages",
    recovery: "A few days of mild discomfort per stage",
  },
  {
    slug: "whitening",
    title: "Teeth Whitening",
    short: "Brighter teeth in one visit",
    excerpt: "Professional whitening that lifts years of staining in a single, comfortable visit.",
    icon: "clock",
    description:
      "Professional-grade whitening, supervised for safety and comfort. One chair-side session lifts years of coffee, tea and age-related staining.",
    benefits: ["Visible results in one visit", "Enamel-safe formula", "Low-sensitivity protocol", "Optional take-home top-ups"],
    process: ["Shade assessment", "Gum protection applied", "Whitening gel and light", "Aftercare guidance"],
    duration: "60 to 75 minutes",
    recovery: "None, just avoid staining foods for 24 hours",
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    short: "Clear aligners and modern braces",
    excerpt: "Clear aligners and modern braces that gently straighten teeth and correct your bite.",
    icon: "braces",
    description:
      "Straighten your teeth and correct your bite with discreet clear aligners or modern braces. Everything is planned digitally from day one, so you can preview your final smile before you start.",
    benefits: ["Discreet clear aligners", "Digital outcome preview", "Fewer in-chair visits", "Comfortable, gradual movement"],
    process: ["Digital scan and plan", "Aligners or braces fitted", "Regular progress checks", "Retainers to hold the result"],
    duration: "6 to 18 months",
    recovery: "Mild pressure after each adjustment",
  },
  {
    slug: "emergency",
    title: "Emergency Care",
    short: "Same-day help for urgent pain",
    excerpt: "Same-day relief for pain, broken teeth and other urgent problems that can't wait.",
    icon: "emergency",
    description:
      "Sudden pain, a chipped tooth or a lost crown? We keep same-day slots open and run an after-hours line, so urgent problems get seen quickly.",
    benefits: ["Same-day appointments", "After-hours emergency line", "Fast pain relief", "Extra gentle with anxious patients"],
    process: ["Call our emergency line", "Quick assessment and relief", "Definitive treatment", "Follow-up plan"],
    duration: "Seen the same day",
    recovery: "Depends on the treatment needed",
  },
];

export const serviceHref = (slug: string) => `/services/${slug}`;

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
