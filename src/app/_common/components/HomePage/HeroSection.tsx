"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { Link } from "react-scroll";
import { Button } from "@/components/ui/button";
import ParticleField from "../fx/ParticleField";
import ScrambleText from "../fx/ScrambleText";
import Typewriter from "../fx/Typewriter";

const HeroSection = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const blobX = useTransform(sx, (v) => v * -40);
  const blobY = useTransform(sy, (v) => v * -40);
  const photoX = useTransform(sx, (v) => v * 20);
  const photoY = useTransform(sy, (v) => v * 20);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
      onPointerMove={(e) => {
        mx.set(e.clientX / window.innerWidth - 0.5);
        my.set(e.clientY / window.innerHeight - 0.5);
      }}
    >
      <ParticleField className="opacity-70" />
      <motion.div
        style={{ x: blobX, y: blobY }}
        className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 animate-pulse rounded-full bg-primary/20 blur-[120px]"
      />
      <motion.div
        style={{ x: photoX, y: photoY }}
        className="pointer-events-none absolute bottom-1/4 right-1/5 h-72 w-72 rounded-full bg-primary/10 blur-[100px]"
      />

      <div className="relative z-10 max-w-4xl text-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 12 }}
          className="relative mx-auto mb-8 h-28 w-28"
        >
          <span className="absolute -inset-1 animate-spin rounded-full bg-[conic-gradient(from_0deg,hsl(var(--primary)),transparent,hsl(var(--primary)))] [animation-duration:4s]" />
          <Image
            src="/images/photo.jpeg"
            alt="Chinmai"
            fill
            sizes="112px"
            className="relative rounded-full border-4 border-background object-cover"
            priority
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground"
        >
          Software Development Engineer · Autodesk · Bengaluru
        </motion.p>

        <h1 className="text-5xl font-extrabold md:text-7xl">
          Hi, I&apos;m{" "}
          <ScrambleText
            text="Chinmai"
            className="bg-gradient-to-r from-primary via-foreground to-primary bg-[length:200%_auto] bg-clip-text text-transparent animate-[shimmer_4s_linear_infinite]"
          />
        </h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-4 text-2xl font-bold md:text-4xl"
        >
          I build{" "}
          <Typewriter
            words={[
              "scalable systems.",
              "AI-powered products.",
              "delightful interfaces.",
              "things that ship.",
            ]}
          />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mx-auto mb-10 mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl"
        >
          Six years of full-stack engineering across fast-moving startups and
          enterprise giants. From founding-team zero-to-one builds to
          platforms handling billions of events, I take ideas from napkin to
          production.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <Link to="portfolio-section" smooth duration={800} offset={-70}>
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="text-lg font-semibold">
                Explore My Work
              </Button>
            </motion.div>
          </Link>
          <Link to="contact-section" smooth duration={800}>
            <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" variant="outline" className="text-lg font-semibold">
                Say Hello
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 h-10 w-6 -translate-x-1/2 rounded-full border-2 border-muted-foreground/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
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
