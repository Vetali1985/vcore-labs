"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { SkinSwitcher } from "./SkinSwitcher";

const links = [
  { href: "/#projects" as const, key: "projects" as const },
  { href: "/#about" as const, key: "about" as const },
  { href: "/#process" as const, key: "process" as const },
  { href: "/#craft" as const, key: "craft" as const },
  { href: "/#contact" as const, key: "contact" as const },
];

export function SiteNav() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 overflow-visible px-4 pt-4 md:px-6">
      <nav
        className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 overflow-visible px-4 py-3"
        aria-label="Primary"
      >
        <div
          className="pointer-events-none absolute inset-0 -z-10 border border-border backdrop-blur-xl"
          style={{
            background: "var(--nav-bg)",
            clipPath:
              "polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))",
          }}
          aria-hidden
        />
        <Link
          href="/"
          className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground transition-colors duration-200 hover:text-accent md:text-base"
        >
          VCore_Labs
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="cursor-pointer px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:bg-tile-muted hover:text-foreground"
            >
              {t(link.key)}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <SkinSwitcher />
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-border bg-tile text-foreground md:hidden"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div className="mx-auto mt-2 max-w-6xl border border-border bg-tile p-3 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block cursor-pointer px-3 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-tile-muted"
              onClick={() => setOpen(false)}
            >
              {t(link.key)}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
