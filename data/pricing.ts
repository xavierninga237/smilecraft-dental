import type { PriceItem } from "@/types";

export const pricing: PriceItem[] = [
  { name: "Consultation", price: "Free", note: "New-patient exam & digital X-rays." },
  { name: "Cleaning", price: "$120", note: "Professional hygiene & polish." },
  { name: "Whitening", price: "$399", note: "In-chair professional whitening.", featured: true },
  { name: "Implants", price: "$2,400+", note: "Per implant, including crown." },
  { name: "Aligners", price: "$3,500+", note: "Full clear-aligner treatment." },
];
