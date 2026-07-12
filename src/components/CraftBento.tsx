"use client";

import { useTranslations } from "next-intl";
import { craftIds, type CraftId } from "@/lib/projects";
import { MotionReveal } from "./MotionReveal";
import { Bot, Cpu, Smartphone, Globe } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<CraftId, LucideIcon> = {
  web: Globe,
  mobile: Smartphone,
  telegram: Bot,
  ai: Cpu,
};

export function CraftBento() {
  const t = useTranslations("craft");

  return (
    <section id="craft" className="px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <p className="eyebrow-retro text-xs font-semibold uppercase text-accent">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase tracking-[0.06em] text-foreground md:text-4xl">
            {t("title")}
          </h2>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {craftIds.map((id, index) => {
            const Icon = icons[id];
            return (
              <MotionReveal key={id} className="view-drift" delay={0.05 * index}>
                <article className="tile flex h-full min-h-[14rem] flex-col p-5 transition-[border-color] duration-200 hover:border-accent">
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
