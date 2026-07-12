"use client";

import { useTranslations } from "next-intl";

export function SiteFooter() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-4 py-10 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            VCore_Labs
          </p>
          <p className="text-sm text-muted">{t("tagline")}</p>
        </div>
        <p className="text-sm text-muted">
          © {year} {t("rights")}
        </p>
      </div>
    </footer>
  );
}
