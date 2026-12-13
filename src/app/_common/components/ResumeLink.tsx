"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";

const RESUME_PDF = "/chinmai-resume.pdf";

const ResumeLink = () => (
  <motion.a
    href={RESUME_PDF}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Open resume PDF in a new tab"
    initial={{ opacity: 0, y: -16, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ type: "spring", stiffness: 220, damping: 20, delay: 0.4 }}
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.96 }}
    className="group fixed right-4 top-4 z-[60] inline-flex items-center gap-2 rounded-full bg-primary p-3 text-sm font-semibold text-primary-foreground shadow-[0_8px_30px_-6px_hsl(var(--primary)/0.7)] ring-2 ring-background/80 transition-shadow hover:shadow-[0_12px_40px_-4px_hsl(var(--primary)/0.9)] sm:px-5 sm:py-2.5"
  >
    {/* soft pulsing halo to draw the eye */}
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-primary/40 [animation-duration:2.5s]"
    />
    {/* shine sweep on hover */}
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
    >
      <span className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/30 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
    </span>
    <FileText className="relative h-5 w-5 shrink-0 sm:h-4 sm:w-4" aria-hidden />
    <span className="relative hidden sm:inline">Resume</span>
    <ArrowUpRight
      className="relative hidden h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
      aria-hidden
    />
  </motion.a>
);

export default ResumeLink;
