"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { experiences } from "./utils";
import JourneyVine from "./JourneyVine";
import MyceliumField from "../../fx/MyceliumField";

const NAV_OFFSET = 72;
/** Oldest role on the left → present on the right */
const timeline = [...experiences].reverse();
const COUNT = timeline.length;
const PANEL_VW = 88;
const PAN_START = 0;
const PAN_END = 0.78;
/** After the last role the trail keeps going — the future is still unwritten. */
const FUTURE_END = 0.97;
const SECTION_VH = Math.round((COUNT + 0.55) * 82);

const pad = (n: number) => String(n).padStart(2, "0");
const periodLabel = (period: string, type: string) => `${period} · ${type}`;

/** Sticky generative root network + dot grid + grain — the "branching out" world the trail lives in. */
function JourneyBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Dot grid that fades out toward the edges */}
        <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(hsl(var(--foreground)/0.22)_1px,transparent_1.4px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black,transparent)]" />
        {/* Slowly rotating conic glow */}
        <motion.div
          className="absolute left-1/2 top-1/2 h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 opacity-[0.16] blur-3xl will-change-transform [background:conic-gradient(from_0deg,transparent_0deg,hsl(var(--primary))_60deg,transparent_140deg,hsl(var(--primary)/0.6)_220deg,transparent_300deg)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <MyceliumField className="opacity-55" />
        {/* Film grain */}
        <svg className="absolute inset-0 h-full w-full opacity-[0.07] mix-blend-overlay">
          <filter id="journey-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#journey-grain)" />
        </svg>
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_45%,hsl(var(--background)/0.85)_100%)]" />
      </div>
    </div>
  );
}

const ExperienceSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [deskMode, setDeskMode] = useState(false);
  const [deskReady, setDeskReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setDeskMode(mq.matches && !reduce.matches);
    sync();
    setDeskReady(true);
    mq.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Spring-smoothed scroll so the track and trail glide instead of stepping with the wheel.
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.6, restDelta: 0.00005 });
  const lastPan = ((COUNT - 1) / COUNT) * 100;
  const trackX = useTransform(smoothProgress, [PAN_START, PAN_END], ["0%", `-${lastPan}%`]);
  const trailProgress = useTransform(smoothProgress, [PAN_START, PAN_END], [0, 1]);
  const futureProgress = useTransform(smoothProgress, [PAN_END, FUTURE_END], [0, 1]);

  useMotionValueEvent(smoothProgress, "change", (v) => {
    const u = Math.max(0, Math.min(1, (v - PAN_START) / (PAN_END - PAN_START)));
    setActiveIndex(Math.min(COUNT - 1, Math.round(u * (COUNT - 1))));
  });

  const active = timeline[activeIndex];

  return (
    <section
      id="experience-section"
      ref={sectionRef}
      className="relative isolate mb-16 overflow-x-clip border-t border-border/40 bg-background lg:mb-24"
      style={deskReady && deskMode ? { height: `${SECTION_VH}vh` } : undefined}
      aria-label="My journey"
    >
      <JourneyBackdrop />
      {!deskReady ? (
        <div className="max-lg:hidden" style={{ height: `calc(100vh - ${NAV_OFFSET}px)` }} aria-hidden />
      ) : deskMode ? (
        <JourneyDesk activeIndex={activeIndex} active={active} trackX={trackX} trailProgress={trailProgress} futureProgress={futureProgress} />
      ) : (
        <MobileTimeline />
      )}
    </section>
  );
};

