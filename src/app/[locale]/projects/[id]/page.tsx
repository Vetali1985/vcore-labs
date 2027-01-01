import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactSection } from "@/components/ContactSection";
import { Phones } from "@/components/Phones";
import { ProjectJsonLd } from "@/components/SeoJsonLd";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import { getProject, isProjectId, projectIds } from "@/lib/projects";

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
  const t = await getTranslations({ locale, namespace: `projects.items.${id}` });
  return pageMetadata({
    locale,
    path: `projects/${id}`,
    title: t("metaTitle"),
    description: t("metaDescription"),
    image: `/og/${id}.jpg`,
    imageAlt: t("name"),
  });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  if (!isProjectId(id)) {
    notFound();
  }

  const project = getProject(id);
  const t = await getTranslations();
  const item = await getTranslations(`projects.items.${id}`);
  const features = item.raw("features") as string[];

  return (
    <>
      <ProjectJsonLd locale={locale} id={id} />

      <section className={`band band-${id} band-page`}>
        <div className="wrap band-grid">
          <div className="band-text">
            <p className="band-back">
              <Link href="/#work">← {t("detail.back")}</Link>
            </p>
            <h1>{item("name")}</h1>
            <p className="band-kind">{item("kind")}</p>
            <p className="band-answer">{item("answer")}</p>
            <p className="band-links">
              {project.links.map((link) => (
                <a key={link.href} className="band-button" href={link.href}>
                  {t(`detail.linkLabels.${link.kind}`)}
                </a>
              ))}
            </p>
          </div>
          <Phones project={project} priority />
        </div>
      </section>

      <section className="wrap section split">
        <div>
          <h2>{item("situation")}</h2>
          <p className="about-text">{item("body")}</p>
        </div>
        <div>
          <h2>{t("detail.features")}</h2>
          <ul className="features">
            {features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p className="small">
            {t("detail.stack")}: {project.stack.join(", ")}
          </p>
        </div>
      </section>

      <section className="wrap section">
        <h2>{t("detail.others")}</h2>
        <ul className="others">
          {projectIds
            .filter((other) => other !== id)
            .map((other) => (
              <li key={other}>
                <Link href={`/projects/${other}`}>
                  {t(`projects.items.${other}.name`)}
                </Link>
                <span>{t(`projects.items.${other}.kind`)}</span>
              </li>
            ))}
        </ul>
      </section>

      <ContactSection />
    </>
  );
}
