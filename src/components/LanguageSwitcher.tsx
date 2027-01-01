"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

/** Plain links inside <details>: opens without JavaScript and lets crawlers follow every language. */
export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const names = useTranslations("localeNames");
  const a11y = useTranslations("a11y");
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function close(event: Event) {
      const el = ref.current;
      if (!el?.open) return;
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !el.contains(event.target as Node)) {
        el.open = false;
      }
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details className="lang" ref={ref}>
      <summary aria-label={`${a11y("selectLanguage")}: ${names(locale)}`}>
        {locale.toUpperCase()}
      </summary>
      <ul>
        {routing.locales.map((item) => (
          <li key={item}>
            <Link
              href={pathname}
              locale={item}
              hrefLang={item}
              lang={item}
              aria-current={item === locale ? "true" : undefined}
            >
              {names(item)}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
