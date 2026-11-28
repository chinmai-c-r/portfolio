"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  HUB,
  TREE_PATHS,
  backendRows,
  frontendRows,
  platformRow1,
  platformRow2,
} from "./skillsLayout";

function SkillPill({
  label,
  delay,
  pulse,
  className = "",
}: {
  label: string;
  delay: number;
  pulse: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{
        scale: 1.06,
        boxShadow: "0 0 24px hsl(var(--primary) / 0.5)",
      }}
      animate={
        reduced
          ? undefined
          : {
              y: [0, -2 - pulse * 0.5, 0],
            }
      }
      transition={{
        opacity: { duration: 0.35, delay },
        scale: { type: "spring", stiffness: 280, damping: 20, delay },
        y: { repeat: Infinity, duration: 2.6 + pulse * 0.15, ease: "easeInOut", delay: delay + 0.2 },
      }}
    >
      <span
        data-cursor
        className="block w-[7.75rem] max-w-full whitespace-nowrap rounded-md border border-primary/40 bg-slate-950/95 px-2 py-1.5 text-center font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-100/90 shadow-[inset_0_0_16px_hsl(var(--primary)/0.06)] sm:w-[8.25rem] sm:text-[11px]"
      >
        {label}
      </span>
    </motion.div>
  );
}

function DrawPath({ d, delay, active }: { d: string; delay: number; active: boolean }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth={0.22}
      strokeOpacity={0.5}
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={active ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}

export default function SkillsMindMap() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "-12%" });
  const reduced = useReducedMotion();
  let pillIndex = 0;

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-b from-slate-950 via-[#070d1c] to-slate-950 px-4 py-10 shadow-[0_0_80px_-20px_hsl(var(--primary)/0.35)] sm:px-8 sm:py-12"
    >
      <motion.svg
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        {TREE_PATHS.map((d, i) => (
          <DrawPath key={d} d={d} delay={i * 0.06} active={inView} />
        ))}
      </motion.svg>

      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 h-44 w-44 -translate-x-1/2 rounded-full bg-primary/15 blur-[72px]"
        animate={reduced ? undefined : { opacity: [0.35, 0.65, 0.35] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-8 sm:gap-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            opacity: { duration: 0.45 },
            scale: { type: "spring", stiffness: 220, damping: 16 },
          }}
        >
          <span
            className={`block rounded-lg border-2 border-primary/55 bg-slate-950 px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.28em] text-primary shadow-[0_0_24px_hsl(var(--primary)/0.25)] sm:text-sm ${
              reduced ? "" : "animate-[hub-glow_2.8s_ease-in-out_infinite]"
            }`}
          >
            {HUB.label}
          </span>
        </motion.div>

        <div className="grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-6 lg:gap-10">
          {/* Frontend — flush right on each cell toward center gutter */}
          <div className="flex flex-col items-center gap-2.5 md:items-end">
            {frontendRows.map((pair, row) => (
              <div key={row} className="flex w-full max-w-[17.5rem] justify-end gap-2 sm:max-w-[18.5rem] sm:gap-2.5">
                {pair.map((label) => {
                  const delay = 0.08 + pillIndex++ * 0.028;
                  return <SkillPill key={label} label={label} delay={delay} pulse={row % 4} />;
                })}
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2.5 md:items-start">
            {backendRows.map((pair, row) => (
              <div key={row} className="flex w-full max-w-[17.5rem] justify-start gap-2 sm:max-w-[18.5rem] sm:gap-2.5">
                {pair.map((label) => {
                  const delay = 0.08 + pillIndex++ * 0.028;
                  return <SkillPill key={label} label={label} delay={delay} pulse={row % 4} />;
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-full max-w-4xl flex-col items-center gap-2.5 pt-2">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
            {platformRow1.map((label) => {
              const delay = 0.08 + pillIndex++ * 0.028;
              return <SkillPill key={label} label={label} delay={delay} pulse={2} />;
            })}
          </div>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5">
            {platformRow2.map((label) => {
              const delay = 0.08 + pillIndex++ * 0.028;
              return <SkillPill key={label} label={label} delay={delay} pulse={3} />;
            })}
          </div>
        </div>
      </div>

      <p className="relative z-10 mt-8 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200/40 sm:text-xs">
        Hover a node · tools I use in production
      </p>
    </div>
  );
}