export type ProjectId = "qr" | "taskhub" | "snapdone";

export type ProjectLinkKind = "website" | "appStore" | "googlePlay" | "telegram";

export type ProjectLink = {
  kind: ProjectLinkKind;
  href?: string;
};

export type ProjectMeta = {
  id: ProjectId;
  stack: readonly string[];
  accent: string;
  span: string;
  featured?: boolean;
  links: readonly ProjectLink[];
  cover: string;
  screens: readonly string[];
};

export const projectIds = ["qr", "taskhub", "snapdone"] as const;

export const projects: readonly ProjectMeta[] = [
  {
    id: "qr",
    stack: ["React", "Expo", "Express", "MongoDB", "Stripe", "Paddle"],
    accent: "var(--accent-qr)",
    span: "md:col-span-2 md:grid md:grid-cols-subgrid",
    featured: true,
    links: [
      { kind: "website", href: "https://qrplatform.tech/" },
      {
        kind: "appStore",
        href: "https://apps.apple.com/us/app/qr-platform/id6755633565",
      },
      { kind: "googlePlay" },
    ],
    cover: "/projects/qr/cover.png",
    screens: [
      "/projects/qr/screenqr-1.webp",
      "/projects/qr/screenqr-2.webp",
      "/projects/qr/screenqr-3.webp",
      "/projects/qr/screenqr-4.webp",
    ],
  },
  {
    id: "taskhub",
    stack: ["React", "Express", "grammY", "Supabase", "Telegram Mini Apps"],
    accent: "var(--accent-task)",
    span: "",
    links: [
      { kind: "telegram", href: "https://t.me/bot_TaskHub_bot/directlink" },
    ],
    cover: "/projects/taskhub/cover.png",
    screens: [
      "/projects/taskhub/screenTask-1.webp",
      "/projects/taskhub/screenTask-2.webp",
      "/projects/taskhub/screenTask-3.webp",
      "/projects/taskhub/screenTask-4.webp",
    ],
  },
  {
    id: "snapdone",
    stack: ["Expo", "React Native", "Supabase", "OpenAI", "RevenueCat"],
    accent: "var(--accent-snap)",
    span: "",
    links: [
      {
        kind: "appStore",
        href: "https://apps.apple.com/us/app/snapdone-ai-resell-listing/id6762214169",
      },
      { kind: "googlePlay" },
    ],
    cover: "/projects/snapdone/cover.png",
    screens: [
      "/projects/snapdone/screen-1.webp",
      "/projects/snapdone/screen-2.webp",
      "/projects/snapdone/screen-3.webp",
    ],
  },
] as const;

/** Aggregated production stack across shipped products. */
export const studioStack = [
  "React",
  "React Native",
  "Expo",
  "Express",
  "Node.js",
  "MongoDB",
  "Supabase",
  "Edge Functions",
  "grammY",
  "Telegram Mini Apps",
  "OpenAI",
  "Stripe",
  "Paddle",
  "RevenueCat",
] as const;

export function isProjectId(value: string): value is ProjectId {
  return (projectIds as readonly string[]).includes(value);
}

export function getProject(id: ProjectId): ProjectMeta {
  const project = projects.find((item) => item.id === id);
  if (!project) {
    throw new Error(`Unknown project: ${id}`);
  }
  return project;
}

export const craftIds = ["web", "mobile", "telegram", "ai"] as const;
export type CraftId = (typeof craftIds)[number];
