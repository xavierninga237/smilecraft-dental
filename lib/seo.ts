import type { Metadata } from "next";
import { SITE } from "./constants";

/** Build per-page metadata with sensible SmileCraft defaults. */
export function buildMetadata(
  title: string,
  description: string = SITE.description,
  path: string = "/"
): Metadata {
  const fullTitle = title === SITE.name ? title : `${title} · ${SITE.name}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: `${SITE.url}${path}`,
      siteName: SITE.name,
      type: "website",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
