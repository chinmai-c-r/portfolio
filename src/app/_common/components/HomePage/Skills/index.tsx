"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SkillsBrain from "./SkillsBrain";
import { CATEGORIES, SKILLS, type Category } from "./skillsLayout";

const SkillsSection = () => {
  const [focus, setFocus] = useState<Category | null>(null);
  const [pinned, setPinned] = useState<Category | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [thought, setThought] = useState<Category>("frontend");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-20%" });

  const hoveredCat = hovered !== null ? SKILLS[hovered].cat : null;
  const active = focus ?? pinned;
  const current = active ?? hoveredCat ?? thought;
  const currentMeta = CATEGORIES.find((c) => c.id === current)!;

  // When left alone, the brain drifts from lobe to lobe.
  useEffect(() => {
    if (!inView || active || hovered !== null) return;
    const id = setInterval(() => {
      setThought((t) => CATEGORIES[(CATEGORIES.findIndex((c) => c.id === t) + 1) % CATEGORIES.length].id);
    }, 4200);
    return () => clearInterval(id);
  }, [inView, active, hovered]);

  return (
    <section
      ref={sectionRef}
      id="skills-section"
      className="relative isolate overflow-x-clip border-t border-border/30 pb-28 pt-28 md:pt-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(hsl(var(--foreground)/0.1)_1px,transparent_1.4px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_50%,#000_30%,transparent_100%)]" />
        <motion.div
          className="absolute left-1/2 top-[52%] h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"
          animate={{ backgroundColor: `hsl(${currentMeta.hue} 90% 50% / 0.12)` }}
          transition={{ duration: 1.2 }}
        />
      </div>

      <div className="px-4 md:px-6">
        <motion.p
          className="text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Neural map
        </motion.p>
        <motion.h2
          className="mt-3 text-center text-4xl font-bold tracking-tight md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          Inside my <span className="text-primary">head</span>
        </motion.h2>
        <motion.p
          className="mx-auto mt-4 max-w-xl text-center text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
        >
          Every tool I ship with, wired together. Hover a neuron to make it fire—or pick a lobe.
        </motion.p>

        {/* Lobe selectors: hover to preview, click to pin */}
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
                onPointerEnter={(e) => e.pointerType === "mouse" && setFocus(c.id)}
                onClick={() => setPinned((p) => (p === c.id ? null : c.id))}
                aria-pressed={pinned === c.id}
                className="relative rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors"
                style={{ borderColor: `hsl(${c.hue} 80% 60% / 0.45)`, color: on ? "hsl(222 47% 6%)" : `hsl(${c.hue} 80% 72%)` }}
              >
                {on ? (
                  <motion.span
                    layoutId="skills-chip"
                    className="absolute inset-0 rounded-full"
                    style={{ background: `hsl(${c.hue} 85% 62%)`, boxShadow: `0 0 24px hsl(${c.hue} 90% 60% / 0.7)` }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <span className="relative">
                  {c.label} <span className="opacity-60">· {count}</span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Thought readout */}
        <div className="mt-6 flex h-6 items-center justify-center font-mono text-xs uppercase tracking-[0.2em]" aria-live="polite">
          <span className="text-muted-foreground">{hovered !== null ? "Firing" : "Thinking about"}&nbsp;</span>
          <AnimatePresence mode="wait">
            <motion.span
              key={hovered !== null ? SKILLS[hovered].label : current}
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.25 }}
              style={{ color: `hsl(${currentMeta.hue} 85% 70%)` }}
            >
              {hovered !== null ? SKILLS[hovered].label : currentMeta.label}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.div
          className="mt-4"
          initial={{ opacity: 0, scale: 0.85, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <SkillsBrain focus={active} thought={thought} hoveredSkill={hovered} onHoverSkill={setHovered} />
        </motion.div>

        {/* Small screens: neuron labels are hidden, so list the active lobe here. */}
        <div className="mx-auto mt-6 max-w-md sm:hidden">
          <AnimatePresence mode="wait">
            <motion.ul
              key={current}
              className="flex flex-wrap justify-center gap-1.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {SKILLS.filter((s) => s.cat === current).map((s) => (
                <li
                  key={s.label}
                  className="rounded-md border px-2 py-1 font-mono text-[11px]"
                  style={{ borderColor: `hsl(${currentMeta.hue} 80% 60% / 0.35)`, color: `hsl(${currentMeta.hue} 70% 80%)` }}
                >
                  {s.label}
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
