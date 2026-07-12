"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_SKIN,
  SKINS,
  SKIN_STORAGE_KEY,
  isSkinId,
  type SkinId,
} from "@/lib/skins";

type SkinContextValue = {
  skin: SkinId;
  setSkin: (next: SkinId) => void;
  mounted: boolean;
};

const SkinContext = createContext<SkinContextValue | null>(null);

function applySkinAttribute(skin: SkinId) {
  document.documentElement.setAttribute("data-skin", skin);
}

function persistSkin(skin: SkinId) {
  try {
    localStorage.setItem(SKIN_STORAGE_KEY, skin);
  } catch {
    /* ignore quota / private mode */
  }
}

export function SkinProvider({ children }: { children: ReactNode }) {
  const [skin, setSkinState] = useState<SkinId>(DEFAULT_SKIN);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(SKIN_STORAGE_KEY);
    const initial = isSkinId(stored) ? stored : DEFAULT_SKIN;
    setSkinState(initial);
    applySkinAttribute(initial);
    setMounted(true);
  }, []);

  const setSkin = useCallback((next: SkinId) => {
    const run = () => {
      applySkinAttribute(next);
      setSkinState(next);
      persistSkin(next);
    };

    const doc = document as Document & {
      startViewTransition?: (update: () => void) => void;
    };

    if (
      typeof doc.startViewTransition === "function" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      doc.startViewTransition(run);
      return;
    }

    run();
  }, []);

  const value = useMemo(
    () => ({ skin, setSkin, mounted }),
    [skin, setSkin, mounted],
  );

  return <SkinContext.Provider value={value}>{children}</SkinContext.Provider>;
}

export function useSkin() {
  const ctx = useContext(SkinContext);
  if (!ctx) {
    throw new Error("useSkin must be used within SkinProvider");
  }
  return ctx;
}

/** Inline bootstrap — prevents FOUC before React hydrates. */
export const skinBootstrapScript = `(function(){try{var k=${JSON.stringify(SKIN_STORAGE_KEY)};var s=localStorage.getItem(k);var a=${JSON.stringify([...SKINS])};if(a.indexOf(s)===-1)s=${JSON.stringify(DEFAULT_SKIN)};document.documentElement.setAttribute("data-skin",s);}catch(e){document.documentElement.setAttribute("data-skin",${JSON.stringify(DEFAULT_SKIN)});}})();`;
