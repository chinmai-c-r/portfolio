"use client";

import { motion } from "framer-motion";

/** Looping mini-scenes, one per process step. `play` pauses them when off-screen. */

const loop = (duration: number, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" as const });

/** 01 · Curious and direct — a short, honest thread. */
export function ChatScene({ play }: { play: boolean }) {
  const msgs = [
    { side: "left", text: "Why does checkout fail on retry?" },
    { side: "right", text: "Reproduced it ✓ — duplicate token" },
    { side: "right", text: "Tradeoff: fix now vs. refactor → fix now" },
    { side: "left", text: "Clear. Ship it 🚀" },
  ] as const;
  const T = 7;
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3 px-2">
      {msgs.map((m, i) => (
        <motion.div
          key={m.text}
          className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
            m.side === "right"
              ? "self-end rounded-br-sm bg-primary text-primary-foreground shadow-[0_0_24px_-6px_hsl(var(--primary))]"
              : "self-start rounded-bl-sm border border-border bg-background/80 text-foreground"
          }`}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={
            play
              ? { opacity: [0, 0, 1, 1, 0], y: [12, 12, 0, 0, -6], scale: [0.9, 0.9, 1, 1, 0.98] }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={
            play
              ? { duration: T, times: [0, (i * 0.17) + 0.02, i * 0.17 + 0.1, 0.9, 1], repeat: Infinity, ease: "easeOut" }
              : { duration: 0.3 }
          }
        >
          {m.text}
        </motion.div>
      ))}
      <motion.div
        className="flex gap-1 self-start rounded-full border border-border bg-background/80 px-3 py-2"
        animate={play ? { opacity: [0, 1, 1, 0] } : { opacity: 0 }}
        transition={{ duration: T, times: [0.7, 0.72, 0.88, 0.9], repeat: Infinity }}
        aria-hidden
      >
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
            animate={play ? { y: [0, -3, 0] } : undefined}
            transition={{ duration: 0.6, delay: d * 0.12, repeat: Infinity }}
          />
        ))}
      </motion.div>
    </div>
  );
}

/** 02 · Ship small — a feature block is sliced and each slice ships to prod. */
export function ShipScene({ play }: { play: boolean }) {
  const SLICES = 5;
  const T = 5;
  return (
    <div className="relative flex h-full w-full items-center">
      {/* conveyor */}
      <div className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-border via-primary/50 to-primary" />
      <motion.div
        className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 [background:repeating-linear-gradient(90deg,hsl(var(--primary))_0_6px,transparent_6px_18px)]"
        animate={play ? { backgroundPositionX: ["0px", "36px"] } : undefined}
        transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
      />
      {/* the big feature being sliced */}
      <div className="relative z-10 ml-2 flex h-28 gap-[3px]">
        {Array.from({ length: SLICES }, (_, i) => (
          <motion.div
            key={i}
            className="w-5 rounded-sm border border-primary/50 bg-primary/20"
            animate={play ? { opacity: [1, 1, 0.15, 0.15, 1] } : { opacity: 1 }}
            transition={{ duration: T, times: [0, i * 0.12 + 0.05, i * 0.12 + 0.1, 0.95, 1], repeat: Infinity }}
          />
        ))}
      </div>
      {/* slices travelling */}
      {Array.from({ length: SLICES }, (_, i) => (
        <motion.div
          key={i}
          className="absolute left-2 top-1/2 z-20 h-10 w-5 -translate-y-1/2 rounded-sm bg-primary shadow-[0_0_18px_hsl(var(--primary)/0.8)]"
          style={{ marginLeft: i * 23 }}
          animate={
            play
              ? { x: [0, 0, 300, 300], opacity: [0, 1, 1, 0], rotate: [0, 0, 8, 8] }
              : { opacity: 0 }
          }
          transition={{ duration: T, times: [0, i * 0.12 + 0.08, i * 0.12 + 0.34, i * 0.12 + 0.38], repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {/* prod */}
      <div className="absolute right-2 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-2">
        <div className="relative flex h-20 w-20 items-center justify-center rounded-xl border-2 border-primary bg-background font-mono text-xs uppercase tracking-widest text-primary shadow-[0_0_30px_-6px_hsl(var(--primary))]">
          prod
          {Array.from({ length: SLICES }, (_, i) => (
            <motion.span
              key={i}
              className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-[11px] font-bold text-white"
              animate={play ? { scale: [0, 0, 1.3, 1, 0], opacity: [0, 0, 1, 1, 0] } : { scale: 0 }}
              transition={{ duration: T, times: [0, i * 0.12 + 0.34, i * 0.12 + 0.37, i * 0.12 + 0.42, i * 0.12 + 0.46], repeat: Infinity }}
            >
              ✓
            </motion.span>
          ))}
        </div>
        <motion.span
          className="font-mono text-[10px] text-muted-foreground"
          animate={play ? { opacity: [0.4, 1, 0.4] } : undefined}
          transition={loop(1.2)}
        >
          v1.0.{SLICES}
        </motion.span>
      </div>
    </div>
  );
}

/** 03 · Think beyond the UI — the layers under a screen pull apart in 3D. */
export function LayersScene({ play }: { play: boolean }) {
  const layers = ["UI", "API", "Auth", "Data"];
  return (
    <div className="flex h-full w-full items-center justify-center [perspective:900px]">
      <div className="relative h-40 w-56 [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-38deg)]">
        {layers.map((label, i) => (
          <motion.div
            key={label}
            className={`absolute inset-0 flex items-end justify-end rounded-xl border p-2 font-mono text-[11px] font-bold uppercase tracking-widest ${
              i === 0
                ? "border-primary bg-primary/30 text-primary shadow-[0_0_40px_-6px_hsl(var(--primary))]"
                : "border-primary/40 bg-background/85 text-primary/80"
            }`}
            animate={play ? { z: [i * -14, i * -58, i * -58, i * -14] } : { z: i * -40 }}
            transition={{ duration: 4.5, times: [0, 0.35, 0.75, 1], repeat: Infinity, ease: "easeInOut" }}
            style={{ zIndex: layers.length - i }}
          >
            {i === 0 ? (
              <div className="absolute inset-3 grid grid-cols-3 gap-1.5 opacity-70">
                <span className="col-span-3 h-2 rounded bg-primary/60" />
                <span className="h-8 rounded bg-primary/40" />
                <span className="h-8 rounded bg-primary/40" />
                <span className="h-8 rounded bg-primary/40" />
              </div>
            ) : null}
            {label}
          </motion.div>
        ))}
        {/* a request falling through every layer */}
        <motion.span
          className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_16px_hsl(var(--primary))]"
          animate={play ? { z: [10, -190], opacity: [0, 1, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeIn", repeatDelay: 0.6 }}
        />
      </div>
    </div>
  );
}

/** 04 · Stable at scale — traffic climbs, latency stays flat, servers scale out. */
export function ScaleScene({ play }: { play: boolean }) {
  const traffic = "M0 120 C 40 118, 60 100, 90 96 S 140 60, 170 58 S 220 26, 260 18";
  const T = 5;
  return (
    <div className="flex h-full w-full flex-col justify-center gap-4 px-2">
      <svg viewBox="0 0 260 130" className="w-full overflow-visible" aria-hidden>
        {[30, 65, 100].map((y) => (
          <line key={y} x1="0" x2="260" y1={y} y2={y} stroke="currentColor" strokeOpacity={0.08} className="text-foreground" />
        ))}
        <motion.path
          d={`${traffic} L 260 130 L 0 130 Z`}
          fill="hsl(var(--primary) / 0.12)"
          animate={play ? { opacity: [0, 1, 1, 0] } : { opacity: 1 }}
          transition={{ duration: T, times: [0, 0.6, 0.9, 1], repeat: Infinity }}
        />
        <motion.path
          d={traffic}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={2.5}
          strokeLinecap="round"
          animate={play ? { pathLength: [0, 1, 1, 1], opacity: [1, 1, 1, 0] } : { pathLength: 1 }}
          transition={{ duration: T, times: [0, 0.6, 0.9, 1], repeat: Infinity, ease: "easeInOut" }}
        />
        <line x1="0" x2="260" y1="108" y2="108" stroke="hsl(var(--foreground))" strokeOpacity={0.6} strokeWidth={1.5} strokeDasharray="4 4" />
        <text x="258" y="102" textAnchor="end" className="fill-foreground font-mono" fontSize={9}>
          p95 latency · flat
        </text>
        <text x="4" y="12" className="fill-primary font-mono" fontSize={9}>
          requests ↑
        </text>
      </svg>
      <div className="flex items-center gap-2">
        {Array.from({ length: 6 }, (_, i) => (
          <motion.div
            key={i}
            className="flex h-10 flex-1 flex-col justify-center gap-1 rounded-md border border-primary/40 bg-background/80 px-1.5"
            animate={play ? { opacity: [i < 1 ? 1 : 0.15, i < 1 ? 1 : 0.15, 1, 1, i < 1 ? 1 : 0.15] } : { opacity: 1 }}
            transition={{ duration: T, times: [0, 0.1 + i * 0.08, 0.14 + i * 0.08, 0.9, 1], repeat: Infinity }}
          >
            <span className="h-1 rounded bg-primary/70" />
            <span className="h-1 w-2/3 rounded bg-primary/40" />
            <motion.span
              className="h-1 w-1 self-end rounded-full bg-emerald-500"
              animate={play ? { opacity: [1, 0.3, 1] } : undefined}
              transition={{ duration: 0.8, delay: i * 0.1, repeat: Infinity }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export const PROCESS_SCENES = [ChatScene, ShipScene, LayersScene, ScaleScene];
