"use client";

import { motion } from "framer-motion";
import { principles } from "./principles";

const PATH_D =
  "M 72 40 C 72 88, 44 118, 44 148 S 100 218, 100 248 S 44 318, 44 348 S 72 388, 72 420";

const NODE_POINTS = [
  { x: 72, y: 40 },
  { x: 44, y: 148 },
  { x: 100, y: 248 },
  { x: 72, y: 420 },
];

type ThinkVisualProps = {
  activeIndex: number;
};

export default function ThinkVisual({ activeIndex }: ThinkVisualProps) {
  const active = principles[activeIndex] ?? principles[0];
  const walker = NODE_POINTS[activeIndex] ?? NODE_POINTS[0];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-8 lg:items-end lg:pr-6">
      <svg
        viewBox="0 0 144 448"
        className="h-[min(64vh,460px)] w-auto max-w-[112px] shrink-0 overflow-visible"
        aria-hidden
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d={PATH_D}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.14}
          strokeWidth={3}
          strokeDasharray="2 12"
          strokeLinecap="round"
          className="text-foreground"
        />
        <motion.path
          d={PATH_D}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={4}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: (activeIndex + 1) / principles.length }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />

        {principles.map((step, i) => {
          const on = i === activeIndex;
          const { x, y } = NODE_POINTS[i];
          return (
            <g key={step.id} transform={`translate(${x} ${y})`}>
              <motion.circle
                r={on ? 20 : 14}
                className={on ? "fill-foreground stroke-primary" : "fill-background stroke-border"}
                strokeWidth={on ? 2.5 : 1.5}
                animate={{ scale: on ? 1 : 0.9 }}
                transition={{ duration: 0.35 }}
              />
              <text
                textAnchor="middle"
                dominantBaseline="central"
                className={`font-mono text-[10px] font-medium ${on ? "fill-primary-foreground" : "fill-muted-foreground"}`}
              >
                {step.id}
              </text>
            </g>
          );
        })}

        <motion.g
          initial={false}
          animate={{ x: walker.x, y: walker.y }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <circle r={5} className="fill-primary" />
          <circle r={12} className="fill-primary/25 animate-ping" />
        </motion.g>
      </svg>

      <div className="flex flex-col items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground lg:items-end">
        <span className="rounded-full bg-foreground px-2.5 py-1 text-[10px] text-background">Habit</span>
        <motion.span
          key={active.proof}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-[12rem] text-center text-[11px] normal-case leading-snug tracking-normal text-foreground lg:text-right"
        >
          {active.proof}
        </motion.span>
      </div>
    </div>
  );
}