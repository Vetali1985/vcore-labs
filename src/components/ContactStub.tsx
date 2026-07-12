"use client";

import { useTranslations } from "next-intl";
import { Mail, Send } from "lucide-react";
import { MotionReveal } from "./MotionReveal";

export function ContactStub() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <div className="tile overflow-hidden p-8 md:p-12">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <div>
                <p className="eyebrow-retro text-xs font-semibold uppercase text-accent">
                  {t("eyebrow")}
                </p>
                <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase tracking-[0.06em] text-foreground md:text-4xl">
                  {t("title")}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  {t("text")}
                </p>
                <p className="mt-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-chrome">
                  {t("note")}
                </p>
              </div>

              <div className="grid gap-4">
                <a
                  href={`mailto:${t("email")}`}
                  className="group flex cursor-pointer items-center gap-4 border border-border bg-tile-muted p-5 transition-colors duration-200 hover:border-accent"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-chrome/50 bg-tile text-chrome">
                    <Mail className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
                      {t("emailLabel")}
                    </span>
                    <span className="mt-1 block truncate text-base font-semibold text-foreground group-hover:text-accent">
                      {t("email")}
                    </span>
                    <span className="mt-1 block text-xs text-chrome">
                      {t("emailCta")}
                    </span>
                  </span>
                </a>

                <a
                  href={`https://t.me/${t("telegram").replace("@", "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex cursor-pointer items-center gap-4 border border-border bg-tile-muted p-5 transition-colors duration-200 hover:border-accent"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-chrome/50 bg-tile text-chrome">
                    <Send className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
                      {t("telegramLabel")}
                    </span>
                    <span className="mt-1 block truncate text-base font-semibold text-foreground group-hover:text-accent">
                      {t("telegram")}
                    </span>
                    <span className="mt-1 block text-xs text-chrome">
                      {t("telegramCta")}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
