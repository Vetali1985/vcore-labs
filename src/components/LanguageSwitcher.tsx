"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { startTransition, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

export function LanguageSwitcher() {
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("localeNames");
  const a11y = useTranslations("a11y");
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  function switchLocale(next: AppLocale) {
    setOpen(false);
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-border bg-tile px-3 font-display text-xs font-semibold uppercase tracking-wider text-foreground transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label={a11y("selectLanguage")}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="uppercase tracking-wide">{locale}</span>
        <ChevronDown className="h-3.5 w-3.5 opacity-60" aria-hidden />
      </button>
      {open ? (
        <ul
          role="listbox"
          className="absolute right-0 z-[100] mt-2 min-w-[10.5rem] border border-border bg-tile py-1 shadow-[var(--shadow-tile)]"
        >
          {routing.locales.map((item) => (
            <li key={item} role="option" aria-selected={item === locale}>
              <button
                type="button"
                className={`flex w-full cursor-pointer px-3 py-2 text-left text-sm transition-colors duration-150 hover:bg-tile-muted ${
                  item === locale ? "text-accent" : "text-foreground"
                }`}
                onClick={() => switchLocale(item)}
              >
                {t(item)}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
