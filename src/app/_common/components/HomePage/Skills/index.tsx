"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SkillsGlobe, { CATEGORIES, SKILLS, type Category } from "./SkillsGlobe";

const SkillsSection = () => {
  const [focus, setFocus] = useState<Category | null>(null);
  const [pinned, setPinned] = useState<Category | null>(null);
  const active = focus ?? pinned;

  return (
    <section id="skills-section" className="relative isolate overflow-x-clip border-t border-border/30 pb-28 pt-28 md:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--foreground)/0.12)_1px,transparent_1.4px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,#000_30%,transparent_100%)]" />
        <div className="absolute left-1/2 top-[45%] h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      </div>

      <div className="px-4 md:px-6">
        <motion.p
          className="text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Stack map
        </motion.p>
        <motion.h2
          className="mt-3 text-center text-4xl font-bold tracking-tight md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          My <span className="text-primary">Skills</span>
        </motion.h2>
        <motion.p
          className="mx-auto mt-4 max-w-xl text-center text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
        >
          A whole world of tools I ship with. Spin it, fling it, or pick a lane.
        </motion.p>

        {/* Category filters: hover to preview, click to pin */}
        <motion.div
          className="mt-8 flex flex-wrap justify-center gap-2"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          onPointerLeave={() => setFocus(null)}
        >
          {CATEGORIES.map((c) => {
            const on = active === c.id;
            const count = SKILLS.filter((s) => s.cat === c.id).length;
            return (
              <button
                key={c.id}
                type="button"
                onPointerEnter={() => setFocus(c.id)}
                onClick={() => setPinned((p) => (p === c.id ? null : c.id))}
                aria-pressed={pinned === c.id}
                className="relative rounded-full border border-primary/40 px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors"
                style={{ filter: `hue-rotate(${c.hue}deg)` }}
              >
                {on ? (
                  <motion.span
                    layoutId="skills-chip"
                    className="absolute inset-0 rounded-full bg-primary shadow-[0_0_24px_hsl(var(--primary)/0.7)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <span className={`relative ${on ? "text-primary-foreground" : "text-primary"}`}>
                  {c.label} <span className="opacity-60">· {count}</span>
                </span>
              </button>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-4"
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 70, damping: 14 }}
        >
          <SkillsGlobe focus={active} />
        </motion.div>
        <p className="-mt-2 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/70">
          Drag to spin · hover a skill to pause
        </p>
      </div>
    </section>
  );
};

export default SkillsSection;
