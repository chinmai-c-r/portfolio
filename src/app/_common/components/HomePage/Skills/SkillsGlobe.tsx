"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { backendRows, frontendRows, platformRow1, platformRow2 } from "./skillsLayout";

export type Category = "frontend" | "backend" | "platform";

export const CATEGORIES: { id: Category; label: string; hue: number }[] = [
  { id: "frontend", label: "Frontend", hue: 0 },
  { id: "backend", label: "Backend", hue: 150 },
  { id: "platform", label: "Platform & AI", hue: 250 },
];

const hueOf = (c: Category) => CATEGORIES.find((x) => x.id === c)?.hue ?? 0;

export const SKILLS: { label: string; cat: Category }[] = [
  ...frontendRows.flat().map((label) => ({ label, cat: "frontend" as const })),
  ...backendRows.flat().map((label) => ({ label, cat: "backend" as const })),
  ...[...platformRow1, ...platformRow2].map((label) => ({ label, cat: "platform" as const })),
];

/** Evenly spread N points over a unit sphere (Fibonacci lattice). */
const fibonacciSphere = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = Math.PI * (3 - Math.sqrt(5)) * i;
    return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
  });

/**
 * Interactive 3D tag globe. Auto-spins, can be flung with drag (with inertia),
 * leans toward the cursor, and pauses while a tag is hovered. Positions are
 * written straight to the DOM each frame, so React never re-renders mid-spin.
 */
export default function SkillsGlobe({ focus }: { focus: Category | null }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const points = useMemo(() => fibonacciSphere(SKILLS.length), []);
  const [hovered, setHovered] = useState<number | null>(null);
  const hoveredRef = useRef<number | null>(null);
  hoveredRef.current = hovered;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ax = -0.25; // tilt (around X)
    let ay = 0; // spin (around Y)
    let vx = 0;
    let vy = reduced ? 0 : 0.0045;
    const AUTO = reduced ? 0 : 0.0045;
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };
    let dragging = false;
    let last = { x: 0, y: 0 };
    let raf = 0;
    let visible = false;
    let rx0 = 200;
    let ry0 = 200;

    const measure = () => {
      const r = wrap.getBoundingClientRect();
      rx0 = r.width * 0.4;
      ry0 = r.height * 0.4;
    };

    const frame = () => {
      raf = 0;
      if (!visible) return;
      if (!dragging) {
        const paused = hoveredRef.current !== null;
        // Ease back toward the gentle auto-spin after a fling.
        vy += ((paused ? 0 : AUTO) - vy) * 0.03;
        vx += (0 - vx) * 0.05;
        ax += vx;
        ax += (-0.25 - ax) * 0.01;
      }
      ay += vy;
      lean.x += (lean.tx - lean.x) * 0.06;
      lean.y += (lean.ty - lean.y) * 0.06;

      const rx = ax + lean.y * 0.35;
      const ry = ay + lean.x * 0.35;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      for (let i = 0; i < points.length; i++) {
        const el = tagRefs.current[i];
        if (!el) continue;
        const p = points[i];
        // rotate Y then X
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2; // 0 back → 1 front
        const scale = 0.5 + depth * 0.6;
        el.style.transform = `translate3d(${(x1 * rx0).toFixed(1)}px, ${(y2 * ry0).toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(Math.round(depth * 100));
        el.style.setProperty("--depth", depth.toFixed(3));
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      last = { x: e.clientX, y: e.clientY };
      wrap.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      lean.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      lean.ty = ((e.clientY - r.top) / r.height - 0.5) * -2;
      if (!dragging) return;
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      last = { x: e.clientX, y: e.clientY };
      vy = dx * 0.006;
      vx = -dy * 0.006;
      ax += vx;
    };
    const onUp = () => {
      dragging = false;
    };
    const onLeave = () => {
      lean.tx = 0;
      lean.ty = 0;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(wrap);
    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerup", onUp);
    wrap.addEventListener("pointercancel", onUp);
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("pointercancel", onUp);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [points]);

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-full max-w-[880px] cursor-grab sm:aspect-[16/10] select-none [touch-action:pan-y] active:cursor-grabbing"
      role="list"
      aria-label="Skills"
    >
      {/* Core glow + wireframe rings */}
      <div aria-hidden className="pointer-events-none absolute inset-[18%] rounded-full bg-primary/15 blur-3xl" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-[9%] rounded-full border border-primary/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        style={{ borderStyle: "dashed" }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-[9%] scale-y-[0.3] rounded-full border border-primary/15" />
      <div aria-hidden className="pointer-events-none absolute inset-[9%] scale-x-[0.3] rounded-full border border-primary/10" />

      <div className="absolute left-1/2 top-1/2">
        {SKILLS.map((s, i) => {
          const dim = focus !== null && focus !== s.cat;
          const lit = focus === s.cat || hovered === i;
          return (
            <span
              key={s.label}
              ref={(el) => {
                tagRefs.current[i] = el;
              }}
              role="listitem"
              data-cursor
              onPointerEnter={() => setHovered(i)}
              onPointerLeave={() => setHovered(null)}
              className="absolute left-0 top-0 block whitespace-nowrap will-change-transform"
              style={{
                // Back-facing tags fade for depth.
                opacity: dim ? "calc(0.08 + var(--depth, 1) * 0.15)" : "calc(0.25 + var(--depth, 1) * 0.75)",
                filter: `hue-rotate(${hueOf(s.cat)}deg)`,
                transition: "opacity 300ms",
              }}
            >
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium transition-all duration-300 sm:text-sm ${
                  lit
                    ? "scale-125 border-primary bg-primary text-primary-foreground shadow-[0_0_28px_hsl(var(--primary)/0.8)]"
                    : "border-primary/40 bg-background/85 text-primary shadow-[0_0_14px_-4px_hsl(var(--primary)/0.6)]"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${lit ? "bg-primary-foreground" : "bg-primary"}`} />
                {s.label}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
