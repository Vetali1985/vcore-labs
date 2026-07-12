import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import { projectIds, isProjectId } from "@/lib/projects";
import { ProjectDetail } from "@/components/ProjectDetail";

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

  return {
    title: `${t(`${id}.name`)} — VCore_Labs`,
    description: t(`${id}.tagline`),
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
