import { getTranslations } from "next-intl/server";
import { absoluteUrl, getSiteUrl } from "@/lib/site";

type Props = {
  locale: string;
};

export async function SeoJsonLd({ locale }: Props) {
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const tAbout = await getTranslations({ locale, namespace: "about" });
  const tContact = await getTranslations({ locale, namespace: "contact" });

  const siteUrl = getSiteUrl();
  const pageUrl = absoluteUrl(locale);
  const email = tContact("email");
  const telegram = tContact("telegram").replace("@", "");

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "VCore_Labs",
        alternateName: "VCORE_LABS",
        url: siteUrl,
        logo: `${siteUrl}/icon.png`,
        image: `${siteUrl}/icon.png`,
        email,
        description: tAbout("text"),
        sameAs: [`https://t.me/${telegram}`],
        knowsAbout: [
          "React",
          "React Native",
          "Expo",
          "Express",
          "Node.js",
          "MongoDB",
          "Supabase",
          "Edge Functions",
          "grammY",
          "Telegram Mini Apps",
          "OpenAI",
          "Stripe",
          "Paddle",
          "RevenueCat",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: pageUrl,
        name: "VCore_Labs",
        description: tMeta("description"),
        publisher: { "@id": `${siteUrl}/#organization` },
        inLanguage: locale,
      },
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#about`,
        url: `${pageUrl}#about`,
        name: tAbout("title"),
        description: tAbout("text"),
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: locale,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
