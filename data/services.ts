import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "general",
    title: "General Dentistry",
    excerpt: "Comprehensive exams, cleanings, fillings, and preventive care to keep your smile healthy for life.",
    icon: "tooth",
    description:
      "Routine, preventive and restorative care that forms the foundation of a healthy mouth. From your first check-up to ongoing maintenance, we focus on catching issues early and keeping treatment gentle.",
    benefits: ["Early problem detection", "Gentle, thorough cleanings", "Tooth-coloured fillings", "Personalised home-care plans"],
    process: ["Comprehensive exam & digital X-rays", "Professional clean & polish", "Treatment plan if needed", "Preventive maintenance schedule"],
    duration: "45–60 minutes",
    recovery: "None — resume your day immediately",
  },
  {
    slug: "cosmetic",
    title: "Cosmetic Dentistry",
    excerpt: "Veneers, bonding, and smile design that enhance your natural beauty with artistry and balance.",
    icon: "sparkles",
    description:
      "Smile design that respects your natural features. Using porcelain veneers, bonding and contouring, we craft results that look effortless rather than obvious.",
    benefits: ["Natural-looking veneers", "Digital smile preview", "Stain-resistant materials", "Balanced, symmetrical results"],
    process: ["Smile consultation & photos", "Digital design & preview", "Preparation & temporaries", "Final placement & polish"],
    duration: "2–3 visits",
    recovery: "Minimal — slight sensitivity for a few days",
  },
  {
    slug: "implants",
    title: "Dental Implants",
    excerpt: "Permanent, natural-looking tooth replacement using premium titanium implants and guided surgery.",
    icon: "implant",
    description:
      "The gold standard for replacing missing teeth. Guided by 3D imaging, our implants restore full function and a natural appearance that lasts for decades.",
    benefits: ["Looks & functions like a real tooth", "Protects surrounding bone", "Guided, precise placement", "Decades of durability"],
    process: ["3D scan & planning", "Implant placement", "Healing & integration", "Custom crown fitted"],
    duration: "3–6 months (staged)",
    recovery: "A few days of mild discomfort per stage",
  },
  {
    slug: "whitening",
    title: "Teeth Whitening",
    excerpt: "Professional whitening that lifts years of staining in a single visit — safe, fast, and dramatic.",
    icon: "clock",
    description:
      "Professional-grade whitening, supervised for safety and comfort. Lift years of coffee, wine and age-related staining in a single chair-side session.",
    benefits: ["Visible results in one visit", "Enamel-safe formula", "Reduced sensitivity protocol", "Optional take-home top-ups"],
    process: ["Shade assessment", "Gum protection applied", "Whitening gel & light", "Aftercare guidance"],
    duration: "60–75 minutes",
    recovery: "None — avoid staining foods for 24h",
  },
  {
    slug: "orthodontics",
    title: "Orthodontics",
    excerpt: "Clear aligners and modern braces that gently straighten teeth and correct bite, beautifully.",
    icon: "braces",
    description:
      "Straighten teeth and correct your bite with discreet clear aligners or modern braces, planned digitally from day one so you can preview your final smile.",
    benefits: ["Discreet clear aligners", "Digital outcome preview", "Fewer in-chair visits", "Comfortable, gradual movement"],
    process: ["Digital scan & plan", "Aligners or braces fitted", "Regular progress checks", "Retention to hold results"],
    duration: "6–18 months",
    recovery: "Mild pressure after each adjustment",
  },
  {
    slug: "emergency",
    title: "Emergency Care",
    excerpt: "Same-day relief for pain, trauma, and urgent dental needs — because some things can't wait.",
    icon: "emergency",
    description:
      "Sudden pain, a chipped tooth or a knocked-out crown — we keep same-day slots open and an after-hours line so urgent problems get seen fast.",
    benefits: ["Same-day appointments", "After-hours emergency line", "Rapid pain relief", "Gentle with anxious patients"],
    process: ["Call our emergency line", "Rapid triage & relief", "Definitive treatment", "Follow-up plan"],
    duration: "Seen same day",
    recovery: "Depends on treatment provided",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
