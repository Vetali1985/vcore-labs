"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { EditorialHeroVisual } from "./EditorialHeroVisual";

export function Hero() {
  const t = useTranslations("hero");
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="hero-atmosphere relative flex min-h-[72svh] items-center justify-center overflow-hidden px-4 pb-14 pt-28 md:min-h-[68svh] md:px-6 md:pb-16 md:pt-32"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="noise pointer-events-none absolute inset-0" aria-hidden />
      <div className="scanlines pointer-events-none absolute inset-0 z-[1]" aria-hidden />

      <div
        className="chrome-sun pointer-events-none absolute left-1/2 top-[18%] h-40 w-40 -translate-x-1/2 rounded-full opacity-90 md:h-52 md:w-52"
        aria-hidden
      />

      <div
        className="hero-horizon pointer-events-none absolute inset-x-[-10%] bottom-[-8%] h-[48%] opacity-70"
        aria-hidden
      />

      <div className="hero-volt-slash" aria-hidden />

      <div className="hero-tidal-blobs" aria-hidden>
        <span />
        <span />
        <span />
      </div>

      <div className="hero-print-marks" aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="hero-blueprint-frame" aria-hidden>
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="hero-noir-bars" aria-hidden>
        <span />
        <span />
      </div>

      <div className="hero-bauhaus-geo" aria-hidden>
        <span className="bauhaus-sq" />
        <span className="bauhaus-ci" />
        <span className="bauhaus-tri" />
      </div>

      <div className="hero-moss-canopy" aria-hidden>
        <span />
        <span />
        <span />
      </div>

      <div className="hero-giant-wash" aria-hidden>
        <span>{t("brand")}</span>
      </div>

      <div className="hero-editorial-rule" aria-hidden />

      <div className="hero-spatial-stage" aria-hidden>
        <span className="spatial-plane spatial-plane-a" />
        <span className="spatial-plane spatial-plane-b" />
        <span className="spatial-plane spatial-plane-c" />
      </div>

      <div
        className="hero-chrome-bento pointer-events-none absolute inset-x-0 top-24 mx-auto hidden h-[min(22rem,42svh)] w-full max-w-5xl md:block"
        aria-hidden
      >
        <div className="absolute inset-0 grid grid-cols-8 grid-rows-3 gap-2 opacity-45 dark:opacity-35">
          <div className="col-span-2 row-span-2 border border-border bg-tile/50" />
          <div className="col-span-3 border border-chrome/40 bg-chrome-soft/40" />
          <div className="col-span-3 border border-border bg-tile/40" />
          <div className="col-span-2 border border-accent/50 bg-accent-soft" />
          <div className="col-span-1 border border-border bg-tile/30" />
          <div className="col-span-2 row-span-2 border border-border bg-tile/45" />
          <div className="col-span-3 border border-border bg-tile-muted/50" />
          <div className="col-span-2 border border-chrome/30 bg-tile/35" />
        </div>
      </div>

      <div className="hero-content relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.p
          className="hero-brand font-display text-[clamp(2.6rem,8vw,5rem)] font-bold uppercase tracking-[0.08em] text-foreground"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          {t("brand")}
        </motion.p>

        <motion.h1
          className="hero-headline mt-6 max-w-2xl font-display text-xl font-semibold uppercase leading-snug tracking-[0.06em] text-foreground sm:text-2xl md:text-3xl"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {t("headline")}
        </motion.h1>

        <motion.p
          className="hero-subline mt-5 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {t("subline")}
        </motion.p>

        <motion.div
          className="hero-actions mt-9 flex flex-wrap items-center justify-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href="#projects"
            className="btn-retro inline-flex cursor-pointer items-center justify-center bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("ctaProjects")}
          </a>
          <a
            href="#contact"
            className="btn-retro inline-flex cursor-pointer items-center justify-center border border-chrome bg-tile px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-foreground transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t("ctaContact")}
          </a>
        </motion.div>
      </div>

      <EditorialHeroVisual />
    </section>
  );
}
