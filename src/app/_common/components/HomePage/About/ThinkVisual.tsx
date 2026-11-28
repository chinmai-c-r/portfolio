"use client";

import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { principles } from "./principles";

const PATH_D =
  "M 172 40 C 172 88, 22 118, 22 148 S 275 218, 275 248 S 22 318, 22 348 S 172 388, 172 420";

const NODE_POINTS = [
  { x: 172, y: 40 },
  { x: 22, y: 148 },
  { x: 275, y: 248 },
  { x: 172, y: 420 },
];

type ThinkVisualProps = {
  activeIndex: number;
};

export default function ThinkVisual({ activeIndex }: ThinkVisualProps) {
  const active = principles[activeIndex] ?? principles[0];
  const pathRef = useRef<SVGPathElement>(null);
  const [fractions, setFractions] = useState<number[]>(() =>
    NODE_POINTS.map((_, i) => i / (NODE_POINTS.length - 1)),
  );
  const progress = useMotionValue(0);

  /** Measure where each node really sits along the path so line, walker and node stay in lockstep. */
  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const total = path.getTotalLength();
    let from = 0;
    const next = NODE_POINTS.map((n) => {
      let best = from;
      let bestD = Infinity;
      for (let l = from; l <= total; l += total / 600) {
        const p = path.getPointAtLength(l);
        const d = (p.x - n.x) ** 2 + (p.y - n.y) ** 2;
        if (d < bestD) {
          bestD = d;
          best = l;
        }
      }
      from = best;
      return best / total;
    });
    setFractions(next);
    progress.set(next[0]);
  }, [progress]);

  useEffect(() => {
    const controls = animate(progress, fractions[activeIndex] ?? 0, {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [activeIndex, fractions, progress]);

  const walkerX = useTransform(progress, (v) => {
    const path = pathRef.current;
    return path ? path.getPointAtLength(v * path.getTotalLength()).x : NODE_POINTS[0].x;
  });
  const walkerY = useTransform(progress, (v) => {
    const path = pathRef.current;
    return path ? path.getPointAtLength(v * path.getTotalLength()).y : NODE_POINTS[0].y;
  });

  return (
    <div className="flex h-full w-full max-w-[312px] flex-col items-center justify-center gap-8 lg:mx-auto lg:items-stretch lg:pr-0">
      <svg
        viewBox="0 0 344 448"
        className="h-[min(64vh,460px)] w-full min-w-[280px] max-w-[312px] shrink-0 overflow-visible"
        aria-hidden
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          ref={pathRef}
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
          style={{ pathLength: progress }}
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

        <motion.g style={{ x: walkerX, y: walkerY }}>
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