"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ReactNode } from "react";

// 3D tilt toward the pointer with a radial spotlight following it.
const TiltCard = ({ children, className = "" }: { children: ReactNode; className?: string }) => {
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const glow = useMotionTemplate`radial-gradient(350px circle at ${mx}% ${my}%, hsl(var(--primary) / 0.18), transparent 70%)`;

  return (
    <motion.div
      data-cursor
      className={`relative [transform-style:preserve-3d] ${className}`}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 12);
        rx.set((0.5 - py) * 12);
        mx.set(px * 100);
        my.set(py * 100);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <motion.div className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: glow }} />
      {children}
    </motion.div>
  );
};

export default TiltCard;
