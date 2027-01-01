export type ProjectId = "booking" | "qr" | "snapdone" | "taskhub";

export type ProjectLinkKind = "website" | "appStore" | "telegram";

export type ProjectMeta = {
  id: ProjectId;
  /** Shown as small print on the project page. */
  stack: readonly string[];
  links: readonly { kind: ProjectLinkKind; href: string }[];
  /** File names in /public/projects/<id>/, same order as `shots` captions in messages. */
  shots: readonly string[];
  /** schema.org SoftwareApplication fields. */
  schema: { category: string; os: string };
};

export const projects: readonly ProjectMeta[] = [
  {
    id: "booking",
    stack: ["React", "Node.js", "Express", "grammY", "PostgreSQL", "Paddle"],
    links: [{ kind: "telegram", href: "https://t.me/DemoBotNew_bot" }],
    shots: ["services", "barber", "master"],
    schema: { category: "BusinessApplication", os: "Telegram" },
  },
  {
    id: "qr",
    stack: ["React", "React Native", "Expo", "Express", "MongoDB", "Paddle"],
    links: [
      {
        kind: "appStore",
        href: "https://apps.apple.com/us/app/qr-platform-dynamic-qr-code/id6755633565",
      },
      { kind: "website", href: "https://qrplatform.tech/" },
    ],
    shots: ["code", "analytics"],
    schema: { category: "BusinessApplication", os: "iOS, Web" },
  },
  {
    id: "snapdone",
    stack: ["React Native", "Expo", "Supabase", "OpenAI", "RevenueCat"],
    links: [
      {
        kind: "appStore",
        href: "https://apps.apple.com/us/app/snapdone-ai-resell-listing/id6762214169",
      },
      { kind: "website", href: "https://snapdone-landing.onrender.com/" },
    ],
    shots: ["listing", "copy"],
    schema: { category: "ShoppingApplication", os: "iOS" },
  },
  {
    id: "taskhub",
    stack: ["React", "Node.js", "Express", "grammY", "Supabase", "Paddle"],
    links: [
      { kind: "telegram", href: "https://t.me/bot_TaskHub_bot/directlink" },
    ],
    shots: ["admin", "worker"],
    schema: { category: "BusinessApplication", os: "Telegram" },
  },
];

export const projectIds: readonly ProjectId[] = projects.map((p) => p.id);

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

/** What we build, each row backed by released products. */
export const services = [
  { id: "bots", examples: ["booking", "taskhub"] },
  { id: "mobile", examples: ["qr", "snapdone"] },
  { id: "web", examples: ["qr"] },
  { id: "ai", examples: ["snapdone"] },
] as const satisfies readonly { id: string; examples: readonly ProjectId[] }[];
