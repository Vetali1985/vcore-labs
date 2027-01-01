"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";

/** Both icons are in the HTML; CSS shows the right one, so nothing jumps on load. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("a11y");

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={t("toggleTheme")}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Moon className="icon-moon" size={18} aria-hidden />
      <Sun className="icon-sun" size={18} aria-hidden />
    </button>
  );
}
