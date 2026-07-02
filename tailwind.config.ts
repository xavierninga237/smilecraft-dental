import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#0F172A", 600: "#1e2d4f", 700: "#16223f" },
        gold: { DEFAULT: "#D4AF37", soft: "#E6C868", deep: "#b8932b" },
        brandblue: "#2563EB",
        cloud: "#F8FAFC",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(.16,1,.3,1)",
      },
      maxWidth: { content: "1200px" },
    },
  },
  plugins: [],
};

export default config;
