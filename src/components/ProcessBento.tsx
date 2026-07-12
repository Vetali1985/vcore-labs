"use client";

import { useTranslations } from "next-intl";
import { MotionReveal } from "./MotionReveal";

const stepIds = ["scope", "build", "ship"] as const;

export function ProcessBento() {
  const t = useTranslations("process");

  return (
    <section id="process" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <p className="eyebrow-retro text-xs font-semibold uppercase text-accent">
            {t("eyebrow")}
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase tracking-[0.06em] text-foreground md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {t("text")}
          </p>
        </MotionReveal>

        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {stepIds.map((id, index) => (
            <MotionReveal key={id} className="view-drift" delay={0.06 * index}>
              <li className="tile flex h-full min-h-[14rem] flex-col p-5 md:p-6">
                <span className="font-display text-3xl font-bold text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold uppercase tracking-wide text-foreground">
                  {t(`steps.${id}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t(`steps.${id}.text`)}
                </p>
              </li>
            </MotionReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
