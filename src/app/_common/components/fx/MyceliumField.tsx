"use client";

import { useEffect, useRef } from "react";

type Tip = {
  x: number;
  y: number;
  a: number;
  w: number;
  life: number;
  depth: number;
  hue: 0 | 1;
};

/**
 * Generative "branching roots": glowing tips wander, fork, and leave fading
 * trails on the canvas. Tips bend toward the cursor, and clicking plants a
 * burst of new roots. Colours follow the active theme.
 */
const MyceliumField = ({ className = "" }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    let frame = 0;
    let tips: Tip[] = [];
    const mouse = { x: -9999, y: -9999, active: false };
    let fg = "0 0% 100%";
    let accent = "47 96% 53%";

    const MAX_TIPS = 140;

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      fg = cs.getPropertyValue("--foreground").trim() || fg;
      accent = cs.getPropertyValue("--primary").trim() || accent;
    };

    const seed = (x: number, y: number, a: number, depth = 0): Tip => ({
      x,
      y,
      a,
      w: 2.2 - depth * 0.25,
      life: 160 + Math.random() * 220,
      depth,
      hue: Math.random() < 0.55 ? 1 : 0,
    });

    const seedFromEdges = (count: number) => {
      for (let i = 0; i < count; i++) {
        const edge = Math.floor(Math.random() * 4);
        if (edge === 0) tips.push(seed(Math.random() * w, -4, Math.PI / 2 + (Math.random() - 0.5)));
        else if (edge === 1) tips.push(seed(w + 4, Math.random() * h, Math.PI + (Math.random() - 0.5)));
        else if (edge === 2) tips.push(seed(Math.random() * w, h + 4, -Math.PI / 2 + (Math.random() - 0.5)));
        else tips.push(seed(-4, Math.random() * h, Math.random() - 0.5));
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      tips = [];
      seedFromEdges(10);
    };

    const step = () => {
      // Slowly dissolve old growth so the field keeps renewing itself.
      // (Batched every few frames so 8-bit alpha rounding doesn't leave ghosts.)
      if (frame % 4 === 0) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0,0,0,0.07)";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "source-over";
      }

      const next: Tip[] = [];
      for (const t of tips) {
        const prevX = t.x;
        const prevY = t.y;

        // Organic wander + gentle pull toward the cursor.
        t.a += (Math.random() - 0.5) * 0.32;
        if (mouse.active) {
          const dx = mouse.x - t.x;
          const dy = mouse.y - t.y;
          const d = Math.hypot(dx, dy);
          if (d < 320 && d > 1) {
            const target = Math.atan2(dy, dx);
            let diff = target - t.a;
            diff = Math.atan2(Math.sin(diff), Math.cos(diff));
            t.a += diff * 0.06 * (1 - d / 320);
          }
        }
        const speed = 1.4 + (t.depth === 0 ? 0.5 : 0);
        t.x += Math.cos(t.a) * speed;
        t.y += Math.sin(t.a) * speed;
        t.life -= 1;
        t.w = Math.max(0.35, t.w * 0.997);

        const color = t.hue ? accent : fg;
        ctx.strokeStyle = `hsl(${color} / ${t.hue ? 0.55 : 0.28})`;
        ctx.lineWidth = t.w;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(t.x, t.y);
        ctx.stroke();

        const alive = t.life > 0 && t.x > -40 && t.x < w + 40 && t.y > -40 && t.y < h + 40;
        if (!alive) {
          // Blossom at the end of a root.
          if (t.life <= 0) {
            ctx.fillStyle = `hsl(${accent} / 0.8)`;
            ctx.beginPath();
            ctx.arc(t.x, t.y, 1.6 + Math.random() * 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }
        next.push(t);

        if (t.depth < 6 && Math.random() < 0.018 && tips.length + next.length < MAX_TIPS) {
          const fork = (Math.random() < 0.5 ? -1 : 1) * (0.45 + Math.random() * 0.5);
          next.push({ ...seed(t.x, t.y, t.a + fork, t.depth + 1), w: t.w * 0.8 });
        }
      }
      tips = next;

      if (tips.length < 6 || (frame % 90 === 0 && tips.length < MAX_TIPS / 2)) seedFromEdges(3);

      // Glowing tips: a soft halo + bright core (cheaper than canvas shadowBlur).
      for (const t of tips) {
        const r = Math.max(1, t.w * 0.9);
        ctx.fillStyle = `hsl(${accent} / 0.18)`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, r * 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `hsl(${accent} / 0.95)`;
        ctx.beginPath();
        ctx.arc(t.x, t.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      raf = 0;
      if (!visible) return;
      if (frame++ % 60 === 0) readColors();
      step();
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= w && mouse.y <= h;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onClick = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > w || y > h) return;
      for (let i = 0; i < 7; i++) {
        if (tips.length >= MAX_TIPS) break;
        tips.push(seed(x, y, (i / 7) * Math.PI * 2 + Math.random() * 0.4, 1));
      }
    };

    readColors();
    resize();

    if (reduced) {
      // Static snapshot: grow once, then stop.
      for (let i = 0; i < 260; i++) {
        frame = 1 + (i % 2); // never hits the fade, so the snapshot stays visible
        step();
      }
      return;
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onClick, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onClick);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`absolute inset-0 h-full w-full ${className}`} />;
};

export default MyceliumField;
