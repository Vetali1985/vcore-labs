"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "@/lib/projects";
import {
  PixelDissolveOverlay,
  captureCoverTopSnapshot,
} from "./PixelDissolveOverlay";

const ROTATE_MS = 8200;
const DISSOLVE_MS = 2400;

export function EditorialHeroVisual() {
  const t = useTranslations("hero");
  const tProjects = useTranslations("projects");
  const tA11y = useTranslations("a11y");
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [snapshot, setSnapshot] = useState<HTMLCanvasElement | null>(null);
  const [dissolving, setDissolving] = useState(false);
  const imgRefs = useRef<Record<string, HTMLImageElement | null>>({});
  const frameRef = useRef<HTMLDivElement>(null);

  const total = projects.length;
  const project = projects[index] ?? projects[0];
  const imageSrc = project.screens[0] ?? project.cover;
  const label = `${String(index + 1).padStart(2, "0")} — ${String(total).padStart(2, "0")}`;

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex === index || dissolving) return;

      if (reduce) {
        setIndex(nextIndex);
        return;
      }

      const current = projects[index];
      const currentImg = current ? imgRefs.current[current.id] : null;
      const frame = frameRef.current;

      if (currentImg && frame) {
        const nextSnapshot = captureCoverTopSnapshot(
          currentImg,
          Math.max(1, Math.floor(frame.clientWidth)),
          Math.max(1, Math.floor(frame.clientHeight)),
        );

        if (nextSnapshot) {
          setSnapshot(nextSnapshot);
          setDissolving(true);
        }
      }

      setIndex(nextIndex);
    },
    [dissolving, index, reduce],
  );

  useEffect(() => {
    if (reduce || paused || dissolving || total < 2) return;

    const id = window.setInterval(() => {
      goTo((index + 1) % total);
    }, ROTATE_MS);

    return () => window.clearInterval(id);
  }, [dissolving, goTo, index, paused, reduce, total]);

  const handleDissolveDone = useCallback(() => {
    setDissolving(false);
    setSnapshot(null);
  }, []);

  const bindImageRef = useCallback(
    (id: string) => (node: HTMLImageElement | null) => {
      imgRefs.current[id] = node;
    },
    [],
  );

  const handleImageLoad = useCallback(
    (id: string) => (event: SyntheticEvent<HTMLImageElement>) => {
      imgRefs.current[id] = event.currentTarget;
    },
    [],
  );

  return (
    <aside
      className="hero-editorial-visual"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div ref={frameRef} className="editorial-visual-frame">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={project.id}
            className="editorial-visual-slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduce ? 0.45 : dissolving ? 1.6 : 0.9,
              delay: reduce || !dissolving ? 0 : 0.35,
              ease: [0.33, 0, 0.2, 1],
            }}
          >
            <Image
              ref={bindImageRef(project.id)}
              src={imageSrc}
              alt={tProjects(`items.${project.id}.name`)}
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 62vw"
              className="editorial-visual-image object-cover object-top"
              onLoad={handleImageLoad(project.id)}
            />
          </motion.div>
        </AnimatePresence>

        {dissolving && snapshot ? (
          <PixelDissolveOverlay
            active={dissolving}
            snapshot={snapshot}
            durationMs={DISSOLVE_MS}
            onDone={handleDissolveDone}
          />
        ) : null}

        <div className="editorial-visual-scrim" aria-hidden />
      </div>

      <div className="editorial-visual-copy">
        <p className="editorial-issue">{t("editorialIssue")}</p>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${project.id}-copy`}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.75, ease: [0.33, 0, 0.2, 1] }}
          >
            <p className="editorial-feature font-display">
              {tProjects(`items.${project.id}.name`)}
            </p>
            <p className="editorial-caption">
              {tProjects(`items.${project.id}.tagline`)}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="editorial-visual-controls">
          <p className="editorial-index" aria-live="polite">
            {label}
          </p>
          <div
            className="editorial-dots"
            role="tablist"
            aria-label={tA11y("editorialProducts")}
          >
            {projects.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={tProjects(`items.${item.id}.name`)}
                className={`editorial-dot${itemIndex === index ? " is-active" : ""}`}
                onClick={() => goTo(itemIndex)}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="editorial-vert" aria-hidden>
        {t("editorialSpine")}
      </p>
    </aside>
  );
}
