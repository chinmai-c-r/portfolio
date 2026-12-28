"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Counter from "../../fx/Counter";
import WarpField from "../../fx/WarpField";
import ThinkVisual from "./ThinkVisual";
import { metrics, principles, type Principle } from "./principles";

function PrincipleRow({
  item,
  active,
  rowRef,
}: {
  item: Principle;
  active: boolean;
  rowRef: (el: HTMLElement | null) => void;
}) {
  const inView = active;

  return (
    <article
      ref={rowRef}
      className="flex min-h-[44vh] flex-col justify-center py-10 lg:min-h-[58vh] lg:py-12"
      aria-labelledby={`principle-${item.id}`}
    >
      <p
        className={`font-mono text-sm font-medium uppercase tracking-[0.12em] transition-colors duration-500 ${
          inView ? "text-primary" : "text-muted-foreground/45"
        }`}
      >
        Step {item.id} of {String(principles.length).padStart(2, "0")}
      </p>
      <h3
        id={`principle-${item.id}`}
        className={`mt-2 max-w-xl text-[clamp(1.65rem,2.8vw,2.75rem)] font-semibold leading-[1.12] tracking-tight transition-colors duration-500 ${
          inView ? "text-foreground" : "text-muted-foreground/50"
        }`}
      >
        {item.title}
      </h3>
      <motion.p
        className="mt-4 max-w-[38rem] text-base leading-relaxed text-muted-foreground md:text-lg max-lg:!opacity-100"
        initial={false}
        animate={{ opacity: inView ? 1 : 0.3, y: inView ? 0 : 8 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {item.body}
      </motion.p>
      <p
        className={`mt-4 font-mono text-[11px] uppercase tracking-widest transition-opacity duration-500 ${
          inView ? "text-primary/80 opacity-100" : "opacity-0"
        }`}
      >
        {item.proof}
      </p>
    </article>
  );
}

const About = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const rows = useRef<(HTMLElement | null)[]>([]);

  /** Active step = the row whose centre is closest to the viewport centre, so text and visual always agree. */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let best = 0;
      let bestDist = Infinity;
      rows.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActiveIndex(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="about-section"
      className="relative border-t border-border/40 bg-gradient-to-b from-secondary/25 via-background to-background py-16 lg:py-20"
      aria-label="How I think"
    >
      {/* warp-speed backdrop; overflow-clip (not hidden) keeps the sticky visual working */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-clip [mask-image:radial-gradient(ellipse_at_center,transparent_0%,black_75%)]"
      >
        <WarpField className="opacity-70" />
        <div className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 lg:px-[4vw]">
        <header className="mb-10 max-w-3xl lg:mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            The process, honestly
          </p>
          <h2 className="mt-4 text-[clamp(2.35rem,5.5vw,4rem)] font-bold leading-[1.02] tracking-tight">
            Startup speed,{" "}
            <em className="font-serif text-[1.05em] text-primary not-italic">
              enterprise scale
            </em>
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Not a manifesto—just how I show up day to day: stay curious, ship in
            small steps, design the whole system, and care about what happens
            after merge.
          </p>
        </header>

        <div className="grid gap-10 lg:grid-cols-[minmax(312px,2.35fr)_minmax(0,3fr)] lg:gap-14">
          <div className="max-lg:order-2 lg:sticky lg:top-[4.75rem] lg:self-start lg:h-[calc(100vh-5.5rem)]">
            <ThinkVisual activeIndex={activeIndex} />
          </div>

          <div className="max-lg:order-1">
            {principles.map((item, i) => (
              <PrincipleRow
                key={item.id}
                item={item}
                active={i === activeIndex}
                rowRef={(el) => {
                  rows.current[i] = el;
                }}
              />
            ))}
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border/50 bg-card/60 shadow-sm backdrop-blur-sm lg:mt-10">
          <ul className="divide-y divide-border sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {metrics.map((m) => (
              <li key={m.label} className="px-5 py-8 text-center sm:py-10">
                <p className="text-4xl font-extrabold tabular-nums tracking-tight text-primary">
                  {"text" in m ? m.text : <Counter to={m.to} suffix={m.suffix} />}
                </p>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">
                  {m.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
