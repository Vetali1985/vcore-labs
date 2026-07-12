"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  delay: number;
  spin: number;
};

type PixelDissolveOverlayProps = {
  active: boolean;
  snapshot: HTMLCanvasElement | null;
  onDone: () => void;
  durationMs?: number;
  className?: string;
};

function buildParticles(
  width: number,
  height: number,
  block: number,
): Particle[] {
  const particles: Particle[] = [];

  for (let y = 0; y < height; y += block) {
    for (let x = 0; x < width; x += block) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.35 + Math.random() * 2.1;
      const fromCenterX = x + block / 2 - width / 2;
      const fromCenterY = y + block / 2 - height / 2;
      const radial = Math.hypot(fromCenterX, fromCenterY) / Math.hypot(width, height);
      particles.push({
        x,
        y,
        w: Math.min(block, width - x),
        h: Math.min(block, height - y),
        vx: Math.cos(angle) * speed * 0.55 + (fromCenterX / width) * 1.1,
        vy: Math.sin(angle) * speed * 0.55 - 0.35 - Math.random() * 0.8,
        delay: radial * 0.42 + Math.random() * 0.18,
        spin: (Math.random() - 0.5) * 0.08,
      });
    }
  }

  return particles;
}

export function captureCoverTopSnapshot(
  image: HTMLImageElement,
  width: number,
  height: number,
): HTMLCanvasElement | null {
  if (!image.complete || image.naturalWidth === 0 || width < 1 || height < 1) {
    return null;
  }

  const snapshot = document.createElement("canvas");
  snapshot.width = width;
  snapshot.height = height;
  const ctx = snapshot.getContext("2d");
  if (!ctx) return null;

  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawW = image.naturalWidth * scale;
  const drawH = image.naturalHeight * scale;
  const dx = (width - drawW) / 2;
  const dy = 0;
  ctx.drawImage(image, dx, dy, drawW, drawH);
  return snapshot;
}

/** Snapshot of the currently rendered <img> box (object-contain / intrinsic layout). */
export function captureImageElementSnapshot(
  image: HTMLImageElement,
): HTMLCanvasElement | null {
  if (!image.complete || image.naturalWidth === 0) {
    return null;
  }

  const rect = image.getBoundingClientRect();
  const width = Math.max(1, Math.round(rect.width || image.clientWidth));
  const height = Math.max(1, Math.round(rect.height || image.clientHeight));

  if (width < 2 || height < 2) {
    return null;
  }

  const snapshot = document.createElement("canvas");
  snapshot.width = width;
  snapshot.height = height;
  const ctx = snapshot.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(image, 0, 0, width, height);
  return snapshot;
}

export function PixelDissolveOverlay({
  active,
  snapshot,
  onDone,
  durationMs = 2400,
  className = "editorial-pixel-canvas",
}: PixelDissolveOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!active || !snapshot) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const width = snapshot.width;
    const height = snapshot.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = false;

    const block = Math.max(10, Math.round(Math.min(width, height) / 36));
    const particles = buildParticles(width, height, block);

    let start = 0;
    let raf = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      ctx.clearRect(0, 0, width, height);
      onDoneRef.current();
    };

    const tick = (now: number) => {
      if (!start) start = now;
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);

      ctx.clearRect(0, 0, width, height);

      for (const particle of particles) {
        const local = Math.min(
          1,
          Math.max(0, (t - particle.delay) / Math.max(0.001, 1 - particle.delay)),
        );

        if (local <= 0) {
          ctx.drawImage(
            snapshot,
            particle.x,
            particle.y,
            particle.w,
            particle.h,
            particle.x,
            particle.y,
            particle.w,
            particle.h,
          );
          continue;
        }

        // smoothstep — мягкий разгон и затухание, без резкого «выстрела»
        const ease = local * local * (3 - 2 * local);
        const driftX = particle.vx * ease * 28;
        const driftY = particle.vy * ease * 28 + ease * ease * 18;
        const opacity = 1 - ease * ease;
        const scale = 1 - ease * 0.35;
        const cx = particle.x + particle.w / 2 + driftX;
        const cy = particle.y + particle.h / 2 + driftY;

        if (opacity <= 0.02) continue;

        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.translate(cx, cy);
        ctx.rotate(particle.spin * ease * 4);
        ctx.scale(scale, scale);
        ctx.drawImage(
          snapshot,
          particle.x,
          particle.y,
          particle.w,
          particle.h,
          -particle.w / 2,
          -particle.h / 2,
          particle.w,
          particle.h,
        );
        ctx.restore();
      }

      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      finished = true;
    };
  }, [active, snapshot, durationMs]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden
    />
  );
}
