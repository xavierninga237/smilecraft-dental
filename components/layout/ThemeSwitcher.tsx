"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export function ThemeSwitcher() {
  const { theme, toggle } = useTheme();
  return (
    <button className="tgl" onClick={toggle} aria-label="Toggle dark mode">
      {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
