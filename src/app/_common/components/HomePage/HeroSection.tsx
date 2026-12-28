"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Link } from "react-scroll";
import { Button } from "@/components/ui/button";
import SystemFlow from "../fx/SystemFlow";
import Magnetic from "../fx/Magnetic";
import ParticleText from "../fx/ParticleText";
import Typewriter from "../fx/Typewriter";

const highlights = [
  { value: "6+", label: "Years shipping" },
  { value: "APIs → UI", label: "Scalable full-stack" },
  { value: "Bengaluru", label: "Hybrid · India" },
];

/** Words rise out of a mask one after another. */
function RiseWords({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 6 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ delay: delay + i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {"\u00a0"}
          </motion.span>
        </span>
      ))}
    </>
  );
}

const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const exitY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const exitScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const exitOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const blobX = useTransform(sx, (v) => v * -40);
  const blobY = useTransform(sy, (v) => v * -40);
  const cardX = useTransform(sx, (v) => v * 16);
  const cardY = useTransform(sy, (v) => v * 16);
  // Cursor spotlight that lights up a grid under the pointer.
  const spotX = useTransform(sx, (v) => `${(v + 0.5) * 100}%`);
  const spotY = useTransform(sy, (v) => `${(v + 0.5) * 100}%`);
  const spotMask = useMotionTemplate`radial-gradient(280px circle at ${spotX} ${spotY}, black, transparent 75%)`;

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pt-28"
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <SystemFlow className="opacity-60 max-sm:opacity-30" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 max-sm:hidden [background-image:linear-gradient(hsl(var(--primary)/0.35)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.35)_1px,transparent_1px)] [background-size:44px_44px]"
        style={{ maskImage: spotMask, WebkitMaskImage: spotMask }}
      />
      <motion.div
        style={{ x: blobX, y: blobY }}
        className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
      />
      <motion.div
        style={{ x: cardX, y: cardY }}
        className="pointer-events-none absolute bottom-1/4 right-[15%] h-72 w-72 rounded-full bg-primary/10 blur-[100px]"
      />

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[minmax(0,240px)_1fr] lg:gap-14"
        style={{ y: exitY, scale: exitScale, opacity: exitOpacity }}
      >
        <motion.div
          className="mx-auto flex w-full max-w-[220px] flex-col items-center gap-5 lg:mx-0"
          style={{ x: cardX, y: cardY }}
        >
          <motion.div
            className="relative"
            initial={{ scale: 0, rotate: -25 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.15 }}
          >
            <span className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-primary/60 via-primary/10 to-transparent opacity-80 blur-md motion-safe:animate-pulse" />
            <div className="relative rounded-3xl border border-primary/30 bg-card/40 p-3 shadow-[0_20px_60px_-25px_hsl(var(--primary)/0.55)] backdrop-blur-md">
              <div className="relative h-[110px] w-[110px] overflow-hidden rounded-2xl ring-2 ring-primary/25 ring-offset-2 ring-offset-background">
                <Image
                  src="/images/image.jpeg"
                  alt="Chinmai C R"
                  width={110}
                  height={110}
                  className="h-full w-full object-cover object-[center_30%]"
                  priority
                  unoptimized
                />
              </div>
            </div>
            <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.6)]" title="Open to opportunities">
              <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/70" />
            </span>
          </motion.div>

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
            <RiseWords text="Hi, I'm" delay={0.1} />
            <ParticleText text="Chinmai" className="text-primary" />
          </h1>
          <motion.p
            className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground/70 max-lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.2 }}
          >
            ↑ wave at my name · click to scatter it
          </motion.p>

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
              <Magnetic>
                <Button size="lg" className="group relative h-12 overflow-hidden px-7 text-lg font-semibold shadow-[0_0_40px_-8px_hsl(var(--primary))] sm:h-[3.25rem] sm:text-xl">
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent motion-safe:animate-[hero-shine_3.2s_ease-in-out_infinite]" />
                  Explore My Work
                </Button>
              </Magnetic>
            </Link>
            <Link to="about-section" smooth duration={800} offset={-70}>
              <Magnetic>
                <Button size="lg" variant="outline" className="h-12 px-7 text-lg font-semibold sm:h-[3.25rem] sm:text-xl">
                  How I Work
                </Button>
              </Magnetic>
            </Link>
            <Link to="contact-section" smooth duration={800}>
              <Magnetic>
                <Button size="lg" variant="ghost" className="h-12 px-7 text-lg font-semibold sm:h-[3.25rem] sm:text-xl">
                  Say Hello
                </Button>
              </Magnetic>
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
      <style>{`@keyframes hero-shine { 0%, 55% { transform: translateX(-100%); } 85%, 100% { transform: translateX(100%); } }`}</style>
    </section>
  );
};

export default HeroSection;