"use client";

import { useEffect, useRef } from "react";

type N = { id: string; label: string; x: number; y: number; big?: boolean };

// Normalised layout: a stylised event-driven architecture.
// Kept to the outer edges so nothing hides behind the photo or the headline copy.
const NODES: N[] = [
  { id: "ui", label: "React", x: 0.07, y: 0.16 },
  { id: "gw", label: "API Gateway", x: 0.1, y: 0.52, big: true },
  { id: "auth", label: "Auth", x: 0.16, y: 0.87 },
  { id: "kafka", label: "Kafka", x: 0.4, y: 0.1, big: true },
  { id: "agent", label: "LangChain", x: 0.68, y: 0.12 },
  { id: "db", label: "Postgres", x: 0.87, y: 0.62 },
  { id: "aws", label: "AWS", x: 0.91, y: 0.28 },
  { id: "cache", label: "Redis", x: 0.88, y: 0.88 },
];
const EDGES: [string, string][] = [
  ["ui", "gw"],
  ["gw", "auth"],
  ["gw", "kafka"],
  ["kafka", "agent"],
  ["kafka", "db"],
  ["agent", "aws"],
  ["db", "aws"],
  ["db", "cache"],
];

type Packet = { e: number; t: number; speed: number; dir: 1 | -1 };

/**
 * Living system diagram: services linked by curved wires with data packets
 * travelling along them; nodes flash when a packet lands. Theme-coloured.
 */
const SystemFlow = ({ className = "" }: { className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
    const edges = EDGES.map(([a, b]) => ({ a: byId[a], b: byId[b] }));
    const flash: Record<string, number> = {};
    const packets: Packet[] = Array.from({ length: 22 }, (_, i) => ({
      e: i % edges.length,
      t: Math.random(),
      speed: 0.0025 + Math.random() * 0.004,
      dir: Math.random() < 0.5 ? 1 : -1,
    }));

    let w = 0,
      h = 0,
      raf = 0,
      visible = false,
      frame = 0;
    let fg = "0 0% 100%";
    let accent = "47 96% 53%";
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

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

    const pos = (n: N) => ({
      x: n.x * w + mouse.x * (n.big ? 14 : 8),
      y: n.y * h + mouse.y * (n.big ? 14 : 8),
    });
    // quadratic curve control point: bow each wire sideways
    const ctrl = (p: { x: number; y: number }, q: { x: number; y: number }) => {
      const mx = (p.x + q.x) / 2,
        my = (p.y + q.y) / 2;
      const dx = q.x - p.x,
        dy = q.y - p.y;
      const len = Math.hypot(dx, dy) || 1;
      return {
        x: mx - (dy / len) * len * 0.18,
        y: my + (dx / len) * len * 0.18,
      };
    };
    const at = (p: any, c: any, q: any, t: number) => {
      const u = 1 - t;
      return {
        x: u * u * p.x + 2 * u * t * c.x + t * t * q.x,
        y: u * u * p.y + 2 * u * t * c.y + t * t * q.y,
      };
    };

    const draw = () => {
      raf = 0;
      if (!visible) return;
      if (frame++ % 60 === 0) readColors();
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      ctx.clearRect(0, 0, w, h);

      // wires
      ctx.lineWidth = 1;
      for (const { a, b } of edges) {
        const p = pos(a),
          q = pos(b),
          c = ctrl(p, q);
        ctx.strokeStyle = `hsl(${fg} / 0.14)`;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.quadraticCurveTo(c.x, c.y, q.x, q.y);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // packets
      for (const k of packets) {
        if (!reduced) k.t += k.speed * k.dir;
        const { a, b } = edges[k.e];
        if (k.t >= 1 || k.t <= 0) {
          flash[k.t >= 1 ? b.id : a.id] = 1;
          // hop onto a connected edge from the node we landed on
          const landed = k.t >= 1 ? b.id : a.id;
          const options = edges
            .map((ed, i) => ({ ed, i }))
            .filter(({ ed }) => ed.a.id === landed || ed.b.id === landed);
          const pick = options[Math.floor(Math.random() * options.length)];
          k.e = pick.i;
          k.dir = pick.ed.a.id === landed ? 1 : -1;
          k.t = k.dir === 1 ? 0 : 1;
        }
        const { a: ea, b: eb } = edges[k.e];
        const p = pos(ea),
          q = pos(eb),
          c = ctrl(p, q);
        // trail
        for (let s = 0; s < 6; s++) {
          const tt = Math.max(0, Math.min(1, k.t - k.dir * s * 0.012));
          const pt = at(p, c, q, tt);
          ctx.fillStyle = `hsl(${accent} / ${0.9 - s * 0.15})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.6 - s * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // nodes
      ctx.font = "11px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      for (const n of NODES) {
        const { x, y } = pos(n);
        const f = (flash[n.id] = Math.max(0, (flash[n.id] ?? 0) - 0.03));
        const r = (n.big ? 9 : 6) + f * 4;
        // ripple
        if (f > 0) {
          ctx.strokeStyle = `hsl(${accent} / ${f * 0.6})`;
          ctx.beginPath();
          ctx.arc(x, y, r + (1 - f) * 22, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = `hsl(${accent} / ${0.25 + f * 0.5})`;
        ctx.strokeStyle = `hsl(${accent} / ${0.6 + f * 0.4})`;
        ctx.lineWidth = n.big ? 2 : 1.5;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = `hsl(${fg} / ${n.big ? 0.7 : 0.5})`;
        ctx.fillText(n.label, x, y + r + 15);
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };

    readColors();
    resize();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);
    const mo = new MutationObserver(() => {
      readColors();
      start();
    });
    mo.observe(document.documentElement, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};

export default SystemFlow;
