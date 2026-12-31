export const HUB = { label: "My Skills" };

export const frontendRows: readonly (readonly [string, string])[] = [
  ["React", "Next.js"],
  ["TypeScript", "Tailwind"],
  ["React Query", "Redux"],
  ["React Native", "Jest"],
  ["Playwright", "Framer Motion"],
];

export const backendRows: readonly (readonly [string, string])[] = [
  ["NestJS", "Node.js"],
  ["PostgreSQL", "Express"],
  ["Kafka", "Prisma"],
  ["REST APIs", "Redis"],
  ["FastAPI", "BlazeMeter"],
];

export const platformRow1 = [
  "AWS",
  "Docker",
  "GCP",
  "Vercel",
  "LangChain",
  "LLMs",
  "Snowflake",
] as const;

export const platformRow2 = [
  "Vector Search",
  "AI Agents",
  "System Design",
  "Git",
  "Vitest",
  "Fivetran",
  "Apache Spark",
] as const;

/** Decorative trunk + branches (viewBox 0 0 100 100, object-fit stretch) */
export const TREE_PATHS = [
  "M 50 14 L 50 28",
  "M 50 28 C 50 32, 36 34, 28 38",
  "M 50 28 C 50 32, 64 34, 72 38",
  "M 28 38 L 28 58",
  "M 72 38 L 72 58",
  "M 50 28 L 50 72",
  "M 50 72 C 42 76, 22 78, 12 80",
  "M 50 72 C 58 76, 78 78, 88 80",
  "M 12 80 L 88 80",
];
export type Category = "frontend" | "backend" | "platform";

/** Each skill group lives in its own region of the brain. */
export const CATEGORIES: {
  id: Category;
  label: string;
  lobe: string;
  trait: string;
  hue: number;
}[] = [
  { id: "frontend", label: "Frontend", lobe: "Right hemisphere", trait: "creative", hue: 188 },
  { id: "backend", label: "Backend", lobe: "Left hemisphere", trait: "logical", hue: 152 },
  { id: "platform", label: "Platform & AI", lobe: "Occipital lobe", trait: "vision", hue: 272 },
];

export const hueOf = (c: Category) => CATEGORIES.find((x) => x.id === c)?.hue ?? 188;

export const SKILLS: { label: string; cat: Category }[] = [
  ...frontendRows.flat().map((label) => ({ label, cat: "frontend" as const })),
  ...backendRows.flat().map((label) => ({ label, cat: "backend" as const })),
  ...[...platformRow1, ...platformRow2].map((label) => ({ label, cat: "platform" as const })),
];
