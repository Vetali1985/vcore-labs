import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Orbitron, Exo_2 } from "next/font/google";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import {
  absoluteUrl,
  getSiteUrl,
  languageAlternates,
} from "@/lib/site";
import "../globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const exo = Exo_2({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-exo",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const siteUrl = getSiteUrl();
  const pageUrl = absoluteUrl(locale);
  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: "VCore_Labs",
    authors: [{ name: "VCore_Labs" }],
    creator: "VCore_Labs",
    publisher: "VCore_Labs",
    category: "technology",
    keywords: [
      "VCore_Labs",
      "product engineering",
      "React",
      "React Native",
      "Expo",
      "Express",
      "MongoDB",
      "Supabase",
      "grammY",
      "Telegram Mini App",
      "OpenAI",
      "Stripe",
      "Paddle",
      "RevenueCat",
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: pageUrl,
      languages: languageAlternates(),
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title,
      description,
      siteName: "VCore_Labs",
      locale,
      images: [
        {
          url: "/icon.png",
          width: 512,
          height: 512,
          alt: "VCore_Labs",
        },
      ],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: ["/icon.png"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "32x32" },
        { url: "/favicon-16.png", type: "image/png", sizes: "16x16" },
        { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
        { url: "/icon.png", type: "image/png", sizes: "512x512" },
        { url: "/icon.jpg", type: "image/jpeg", sizes: "1189x1189" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
  };
}

const fontVariables = [orbitron.variable, exo.variable].join(" ");

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning data-accent="sunset">
      <body className={`${fontVariables} min-h-screen antialiased`}>
        <SeoJsonLd locale={locale} />
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>{children}</ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
