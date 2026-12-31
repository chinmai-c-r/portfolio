"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { VIEW_H, VIEW_W, buildBrain, synapsePoint } from "./brainGeometry";
import { CATEGORIES, hueOf, type Category } from "./skillsLayout";

type Impulse = { s: number; from: number; t: number; speed: number; gen: number; hue: number };

type Props = {
  /** Category the visitor is pointing at (dims everything else). */
  focus: Category | null;
  /** Category the brain is idly "thinking about" (biases activity, no dimming). */
  thought: Category;
  onHoverSkill: (i: number | null) => void;
  hoveredSkill: number | null;
};

/**
 * A procedurally drawn brain whose neurons are skills. Impulses travel along
 * synapses on a canvas; neuron glow is written straight to CSS variables each
 * frame so React only re-renders on hover/focus changes.
 */
export default function SkillsBrain({ focus, thought, onHoverSkill, hoveredSkill }: Props) {
  const brain = useMemo(buildBrain, []);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const eegRef = useRef<HTMLCanvasElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const hzRef = useRef<HTMLSpanElement>(null);
  const neuronRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const fireRef = useRef<(i: number) => void>(() => {});
  const live = useRef({ focus, thought });
  live.current = { focus, thought };

  // The layout uses floating-point math; render it client-side only to keep hydration clean.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const eeg = eegRef.current;
    if (!wrap || !canvas || !eeg) return;
    const ctx = canvas.getContext("2d");
    const ectx = eeg.getContext("2d");
    if (!ctx || !ectx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { neurons, synapses, adjacency } = brain;
    const charge = new Float32Array(neurons.length);
    const shown = new Float32Array(neurons.length).fill(-1);
    const impulses: Impulse[] = [];
    const wave = new Float32Array(220);
    let events = 0;
    let burst = 0;
    let scale = 1;
    let dpr = 1;
    let raf = 0;
    let visible = false;
    let last = performance.now();
    let spawnClock = 0;
    let uiClock = 0;
    const cursor = { x: -999, y: -999, on: false };

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      scale = r.width / VIEW_W;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      const er = eeg.getBoundingClientRect();
      eeg.width = Math.round(er.width * dpr);
      eeg.height = Math.round(er.height * dpr);
    };

    const spawn = (s: number, from: number, gen: number) => {
      if (impulses.length > 140) return;
      const n = neurons[from];
      impulses.push({ s, from, t: 0, speed: 340 / synapses[s].len, gen, hue: hueOf(n.cat) });
    };

    /** Fire a neuron: light it and send impulses down some of its synapses. */
    const fire = (i: number, gen: number, cameFrom = -1) => {
      charge[i] = 1;
      events++;
      burst += gen === 0 ? 1 : 0.4;
      if (reduced) {
        if (gen === 0) adjacency[i].forEach((s) => {
          const o = synapses[s].a === i ? synapses[s].b : synapses[s].a;
          charge[o] = Math.max(charge[o], 0.6);
        });
        return;
      }
      const p = gen === 0 ? 1 : gen === 1 ? 0.6 : 0.3;
      for (const s of adjacency[i]) {
        if (s === cameFrom || Math.random() > p) continue;
        spawn(s, i, gen);
      }
    };
    fireRef.current = (i) => fire(i, 0);

    const frame = (now: number) => {
      raf = 0;
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { focus: fc, thought: th } = live.current;
      const mood = fc ?? th;

      // Spontaneous thoughts, biased toward the current lobe.
      spawnClock += dt;
      if (!reduced && spawnClock > 0.32) {
        spawnClock = 0;
        const pool = neurons.map((_, i) => i).filter((i) => Math.random() < 0.25 || neurons[i].cat === mood);
        const i = pool[Math.floor(Math.random() * pool.length)];
        if (i !== undefined) {
          charge[i] = Math.max(charge[i], 0.7);
          events++;
          const s = adjacency[i][Math.floor(Math.random() * adjacency[i].length)];
          if (s !== undefined) spawn(s, i, 1);
        }
      }

      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, 0, 0);
      ctx.clearRect(0, 0, VIEW_W, VIEW_H);

      // Attention glow under the cursor.
      if (cursor.on) {
        const g = ctx.createRadialGradient(cursor.x, cursor.y, 0, cursor.x, cursor.y, 150);
        g.addColorStop(0, "hsla(188, 90%, 70%, 0.10)");
        g.addColorStop(1, "hsla(188, 90%, 70%, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(cursor.x - 150, cursor.y - 150, 300, 300);
      }

      // Synapses.
      ctx.lineCap = "round";
      for (const s of synapses) {
        const a = neurons[s.a];
        const b = neurons[s.b];
        const heat = Math.max(charge[s.a], charge[s.b]);
        const inFocus = fc !== null && (a.cat === fc || b.cat === fc);
        const dim = fc !== null && !inFocus;
        const alpha = (dim ? 0.04 : 0.1) + heat * 0.45 + (inFocus ? 0.12 : 0);
        ctx.strokeStyle = `hsla(${hueOf(a.cat)}, 85%, 68%, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1 + heat * 1.2;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(s.cx, s.cy, b.x, b.y);
        ctx.stroke();
      }

      // Impulses: a bright head with a fading tail.
      ctx.globalCompositeOperation = "lighter";
      for (let k = impulses.length - 1; k >= 0; k--) {
        const im = impulses[k];
        im.t += im.speed * dt;
        const s = synapses[im.s];
        const forward = s.a === im.from;
        const at = (t: number) => synapsePoint(s, neurons, forward ? t : 1 - t);
        if (im.t >= 1) {
          impulses.splice(k, 1);
          const to = forward ? s.b : s.a;
          if (im.gen < 3) fire(to, im.gen + 1, im.s);
          else charge[to] = Math.max(charge[to], 0.6);
          continue;
        }
        for (let j = 0; j < 7; j++) {
          const t0 = Math.max(0, im.t - j * 0.035);
          const t1 = Math.max(0, im.t - (j + 1) * 0.035);
          const p0 = at(t0);
          const p1 = at(t1);
          ctx.strokeStyle = `hsla(${im.hue}, 95%, 72%, ${(0.8 * (1 - j / 7)).toFixed(3)})`;
          ctx.lineWidth = 3 - j * 0.3;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        const h = at(im.t);
        const g = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, 14);
        g.addColorStop(0, `hsla(${im.hue}, 100%, 85%, 0.9)`);
        g.addColorStop(1, `hsla(${im.hue}, 100%, 70%, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(h.x - 14, h.y - 14, 28, 28);
      }
      ctx.globalCompositeOperation = "source-over";

      // Neuron glow → CSS variables (only when it visibly changes).
      for (let i = 0; i < neurons.length; i++) {
        charge[i] *= Math.pow(0.12, dt); // decay
        let c = charge[i];
        if (cursor.on) {
          const d = Math.hypot(neurons[i].x - cursor.x, neurons[i].y - cursor.y);
          if (d < 130) c = Math.max(c, 0.35 * (1 - d / 130));
        }
        if (Math.abs(c - shown[i]) > 0.01) {
          shown[i] = c;
          neuronRefs.current[i]?.style.setProperty("--charge", c.toFixed(3));
        }
      }

      // EEG strip.
      burst *= Math.pow(0.02, dt);
      wave.copyWithin(0, 1);
      const tt = now / 1000;
      wave[wave.length - 1] =
        Math.sin(tt * 9) * 0.18 +
        Math.sin(tt * 23 + 1) * 0.08 +
        (Math.random() - 0.5) * (0.12 + Math.min(1, burst) * 0.9) +
        Math.min(0.6, impulses.length / 60) * Math.sin(tt * 41);
      const ew = eeg.width;
      const eh = eeg.height;
      ectx.clearRect(0, 0, ew, eh);
      const grad = ectx.createLinearGradient(0, 0, ew, 0);
      grad.addColorStop(0, "hsla(152, 85%, 65%, 0)");
      grad.addColorStop(0.3, "hsla(152, 85%, 65%, 0.8)");
      grad.addColorStop(0.65, "hsla(188, 90%, 65%, 0.9)");
      grad.addColorStop(1, "hsla(272, 90%, 75%, 1)");
      ectx.strokeStyle = grad;
      ectx.lineWidth = 1.5 * dpr;
      ectx.beginPath();
      for (let k = 0; k < wave.length; k++) {
        const x = (k / (wave.length - 1)) * ew;
        const y = eh / 2 - wave[k] * eh * 0.42;
        if (k) ectx.lineTo(x, y);
        else ectx.moveTo(x, y);
      }
      ectx.stroke();

      uiClock += dt;
      if (uiClock > 0.15) {
        uiClock = 0;
        if (counterRef.current) counterRef.current.textContent = events.toLocaleString("en-US");
        if (hzRef.current) hzRef.current.textContent = (8 + Math.min(1, burst) * 22 + impulses.length / 12).toFixed(1);
      }

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      cursor.x = (e.clientX - r.left) / scale;
      cursor.y = (e.clientY - r.top) / scale;
      cursor.on = e.pointerType === "mouse";
    };
    const onLeave = () => {
      cursor.on = false;
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(wrap);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [brain, mounted]);

  const lobeHue = hueOf(focus ?? thought);
  const lobe = brain.lobes[focus ?? thought];

  return (
    <div className="relative mx-auto w-full max-w-[1000px]">
      <div
        ref={wrapRef}
        className="relative w-full select-none"
        style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}
      >
        {mounted ? (
          <>
            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            >
              <defs>
                <radialGradient id="brain-fill" cx="50%" cy="45%" r="60%">
                  <stop offset="0%" stopColor="hsl(195 60% 14%)" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="hsl(215 60% 6%)" stopOpacity="0.9" />
                </radialGradient>
                <radialGradient id="lobe-glow">
                  <stop offset="0%" stopColor={`hsl(${lobeHue} 90% 60%)`} stopOpacity="0.32" />
                  <stop offset="100%" stopColor={`hsl(${lobeHue} 90% 60%)`} stopOpacity="0" />
                </radialGradient>
                <clipPath id="brain-clip">
                  {brain.hemispheres.map((h) => (
                    <path key={h.side} d={h.d} />
                  ))}
                </clipPath>
                <filter id="brain-soft" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="10" />
                </filter>
              </defs>

              {/* Outer aura */}
              {brain.hemispheres.map((h) => (
                <path key={`aura-${h.side}`} d={h.d} fill="none" stroke={`hsl(${lobeHue} 90% 60%)`} strokeOpacity={0.35} strokeWidth={14} filter="url(#brain-soft)" style={{ transition: "stroke 800ms" }} />
              ))}
              {brain.hemispheres.map((h) => (
                <path key={h.side} d={h.d} fill="url(#brain-fill)" />
              ))}
              <g clipPath="url(#brain-clip)">
                <circle
                  cx={lobe.x}
                  cy={lobe.y}
                  r={300}
                  fill="url(#lobe-glow)"
                  style={{ transition: "cx 900ms cubic-bezier(.22,1,.36,1), cy 900ms cubic-bezier(.22,1,.36,1)" }}
                />
                {brain.folds.map((d, i) => (
                  <path key={i} d={d} fill="none" stroke="hsl(190 70% 75%)" strokeOpacity={0.09} strokeWidth={5} strokeLinecap="round" />
                ))}
              </g>
              {brain.hemispheres.map((h) => (
                <path key={`edge-${h.side}`} d={h.d} fill="none" stroke="hsl(190 80% 70%)" strokeOpacity={0.35} strokeWidth={1.5} />
              ))}
            </svg>

            <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />

            <ul aria-label="Skills" className="absolute inset-0">
              {brain.neurons.map((n, i) => {
                const hue = hueOf(n.cat);
                const dim = focus !== null && focus !== n.cat;
                const lit = hoveredSkill === i || focus === n.cat;
                return (
                  <li
                    key={n.label}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${(n.x / VIEW_W) * 100}%`, top: `${(n.y / VIEW_H) * 100}%`, zIndex: hoveredSkill === i ? 20 : 10 }}
                  >
                    <button
                      ref={(el) => {
                        neuronRefs.current[i] = el;
                      }}
                      type="button"
                      data-cursor
                      aria-label={`${n.label}, ${CATEGORIES.find((c) => c.id === n.cat)?.label}`}
                      onPointerEnter={() => {
                        onHoverSkill(i);
                        fireRef.current(i);
                      }}
                      onPointerLeave={() => onHoverSkill(null)}
                      onFocus={() => onHoverSkill(i)}
                      onBlur={() => onHoverSkill(null)}
                      onClick={() => fireRef.current(i)}
                      className="group relative flex items-center gap-1.5 rounded-full p-1.5 outline-none transition-opacity duration-500 focus-visible:ring-2 focus-visible:ring-white/60 sm:px-2 sm:py-1"
                      style={{ opacity: dim ? 0.22 : 1, ["--h" as string]: hue, ["--charge" as string]: 0 }}
                    >
                      {/* Soma */}
                      <span
                        className="relative block h-2.5 w-2.5 shrink-0 rounded-full sm:h-2 sm:w-2"
                        style={{
                          background: "hsl(var(--h) 95% calc(62% + var(--charge) * 30%))",
                          boxShadow:
                            "0 0 0 calc(2px + var(--charge) * 3px) hsl(var(--h) 90% 60% / calc(0.15 + var(--charge) * 0.35)), 0 0 calc(6px + var(--charge) * 26px) hsl(var(--h) 95% 65% / calc(0.5 + var(--charge) * 0.5))",
                          transform: `scale(calc(1 + var(--charge) * 0.6 + ${lit ? 0.4 : 0}))`,
                        }}
                      />
                      {/* Label (hidden on small screens; the lobe list below covers it) */}
                      <span
                        className="hidden whitespace-nowrap rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-wide backdrop-blur-[2px] transition-colors duration-300 sm:block lg:text-[11px]"
                        style={{
                          borderColor: lit ? "hsl(var(--h) 90% 65% / 0.8)" : "hsl(0 0% 100% / 0.1)",
                          background: lit ? "hsl(var(--h) 90% 55% / 0.22)" : "hsl(222 47% 5% / 0.6)",
                          color: lit ? "#fff" : "hsl(var(--h) 60% calc(78% + var(--charge) * 20%))",
                          textShadow: "0 0 calc(var(--charge) * 14px) hsl(var(--h) 95% 70%)",
                        }}
                      >
                        {n.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Anatomical annotations */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden font-mono text-[10px] uppercase tracking-[0.2em] md:block">
              {CATEGORIES.map((c) => {
                const pos =
                  c.id === "backend"
                    ? "left-0 top-[6%] text-left"
                    : c.id === "frontend"
                      ? "right-0 top-[6%] text-right"
                      : "bottom-0 left-1/2 -translate-x-1/2 text-center";
                const on = (focus ?? thought) === c.id;
                return (
                  <div key={c.id} className={`absolute ${pos} transition-opacity duration-500`} style={{ opacity: on ? 1 : 0.45, color: `hsl(${c.hue} 80% 72%)` }}>
                    <div className="text-white/50">{c.lobe}</div>
                    <div>
                      {c.label} <span className="text-white/40">· {c.trait}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        ) : null}
      </div>

      {/* Live EEG readout */}
      <div className="mx-auto mt-4 flex max-w-3xl items-center gap-3 rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 backdrop-blur sm:text-[11px]">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="hidden shrink-0 sm:inline">EEG</span>
        <canvas ref={eegRef} aria-hidden className="h-7 min-w-0 flex-1" />
        <span className="shrink-0 tabular-nums">
          <span ref={hzRef}>8.0</span> Hz
        </span>
        <span className="hidden shrink-0 tabular-nums sm:inline">
          · <span ref={counterRef}>0</span> sparks
        </span>
      </div>
    </div>
  );
}
