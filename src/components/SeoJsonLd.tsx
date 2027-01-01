import { getTranslations } from "next-intl/server";
import { getProject, projectIds, services, type ProjectId } from "@/lib/projects";
import { CONTACT_EMAIL, TELEGRAM, absoluteUrl, getSiteUrl } from "@/lib/site";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

async function appNode(locale: string, id: ProjectId) {
  const t = await getTranslations({ locale, namespace: `projects.items.${id}` });
  const project = getProject(id);
  const url = absoluteUrl(locale, `projects/${id}`);
  const store = project.links.find((link) => link.kind === "appStore");

  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#app`,
    name: t("name"),
    description: t("metaDescription"),
    url,
    applicationCategory: project.schema.category,
    operatingSystem: project.schema.os,
    image: `${getSiteUrl()}/og/${id}.jpg`,
    screenshot: project.shots.map(
      (shot) => `${getSiteUrl()}/projects/${id}/${shot}.webp`,
    ),
    sameAs: project.links.map((link) => link.href),
    ...(store ? { installUrl: store.href } : {}),
    publisher: { "@id": `${getSiteUrl()}/#organization` },
  };
}

export async function HomeJsonLd({ locale }: { locale: string }) {
  const t = await getTranslations({ locale });
  const siteUrl = getSiteUrl();

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: "VCore_Labs",
            alternateName: ["VCORE_LABS", "VCore Labs"],
            url: absoluteUrl(locale),
            logo: `${siteUrl}/icon.png`,
            email: CONTACT_EMAIL,
            description: t("about.text"),
            sameAs: [`https://t.me/${TELEGRAM}`],
            makesOffer: services.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: t(`services.rows.${service.id}.title`),
                description: t(`services.rows.${service.id}.text`),
              },
            })),
          },
          {
            "@type": "WebSite",
            "@id": `${siteUrl}/#website`,
            url: absoluteUrl(locale),
            name: "VCore_Labs",
            inLanguage: locale,
            publisher: { "@id": `${siteUrl}/#organization` },
          },
          {
            "@type": "ItemList",
            itemListElement: projectIds.map((id, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: t(`projects.items.${id}.name`),
              url: absoluteUrl(locale, `projects/${id}`),
            })),
          },
        ],
      }}
    />
  );
}

export async function ProjectJsonLd({
  locale,
  id,
}: {
  locale: string;
  id: ProjectId;
}) {
  const t = await getTranslations({ locale });
  const siteUrl = getSiteUrl();

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          await appNode(locale, id),
          {
            "@type": "Organization",
            "@id": `${siteUrl}/#organization`,
            name: "VCore_Labs",
            url: absoluteUrl(locale),
            logo: `${siteUrl}/icon.png`,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "VCore_Labs",
                item: absoluteUrl(locale),
              },
              {
                "@type": "ListItem",
                position: 2,
                name: t(`projects.items.${id}.name`),
                item: absoluteUrl(locale, `projects/${id}`),
              },
            ],
          },
        ],
      }}
    />
  );
}
