import type { Metadata } from "next";
import { absoluteUrl, getSiteUrl, languageAlternates } from "@/lib/site";

/** Open Graph wants language_TERRITORY. */
const ogLocales: Record<string, string> = {
  en: "en_US",
  ru: "ru_RU",
  uk: "uk_UA",
  fr: "fr_FR",
  it: "it_IT",
  es: "es_ES",
  de: "de_DE",
};

export function pageMetadata(input: {
  locale: string;
  path?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}): Metadata {
  const { locale, path = "", title, description, image, imageAlt } = input;
  const url = absoluteUrl(locale, path);
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];

  return {
    metadataBase: new URL(getSiteUrl()),
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "Stekma Studio",
      locale: ogLocales[locale] ?? "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
