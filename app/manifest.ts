import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: "SmileCraft",
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0F172A",
    theme_color: "#0F172A",
    icons: [
      { src: "/favicon/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/favicon/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
