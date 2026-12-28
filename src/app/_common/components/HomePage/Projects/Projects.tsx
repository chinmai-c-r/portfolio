"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import Link from "next/link";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import CosmosField from "../../fx/CosmosField";
import { Reveal } from "../../fx/Reveal";
import LiveSitePreview from "./LiveSitePreview";
import { isLightProjectPreview, PROJECT_PREVIEW_COMPONENTS } from "./projectPreviewMap";
import { projects, type Project } from "./utils";

const NAV_OFFSET = 72;
const COUNT = projects.length;
/** Projects + the closing "full story" portal. */
const STOPS = COUNT + 1;
/** Scroll window used for the intro fly-in, then the flight between portals. */
const INTRO_END = 0.05;
const FLIGHT_END = 0.97;
/** Fraction of each leg where the camera rests on a portal so you can read it. */
const HOLD = 0.42;
/** Distance between portals along the flight path. */
const DEPTH_PX = 1500;

const pad = (n: number) => String(n).padStart(2, "0");
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Scroll progress → continuous camera position (0 = first portal, COUNT = end card). */
const toCameraPos = (v: number) => {
  if (v < INTRO_END) return -1.3 + 1.3 * (1 - (1 - v / INTRO_END) ** 3);
  const raw = clamp01((v - INTRO_END) / (FLIGHT_END - INTRO_END)) * (STOPS - 1);
  const i = Math.min(STOPS - 2, Math.floor(raw));
  const k = clamp01((raw - i - HOLD / 2) / (1 - HOLD));
  return i + k * k * k * (k * (k * 6 - 15) + 10);
};

/** Each portal sits on a loose spiral so the camera banks as it flies. */
const spiral = (i: number) => ({
  side: i % 2 === 0 ? 1 : -1,
  lift: Math.sin(i * 1.7) * 0.5,
});

const ProjectViewport = ({
  project,
  interactive,
  layout = "desk",
}: {
  project: Project;
  interactive: boolean;
  layout?: "desk" | "stack";
}) => {
  const layoutClass = layout === "desk" ? "absolute inset-0 h-full w-full" : "h-full w-full";

  if (project.liveUrl) {
    return <LiveSitePreview url={project.liveUrl} title={`${project.name} live site`} interactive={interactive} className="absolute inset-0 h-full w-full" />;
  }

  if (project.preview) {
    const Preview = PROJECT_PREVIEW_COMPONENTS[project.preview];
    return <Preview interactive={interactive} className={layoutClass} />;
  }
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.images[0]}
        alt=""
        className={`absolute inset-0 h-full w-full ${
          project.images[0].includes("crazy-rep") ? "object-cover object-center" : "object-contain object-center"
        }`}
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent" />
    </>
  );
};

