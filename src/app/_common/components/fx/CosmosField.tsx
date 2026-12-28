"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; pz: number; tw: number; accent: boolean };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

const COUNT = 420;

/**
 * Deep-space flight: twinkling 3D stars drift toward the camera and stretch
 * into hyperspace streaks while you scroll. Occasional shooting stars. The
 * cursor nudges the vanishing point for parallax. Colours follow the theme.
 */
const CosmosField = ({ className = "" }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spawn = (anyDepth: boolean): Star => {
      const z = anyDepth ? 0.05 + Math.random() : 1;
      return {
        x: (Math.random() - 0.5) * 2.4,
        y: (Math.random() - 0.5) * 2.4,
        z,
        pz: z,
        tw: Math.random() * Math.PI * 2,
        accent: Math.random() < 0.2,
      };
    };
    const stars = Array.from({ length: COUNT }, () => spawn(true));
    let meteors: Meteor[] = [];

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    let frame = 0;
    let boost = 0;
    let lastY = window.scrollY;
    const vp = { x: 0, y: 0, tx: 0, ty: 0 };
    let fg = "0 0% 100%";
    let accent = "47 96% 53%";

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
      if (frame++ % 60 === 0) readColors();

      const dy = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      boost = Math.max(boost * 0.9, Math.min(dy / 30, 4));
      const speed = reduced ? 0 : 0.0012 + boost * 0.011;

      vp.x += (vp.tx - vp.x) * 0.05;
      vp.y += (vp.ty - vp.y) * 0.05;
      const cx = w / 2 + vp.x * 60;
      const cy = h / 2 + vp.y * 40;
      const scale = Math.max(w, h) * 0.5;

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= speed;
        s.tw += 0.05;
        if (s.z <= 0.03) {
          stars[i] = spawn(false);
          continue;
        }
        const x = cx + (s.x / s.z) * scale * 0.5;
        const y = cy + (s.y / s.z) * scale * 0.5;
        if (x < -80 || x > w + 80 || y < -80 || y > h + 80) {
          stars[i] = spawn(false);
          continue;
        }
        const near = 1 - s.z;
        const twinkle = 0.65 + Math.sin(s.tw) * 0.35;
        const alpha = Math.min(1, near * 1.6) * (s.accent ? 0.95 : 0.7) * twinkle;
        const color = s.accent ? accent : fg;

        if (boost > 0.35) {
          const px = cx + (s.x / s.pz) * scale * 0.5;
          const py = cy + (s.y / s.pz) * scale * 0.5;
          ctx.strokeStyle = `hsl(${color} / ${alpha})`;
          ctx.lineWidth = 0.5 + near * 2;
          ctx.beginPath();
          ctx.moveTo(px - (x - px) * boost * 1.5, py - (y - py) * boost * 1.5);
          ctx.lineTo(x, y);
          ctx.stroke();
        } else {
          ctx.fillStyle = `hsl(${color} / ${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, 0.4 + near * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Shooting stars
      if (!reduced && Math.random() < 0.012 && meteors.length < 3) {
        const fromLeft = Math.random() < 0.5;
        meteors.push({
          x: fromLeft ? Math.random() * w * 0.5 : w * 0.5 + Math.random() * w * 0.5,
          y: Math.random() * h * 0.4,
          vx: (fromLeft ? 1 : -1) * (7 + Math.random() * 5),
          vy: 3 + Math.random() * 3,
          life: 1,
        });
      }
      meteors = meteors.filter((m) => m.life > 0);
      for (const m of meteors) {
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.018;
        const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
        g.addColorStop(0, `hsl(${accent} / ${m.life})`);
        g.addColorStop(1, `hsl(${accent} / 0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
        ctx.stroke();
      }

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      vp.tx = (e.clientX / window.innerWidth - 0.5) * -2;
      vp.ty = (e.clientY / window.innerHeight - 0.5) * -2;
    };

    readColors();
    resize();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      start();
    });
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`absolute inset-0 h-full w-full ${className}`} />;
};

export default CosmosField;
