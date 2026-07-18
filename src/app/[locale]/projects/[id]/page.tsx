import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { projectIds, isProjectId } from "@/lib/projects";
import { ProjectDetail } from "@/components/ProjectDetail";
import {
  absoluteUrl,
  getSiteUrl,
  languageAlternates,
} from "@/lib/site";

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

export function generateStaticParams() {
  return projectIds.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  if (!isProjectId(id)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "projects.items" });
  const title = `${t(`${id}.name`)} — VCore_Labs`;
  const description = t(`${id}.tagline`);
  const pageUrl = absoluteUrl(locale, `projects/${id}`);
  const coverPath = `/projects/${id}/cover.png`;

  return {
    metadataBase: new URL(getSiteUrl()),
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages: languageAlternates(`projects/${id}`),
    },
    openGraph: {
      type: "article",
      url: pageUrl,
      title,
      description,
      siteName: "VCore_Labs",
      locale,
      images: [
        {
          url: coverPath,
          alt: t(`${id}.name`),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [coverPath],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  if (!isProjectId(id)) {
    notFound();
  }

  return <ProjectDetail id={id} />;
}
