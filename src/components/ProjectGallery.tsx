"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  PixelDissolveOverlay,
  captureImageElementSnapshot,
} from "./PixelDissolveOverlay";

const DISSOLVE_MS = 2200;

type ProjectLightboxProps = {
  screens: readonly string[];
  title: string;
  active: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function ProjectLightbox({
  screens,
  title,
  active,
  onClose,
  onChange,
}: ProjectLightboxProps) {
  const detail = useTranslations("projects.detail");
  const reduce = useReducedMotion();
  const imgRef = useRef<HTMLImageElement>(null);
  const dissolveGenRef = useRef(0);
  const [snapshot, setSnapshot] = useState<HTMLCanvasElement | null>(null);
  const [dissolving, setDissolving] = useState(false);
  const [dissolveGen, setDissolveGen] = useState(0);
  const [stageSize, setStageSize] = useState<{ w: number; h: number } | null>(
    null,
  );
  const [imgVisible, setImgVisible] = useState(true);

  const measureImage = useCallback(() => {
    const img = imgRef.current;
    if (!img) return;
    const rect = img.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width || img.clientWidth));
    const h = Math.max(1, Math.round(rect.height || img.clientHeight));
    if (w > 1 && h > 1) {
      setStageSize({ w, h });
    }
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (active === null || nextIndex === active) return;

      const img = imgRef.current;

      if (!reduce && img?.complete && img.naturalWidth > 0) {
        const nextSnapshot = captureImageElementSnapshot(img);
        if (nextSnapshot) {
          dissolveGenRef.current += 1;
          setDissolveGen(dissolveGenRef.current);
          setStageSize({
            w: nextSnapshot.width,
            h: nextSnapshot.height,
          });
          setSnapshot(nextSnapshot);
          setDissolving(true);
          setImgVisible(false);
        }
      }

      onChange(nextIndex);
    },
    [active, onChange, reduce],
  );

  useEffect(() => {
    if (active === null) {
      dissolveGenRef.current = 0;
      setDissolving(false);
      setSnapshot(null);
      setStageSize(null);
      setImgVisible(true);
      return;
    }

    const current = active;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
      if (event.key === "ArrowRight") {
        goTo((current + 1) % screens.length);
      }
      if (event.key === "ArrowLeft") {
        goTo((current - 1 + screens.length) % screens.length);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [active, goTo, onClose, screens.length]);

  const handleDissolveDone = useCallback((gen: number) => {
    if (gen !== dissolveGenRef.current) return;
    setDissolving(false);
    setSnapshot(null);
    setImgVisible(true);
  }, []);

  const handleImageLoad = useCallback(() => {
    measureImage();
    // Новый кадр проявляется под dissolve-слоем
    requestAnimationFrame(() => setImgVisible(true));
  }, [measureImage]);

  return (
    <AnimatePresence>
      {active !== null ? (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={detail("galleryTitle")}
          onClick={onClose}
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.33, 0, 0.2, 1] }}
        >
          <motion.div
            className="absolute inset-0 bg-[rgba(7,16,24,0.82)] backdrop-blur-md"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            aria-hidden
          />

          <motion.div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 55% 45% at 50% 45%, var(--accent-soft), transparent 70%)",
            }}
            initial={reduce ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.4, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.45, ease: [0.33, 0, 0.2, 1] }}
            aria-hidden
          />

          <motion.button
            type="button"
            className="absolute right-3 top-3 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-border bg-tile text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-colors duration-200 hover:border-accent hover:text-accent md:right-4 md:top-4"
            aria-label={detail("closeImage")}
            onClick={onClose}
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ delay: 0.08, duration: 0.3 }}
          >
            <X className="h-5 w-5" aria-hidden />
          </motion.button>

          {screens.length > 1 ? (
            <>
              {/* Mobile: нижняя панель */}
              <div className="absolute inset-x-0 bottom-4 z-40 flex items-center justify-center gap-3 px-3 md:hidden">
                <button
                  type="button"
                  className="inline-flex h-12 w-12 cursor-pointer items-center justify-center border border-border bg-tile text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-colors duration-200 hover:border-accent hover:text-accent"
                  aria-label={detail("prevImage")}
                  onClick={(event) => {
                    event.stopPropagation();
                    goTo((active - 1 + screens.length) % screens.length);
                  }}
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden />
                </button>
                <p className="min-w-[4.5rem] border border-border bg-tile px-3 py-2 text-center font-display text-xs font-semibold uppercase tracking-[0.2em] text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.35)]">
                  {active + 1} / {screens.length}
                </p>
                <button
                  type="button"
                  className="inline-flex h-12 w-12 cursor-pointer items-center justify-center border border-border bg-tile text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-colors duration-200 hover:border-accent hover:text-accent"
                  aria-label={detail("nextImage")}
                  onClick={(event) => {
                    event.stopPropagation();
                    goTo((active + 1) % screens.length);
                  }}
                >
                  <ChevronRight className="h-5 w-5" aria-hidden />
                </button>
              </div>

              {/* Desktop: стрелки по бокам по центру */}
              <button
                type="button"
                className="absolute left-4 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-border bg-tile text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-colors duration-200 hover:border-accent hover:text-accent md:inline-flex lg:left-6"
                aria-label={detail("prevImage")}
                onClick={(event) => {
                  event.stopPropagation();
                  goTo((active - 1 + screens.length) % screens.length);
                }}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                className="absolute right-4 top-1/2 z-40 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-border bg-tile text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.4)] transition-colors duration-200 hover:border-accent hover:text-accent md:inline-flex lg:right-6"
                aria-label={detail("nextImage")}
                onClick={(event) => {
                  event.stopPropagation();
                  goTo((active + 1) % screens.length);
                }}
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </>
          ) : null}

          <div
            className="relative z-10"
            onClick={(event) => event.stopPropagation()}
            style={
              stageSize
                ? { width: stageSize.w, height: stageSize.h }
                : undefined
            }
          >
            <div
              className="pointer-events-none absolute -inset-3 border border-chrome/40"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -left-1 -top-1 h-4 w-4 border-l-2 border-t-2 border-accent"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -bottom-1 -right-1 h-4 w-4 border-b-2 border-r-2 border-chrome"
              aria-hidden
            />

            <div className="lightbox-stage relative flex h-full w-full items-center justify-center overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={imgRef}
                src={screens[active]}
                alt={`${title} — ${active + 1}`}
                className="lightbox-image block max-h-[88vh] max-w-[min(96vw,1100px)] object-contain shadow-[var(--shadow-tile)]"
                draggable={false}
                onLoad={handleImageLoad}
                style={{
                  opacity: imgVisible ? 1 : 0,
                  transition: dissolving
                    ? "opacity 1.35s cubic-bezier(0.33, 0, 0.2, 1) 0.25s"
                    : "opacity 0.35s ease",
                }}
              />

              {dissolving && snapshot ? (
                <PixelDissolveOverlay
                  key={dissolveGen}
                  active={dissolving}
                  snapshot={snapshot}
                  durationMs={DISSOLVE_MS}
                  onDone={() => handleDissolveDone(dissolveGen)}
                  className="lightbox-pixel-canvas"
                />
              ) : null}
            </div>
          </div>

          <motion.p
            className="absolute bottom-5 left-1/2 z-40 hidden -translate-x-1/2 border border-border bg-tile px-3 py-2 font-display text-xs font-semibold uppercase tracking-[0.2em] text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.35)] md:block"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 8 }}
            transition={{ delay: 0.14, duration: 0.3 }}
          >
            {active + 1} / {screens.length}
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

