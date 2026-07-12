"use client";

import { useTranslations } from "next-intl";
import { projects, type ProjectId } from "@/lib/projects";
import { MotionReveal } from "./MotionReveal";
import { ProjectTile } from "./ProjectTile";

export function ProjectsBento() {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="px-4 pb-16 pt-8 md:px-6 md:pb-24 md:pt-10">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <p className="eyebrow-retro text-xs font-semibold uppercase text-accent">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase tracking-[0.06em] text-foreground md:text-4xl">
            {t("title")}
          </h2>
        </MotionReveal>

        <div className="mt-10 grid auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <MotionReveal
              key={project.id}
              className={`view-drift ${project.span}`}
              delay={0.06 * index}
            >
              <ProjectTile
                id={project.id as ProjectId}
                stack={project.stack}
                accent={project.accent}
              />
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