/** Nebula clouds + grain behind everything. Hue-shifted copies of the theme colour. */
const CosmosBackdrop = () => (
  <div className="pointer-events-none absolute inset-0 overflow-clip" aria-hidden>
    <div className="sticky top-0 h-screen w-full overflow-hidden">
      <motion.div
        className="absolute -left-[15%] top-[10%] h-[60vh] w-[60vw] rounded-full bg-primary/25 blur-[120px] hue-rotate-[160deg] will-change-transform"
        animate={{ x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-[10%] bottom-[-10%] h-[65vh] w-[55vw] rounded-full bg-primary/25 blur-[130px] hue-rotate-[220deg] will-change-transform"
        animate={{ x: [0, -90, 0], y: [0, -50, 0], scale: [1.1, 0.95, 1.1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute left-1/2 top-1/2 h-[40vh] w-[40vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[100px]" />
      <CosmosField />
      <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_35%,hsl(var(--background)/0.9)_100%)]" />
    </div>
  </div>
);

/** Concentric rings rushing outward from the vanishing point; faster while warping. */
const Wormhole = ({ warp }: { warp: MotionValue<number> }) => {
  const scale = useTransform(warp, [0, 1], [1, 1.35]);
  const opacity = useTransform(warp, [0, 1], [0.55, 1]);
  return (
    <motion.div
      className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0"
      style={{ scale, opacity }}
      aria-hidden
    >
      {Array.from({ length: 7 }, (_, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 block h-[44vmin] w-[78vmin] rounded-[50%] border border-primary/50 shadow-[0_0_30px_hsl(var(--primary)/0.35),inset_0_0_30px_hsl(var(--primary)/0.25)] will-change-[transform,opacity] motion-safe:animate-[wormhole_7s_linear_infinite]"
          style={{ animationDelay: `${-i}s` }}
        />
      ))}
      <span className="absolute left-1/2 top-1/2 block h-[30vmin] w-[30vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,transparent,hsl(var(--primary)/0.5),transparent_40%,hsl(var(--primary)/0.35),transparent_75%)] blur-2xl will-change-transform motion-safe:animate-[spin_9s_linear_infinite]" />
    </motion.div>
  );
};

/** Corner brackets for the HUD look. */
const Brackets = ({ className = "" }: { className?: string }) => (
  <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
    {[
      "left-0 top-0 border-l-2 border-t-2 rounded-tl-xl",
      "right-0 top-0 border-r-2 border-t-2 rounded-tr-xl",
      "left-0 bottom-0 border-l-2 border-b-2 rounded-bl-xl",
      "right-0 bottom-0 border-r-2 border-b-2 rounded-br-xl",
    ].map((c) => (
      <span key={c} className={`absolute h-6 w-6 border-primary ${c}`} />
    ))}
  </div>
);

/** Spinning iridescent border wrapper. */
const HoloFrame = ({ children, active, className = "" }: { children: ReactNode; active: boolean; className?: string }) => (
  <div className={`relative overflow-hidden rounded-[26px] p-[1.5px] ${className}`}>
    <div
      className={`absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 will-change-transform ${
        active ? "opacity-100 motion-safe:animate-[spin_6s_linear_infinite]" : "opacity-30"
      }`}
      style={{
        background:
          "conic-gradient(from 0deg, hsl(var(--primary)), transparent 25%, hsl(var(--foreground)/0.7) 40%, transparent 55%, hsl(var(--primary)) 75%, transparent 90%, hsl(var(--primary)))",
      }}
      aria-hidden
    />
    <div className="relative h-full w-full overflow-hidden rounded-[25px] bg-background">{children}</div>
  </div>
);

const Portal = ({
  project,
  index,
  cameraPos,
  active,
}: {
  project: Project;
  index: number;
  cameraPos: MotionValue<number>;
  active: boolean;
}) => {
  const { side, lift } = spiral(index);
  const d = useTransform(cameraPos, (p) => index - p);
  const z = useTransform(d, (v) => -v * DEPTH_PX);
  const x = useTransform(d, (v) => `${v * side * 34}vw`);
  const y = useTransform(d, (v) => `${v * (lift * 30 - 14)}vh`);
  const rotateY = useTransform(d, (v) => v * side * -22);
  const rotateZ = useTransform(d, (v) => v * side * 6);
  const opacity = useTransform(d, [-0.6, -0.2, 0, 1.6, 2.5], [0, 1, 1, 0.5, 0]);
  const visibility = useTransform(d, (v) => (v < -0.62 || v > 2.55 ? "hidden" : "visible"));

  return (
    <motion.article
      className="absolute inset-0 m-auto h-[min(62vh,600px)] w-[min(86vw,1240px)]"
      style={{ x, y, z, rotateY, rotateZ, opacity, visibility, willChange: "transform, opacity", pointerEvents: active ? "auto" : "none" }}
      aria-label={`Project ${index + 1}: ${project.name}`}
      aria-hidden={!active}
    >
      <HoloFrame active={active} className="h-full w-full shadow-[0_40px_120px_-30px_hsl(var(--primary)/0.55)]">
        <div className="grid h-full grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 p-6">
          {/* Info side */}
          <div className="relative flex min-h-0 flex-col">
            <span
              className="pointer-events-none absolute -left-2 -top-8 select-none font-black leading-none text-transparent [-webkit-text-stroke:1.5px_hsl(var(--primary)/0.28)] text-[clamp(7rem,15vh,11rem)]"
              aria-hidden
            >
              {pad(index + 1)}
            </span>
            <div className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              World {pad(index + 1)} · {project.kind}
            </div>
            <h3 className="relative mt-[clamp(2.5rem,7vh,4.5rem)] bg-gradient-to-br from-foreground via-foreground to-primary bg-clip-text text-[clamp(1.6rem,4.4vh,2.9rem)] font-bold leading-[1.05] tracking-tight text-transparent">
              {project.name}
            </h3>
            <p className="relative mt-3 min-h-0 overflow-y-auto text-sm leading-relaxed text-muted-foreground [scrollbar-width:thin]">
              {project.summary}
            </p>
            <div className="relative mt-4 flex flex-wrap gap-2">
              {project.technologies.map((t, ti) => (
                <motion.span
                  key={t}
                  className="rounded-full border border-primary/30 bg-primary/5 px-2.5 py-1 font-mono text-[11px] text-foreground/90 transition-colors hover:border-primary hover:bg-primary/15"
                  initial={false}
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                  transition={{ delay: active ? 0.25 + ti * 0.05 : 0 }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
            <div className="relative mt-auto flex items-center gap-4 pt-4">
              {project.link ? (
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_30px_-4px_hsl(var(--primary)/0.8)] transition-transform hover:scale-105"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent group-hover:animate-[shine_0.9s_ease]" />
                  Launch site
                  <span aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </Link>
              ) : null}
              <motion.span
                className="relative rounded-md border border-dashed border-primary/50 px-2.5 py-1 font-mono text-[11px] text-primary"
                animate={active ? { rotate: [-2, 2, -2] } : { rotate: 0 }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                ✦ {project.note}
              </motion.span>
            </div>
          </div>

          {/* Device side */}
          <div className="relative min-h-0">
            <div className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-[0_0_0_1px_hsl(var(--primary)/0.15),0_30px_60px_-20px_rgba(0,0,0,0.7)]">
              <div className="flex h-9 shrink-0 items-center gap-2 border-b border-white/10 bg-zinc-950 px-3">
                <span className="h-2 w-2 rounded-full bg-red-500/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                <span className="ml-1 truncate rounded-md bg-zinc-900 px-2.5 py-1 font-mono text-[10px] text-zinc-400 ring-1 ring-white/10">
                  https://{project.previewUrl}
                </span>
                <span className="ml-auto font-mono text-[9px] uppercase tracking-widest text-emerald-400/70">● live</span>
              </div>
              <div className={`relative min-h-0 flex-1 ${isLightProjectPreview(project.preview) ? "bg-zinc-100" : "bg-zinc-950"}`}>
                <ProjectViewport project={project} interactive={active} />
                {/* Hologram scanlines that sweep once on arrival */}
                {active ? (
                  <motion.span
                    key={`scan-${index}`}
                    className="pointer-events-none absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-primary/30 to-transparent mix-blend-screen"
                    initial={{ top: "-25%" }}
                    animate={{ top: "110%" }}
                    transition={{ duration: 1.1, ease: "easeInOut" }}
                  />
                ) : null}
              </div>
            </div>
            <Brackets className="-inset-2" />
          </div>
        </div>
      </HoloFrame>
    </motion.article>
  );
};

const EndPortal = ({ cameraPos, active }: { cameraPos: MotionValue<number>; active: boolean }) => {
  const d = useTransform(cameraPos, (p) => COUNT - p);
  const z = useTransform(d, (v) => -v * DEPTH_PX);
  const opacity = useTransform(d, [-0.5, 0, 1.6, 2.5], [0, 1, 0.5, 0]);
  const visibility = useTransform(d, (v) => (v > 2.55 ? "hidden" : "visible"));
  return (
    <motion.article
      className="absolute inset-0 m-auto h-[340px] w-[min(90vw,560px)] text-center"
      style={{ z, opacity, visibility, willChange: "transform, opacity", pointerEvents: active ? "auto" : "none" }}
      aria-hidden={!active}
    >
      <HoloFrame active={active} className="h-full shadow-[0_0_120px_-20px_hsl(var(--primary)/0.7)]">
        <div className="flex h-full flex-col items-center justify-center space-y-4 p-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">End of transmission</p>
          <h3 className="text-4xl font-bold tracking-tight">
            Want the <span className="text-primary">full story?</span>
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            These are favourites from client work, side products, and shipped apps—each with its own messy middle.
          </p>
          <Link
            href="#contact-section"
            className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_0_40px_-6px_hsl(var(--primary))] transition-transform hover:scale-105"
          >
            Open a channel
          </Link>
        </div>
      </HoloFrame>
    </motion.article>
  );
};

/** Bottom mission-control bar: planets for each project + a ship riding the camera position. */
const FlightHud = ({
  cameraPos,
  activeIndex,
  warp,
}: {
  cameraPos: MotionValue<number>;
  activeIndex: number;
  warp: MotionValue<number>;
}) => {
  const shipLeft = useTransform(cameraPos, (p) => `${(Math.max(0, Math.min(STOPS - 1, p)) / (STOPS - 1)) * 100}%`);
  const speed = useTransform(warp, (w) => `${(w * 0.99).toFixed(2)}c`);
  const warpOpacity = useTransform(warp, [0.15, 0.5], [0, 1]);
  return (
    <div className="pointer-events-none absolute inset-x-[4vw] bottom-5 z-30 flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
      <div className="w-28 shrink-0">
        <div>Velocity</div>
        <motion.div className="text-sm tabular-nums text-foreground">{speed}</motion.div>
      </div>
      <div className="relative h-8 flex-1">
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-primary/10 via-primary/50 to-primary/10" />
        {Array.from({ length: STOPS }, (_, i) => {
          const isActive = i === activeIndex;
          return (
            <div key={i} className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ left: `${(i / (STOPS - 1)) * 100}%` }}>
              <motion.span
                className={`block rounded-full ${i === COUNT ? "border border-dashed border-primary" : "bg-primary"}`}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                animate={{
                  width: isActive ? 14 : 7,
                  height: isActive ? 14 : 7,
                  opacity: isActive ? 1 : 0.45,
                  boxShadow: isActive ? "0 0 18px hsl(var(--primary))" : "0 0 0 transparent",
                }}
              />
              {isActive ? (
                <motion.span
                  className="absolute left-1/2 top-1/2 block h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/60"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  style={{ borderStyle: "dashed" }}
                />
              ) : null}
            </div>
          );
        })}
        <motion.div className="absolute -top-3 -translate-x-1/2 text-primary" style={{ left: shipLeft }}>
          <svg width="14" height="10" viewBox="0 0 14 10" aria-hidden>
            <path d="M7 10 L0 0 L7 3 L14 0 Z" fill="currentColor" />
          </svg>
        </motion.div>
      </div>
      <div className="w-28 shrink-0 text-right">
        <motion.div className="text-primary" style={{ opacity: warpOpacity }}>
          ⟫ Warping
        </motion.div>
        <div>Scroll to fly</div>
      </div>
    </div>
  );
};

const MobileWorkList = () => (
  <div className="mx-auto max-w-2xl space-y-10 lg:hidden">
    {projects.map((p, i) => (
      <Reveal key={p.name} delay={i * 0.06}>
        <HoloFrame active>
          <article className="overflow-hidden">
            <div className={`relative aspect-[16/10] overflow-hidden ${isLightProjectPreview(p.preview) ? "bg-zinc-100" : "bg-zinc-900"}`}>
              <ProjectViewport project={p} interactive layout="stack" />
            </div>
            <div className="space-y-3 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                World {pad(i + 1)} / {pad(COUNT)} · {p.kind}
              </p>
              <h3 className="text-2xl font-bold text-foreground">{p.name}</h3>
              <p className="text-sm text-muted-foreground">{p.summary}</p>
              <div className="flex flex-wrap gap-2">
                {p.technologies.map((t) => (
                  <span key={t} className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs text-primary">
                    {t}
                  </span>
                ))}
              </div>
              {p.link && (
                <Link href={p.link} target="_blank" className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                  Launch site <span aria-hidden>↗</span>
                </Link>
              )}
            </div>
          </article>
        </HoloFrame>
      </Reveal>
    ))}
  </div>
);

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [useDesk, setUseDesk] = useState(false);
  const [deskReady, setDeskReady] = useState(false);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 60, damping: 18 });
  const smoothTiltY = useSpring(tiltY, { stiffness: 60, damping: 18 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  // Spring-smoothed scroll so wheel "steps" turn into one continuous glide.
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.7, restDelta: 0.00005 });
  const cameraPos = useTransform(smoothProgress, toCameraPos);
  const camVelocity = useVelocity(cameraPos);
  const warp = useSpring(
    useTransform(camVelocity, (v) => clamp01(Math.abs(v) / 2.5)),
    { stiffness: 120, damping: 24 },
  );

  // Camera banks with the mouse and rolls a little while warping.
  const stageRotateY = useTransform(smoothTiltX, (v) => v * 8);
  const stageRotateX = useTransform(smoothTiltY, (v) => v * -6);
  const headerY = useTransform(smoothProgress, [0, INTRO_END], [30, 0]);
  const headerOpacity = useTransform(smoothProgress, [0, INTRO_END * 0.8], [0.4, 1]);

  useMotionValueEvent(cameraPos, "change", (p) => {
    setActiveIndex(Math.max(0, Math.min(COUNT, Math.round(p))));
  });

  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setUseDesk(mq.matches && !reduce.matches);
    sync();
    setDeskReady(true);
    mq.addEventListener("change", sync);
    reduce.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, []);

  const activeName = activeIndex < COUNT ? projects[activeIndex].name : "Full story";

  return (
    <section
      id="portfolio-section"
      ref={sectionRef}
      className="relative isolate overflow-x-clip border-y border-border/40 bg-background"
      aria-label="Selected work"
      style={deskReady && useDesk ? { height: `${STOPS * 100}vh` } : undefined}
    >
      <style>{`
        @keyframes wormhole {
          0% { transform: translate(-50%, -50%) scale(0.05); opacity: 0; }
          15% { opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(2.6); opacity: 0; }
        }
        @keyframes shine { to { transform: translateX(100%); } }
      `}</style>
      <CosmosBackdrop />

      <div className="relative px-6 pb-24 pt-20 lg:hidden">
        <Reveal>
          <header className="mb-12 text-center">
            <h2 className="text-4xl font-bold md:text-5xl">
              Selected <span className="text-primary">work</span>
            </h2>
            <p className="mt-3 text-sm uppercase tracking-widest text-muted-foreground">
              {COUNT} handpicked builds · not the full archive
            </p>
          </header>
        </Reveal>
        <MobileWorkList />
      </div>

      {deskReady && useDesk && (
        <div
          ref={stickRef}
          className="sticky z-10 flex flex-col overflow-hidden max-lg:hidden"
          style={{ top: NAV_OFFSET, height: `calc(100vh - ${NAV_OFFSET}px)` }}
          onPointerMove={(e) => {
            const rect = stickRef.current?.getBoundingClientRect();
            if (!rect) return;
            tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
            tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
          }}
          onPointerLeave={() => {
            tiltX.set(0);
            tiltY.set(0);
          }}
        >
          <motion.header
            className="relative z-30 flex shrink-0 items-end gap-6 px-[4vw] pt-6"
            style={{ y: headerY, opacity: headerOpacity }}
          >
            <div className="shrink-0">
              <h2 className="text-[clamp(1.85rem,4vw,3rem)] font-bold leading-none tracking-tight">
                Selected <em className="text-primary not-italic">work</em>
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="text-primary">✦</span> {COUNT} handpicked builds · not the full archive
              </p>
            </div>
            <div className="flex min-w-0 flex-1 items-baseline justify-end gap-4 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <span className="shrink-0 tabular-nums">
                <b className="text-foreground">{activeIndex < COUNT ? pad(activeIndex + 1) : "✦"}</b> / {pad(COUNT)}
              </span>
              <motion.span
                key={activeName}
                className="truncate text-right text-foreground"
                initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              >
                {activeName}
              </motion.span>
            </div>
          </motion.header>

          <div className="relative min-h-0 flex-1 [perspective:1400px]">
            <Wormhole warp={warp} />
            <motion.div
              className="absolute inset-0 [transform-style:preserve-3d]"
              style={{
                rotateX: stageRotateX,
                rotateY: stageRotateY,
              }}
            >
              {projects.map((p, i) => (
                <Portal key={p.name} project={p} index={i} cameraPos={cameraPos} active={i === activeIndex} />
              ))}
              <EndPortal cameraPos={cameraPos} active={activeIndex === COUNT} />
            </motion.div>
          </div>

          <div className="h-16 shrink-0" />
          <FlightHud cameraPos={cameraPos} activeIndex={activeIndex} warp={warp} />
        </div>
      )}
    </section>
  );
};

export default Projects;
