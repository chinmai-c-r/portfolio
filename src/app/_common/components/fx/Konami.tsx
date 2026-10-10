"use client";

import { useEffect, useRef, useState } from "react";

const SEQ = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

// Easter egg: ↑↑↓↓←→←→BA unleashes matrix rain for a few seconds.
const Konami = () => {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let i = 0;
    const key = (e: KeyboardEvent) => {
      i = e.key === SEQ[i] ? i + 1 : e.key === SEQ[0] ? 1 : 0;
      if (i === SEQ.length) {
        i = 0;
        setOn(true);
        setTimeout(() => setOn(false), 7000);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    if (!on || !ref.current) return;
    const c = ref.current;
    const ctx = c.getContext("2d")!;
    c.width = innerWidth;
    c.height = innerHeight;
    const cols = Math.floor(c.width / 16);
    const drops = Array(cols).fill(0).map(() => Math.random() * -50);
    const id = setInterval(() => {
      ctx.fillStyle = "rgba(0,0,0,0.08)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#22ff88";
      ctx.font = "16px monospace";
      drops.forEach((y, x) => {
        ctx.fillText(String.fromCharCode(0x30a0 + Math.random() * 96), x * 16, y * 16);
        drops[x] = y * 16 > c.height && Math.random() > 0.975 ? 0 : y + 1;
      });
    }, 40);
    return () => clearInterval(id);
  }, [on]);

  if (!on) return null;
  return (
    <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[95] bg-black/60 animate-in fade-in" />
  );
};

export default Konami;
