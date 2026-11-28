"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import ParticleField from "../../fx/ParticleField";
import { Reveal } from "../../fx/Reveal";
import AutodeskMarketplacePreview from "./AutodeskMarketplacePreview";
import { projects, type Project } from "./utils";

const CODE_RAIN = [
  'git commit -m "publisher wizard ship"',
  "pnpm test -- --coverage",
  "await redis.set(cacheKey, metrics, 'EX', 300);",
  "export const listingSchema = z.object({ ... });",
  "useQuery({ queryKey: ['analytics', orgId] })",
  "kubectl rollout status deploy/marketplace-web",
];

const WorkSectionBackdrop = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden"
    aria-hidden
  >
    <ParticleField className="opacity-40" />
    <div
      className="absolute inset-0 opacity-[0.35]"
      style={{
        backgroundImage: `
          linear-gradient(hsl(var(--primary) / 0.04) 1px, transparent 1px),
          linear-gradient(90deg, hsl(var(--primary) / 0.04) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
      }}
    />
    <div className="absolute -left-1/4 top-0 h-[70%] w-1/2 rounded-full bg-primary/10 blur-[140px]" />
    <div className="absolute -right-1/4 bottom-0 h-[60%] w-1/2 rounded-full bg-primary/5 blur-[120px]" />
    {CODE_RAIN.map((line, i) => (
      <motion.p
        key={line}
        className="absolute font-mono text-[10px] tracking-tight text-primary/15 md:text-[11px]"
        style={{
          left: `${6 + (i % 3) * 28}%`,
          top: `${12 + i * 14}%`,
        }}
        animate={{
          opacity: [0.12, 0.28, 0.12],
          x: [0, i % 2 === 0 ? 8 : -8, 0],
        }}
        transition={{
          duration: 5 + i * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {line}
      </motion.p>
    ))}
    <motion.div
      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      animate={{ opacity: [0.2, 0.6, 0.2] }}
      transition={{ duration: 3, repeat: Infinity }}
    />
  </div>
);

const DeskAtmosphere = () => (
  <div
    className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
    aria-hidden
  >
    <div
      className="absolute inset-0 opacity-40"
      style={{
        background:
          "repeating-linear-gradient(90deg, rgba(255,255,255,.03) 0 1px, transparent 1px 28px), repeating-linear-gradient(0deg, rgba(255,255,255,.02) 0 1px, transparent 1px 28px)",
      }}
    />
    <motion.div
      className="absolute left-0 right-0 h-24 bg-gradient-to-b from-primary/10 to-transparent"
      animate={{ opacity: [0.35, 0.7, 0.35] }}
      transition={{ duration: 4, repeat: Infinity }}
    />
    <div className="absolute bottom-4 left-6 font-mono text-[9px] uppercase tracking-[0.2em] text-white/20">
      {"// scroll hijack · framer-motion · desk v2"}
    </div>
    <div className="absolute bottom-4 right-6 font-mono text-[9px] text-emerald-400/30">
      build: portfolio ──● live
    </div>
  </div>
);

const PANEL_VW = 92;
const PAN_START = 0.08;
const PAN_END = 0.92;
const NAV_OFFSET = 72;
const COUNT = projects.length;

const pad = (n: number) => String(n).padStart(2, "0");

const ProjectViewport = ({
  project,
  interactive,
}: {
  project: Project;
  interactive: boolean;
}) => {
  if (project.preview === "autodesk-marketplace") {
    return (
      <AutodeskMarketplacePreview
        interactive={interactive}
        className="absolute inset-0 h-full w-full"
      />
    );
  }
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.images[0]}
        alt=""
        className={`absolute inset-0 h-full w-full ${
          project.images[0].includes("crazy-rep")
            ? "object-cover object-center"
            : "object-contain object-center"
        }`}
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.05] via-transparent to-transparent" />
    </>
  );
};

const ScrollArrow = () => (
  <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden>
    <path
      d="M1 5 H16 M12 1 L16 5 L12 9"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

type PanelProps = {
  index: number;
  active: boolean;
};

const WorkPanel = ({
  project,
  index,
  active,
}: PanelProps & { project: (typeof projects)[number] }) => {
  const rotatePaper = index % 2 === 0 ? 1.2 : -1.4;
  const rotateDevice = index % 2 === 0 ? -1.5 : 1.5;

  return (
    <article
      className="absolute inset-y-0 w-[92vw] shrink-0 px-[4vw]"
      style={{ left: `${index * PANEL_VW}vw` }}
      aria-label={`Project ${index + 1}: ${project.name}`}
    >
      <motion.div
        className="relative h-full w-full"
        animate={{ opacity: active ? 1 : 0.55 }}
        transition={{ duration: 0.35 }}
      >
        <motion.div
          className={`absolute left-[4%] top-[10%] z-[3] flex h-auto max-h-[76%] w-[min(38%,480px)] max-w-full flex-col overflow-y-auto rounded-md border border-border/40 bg-card p-5 text-card-foreground shadow-[8px_14px_0_rgba(0,0,0,0.12)] md:p-6 ${
            active ? "lg:shadow-[16px_28px_30px_-8px_rgba(0,0,0,0.2)]" : ""
          }`}
          style={{
            rotate: active ? 0 : rotatePaper,
            translateZ: active ? 30 : 8,
          }}
          whileHover={active ? { y: -6, rotate: 0 } : undefined}
        >
          <span
            className="absolute -top-2.5 left-8 h-11 w-4 rounded-t-lg border-[3px] border-b-0 border-muted-foreground/50"
            aria-hidden
          />
          <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-primary">
            <span>Project {pad(index + 1)}</span>
            <span className="text-muted-foreground">
              {project.technologies[0]}
            </span>
          </div>
          <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-[clamp(1.5rem,4.2vh,2.75rem)]">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm max-lg:hidden">
            <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              What
            </dt>
            <dd>{project.kind}</dd>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              Stack
            </dt>
            <dd>{project.technologies.slice(0, 4).join(" · ")}</dd>
          </dl>
          <div className="mt-4 flex flex-wrap gap-2 pb-1 max-lg:hidden">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="rounded-full border border-border px-2.5 py-1 text-xs"
              >
                {t}
              </span>
            ))}
          </div>
          {project.link ? (
            <Link
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Visit live site
              <span aria-hidden>↗</span>
            </Link>
          ) : null}
        </motion.div>

        <motion.div
          className="absolute bottom-[10%] left-[41%] right-[2%] top-[10%] z-[2] hidden rounded-[22px] border border-border/60 bg-zinc-950 p-2 shadow-[12px_20px_0_rgba(0,0,0,0.28)] lg:block"
          style={{
            rotate: rotateDevice,
          }}
          whileHover={active ? { scale: 1.02, rotate: 0 } : undefined}
        >
          <div className="flex h-full min-h-0 w-full flex-col overflow-hidden rounded-2xl bg-zinc-900 ring-1 ring-white/5">
            <div className="flex h-9 shrink-0 items-center gap-2 border-b border-white/10 bg-zinc-950 px-3">
              <span className="h-2 w-2 rounded-full bg-red-500/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              <span className="ml-1 truncate rounded-md bg-zinc-900 px-2.5 py-1 font-mono text-[10px] text-zinc-400 ring-1 ring-white/10">
                https://{project.previewUrl}
              </span>
            </div>
            <div
              className={`relative min-h-0 flex-1 ${
                project.preview === "autodesk-marketplace"
                  ? "bg-zinc-100"
                  : "bg-zinc-950"
              }`}
            >
              <ProjectViewport project={project} interactive={active} />
            </div>
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-[8%] left-[43%] z-[4] hidden max-w-[150px] rotate-[-5deg] bg-amber-200/90 px-3 py-3 text-center text-sm italic text-amber-950 shadow-md lg:block dark:bg-amber-300/90"
          animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.5 }}
          style={{ rotate: index % 2 === 0 ? 6 : -5 }}
        >
          {project.note}
        </motion.div>
      </motion.div>
    </article>
  );
};

const MobileWorkList = () => (
  <div className="mx-auto max-w-2xl space-y-10 lg:hidden">
    {projects.map((p, i) => (
      <Reveal key={p.name} delay={i * 0.06}>
        <article className="overflow-hidden rounded-2xl border bg-secondary/50">
          <div
            className={`relative aspect-[16/10] overflow-hidden ${
              p.preview === "autodesk-marketplace"
                ? "bg-zinc-100"
                : "bg-zinc-900"
            }`}
          >
            {p.preview === "autodesk-marketplace" ? (
              <AutodeskMarketplacePreview
                interactive
                className="h-full w-full"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={p.images[0]}
                alt=""
                className="h-full w-full object-cover object-top"
              />
            )}
          </div>
          <div className="space-y-3 p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              {pad(i + 1)} / {pad(COUNT)} · {p.kind}
            </p>
            <h3 className="text-2xl font-bold text-foreground">{p.name}</h3>
            <p className="text-sm text-muted-foreground">{p.summary}</p>
            <div className="flex flex-wrap gap-2">
              {p.technologies.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-primary/10 px-2.5 py-1 text-xs text-primary"
                >
                  {t}
                </span>
              ))}
            </div>
            {p.link && (
              <Link
                href={p.link}
                target="_blank"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary"
              >
                Visit live site <span aria-hidden>↗</span>
              </Link>
            )}
          </div>
        </article>
      </Reveal>
    ))}
  </div>
);

const Projects = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stickRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [headerOpacity, setHeaderOpacity] = useState(0);
  const [useDesk, setUseDesk] = useState(false);
  const [deskReady, setDeskReady] = useState(false);

  const tiltX = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, { stiffness: 80, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const lastProjectPan = ((COUNT - 1) / (COUNT + 1)) * 100;
  const endCardPan = (COUNT / (COUNT + 1)) * 100;
  const deskX = useTransform(
    scrollYProgress,
    [PAN_START, PAN_END * 0.9, PAN_END],
    ["0%", `-${lastProjectPan}%`, `-${endCardPan}%`],
  );
  const planeRotateX = useTransform(scrollYProgress, [0, 0.12], [12, 4]);
  const planeRotateY = useTransform(smoothTiltX, (v) => v * 4);
  const planeScale = useTransform(scrollYProgress, [0, 0.12], [0.96, 1]);
  const panProgress = useTransform(scrollYProgress, (v) =>
    Math.max(0, Math.min(1, (v - PAN_START) / (PAN_END - PAN_START))),
  );
  const scrollHintOpacity = useTransform(scrollYProgress, (v) => {
    const eased = 1 - (1 - Math.min(1, Math.max(0, v / 0.13))) ** 3;
    const u = Math.max(0, Math.min(1, (v - PAN_START) / (PAN_END - PAN_START)));
    return eased * (u > 0.92 ? 0 : 1);
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const eased = 1 - (1 - Math.min(1, Math.max(0, v / 0.13))) ** 3;
    setHeaderOpacity(eased);
    const u = Math.max(0, Math.min(1, (v - PAN_START) / (PAN_END - PAN_START)));
    setActiveIndex(Math.min(COUNT - 1, Math.round(u * (COUNT - 1))));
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

  const activeProject = projects[activeIndex];

  return (
    <section
      id="portfolio-section"
      ref={sectionRef}
      className="relative isolate overflow-x-clip border-y border-border/40 bg-gradient-to-b from-background via-secondary/40 to-background pt-12 lg:pt-16"
      aria-label="Selected work"
      style={deskReady && useDesk ? { height: `${(COUNT + 1) * 92}vh` } : undefined}
    >
      <WorkSectionBackdrop />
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
          className="relative z-10 sticky flex max-lg:hidden flex-col overflow-x-clip"
          style={{ top: NAV_OFFSET, height: `calc(100vh - ${NAV_OFFSET}px)` }}
          onPointerMove={(e) => {
            const rect = stickRef.current?.getBoundingClientRect();
            if (!rect) return;
            tiltX.set(e.clientX / rect.width - 0.5);
          }}
          onPointerLeave={() => {
            tiltX.set(0);
          }}
        >
          <motion.header
            className="z-20 flex shrink-0 items-end gap-6 px-[4vw] py-3 lg:gap-10"
            style={{ opacity: Math.max(headerOpacity, 0.92) }}
          >
            <div className="shrink-0">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Selected <span className="text-primary">work</span>
              </h2>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="text-primary">✦</span> {COUNT} handpicked
                builds · not the full archive
              </p>
            </div>
            <div className="hidden min-w-0 flex-1 flex-col gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground md:flex">
              <div className="flex min-w-0 items-baseline justify-end gap-4">
                <span className="shrink-0 tabular-nums">
                  <b className="text-foreground">{pad(activeIndex + 1)}</b> /{" "}
                  {pad(COUNT)}
                </span>
                <span className="min-w-0 text-balance text-right text-foreground lg:whitespace-nowrap">
                  {activeProject.name}
                </span>
              </div>
              <span className="h-0.5 w-full overflow-hidden rounded-full bg-border">
                <motion.span
                  className="block h-full w-full origin-left rounded-full bg-primary will-change-transform"
                  style={{ scaleX: panProgress }}
                />
              </span>
            </div>
          </motion.header>

          <motion.div
            className="relative min-h-0 w-full flex-1 [transform-style:preserve-3d]"
            style={{
              rotateX: planeRotateX,
              rotateY: planeRotateY,
              scale: planeScale,
              transformPerspective: 1400,
            }}
          >
            <div className="absolute inset-x-[3vw] top-1/2 h-[min(54vh,580px)] min-h-[400px] -translate-y-1/2 overflow-x-clip overflow-y-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black shadow-[0_50px_80px_-30px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,.06)]">
              <DeskAtmosphere />
              <motion.div
                className="absolute inset-y-0 left-0 h-full will-change-transform"
                style={{
                  width: `${(COUNT + 1) * PANEL_VW}vw`,
                  x: deskX,
                }}
              >
                {projects.map((p, i) => (
                  <WorkPanel
                    key={p.name}
                    project={p}
                    index={i}
                    active={i === activeIndex}
                  />
                ))}
                <article
                  className="absolute inset-y-0 flex w-[92vw] items-center justify-center px-[4vw] text-center text-primary-foreground"
                  style={{ left: `${COUNT * PANEL_VW}vw` }}
                >
                  <div className="max-w-md space-y-4 rounded-2xl border border-white/10 bg-zinc-900/80 p-10 backdrop-blur-sm">
                    <p className="font-mono text-xs uppercase tracking-widest text-white/60">
                      Highlight reel
                    </p>
                    <h3 className="text-4xl font-bold">
                      Want the <span className="text-primary">full story?</span>
                    </h3>
                    <p className="text-sm leading-relaxed text-white/75">
                      These are favourites from client work, side products, and
                      shipped apps—each with its own messy middle.
                    </p>
                    <Link
                      href="#contact-section"
                      className="inline-flex rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                    >
                      Let&apos;s talk
                    </Link>
                  </div>
                </article>
              </motion.div>
              <div
                className="pointer-events-none absolute inset-0 opacity-40 mix-blend-screen"
                style={{
                  background:
                    "linear-gradient(118deg,transparent 0 18%,hsl(var(--primary) / 0.08) 18% 30%,transparent 30%)",
                }}
              />
            </div>
          </motion.div>

          <motion.p
            className="absolute bottom-4 right-[4vw] z-20 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"
            style={{ opacity: scrollHintOpacity }}
          >
            Scroll to flip through
            <motion.span
              animate={{ x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6 }}
            >
              <ScrollArrow />
            </motion.span>
          </motion.p>
        </div>
      )}
    </section>
  );
};

export default Projects;
