import { routing, type AppLocale } from "@/i18n/routing";
import { projectIds } from "@/lib/projects";

export const CONTACT_EMAIL = "vcorelabsstudio@gmail.com";
export const TELEGRAM = "stekmastudio";

/** Update when page content changes: search engines ignore dates that move on every build. */
export const CONTENT_UPDATED = "2027-01-01";

export const DEFAULT_SITE_URL = "https://stekma-studio.onrender.com";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!fromEnv) {
    return DEFAULT_SITE_URL;
  }
  return fromEnv.replace(/\/+$/, "");
}

export function localePath(locale: string, path = ""): string {
  const normalized = path.replace(/^\/+|\/+$/g, "");
  if (!normalized) {
    return `/${locale}/`;
  }
  return `/${locale}/${normalized}/`;
}

export function absoluteUrl(locale: string, path = ""): string {
  return `${getSiteUrl()}${localePath(locale, path)}`;
}

export function languageAlternates(path = ""): Record<string, string> {
  const languages: Record<string, string> = {
    "x-default": absoluteUrl(routing.defaultLocale, path),
  };

  for (const locale of routing.locales) {
    languages[locale] = absoluteUrl(locale, path);
  }

  return languages;
}

export function sitemapEntries(): {
  url: string;
  lastModified: Date;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  alternates: { languages: Record<string, string> };
}[] {
  const now = new Date(CONTENT_UPDATED);
  const entries: {
    url: string;
    lastModified: Date;
    changeFrequency: "weekly" | "monthly";
    priority: number;
    alternates: { languages: Record<string, string> };
  }[] = [];

  for (const locale of routing.locales) {
    entries.push({
      url: absoluteUrl(locale),
      lastModified: now,
      changeFrequency: "weekly",
      priority: locale === routing.defaultLocale ? 1 : 0.9,
      alternates: { languages: languageAlternates() },
    });

    for (const id of projectIds) {
      entries.push({
        url: absoluteUrl(locale, `projects/${id}`),
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: languageAlternates(`projects/${id}`) },
      });
    }
  }

  return entries;
}

export function isAppLocale(value: string): value is AppLocale {
  return (routing.locales as readonly string[]).includes(value);
}
