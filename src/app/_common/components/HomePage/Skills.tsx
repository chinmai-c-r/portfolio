"use client";

import { Reveal, SectionTitle } from "../fx/Reveal";

const categories = [
  {
    title: "Frontend",
    blurb: "Product UI, performance, and test coverage",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Redux",
      "React Query",
      "React Native",
      "Tailwind",
      "Jest",
      "Vitest",
      "Playwright",
    ],
  },
  {
    title: "Backend & data",
    blurb: "Services, persistence, pipelines, and load testing",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "Python FastAPI",
      "PostgreSQL",
      "Prisma",
      "Kafka",
      "Redis",
      "BlazeMeter",
    ],
  },
  {
    title: "Platform",
    blurb: "Cloud, containers, and delivery",
    items: ["AWS", "Docker", "GCP", "Vercel"],
  },
  {
    title: "AI & craft",
    blurb: "Agents, search, and how teams ship",
    items: ["LLMs", "LangChain", "AI Agents", "Vector Search", "System Design", "Mentoring", "Ownership"],
  },
] as const;

const SkillPill = ({ label }: { label: string }) => (
  <span
    data-cursor
    className="rounded-md border border-border/80 bg-muted/40 px-3 py-1.5 text-sm text-foreground/90 transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
  >
    {label}
  </span>
);

const SkillsSection = () => (
  <section id="skills-section" className="px-6 py-24">
    <div className="mx-auto max-w-5xl">
      <SectionTitle lead="My" accent="Stack" />
      <Reveal className="mx-auto -mt-8 mb-12 max-w-2xl text-center text-muted-foreground">
        <p className="text-lg">
          Tools I reach for daily — grouped by how I actually use them on production systems.
        </p>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {categories.map((cat, i) => (
          <Reveal key={cat.title} delay={i * 0.08}>
            <article className="group h-full rounded-2xl border bg-secondary/60 p-6 transition-shadow duration-300 hover:shadow-[0_0_40px_-12px_hsl(var(--primary)/0.35)] md:p-7">
              <div className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-primary ring-4 ring-primary/15" aria-hidden />
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {cat.title}
                </h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{cat.blurb}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <SkillPill key={item} label={item} />
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;