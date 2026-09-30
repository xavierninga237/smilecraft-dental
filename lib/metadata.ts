import type { Metadata } from "next";
import { SITE } from "./constants";

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "dentist", "dental clinic", "cosmetic dentistry", "dental implants",
    "teeth whitening", "orthodontics", "emergency dentist",
  ],
  icons: {
    icon: "/favicon/icon-32.png",
    apple: "/favicon/apple-icon.png",
  },
};
