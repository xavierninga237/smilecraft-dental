import type { Metadata } from "next";
import { ServiceDetail } from "@/components/home/ServiceDetail";
import { getService } from "@/data/services";
import { buildMetadata } from "@/lib/seo";

const slug = "orthodontics";
const s = getService(slug);

export const metadata: Metadata = buildMetadata(
  s ? s.title : "Service",
  s ? s.excerpt : undefined,
  `/services/${slug}`
);

export default function Page() {
  return <ServiceDetail slug={slug} />;
}
