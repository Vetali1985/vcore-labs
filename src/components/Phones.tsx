import { useTranslations } from "next-intl";
import type { ProjectMeta } from "@/lib/projects";

/** Real product screens, 720×1440, growing out of the bottom edge of a band. */
export function Phones({
  project,
  priority = false,
}: {
  project: ProjectMeta;
  priority?: boolean;
}) {
  const t = useTranslations(`projects.items.${project.id}`);
  const captions = t.raw("shots") as string[];

  return (
    <div className={`phones phones-${project.shots.length}`}>
      {project.shots.map((shot, index) => (
        // Static export serves ready-made WebP files, so next/image would add nothing.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={shot}
          src={`/projects/${project.id}/${shot}.webp`}
          alt={`${t("name")}: ${captions[index]}`}
          width={720}
          height={1440}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
    </div>
  );
}
