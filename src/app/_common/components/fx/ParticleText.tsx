"use client";

import { useEffect, useRef, useState } from "react";

type P = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  /** 0 → 1 position across the word, used for the colour gradient + shimmer wave */
  u: number;
  delay: number;
};

const GAP = 2;
const SIZE = 1.9;
const REPEL_R = 90;

/**
 * Renders `text` as a swarm of particles that assemble on load, scatter away
 * from the cursor, and explode on click before snapping back. The real text
 * stays in the DOM (transparent) for layout, selection, SEO and screen readers;
 * with reduced motion the plain text is shown instead.
 */
const ParticleText = ({ text, className = "" }: { text: string; className?: string }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const span = spanRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!span || !canvas || !ctx) return;

    let parts: P[] = [];
    let raf = 0;
    let visible = true;
    let t = 0;
    let w = 0;
    let h = 0;
    /** Canvas is larger than the word so particles can fly around it. */
    const PAD_X = 220;
    const PAD_Y = 160;
    const mouse = { x: -9999, y: -9999 };
    let c1 = "47 96% 53%";
    let c2 = "0 0% 98%";

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      c1 = cs.getPropertyValue("--primary").trim() || c1;
      c2 = cs.getPropertyValue("--foreground").trim() || c2;
    };

    const build = (first: boolean) => {
      const rect = span.getBoundingClientRect();
      if (!rect.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width + PAD_X * 2;
      h = rect.height + PAD_Y * 2;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      canvas.style.left = `${-PAD_X}px`;
      canvas.style.top = `${-PAD_Y}px`;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rasterise the word offscreen with the span's exact font.
      const cs = getComputedStyle(span);
      const off = document.createElement("canvas");
      off.width = Math.ceil(rect.width);
      off.height = Math.ceil(rect.height);
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      o.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      if ("letterSpacing" in o) (o as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
      o.textBaseline = "alphabetic";
      const m = o.measureText(text);
      const asc = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent;
      const desc = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent;
      const baseline = (rect.height - (asc + desc)) / 2 + asc;
      o.fillStyle = "#000";
      o.fillText(text, 0, baseline);
      const data = o.getImageData(0, 0, off.width, off.height).data;

      const targets: { x: number; y: number }[] = [];
      for (let y = 0; y < off.height; y += GAP) {
        for (let x = 0; x < off.width; x += GAP) {
          if (data[(y * off.width + x) * 4 + 3] > 140) targets.push({ x: x + PAD_X, y: y + PAD_Y });
        }
      }

      const prev = parts;
      parts = targets.map((tg, i) => {
        const old = prev[i];
        const angle = Math.random() * Math.PI * 2;
        const dist = 300 + Math.random() * 700;
        return {
          x: old ? old.x : first ? tg.x + Math.cos(angle) * dist : tg.x,
          y: old ? old.y : first ? tg.y + Math.sin(angle) * dist * 0.6 : tg.y,
          vx: 0,
          vy: 0,
          tx: tg.x,
          ty: tg.y,
          u: (tg.x - PAD_X) / rect.width,
          delay: first ? (tg.x - PAD_X) / rect.width * 28 + Math.random() * 18 : 0,
        };
      });
    };

    const loop = () => {
      raf = 0;
      if (!visible) return;
      t += 1;
      if (t % 60 === 1) readColors();
      ctx.clearRect(0, 0, w, h);

      for (const p of parts) {
        if (p.delay > 0) {
          p.delay -= 1;
        } else {
          p.vx += (p.tx - p.x) * 0.045;
          p.vy += (p.ty - p.y) * 0.045;
        }
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < REPEL_R * REPEL_R) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / REPEL_R) * 6;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;

        // Gradient across the word + a bright shimmer wave sweeping through it.
        const wave = Math.max(0, Math.sin(p.u * 6 - t * 0.04)) ** 8;
        const off = Math.hypot(p.x - p.tx, p.y - p.ty);
        // Stray particles glow in the foreground colour; settled ones form the word.
        const stray = Math.min(1, off / 30);
        const alpha = Math.min(1, 0.85 + wave * 0.15);
        ctx.fillStyle = `hsl(${wave > 0.35 || stray > 0.6 ? c2 : c1} / ${alpha})`;
        const s = SIZE + wave * 0.5 + stray * 0.6;
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      if (cx < PAD_X * 0.5 || cy < PAD_Y * 0.5 || cx > w - PAD_X * 0.5 || cy > h - PAD_Y * 0.5) return;
      for (const p of parts) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        const f = 18 + Math.random() * 30;
        p.vx += (dx / d) * f;
        p.vy += (dy / d) * f;
        p.delay = Math.random() * 14;
      }
    };

    readColors();
    let ro: ResizeObserver | null = null;
    let io: IntersectionObserver | null = null;
    // Wait for the web font so we sample the real glyph shapes.
    document.fonts.ready.then(() => {
      build(true);
      setLive(true);
      start();
      ro = new ResizeObserver(() => build(false));
      ro.observe(span);
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        start();
      });
      io.observe(canvas);
    });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      io?.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return (
    <span className="relative inline-block">
      <span ref={spanRef} className={`${className} ${live ? "!text-transparent [-webkit-text-fill-color:transparent] !bg-none" : ""}`}>
        {text}
      </span>
      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute" />
    </span>
  );
};

export default ParticleText;
