"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Palette } from "lucide-react";
import { SKINS, skinMeta, type SkinId } from "@/lib/skins";
import { useSkin } from "./SkinProvider";

export function SkinSwitcher() {
  const t = useTranslations("skins");
  const tA11y = useTranslations("a11y");
  const { skin, setSkin, mounted } = useSkin();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const activeLabel = mounted ? t(skin) : t("chrome");

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="inline-flex h-10 cursor-pointer items-center gap-2 border border-border bg-tile px-2.5 text-foreground transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label={tA11y("selectSkin")}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        title={activeLabel}
        onClick={() => setOpen((value) => !value)}
      >
        <Palette className="h-4 w-4 shrink-0" aria-hidden />
        <span className="hidden max-w-[5.5rem] truncate font-display text-[0.65rem] font-semibold uppercase tracking-[0.12em] sm:inline">
          {activeLabel}
        </span>
        <span className="flex items-center gap-0.5" aria-hidden>
          {(mounted ? skinMeta[skin].swatch : skinMeta.chrome.swatch).map(
            (color) => (
              <span
                key={color}
                className="h-2 w-2 border border-border/60"
                style={{ background: color }}
              />
            ),
          )}
        </span>
      </button>

      {open ? (
        <div
          id={listId}
          role="listbox"
          aria-label={tA11y("selectSkin")}
          className="skin-menu fixed left-3 right-3 top-[5.35rem] z-[100] max-h-[min(70vh,32rem)] overflow-y-auto border border-border bg-tile p-2 shadow-[var(--shadow-tile)] sm:absolute sm:left-auto sm:right-0 sm:top-[calc(100%+0.4rem)] sm:w-[min(22rem,calc(100vw-2rem))]"
        >
          <p className="px-2 pb-2 pt-1 font-display text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">
            {t("label")}
          </p>
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {SKINS.map((id) => (
              <SkinOption
                key={id}
                id={id}
                label={t(id)}
                selected={skin === id}
                onSelect={() => {
                  setSkin(id);
                  setOpen(false);
                }}
              />
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function SkinOption({
  id,
  label,
  selected,
  onSelect,
}: {
  id: SkinId;
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  const { swatch } = skinMeta[id];

  return (
    <li role="option" aria-selected={selected}>
      <button
        type="button"
        className={`flex w-full cursor-pointer items-center gap-3 px-2.5 py-2.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          selected
            ? "bg-accent-soft text-foreground"
            : "text-muted hover:bg-tile-muted hover:text-foreground"
        }`}
        onClick={onSelect}
      >
        <span className="flex shrink-0 items-center gap-1" aria-hidden>
          {swatch.map((color) => (
            <span
              key={color}
              className="h-3.5 w-3.5 border border-border"
              style={{ background: color }}
            />
          ))}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
            {label}
          </span>
        </span>
        {selected ? (
          <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
        ) : null}
      </button>
    </li>
  );
}
