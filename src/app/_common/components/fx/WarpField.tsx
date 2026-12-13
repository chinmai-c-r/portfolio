"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; pz: number; accent: boolean };

const COUNT = 260;
const DEPTH = 1;

const spawn = (initialDepth = false): Star => {
  const angle = Math.random() * Math.PI * 2;
  const radius = 0.05 + Math.random() * 1.2;
  const z = initialDepth ? Math.random() * DEPTH : DEPTH;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    z,
    pz: z,
    accent: Math.random() < 0.22,
  };
};

/**
 * Hyperspace "warp speed" streaks radiating from the centre. Colours follow
 * the active theme, and scrolling briefly pushes the speed up.
 */
const WarpField = ({ className = "" }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const stars = Array.from({ length: COUNT }, () => spawn(true));

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    let boost = 0;
    let lastY = window.scrollY;
    let frame = 0;
    let fg = "255 255 255";
    let accent = "250 204 21";

    const readColors = () => {
      const cs = getComputedStyle(canvas);
      fg = cs.getPropertyValue("--foreground").trim() || fg;
      accent = cs.getPropertyValue("--primary").trim() || accent;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      raf = 0;
      if (!visible) return;
      if (frame++ % 45 === 0) readColors();

      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      boost = Math.max(boost * 0.92, Math.min(dy / 40, 3));
      const speed = reduced ? 0 : 0.0035 + boost * 0.012;

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.max(w, h) * 0.55;
      ctx.lineCap = "round";

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= speed;
        if (s.z <= 0.02) {
          stars[i] = spawn();
          continue;
        }
        const k = 1 / s.z;
        const px = cx + s.x * (1 / s.pz) * scale * 0.35;
        const py = cy + s.y * (1 / s.pz) * scale * 0.35;
        const x = cx + s.x * k * scale * 0.35;
        const y = cy + s.y * k * scale * 0.35;
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) {
          stars[i] = spawn();
          continue;
        }
        const alpha = Math.min(1, (1 - s.z) * 1.4) * (s.accent ? 0.85 : 0.45);
        ctx.strokeStyle = `hsl(${s.accent ? accent : fg} / ${alpha})`;
        ctx.lineWidth = 0.6 + (1 - s.z) * 1.6;
        ctx.beginPath();
        // when static (reduced motion) draw a short fixed streak instead
        if (reduced) {
          ctx.moveTo(
            cx + s.x * (1 / (s.z + 0.04)) * scale * 0.35,
            cy + s.y * (1 / (s.z + 0.04)) * scale * 0.35,
          );
        } else {
          ctx.moveTo(px, py);
        }
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    readColors();
    resize();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    window.addEventListener("resize", resize);
    const mo = new MutationObserver(() => {
      readColors();
      start();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class"],
    });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};

export default WarpField;
