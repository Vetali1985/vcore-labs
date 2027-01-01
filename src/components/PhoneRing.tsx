"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef } from "react";
import { Link } from "@/i18n/navigation";
import { mountRing } from "@/lib/ring";

export type RingItem = { id: string; name: string; kind: string };

/** Two laps of the four products, so the drum below always matches the phone in front. */
const screens = [
  "booking-services",
  "qr-code",
  "snapdone-listing",
  "taskhub-admin",
  "booking-barber",
  "qr-analytics",
  "snapdone-copy",
  "taskhub-worker",
];
const edges = [0, 1, 2, 3, 4];

export function PhoneRing({
  items,
  labels,
}: {
  items: RingItem[];
  labels: { prev: string; next: string; pause: string; play: string };
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => mountRing(ref.current!), []);

  return (
    <div className="carousel" ref={ref}>
      {/* The same screens are described in the sections below. */}
      <div className="ring-stage" data-ring-stage aria-hidden>
        <div className="ring-floor" />
        <div className="ring-wheel">
          {screens.map((screen, i) => (
            <div
              key={screen}
              className="ring-phone"
              data-ring-phone
              style={{ "--i": i } as React.CSSProperties}
            >
              {edges.map((edge) => (
                <span key={edge} className="ring-edge" style={{ "--e": edge } as React.CSSProperties} />
              ))}
              <span className="ring-back">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/apple-touch-icon.png" alt="" width={56} height={56} draggable={false} />
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="ring-screen"
                src={`/ring/${screen}.webp`}
                alt=""
                width={440}
                height={880}
                decoding="async"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="ring-bar">
        <div className="drum">
          <div className="drum-wheel">
            {items.map((item, i) => (
              <p key={item.id} className="drum-face" data-ring-face style={{ "--i": i } as React.CSSProperties}>
                <Link href={`/projects/${item.id}`}>{item.name}</Link>
                <span>{item.kind}</span>
              </p>
            ))}
          </div>
        </div>
        <div className="ring-buttons">
          <button type="button" data-ring-go="-1" aria-label={labels.prev}>
            <ChevronLeft size={20} aria-hidden />
          </button>
          <button
            type="button"
            className="ring-toggle"
            data-ring-toggle
            data-pause={labels.pause}
            data-play={labels.play}
            aria-label={labels.pause}
          >
            <Pause className="icon-pause" size={18} aria-hidden />
            <Play className="icon-play" size={18} aria-hidden />
          </button>
          <button type="button" data-ring-go="1" aria-label={labels.next}>
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
