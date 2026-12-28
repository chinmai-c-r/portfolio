"use client";

import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import Counter from "../../fx/Counter";
import { PROCESS_SCENES } from "./ProcessVisuals";
import { metrics, principles, type Principle } from "./principles";

const NAV_OFFSET = 88;
const STACK_GAP = 22;
const N = principles.length;

/** Synthwave-style grid floor rushing toward the viewer: speed + scale. */
function GridFloor() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-x-0 top-[38%] h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent shadow-[0_0_30px_hsl(var(--primary))]" />
        <div className="absolute inset-x-0 top-[38%] h-40 -translate-y-full bg-gradient-to-t from-primary/10 to-transparent" />
        <div className="absolute inset-x-[-50%] bottom-0 top-[38%] [perspective:320px]">
          <div
            className="absolute inset-0 origin-top [transform:rotateX(68deg)] [background-image:linear-gradient(hsl(var(--primary)/0.35)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.35)_1px,transparent_1px)] [background-size:56px_56px] motion-safe:animate-[grid-rush_1.6s_linear_infinite] [mask-image:linear-gradient(to_bottom,transparent,black_35%)]"
          />
        </div>
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_50%_38%,transparent_20%,hsl(var(--background)/0.85)_75%)]" />
      </div>
    </div>
  );
}

function ProcessCard({
  item,
  index,
  progress,
}: {
  item: Principle;
  index: number;
  progress: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const play = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const Scene = PROCESS_SCENES[index];

  // Cards below the top of the stack shrink + dim as later cards slide over them.
  const start = index / N;
  const scale = useTransform(progress, [start, 1], [1, 1 - (N - 1 - index) * 0.05]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / N), 1], [0, 0.15, (N - 1 - index) * 0.18]);

  return (
    <div
      className="sticky h-[min(72vh,560px)] pb-6"
      style={{ top: NAV_OFFSET + index * STACK_GAP }}
    >
      <motion.article
        ref={ref}
        style={{ scale, transformOrigin: "50% 0%" }}
        className="relative grid h-full overflow-hidden rounded-[28px] border border-primary/25 bg-card shadow-[0_-20px_60px_-30px_hsl(var(--primary)/0.5),0_30px_60px_-30px_rgba(0,0,0,0.6)] md:grid-cols-[1.1fr_1fr]"
        aria-labelledby={`principle-${item.id}`}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        <span
          aria-hidden
          className="pointer-events-none absolute -left-3 -top-8 select-none font-black leading-none text-transparent [-webkit-text-stroke:1.5px_hsl(var(--primary)/0.12)] text-[clamp(9rem,22vw,16rem)]"
        >
          {item.id}
        </span>

        <div className="relative flex flex-col justify-center p-7 md:p-10">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-primary">
            Step {item.id} / {String(N).padStart(2, "0")}
          </p>
          <h3 id={`principle-${item.id}`} className="mt-3 text-[clamp(1.7rem,3vw,2.8rem)] font-bold leading-[1.08] tracking-tight">
            {item.title}
          </h3>
          <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-muted-foreground md:text-[17px]">{item.body}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {item.proof.split(" · ").map((tag) => (
              <span key={tag} className="rounded-full border border-primary/35 bg-primary/5 px-3 py-1 font-mono text-[11px] text-primary">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex min-h-[180px] items-center border-primary/15 bg-gradient-to-br from-primary/[0.07] to-transparent p-6 max-md:hidden md:border-l">
          <div className="absolute inset-0 [background-image:radial-gradient(hsl(var(--foreground)/0.1)_1px,transparent_1.2px)] [background-size:18px_18px]" />
          <div className="relative h-full w-full">
            <Scene play={play} />
          </div>
        </div>

        <motion.div className="pointer-events-none absolute inset-0 bg-background" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}

/** Words that zip in fast (speed) vs. a phrase that grows into place (scale). */
function KineticHeadline() {
  return (
    <h2 className="mt-4 text-[clamp(2.35rem,5.5vw,4.4rem)] font-bold leading-[1.02] tracking-tight">
      <motion.span
        className="inline-block"
        initial={{ x: 160, skewX: -25, opacity: 0, filter: "blur(8px)" }}
        whileInView={{ x: 0, skewX: 0, opacity: 1, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        Startup speed,
      </motion.span>{" "}
      <motion.em
        className="inline-block origin-bottom-left font-serif text-[1.05em] text-primary not-italic"
        initial={{ scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.35, type: "spring", stiffness: 90, damping: 12 }}
      >
        enterprise scale
      </motion.em>
    </h2>
  );
}

const About = () => {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

  return (
    <section
      id="about-section"
      className="relative isolate border-t border-border/40 bg-background py-16 lg:py-20"
      aria-label="How I think"
    >
      <style>{`@keyframes grid-rush { to { background-position: 0 56px; } }`}</style>
      <GridFloor />
      <div className="relative mx-auto max-w-6xl px-6 lg:px-[4vw]">
        <header className="mb-10 max-w-3xl lg:mb-14">
          <motion.p
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            The process, honestly
          </motion.p>
          <KineticHeadline />
          <motion.p
            className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            Not a manifesto—just how I show up day to day: stay curious, ship in small steps, design the whole
            system, and care about what happens after merge.
          </motion.p>
        </header>

        <div ref={stackRef} className="relative">
          {principles.map((item, i) => (
            <ProcessCard key={item.id} item={item} index={i} progress={scrollYProgress} />
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border/50 bg-card/80 shadow-sm backdrop-blur-sm">
          <ul className="divide-y divide-border sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {metrics.map((m) => (
              <li key={m.label} className="px-5 py-8 text-center sm:py-10">
                <p className="text-4xl font-extrabold tabular-nums tracking-tight text-primary">
                  {"text" in m ? m.text : <Counter to={m.to} suffix={m.suffix} />}
                </p>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">{m.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
