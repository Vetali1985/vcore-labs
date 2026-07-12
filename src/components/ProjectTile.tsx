"use client";

import { useTranslations } from "next-intl";
import type { ProjectId } from "@/lib/projects";
import { getProject } from "@/lib/projects";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";

type ProjectTileProps = {
  id: ProjectId;
  stack: readonly string[];
  accent: string;
};

export function ProjectTile({ id, stack, accent }: ProjectTileProps) {
  const t = useTranslations("projects.items");
  const detail = useTranslations("projects.detail");
  const project = getProject(id);
  const cover = project.cover;
  const featured = Boolean(project.featured);

  if (featured) {
    return (
      <Link
        href={`/projects/${id}`}
        className="tile group relative col-span-full grid h-full min-h-[16rem] grid-cols-1 overflow-hidden transition-[border-color] duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:min-h-[22rem] md:grid-cols-subgrid"
        aria-label={`${detail("open")}: ${t(`${id}.name`)}`}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 col-span-full h-px"
          style={{ background: accent }}
          aria-hidden
        />

        <div className="relative min-h-[14rem] overflow-hidden bg-tile-muted md:min-h-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover}
            alt=""
            width={1500}
            height={1200}
            className="h-full w-full object-cover object-center"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>

        <div className="flex flex-col border-t border-border p-5 md:border-l md:border-t-0 md:p-6">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="h-2 w-14" style={{ background: accent }} aria-hidden />
            <span className="inline-flex items-center gap-1 font-display text-[0.65rem] font-semibold uppercase tracking-wider text-chrome opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {detail("open")}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </span>
          </div>

          <h3 className="font-display text-xl font-bold uppercase tracking-[0.06em] text-foreground md:text-2xl">
            {t(`${id}.name`)}
          </h3>
          <p className="mt-2 text-sm font-medium leading-snug text-foreground/90">
            {t(`${id}.tagline`)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {t(`${id}.blurb`)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {t(`${id}.overview`)}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2 md:mt-auto md:pt-4">
            {stack.map((item) => (
              <li
                key={item}
                className="border border-border bg-tile-muted px-2.5 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-wider text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/projects/${id}`}
      className="block h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label={`${detail("open")}: ${t(`${id}.name`)}`}
    >
      <article className="tile group relative flex h-full min-h-[14rem] flex-col overflow-hidden transition-[border-color] duration-200 hover:border-accent">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px"
          style={{ background: accent }}
          aria-hidden
        />

        <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-tile-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover}
            alt=""
            width={1500}
            height={1200}
            className="h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="flex flex-1 flex-col p-5 md:p-6">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="h-2 w-14" style={{ background: accent }} aria-hidden />
            <span className="inline-flex items-center gap-1 font-display text-[0.65rem] font-semibold uppercase tracking-wider text-chrome opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              {detail("open")}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </span>
          </div>

          <h3 className="font-display text-xl font-bold uppercase tracking-[0.06em] text-foreground md:text-2xl">
            {t(`${id}.name`)}
          </h3>
          <p className="mt-2 text-sm font-medium leading-snug text-foreground/90">
            {t(`${id}.tagline`)}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {t(`${id}.blurb`)}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2 md:mt-auto md:pt-4">
            {stack.map((item) => (
              <li
                key={item}
                className="border border-border bg-tile-muted px-2.5 py-1 font-display text-[0.65rem] font-semibold uppercase tracking-wider text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Link>
  );
}
