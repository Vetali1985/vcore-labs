import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BriefForm } from "@/components/BriefForm";
import { ContactSection } from "@/components/ContactSection";
import { PhoneRing } from "@/components/PhoneRing";
import { ProjectBand } from "@/components/ProjectBand";
import { HomeJsonLd } from "@/components/SeoJsonLd";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/metadata";
import { projects, services } from "@/lib/projects";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({
    locale,
    title: t("title"),
    description: t("description"),
    image: `/og/home-${locale}.jpg`,
    imageAlt: t("title"),
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const steps = ["one", "two", "three"] as const;

  return (
    <>
      <HomeJsonLd locale={locale} />

      <section className="wrap hero">
        <h1>{t("hero.title")}</h1>
        <div className="hero-body">
          <div>
            <p className="lead">{t("hero.text")}</p>
            <BriefForm id="brief" />
          </div>
          <PhoneRing
            items={projects.map(({ id }) => ({
              id,
              name: t(`projects.items.${id}.name`),
              kind: t(`projects.items.${id}.kind`),
            }))}
            labels={{
              prev: t("ring.prev"),
              next: t("ring.next"),
              pause: t("ring.pause"),
              play: t("ring.play"),
            }}
          />
        </div>
      </section>

      <div id="work">
        {projects.map((project) => (
          <ProjectBand key={project.id} project={project} priority={false} />
        ))}
      </div>

      <section id="services" className="wrap section">
        <h2>{t("services.title")}</h2>
        <dl className="rows">
          {services.map((service) => (
            <div key={service.id} className="row">
              <dt>{t(`services.rows.${service.id}.title`)}</dt>
              <dd>
                <p>{t(`services.rows.${service.id}.text`)}</p>
                <p className="row-examples">
                  {t("services.examples")}{" "}
                  {service.examples.map((id, i) => (
                    <span key={id}>
                      {i > 0 ? ", " : ""}
                      <Link href={`/projects/${id}`}>
                        {t(`projects.items.${id}.name`)}
                      </Link>
                    </span>
                  ))}
                </p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="process" className="wrap section split">
        <div>
          <h2>{t("process.title")}</h2>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step}>
                <h3>{t(`process.steps.${step}.title`)}</h3>
                <p>{t(`process.steps.${step}.text`)}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2>{t("about.title")}</h2>
          <p className="about-text">{t("about.text")}</p>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
