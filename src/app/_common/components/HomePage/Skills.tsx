"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "../fx/Reveal";

const rows = [
  ["React", "Next.js", "TypeScript", "Redux", "React Query", "React Native", "Tailwind", "Jest", "Vitest", "Playwright"],
  ["Node.js", "NestJS", "Express", "Python FastAPI", "PostgreSQL", "Prisma", "Kafka", "AWS", "Docker", "GCP", "Vercel", "BlazeMeter"],
  ["LLMs", "LangChain", "AI Agents", "Vector Search", "System Design", "Mentoring", "Ownership"],
];

const Row = ({ items, reverse, speed }: { items: string[]; reverse?: boolean; speed: number }) => (
  <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
    <motion.div
      className="flex shrink-0 gap-4 pr-4"
      animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
      transition={{ repeat: Infinity, ease: "linear", duration: speed }}
      style={{ width: "max-content" }}
    >
      {[...items, ...items, ...items, ...items].map((s, i) => (
        <span
          key={i}
          data-cursor
          className="whitespace-nowrap rounded-full border bg-background px-6 py-3 text-lg font-medium transition-all hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_25px_hsl(var(--primary))]"
        >
          {s}
        </span>
      ))}
    </motion.div>
  </div>
);

const SkillsSection = () => (
  <section id="skills-section" className="overflow-hidden bg-secondary/50 py-24">
    <SectionTitle lead="My" accent="Stack" />
    <div className="space-y-5">
      {rows.map((r, i) => (
        <Row key={i} items={r} reverse={i % 2 === 1} speed={60 + i * 10} />
      ))}
    </div>
  </section>
);

export default SkillsSection;
