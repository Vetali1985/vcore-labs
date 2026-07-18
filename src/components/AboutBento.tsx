"use client";

import { useTranslations } from "next-intl";
import { Compass, Crosshair, Settings2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { MotionReveal } from "./MotionReveal";

const itemIds = ["path", "approach", "stack"] as const;

const icons: Record<(typeof itemIds)[number], LucideIcon> = {
  path: Compass,
  approach: Crosshair,
  stack: Settings2,
};

export function AboutBento() {
  const t = useTranslations("about");

  return (
    <section id="about" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <p className="eyebrow-retro text-xs font-semibold uppercase text-accent">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase tracking-[0.06em] text-foreground md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
            {t("text")}
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {itemIds.map((id, index) => {
            const Icon = icons[id];
            return (
              <MotionReveal key={id} className="view-drift" delay={0.06 * index}>
                <article className="tile flex h-full min-h-[14rem] flex-col p-5 md:p-6">
                  <Icon className="h-5 w-5 text-chrome" aria-hidden />
                  <h3 className="mt-6 font-display text-lg font-semibold uppercase tracking-wide text-foreground">
                    {t(`items.${id}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t(`items.${id}.text`)}
                  </p>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
