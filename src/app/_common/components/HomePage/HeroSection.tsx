"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { Link } from "react-scroll";
import { Button } from "@/components/ui/button";
import ParticleField from "../fx/ParticleField";
import ScrambleText from "../fx/ScrambleText";
import Typewriter from "../fx/Typewriter";

const highlights = [
  { value: "6+", label: "Years shipping" },
  { value: "APIs → UI", label: "Scalable full-stack" },
  { value: "Bengaluru", label: "Hybrid · India" },
];

const HeroSection = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const blobX = useTransform(sx, (v) => v * -40);
  const blobY = useTransform(sy, (v) => v * -40);
  const cardX = useTransform(sx, (v) => v * 16);
  const cardY = useTransform(sy, (v) => v * 16);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pt-28"
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border)/0.35)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.35)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_50%,transparent_100%)]"
        aria-hidden
      />
      <ParticleField className="opacity-60" />
      <motion.div
        style={{ x: blobX, y: blobY }}
        className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
      />
      <motion.div
        style={{ x: cardX, y: cardY }}
        className="pointer-events-none absolute bottom-1/4 right-[15%] h-72 w-72 rounded-full bg-primary/10 blur-[100px]"
      />

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[minmax(0,220px)_1fr] lg:gap-14"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="mx-auto flex w-full max-w-[220px] flex-col items-center gap-5 lg:mx-0"
          style={{ x: cardX, y: cardY }}
        >
          <div className="relative">
            <span className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-primary/50 via-primary/10 to-transparent opacity-80 blur-md" />
            <div className="relative rounded-3xl border border-primary/30 bg-card/40 p-3 shadow-[0_20px_60px_-25px_hsl(var(--primary)/0.55)] backdrop-blur-md">
              <div className="relative h-[100px] w-[100px] overflow-hidden rounded-2xl ring-2 ring-primary/25 ring-offset-2 ring-offset-background">
                <Image
                  src="/images/image.png"
                  alt="Chinmai C R"
                  width={100}
                  height={100}
                  className="h-full w-full object-cover object-[center_30%]"
                  priority
                  unoptimized
                />
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]" title="Open to opportunities" />
          </div>

          <ul className="grid w-full gap-2.5 text-center text-sm sm:text-base">
            {highlights.map((item, i) => (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.08 }}
                className="rounded-lg border border-border/60 bg-background/50 px-3 py-2 backdrop-blur-sm"
              >
                <span className="block text-base font-semibold text-foreground sm:text-lg">{item.value}</span>
                <span className="text-sm text-muted-foreground sm:text-base">{item.label}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <div className="text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-3 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.22em] text-muted-foreground sm:text-base"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" aria-hidden />
            Software Development Engineer 2 · Autodesk
          </motion.p>

          <h1 className="text-[clamp(2.65rem,6.8vw,4.85rem)] font-extrabold leading-[1.05] tracking-tight">
            Hi, I&apos;m{" "}
            <ScrambleText
              text="Chinmai"
              className="bg-gradient-to-r from-primary via-foreground to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_4s_linear_infinite]"
            />
          </h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.75 }}
            className="mt-4 text-[clamp(1.55rem,3.6vw,2.55rem)] font-bold leading-snug"
          >
            I build{" "}
            <Typewriter
              words={[
                "scalable backends.",
                "reliable APIs.",
                "data-heavy products.",
                "frontends that scale.",
              ]}
            />
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.75 }}
            className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl lg:mx-0"
          >
            Full-stack across startups and enterprise—scalable APIs, caching, and data on AWS, with
            the Next.js product layer designed in the same loop. Backend and frontend, built to grow.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 }}
            className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start"
          >
            <Link to="portfolio-section" smooth duration={800} offset={-70}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" className="h-12 px-7 text-lg font-semibold shadow-lg shadow-primary/15 sm:h-[3.25rem] sm:text-xl">
                  Explore My Work
                </Button>
              </motion.div>
            </Link>
            <Link to="about-section" smooth duration={800} offset={-70}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" variant="outline" className="h-12 px-7 text-lg font-semibold sm:h-[3.25rem] sm:text-xl">
                  How I Work
                </Button>
              </motion.div>
            </Link>
            <Link to="contact-section" smooth duration={800}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button size="lg" variant="ghost" className="h-12 px-7 text-lg font-semibold sm:h-[3.25rem] sm:text-xl">
                  Say Hello
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 h-10 w-6 -translate-x-1/2 rounded-full border-2 border-muted-foreground/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <motion.span
          className="mx-auto mt-2 block h-2 w-1 rounded-full bg-primary"
          animate={{ y: [0, 14, 0], opacity: [1, 0, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;