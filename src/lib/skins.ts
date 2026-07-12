export const SKINS = [
  "chrome",
  "volt",
  "tidal",
  "print",
  "blueprint",
  "noir",
  "bauhaus",
  "moss",
  "giant",
  "editorial",
  "spatial",
] as const;

export type SkinId = (typeof SKINS)[number];

export const DEFAULT_SKIN: SkinId = "chrome";

export const SKIN_STORAGE_KEY = "vcore-skin";

export const skinMeta: Record<
  SkinId,
  { swatch: readonly [string, string, string] }
> = {
  chrome: { swatch: ["#e7eef6", "#ff5c1a", "#1aa8a8"] },
  volt: { swatch: ["#16181f", "#b8f000", "#e07a3a"] },
  tidal: { swatch: ["#b8d4d1", "#ff4d3d", "#0b1f2a"] },
  print: { swatch: ["#cfd6df", "#e23d28", "#00a3a3"] },
  blueprint: { swatch: ["#0b2744", "#5eb8ff", "#f2f7fc"] },
  noir: { swatch: ["#0a0a0a", "#f5f5f0", "#c41e3a"] },
  bauhaus: { swatch: ["#f4f1e8", "#e10600", "#f5c400"] },
  moss: { swatch: ["#13241c", "#b7e05c", "#7eb8a8"] },
  giant: { swatch: ["#f6f6f4", "#0a0a0a", "#ff2e63"] },
  editorial: { swatch: ["#f7f8fa", "#111111", "#0b5fff"] },
  spatial: { swatch: ["#0a0e17", "#8fd6ff", "#e8eef8"] },
};

export function isSkinId(value: string | null | undefined): value is SkinId {
  return SKINS.includes(value as SkinId);
}
