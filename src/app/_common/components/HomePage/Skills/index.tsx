"use client";

import { motion } from "framer-motion";
import SkillsMindMap from "./SkillsMindMap";

const SkillsSection = () => (
  <section id="skills-section" className="relative border-t border-border/30 px-4 pb-24 pt-28 md:px-6 md:pt-32">
    <motion.p
      className="text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      Stack map
    </motion.p>
    <motion.h2
      className="mt-3 text-center text-4xl font-bold tracking-tight md:text-5xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.05 }}
    >
      My <span className="text-primary">Skills</span>
    </motion.h2>

    <motion.p
      className="mx-auto mt-4 max-w-xl text-center text-muted-foreground"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.12 }}
    >
      A living map of what I ship with—frontend on the left, backend on the right, platform &amp; AI
      below.
    </motion.p>

    <motion.div
      className="mt-12 md:mt-14"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <SkillsMindMap />
    </motion.div>
  </section>
);

export default SkillsSection;