type ProjectGalleryProps = {
  screens: readonly string[];
  title: string;
  onOpen: (index: number) => void;
  layout?: "grid" | "sidecar";
};

export function ProjectGallery({
  screens,
  title,
  onOpen,
  layout = "grid",
}: ProjectGalleryProps) {
  const detail = useTranslations("projects.detail");
  const isSidecar = layout === "sidecar";
  const [featured, ...rest] = screens;

  return (
    <div className={isSidecar ? "tile overflow-hidden p-4 md:p-5" : undefined}>
      <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-chrome">
        {detail("galleryTitle")}
      </h2>

      {isSidecar && featured ? (
        <div className="mt-4 grid gap-3">
          <motion.button
            type="button"
            className="group cursor-pointer overflow-hidden border border-border bg-tile-muted text-left transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={() => onOpen(0)}
            aria-label={`${detail("openImage")} 1`}
            whileTap={{ scale: 0.99 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featured}
              alt={`${title} — 1`}
              width={1920}
              height={1440}
              className="aspect-[4/3] h-auto w-full object-cover object-top md:aspect-[16/11]"
              decoding="async"
            />
          </motion.button>

          {rest.length > 0 ? (
            <div className="grid grid-cols-2 gap-3">
              {rest.map((src, index) => (
                <motion.button
                  key={src}
                  type="button"
                  className="group cursor-pointer overflow-hidden border border-border bg-tile-muted text-left transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  onClick={() => onOpen(index + 1)}
                  aria-label={`${detail("openImage")} ${index + 2}`}
                  whileTap={{ scale: 0.985 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`${title} — ${index + 2}`}
                    width={960}
                    height={720}
                    className="aspect-[4/3] h-auto w-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </motion.button>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {screens.map((src, index) => (
            <motion.button
              key={src}
              type="button"
              className="group cursor-pointer overflow-hidden border border-border bg-tile-muted text-left transition-colors duration-200 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              onClick={() => onOpen(index)}
              aria-label={`${detail("openImage")} ${index + 1}`}
              whileTap={{ scale: 0.985 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`${title} — ${index + 1}`}
                width={1920}
                height={1440}
                className="h-full w-full object-cover object-top"
                loading="lazy"
                decoding="async"
              />
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
