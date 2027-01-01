import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { ProjectMeta } from "@/lib/projects";
import { Phones } from "./Phones";

export function ProjectBand({
  project,
  priority,
}: {
  project: ProjectMeta;
  priority?: boolean;
}) {
  const t = useTranslations("projects");
  const item = useTranslations(`projects.items.${project.id}`);
  const detail = useTranslations("detail.linkLabels");
  const main = project.links[0];

  return (
    <section className={`band band-${project.id}`}>
      <div className="wrap band-grid">
        <div className="band-text">
          <h2>{item("situation")}</h2>
          <p className="band-answer">{item("answer")}</p>
          <p className="band-kind">
            <strong>{item("name")}</strong>. {item("kind")}.
          </p>
          <p className="band-links">
            <Link className="band-button" href={`/projects/${project.id}`}>
              {t("more", { name: item("name") })}
            </Link>
            <a href={main.href}>{detail(main.kind)}</a>
          </p>
        </div>
        <Phones project={project} priority={priority} />
      </div>
    </section>
  );
}
