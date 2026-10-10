"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export const Reveal = ({
  children,
  delay = 0,
  x = 0,
  y = 40,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, x, y, filter: "blur(8px)" }}
    whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

// Section title where each word flies in.
export const SectionTitle = ({ lead, accent }: { lead: string; accent: string }) => (
  <h2 className="mb-14 text-center text-4xl font-bold md:text-5xl">
    {[...lead.split(" "), ...accent.split(" ")].map((w, i) => (
      <motion.span
        key={i}
        className={`mr-3 inline-block ${i >= lead.split(" ").length ? "text-primary" : ""}`}
        initial={{ opacity: 0, y: 40, rotateX: -80 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: i * 0.1 }}
      >
        {w}
      </motion.span>
    ))}
  </h2>
);
