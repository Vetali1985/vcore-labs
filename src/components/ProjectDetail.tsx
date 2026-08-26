"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ProjectId, ProjectLinkKind } from "@/lib/projects";
import { getProject } from "@/lib/projects";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { MotionReveal } from "@/components/MotionReveal";
import { ProjectGallery, ProjectLightbox } from "@/components/ProjectGallery";

type ProjectDetailProps = {
  id: ProjectId;
};

export function ProjectDetail({ id }: ProjectDetailProps) {
  const t = useTranslations("projects.items");
  const detail = useTranslations("projects.detail");
  const contact = useTranslations("contact");
  const project = getProject(id);
  const features = t.raw(`${id}.features`) as string[];
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const lead = project.screens[0];
  const restScreens = project.screens.slice(1);
  const projectName = t(`${id}.name`);

  const closeLightbox = useCallback(() => setActiveImage(null), []);
  const changeLightbox = useCallback((index: number) => setActiveImage(index), []);

  function linkLabel(kind: ProjectLinkKind): string {
    return detail(`links.${kind}`);
  }

  return (
    <>
      <SiteNav />
      <main id="main" className="relative min-h-screen px-4 pb-16 pt-28 md:px-6 md:pb-24 md:pt-32">
        <div className="noise pointer-events-none absolute inset-0" aria-hidden />

        <div className="relative z-10 mx-auto max-w-5xl">
          <MotionReveal>
            <Link
              href="/#projects"
              className="inline-flex cursor-pointer items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-chrome transition-colors duration-200 hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {detail("back")}
            </Link>
          </MotionReveal>

          <MotionReveal delay={0.05}>
            <div className="tile mt-8 overflow-hidden">
              {lead ? (
                <div className="relative aspect-[16/9] border-b border-border bg-tile-muted md:aspect-[21/9]">
                  <button
                    type="button"
                    className="group block h-full w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
                    onClick={() => setActiveImage(0)}
                    aria-label={`${detail("openImage")} 1`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={lead}
                      alt={`${projectName} — 1`}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                      decoding="async"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--tile)_75%,transparent)] via-transparent to-transparent"
                      aria-hidden
                    />
                  </button>
                </div>
              ) : null}

              <div className="p-6 md:p-10">
                <div
                  className="mb-5 h-2 w-16"
                  style={{ background: project.accent }}
                  aria-hidden
                />
                <p className="eyebrow-retro text-xs font-semibold uppercase text-accent">
                  {t(`${id}.highlight`)}
                </p>
                <h1 className="mt-3 font-display text-3xl font-bold uppercase tracking-[0.06em] text-foreground md:text-4xl xl:text-5xl">
                  {projectName}
                </h1>
                <p className="mt-4 max-w-2xl text-lg font-medium text-foreground/90">
                  {t(`${id}.tagline`)}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  {t(`${id}.overview`)}
                </p>

                <div className="mt-8">
                  <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-chrome">
                    {detail("linksTitle")}
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {project.links.map((item) =>
                      item.href ? (
                        <a
                          key={item.kind}
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-retro inline-flex cursor-pointer items-center gap-2 bg-accent px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-opacity duration-200 hover:opacity-90"
                        >
                          {linkLabel(item.kind)}
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </a>
                      ) : (
                        <span
                          key={item.kind}
                          className="btn-retro inline-flex items-center gap-2 border border-border bg-tile-muted px-5 py-3 text-sm font-bold uppercase tracking-wider text-muted"
                        >
                          {linkLabel(item.kind)}
                          <span className="text-[0.65rem] tracking-wide">
                            — {detail("comingSoon")}
                          </span>
                        </span>
                      ),
                    )}
                  </div>
                </div>

                {restScreens.length > 0 ? (
                  <div className="mt-10">
                    <ProjectGallery
                      screens={restScreens}
                      title={projectName}
                      onOpen={(index) => setActiveImage(index + 1)}
                      layout="grid"
                    />
                  </div>
                ) : null}

                <div className="mt-10">
                  <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-chrome">
                    {detail("stack")}
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li
                        key={item}
                        className="border border-border bg-tile-muted px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-wider text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10">
                  <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-chrome">
                    {detail("featuresTitle")}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className="flex gap-3 border border-border bg-tile-muted/60 px-4 py-3 text-sm leading-relaxed text-foreground"
                      >
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0"
                          style={{ background: project.accent }}
                          aria-hidden
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10 flex flex-wrap gap-3">
                  <Link
                    href="/#contact"
                    className="btn-retro inline-flex cursor-pointer items-center justify-center border border-chrome bg-tile px-6 py-3 text-sm font-bold uppercase tracking-wider text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    {detail("cta")}
                  </Link>
                  <a
                    href={`mailto:${contact("email")}`}
                    className="btn-retro inline-flex cursor-pointer items-center justify-center border border-border bg-tile-muted px-6 py-3 text-sm font-bold uppercase tracking-wider text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
                  >
                    {contact("email")}
                  </a>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </main>
      <SiteFooter />
      <ProjectLightbox
        screens={project.screens}
        title={projectName}
        active={activeImage}
        onClose={closeLightbox}
        onChange={changeLightbox}
      />
    </>
  );
}