function JourneyDesk({
  activeIndex,
  active,
  trackX,
  trailProgress,
  futureProgress,
}: {
  activeIndex: number;
  active: (typeof timeline)[number];
  trackX: ReturnType<typeof useTransform<string, string>>;
  trailProgress: ReturnType<typeof useTransform<number, number>>;
  futureProgress: ReturnType<typeof useTransform<number, number>>;
}) {
  return (
    <div
      className="sticky flex max-h-[calc(100vh-4.5rem)] min-h-0 max-lg:hidden flex-col overflow-hidden px-[4vw] pt-8 pb-3 lg:pt-12"
      style={{ top: NAV_OFFSET, height: `calc(100vh - ${NAV_OFFSET}px)` }}
    >
      <header className="flex shrink-0 flex-wrap items-end justify-between gap-3 pb-2">
        <div>
          <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold leading-none tracking-tight">
            My <em className="text-primary not-italic">Journey</em>
          </h2>
          <p className="mt-1 font-serif text-base italic text-primary md:text-lg">
            no straight roots, just branching out
          </p>
        </div>
        <div className="min-w-0 flex-1 font-mono text-xs uppercase tracking-widest text-muted-foreground md:max-w-md">
          <div className="flex items-baseline justify-end gap-3">
            <span className="shrink-0 tabular-nums">
              <b className="text-foreground">{pad(activeIndex + 1)}</b> / {pad(COUNT)}
            </span>
            <span className="truncate text-right text-foreground">{active.company}</span>
          </div>
        </div>
      </header>

      <div className="relative mt-2 w-full h-[min(calc(70vh+100px),calc(100vh-12.5rem+100px))] overflow-x-clip overflow-y-hidden rounded-2xl border border-border/40 bg-background/30 shadow-[inset_0_1px_0_hsl(var(--foreground)/0.06)] backdrop-blur-[2px]">
        <motion.div
          className="absolute inset-y-0 left-0 z-0 flex items-start will-change-transform"
          style={{ width: `${COUNT * PANEL_VW}vw`, x: trackX }}
        >
          {timeline.map((exp, i) => (
            <JourneyPanel key={`${exp.company}-${exp.period}`} exp={exp} index={i} active={i === activeIndex} />
          ))}
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[230px] overflow-hidden">
          <JourneyVine stageCount={COUNT} progress={trailProgress} futureProgress={futureProgress} activeIndex={activeIndex} />
        </div>
      </div>

      <p className="mt-3 shrink-0 text-right font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        Scroll → travel the path
      </p>
    </div>
  );
}

function JourneyPanel({
  exp,
  index,
  active,
  layout = "desk",
}: {
  exp: (typeof timeline)[number];
  index: number;
  active: boolean;
  layout?: "desk" | "stack";
}) {
  const isPresent = index === COUNT - 1;
  const wrapClass =
    layout === "desk"
      ? "flex w-[88vw] shrink-0 flex-col self-stretch px-[3vw] pb-5 pt-[240px]"
      : "flex w-full flex-col";

  return (
    <article className={wrapClass} aria-label={`${exp.company}, ${exp.role}`}>
      <motion.div
        className={`relative flex min-h-0 w-full max-w-4xl flex-col overflow-hidden rounded-xl border p-5 backdrop-blur-sm transition-[border-color,background-color,box-shadow,filter] duration-500 md:p-6 ${
          active
            ? "border-primary/80 bg-gradient-to-br from-primary/10 via-card to-card shadow-[0_0_0_2px_hsl(var(--primary)/0.12),0_0_44px_-10px_hsl(var(--primary)/0.6)]"
            : "border-border/50 bg-card/80 opacity-55 shadow-sm"
        }`}
        animate={{ scale: active ? 1.015 : 0.96, y: 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
      >
        <div className="flex shrink-0 items-start gap-4 border-b border-border/50 pb-4">
          {exp.logo ? (
            <Image
              src={exp.logo}
              alt=""
              width={48}
              height={48}
              unoptimized={exp.logo.endsWith(".svg")}
              className={`shrink-0 rounded-lg ${exp.logo.endsWith(".svg") ? "bg-white p-2" : ""}`}
            />
          ) : (
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary text-xl font-black text-primary-foreground">
              {exp.company[0]}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary">
              {periodLabel(exp.period, exp.type)}
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight md:text-2xl">
              {isPresent ? (
                <mark className="rounded-sm bg-primary/20 px-1 text-inherit">{exp.role}</mark>
              ) : (
                exp.role
              )}
            </h3>
            <p className="text-base font-medium text-muted-foreground">{exp.company}</p>
          </div>
          <span className={`font-mono text-2xl font-bold tabular-nums ${active ? "text-primary" : "text-muted-foreground/30"}`}>{pad(index + 1)}</span>
        </div>

        <div className={`mt-4 pr-1 [scrollbar-width:thin] ${layout === "desk" ? "min-h-0 flex-1 overflow-y-auto" : ""}`}>
          {exp.summary ? (
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{exp.summary}</p>
          ) : null}
          {exp.points.length > 0 ? (
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
              {exp.points.map((point) => (
                <li key={point.slice(0, 48)} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </motion.div>
    </article>
  );
}

function MobileTimeline() {
  return (
    <div className="px-6 py-16">
      <h2 className="text-4xl font-bold md:text-5xl">
        My <span className="text-primary">Journey</span>
      </h2>
      <p className="mt-2 font-serif text-lg italic text-primary">no straight roots, just branching out</p>
      <ol className="mt-12 space-y-10 border-l-2 border-dashed border-primary/40 pl-6">
        {timeline.map((exp, i) => (
          <li key={`${exp.company}-${exp.period}`} className="relative">
            <span className="absolute -left-[1.9rem] top-1 h-3 w-3 rounded-full bg-primary" aria-hidden />
            <JourneyPanel exp={exp} index={i} active layout="stack" />
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ExperienceSection;