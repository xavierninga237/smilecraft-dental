import type { Dentist } from "@/types";

export const dentists: Dentist[] = [
  {
    slug: "elena-marchetti",
    name: "Dr. Elena Marchetti",
    specialty: "Cosmetic & Restorative",
    years: 18,
    image: "/images/dentists/dr-elena.webp",
    bio: "Elena leads our cosmetic team with a sculptor's eye for natural-looking smiles. She believes the best dentistry is the kind no one notices — only the confidence it brings.",
    education: ["DDS, University of California", "Advanced Aesthetics, NYU College of Dentistry"],
    certifications: ["American Academy of Cosmetic Dentistry", "Invisalign Diamond Provider"],
    specializations: ["Porcelain veneers", "Smile design", "Full-mouth rehabilitation"],
    languages: ["English", "Italian", "Spanish"],
    awards: ["Top Cosmetic Dentist 2023", "Patients' Choice Award"],
  },
  {
    slug: "adrian-cole",
    name: "Dr. Adrian Cole",
    specialty: "Implants & Oral Surgery",
    years: 14,
    image: "/images/dentists/dr-adrian.webp",
    bio: "Adrian combines surgical precision with a calm, reassuring chair-side manner. He plans every implant case digitally for predictable, comfortable results.",
    education: ["DMD, University of Pennsylvania", "Implantology Fellowship, ICOI"],
    certifications: ["Diplomate, American Board of Oral Implantology", "IV Sedation Certified"],
    specializations: ["Single & full-arch implants", "Bone grafting", "Guided surgery"],
    languages: ["English", "French"],
    awards: ["Excellence in Implantology 2022"],
  },
  {
    slug: "marcus-reyes",
    name: "Dr. Marcus Reyes",
    specialty: "General & Family Dentistry",
    years: 22,
    image: "/images/dentists/dr-marcus.webp",
    bio: "With over two decades of family practice, Marcus is the dentist patients trust for life. Gentle, patient, and wonderful with nervous first-timers of every age.",
    education: ["DDS, University of Michigan"],
    certifications: ["Academy of General Dentistry Fellow", "Advanced CPR & Sedation"],
    specializations: ["Preventive care", "Pediatric dentistry", "Root canal therapy"],
    languages: ["English", "Spanish"],
    awards: ["20-Year Service Recognition"],
  },
  {
    slug: "sofia-nguyen",
    name: "Dr. Sofia Nguyen",
    specialty: "Orthodontics & Aligners",
    years: 11,
    image: "/images/dentists/dr-sofia.webp",
    bio: "Sofia is our orthodontic specialist, turning complex cases into clear, confident smiles. She's known for explaining every step so patients always know what's next.",
    education: ["DDS, University of Washington", "MS Orthodontics, Boston University"],
    certifications: ["Board-Certified Orthodontist", "Invisalign Provider"],
    specializations: ["Clear aligners", "Early intervention", "Bite correction"],
    languages: ["English", "Vietnamese"],
    awards: ["Rising Star in Orthodontics 2021"],
  },
];

export function getDentist(slug: string): Dentist | undefined {
  return dentists.find((d) => d.slug === slug);
}
