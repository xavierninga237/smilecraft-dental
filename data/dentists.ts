import type { Dentist } from "@/types";

// Fictional team for the portfolio demo. Schools and credentials are kept generic on purpose.
export const dentists: Dentist[] = [
  {
    slug: "elena-marchetti",
    name: "Dr. Elena Marchetti",
    specialty: "Cosmetic & Restorative",
    years: 18,
    image: "/images/dentists/dr-elena.webp",
    bio: "Elena leads our cosmetic team with a sculptor's eye for natural-looking smiles. She believes the best dentistry is the kind nobody notices. People only see the confidence it brings.",
    education: ["Doctor of Dental Surgery (DDS)", "Postgraduate certificate in aesthetic dentistry"],
    certifications: ["Cosmetic dentistry accreditation", "Certified clear aligner provider"],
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
    bio: "Adrian combines surgical precision with a calm, reassuring manner. He plans every implant digitally, so results are predictable and recovery is comfortable.",
    education: ["Doctor of Dental Medicine (DMD)", "Fellowship in implant dentistry"],
    certifications: ["Board-certified in oral implantology", "IV sedation certified"],
    specializations: ["Single and full-arch implants", "Bone grafting", "Guided surgery"],
    languages: ["English", "French"],
    awards: ["Excellence in Implantology 2022"],
  },
  {
    slug: "marcus-reyes",
    name: "Dr. Marcus Reyes",
    specialty: "General & Family Dentistry",
    years: 22,
    image: "/images/dentists/dr-marcus.webp",
    bio: "After more than twenty years in family practice, Marcus is the dentist patients stay with for life. He is patient, gentle and wonderful with nervous first-timers of every age.",
    education: ["Doctor of Dental Surgery (DDS)"],
    certifications: ["Fellow in general dentistry", "Advanced life support and sedation"],
    specializations: ["Preventive care", "Children's dentistry", "Root canal therapy"],
    languages: ["English", "Spanish"],
    awards: ["20-Year Service Recognition"],
  },
  {
    slug: "sofia-nguyen",
    name: "Dr. Sofia Nguyen",
    specialty: "Orthodontics & Aligners",
    years: 11,
    image: "/images/dentists/dr-sofia.webp",
    bio: "Sofia is our orthodontic specialist, turning complex cases into straight, confident smiles. Patients love that she explains every step, so they always know what comes next.",
    education: ["Doctor of Dental Surgery (DDS)", "Master's degree in orthodontics"],
    certifications: ["Board-certified orthodontist", "Certified clear aligner provider"],
    specializations: ["Clear aligners", "Early intervention", "Bite correction"],
    languages: ["English", "Vietnamese"],
    awards: ["Rising Star in Orthodontics 2021"],
  },
];

export function getDentist(slug: string): Dentist | undefined {
  return dentists.find((d) => d.slug === slug);
}
