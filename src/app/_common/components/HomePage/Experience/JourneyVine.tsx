"use client";

import {
  motion,
  useMotionTemplate,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import {
  JOURNEY_VINE_D,
  JOURNEY_VIEWBOX,
  lenAtX,
  leafPath,
  pointAt,
  stageXs,
} from "./journeyPath";

type JourneyVineProps = {
  stageCount: number;
  /** Scroll progress across the journey, 0 → 1 */
  progress: MotionValue<number>;
  /** 0 → 1 while the trail continues past the last role */
  futureProgress: MotionValue<number>;
  activeIndex: number;
};

type StopPoint = { len: number; x: number; y: number };
type Sprout = {
  /** Path length at which the sprout starts growing */
  at: number;
  d: string;
  tipX: number;
  tipY: number;
  tipRot: number;
  big: boolean;
};

/** Fraction of the gap between roles during which the trail rests at a stop. */
const HALT_HOLD = 0.4;
/** Distance (path px) over which a sprout grows once the comet passes it. */
const SPROUT_GROW = 70;
const SPROUT_EVERY = 64;
const TRAIL_SPARKS = 7;

/** Deterministic pseudo-random so sprouts don't jump around between renders. */
const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export default function JourneyVine({
  stageCount,
  progress,
  futureProgress,
  activeIndex,
}: JourneyVineProps) {
  const measureRef = useRef<SVGPathElement>(null);
  const [pathLen, setPathLen] = useState(0);
  const [sprouts, setSprouts] = useState<Sprout[]>([]);

  const [stops, setStops] = useState<StopPoint[]>([]);
  const stopsRef = useRef<StopPoint[]>([]);
  stopsRef.current = stops;

  const [endPt, setEndPt] = useState<StopPoint | null>(null);
  const endRef = useRef<StopPoint | null>(null);
  endRef.current = endPt;

  /** Piecewise progress: glide between stops, then hold (halt) at each one. */
  const grownPx = useTransform([progress, futureProgress], ([u, f]: number[]) => {
    const pts = stopsRef.current;
    const n = pts.length;
    if (n === 0) return 0;
    const end = endRef.current;
    if (end && f > 0) {
      const last = pts[n - 1].len;
      return last + (end.len - last) * Math.min(1, f);
    }
    if (n === 1) return pts[0].len;
    const gap = 1 / (n - 1);
    const hold = (gap * HALT_HOLD) / 2;
    const pos = Math.max(0, Math.min(1, u));
    const i = Math.min(n - 2, Math.floor(pos / gap));
    const from = i * gap + hold;
    const to = (i + 1) * gap - hold;
    if (pos <= from) return pts[i].len;
    if (pos >= to) return pts[i + 1].len;
    const k = (pos - from) / (to - from);
    const eased = k * k * (3 - 2 * k);
    return pts[i].len + (pts[i + 1].len - pts[i].len) * eased;
  });
  const dashArray = useMotionTemplate`${grownPx} ${pathLen}`;
  const fadeIn = useTransform(progress, [0, 0.08], [0.6, 1]);

  useLayoutEffect(() => {
    const vine = measureRef.current;
    if (!vine) return;

    const measure = () => {
      const L = vine.getTotalLength();
      if (!L) return;
      setPathLen(L);

      const stopPts: StopPoint[] = stageXs(stageCount).map((sx) => {
        const len = lenAtX(vine, sx, L);
        const pt = vine.getPointAtLength(len);
        return { len, x: pt.x, y: pt.y };
      });
      setStops(stopPts);
      const endLen = lenAtX(vine, 1340, L);
      const endPoint = vine.getPointAtLength(endLen);
      setEndPt({ len: endLen, x: endPoint.x, y: endPoint.y });

      // Curly side-branches: small ones along the way, bigger ones at each role.
      const out: Sprout[] = [];
      const addSprout = (l: number, side: 1 | -1, size: number, seed: number, big: boolean) => {
        const p = pointAt(vine, l, L);
        const rad = (p.t * Math.PI) / 180;
        const tx = Math.cos(rad);
        const ty = Math.sin(rad);
        const nx = -ty * side;
        const ny = tx * side;
        const lean = 0.35 + rand(seed) * 0.5;
        const curl = (rand(seed + 1) - 0.5) * 1.4;
        const ex = p.x + (nx + tx * lean) * size;
        const ey = p.y + (ny + ty * lean) * size;
        const c1x = p.x + nx * size * 0.55;
        const c1y = p.y + ny * size * 0.55;
        const c2x = ex - (tx * curl - nx * 0.2) * size * 0.5;
        const c2y = ey - (ty * curl - ny * 0.2) * size * 0.5;
        const tipRot = (Math.atan2(ey - c2y, ex - c2x) * 180) / Math.PI + 90;
        out.push({
          at: l,
          d: `M${p.x.toFixed(1)} ${p.y.toFixed(1)} C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`,
          tipX: ex,
          tipY: ey,
          tipRot,
          big,
        });
      };

      let si = 0;
      for (let l = SPROUT_EVERY * 0.7; l < endLen - 10; l += SPROUT_EVERY) {
        if (stopPts.some((sp) => Math.abs(sp.len - l) < 34)) continue;
        const side = si % 2 === 0 ? 1 : -1;
        addSprout(l, side, 18 + rand(si) * 16, si * 3.1, false);
        si += 1;
      }
      stopPts.forEach((sp, i) => {
        // Only branch downward-ish at roles so the number label above stays clear.
        addSprout(sp.len - 6, 1, 40 + rand(i + 50) * 14, i * 7.7 + 100, true);
        addSprout(sp.len + 6, 1, 30 + rand(i + 80) * 12, i * 9.3 + 200, true);
      });
      setSprouts(out);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [stageCount]);

  return (
    <motion.div className="pointer-events-none relative h-full w-full text-foreground" style={{ opacity: fadeIn }}>
      <svg
        viewBox={`0 0 ${JOURNEY_VIEWBOX.w} ${JOURNEY_VIEWBOX.h}`}
        className="h-full w-full overflow-hidden"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <defs>
          <filter id="jv-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="jv-glow-big" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <linearGradient id="jv-stroke" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
            <stop offset="0.6" stopColor="hsl(var(--primary))" />
            <stop offset="1" stopColor="hsl(var(--foreground))" />
          </linearGradient>
          {/* Only the travelled part of the path shows the flowing energy dashes. */}
          <mask id="jv-grown" maskUnits="userSpaceOnUse">
            <motion.path
              d={JOURNEY_VINE_D}
              fill="none"
              stroke="white"
              strokeWidth={10}
              strokeLinecap="round"
              style={{ strokeDasharray: dashArray }}
            />
          </mask>
        </defs>

        <path ref={measureRef} d={JOURNEY_VINE_D} fill="none" stroke="transparent" strokeWidth={1} />

        {/* Unexplored road */}
        <path
          d={JOURNEY_VINE_D}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.22}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeDasharray="1 9"
          className="text-foreground"
        />

        {/* Sprouts sit under the main stem */}
        <g>
          {sprouts.map((s, i) => (
            <SproutBranch key={i} sprout={s} grownPx={grownPx} />
          ))}
        </g>

        {/* Travelled stem: glow + gradient + flowing energy */}
        <motion.path
          d={JOURNEY_VINE_D}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeOpacity={0.5}
          strokeWidth={8}
          strokeLinecap="round"
          filter="url(#jv-glow-big)"
          style={{ strokeDasharray: dashArray }}
        />
        <motion.path
          d={JOURNEY_VINE_D}
          fill="none"
          stroke="url(#jv-stroke)"
          strokeWidth={3}
          strokeLinecap="round"
          style={{ strokeDasharray: dashArray }}
        />
        <g mask="url(#jv-grown)">
          <path
            d={JOURNEY_VINE_D}
            fill="none"
            stroke="hsl(var(--primary-foreground))"
            strokeOpacity={0.85}
            strokeWidth={1.4}
            strokeLinecap="round"
            strokeDasharray="6 22"
            className="motion-safe:animate-[jv-flow_1.4s_linear_infinite]"
          />
        </g>

        {endPt ? <FutureMarker point={endPt} grownPx={grownPx} /> : null}

        {stops.map((stop, idx) => (
          <StopMarker key={idx} stop={stop} index={idx} grownPx={grownPx} active={idx === activeIndex} />
        ))}

        {pathLen > 0 ? <Comet pathRef={measureRef} grownPx={grownPx} pathLen={pathLen} /> : null}
      </svg>
      <style>{`@keyframes jv-flow { to { stroke-dashoffset: -28; } }`}</style>
    </motion.div>
  );
}

function SproutBranch({ sprout, grownPx }: { sprout: Sprout; grownPx: MotionValue<number> }) {
  const grow = useTransform(grownPx, (len) =>
    Math.max(0, Math.min(1, (len - sprout.at + (sprout.big ? SPROUT_GROW : 0)) / SPROUT_GROW)),
  );
  const leafScale = useTransform(grow, [0.6, 1], [0, 1]);
  const opacity = useTransform(grow, [0, 0.05], [0, 1]);

  return (
    <motion.g style={{ opacity }}>
      <motion.path
        d={sprout.d}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeOpacity={sprout.big ? 0.9 : 0.6}
        strokeWidth={sprout.big ? 2 : 1.3}
        strokeLinecap="round"
        style={{ pathLength: grow }}
      />
      <g transform={`translate(${sprout.tipX.toFixed(1)} ${sprout.tipY.toFixed(1)}) rotate(${sprout.tipRot.toFixed(1)})`}>
        <motion.g style={{ scale: leafScale, originX: 0.5, originY: sprout.big ? 0.5 : 1 }}>
          {sprout.big ? (
            <>
              {[0, 60, 120, 180, 240, 300].map((r) => (
                <path
                  key={r}
                  d={leafPath(11)}
                  transform={`rotate(${r})`}
                  fill="hsl(var(--primary))"
                  fillOpacity={0.75}
                />
              ))}
              <circle r={3} fill="hsl(var(--background))" stroke="hsl(var(--primary))" strokeWidth={1.5} />
            </>
          ) : (
            <path d={leafPath(8)} fill="hsl(var(--primary))" fillOpacity={0.55} />
          )}
        </motion.g>
      </g>
    </motion.g>
  );
}

/** Glowing head that rides the tip of the travelled path, trailing sparks. */
function Comet({
  pathRef,
  grownPx,
  pathLen,
}: {
  pathRef: RefObject<SVGPathElement | null>;
  grownPx: MotionValue<number>;
  pathLen: number;
}) {
  const at = (l: number) => {
    const p = pathRef.current;
    if (!p) return { x: 0, y: 0 };
    return p.getPointAtLength(Math.max(0, Math.min(pathLen, l)));
  };
  const x = useTransform(grownPx, (l) => at(l).x);
  const y = useTransform(grownPx, (l) => at(l).y);

  return (
    <g>
      {Array.from({ length: TRAIL_SPARKS }, (_, k) => (
        <TrailSpark key={k} k={k + 1} at={at} grownPx={grownPx} />
      ))}
      <motion.g style={{ x, y }}>
        <circle r={14} fill="hsl(var(--primary))" opacity={0.55} filter="url(#jv-glow-big)" />
        <motion.circle
          r={9}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={1.5}
          strokeDasharray="4 5"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <circle r={4.5} fill="hsl(var(--primary-foreground))" stroke="hsl(var(--primary))" strokeWidth={2} />
      </motion.g>
    </g>
  );
}

function TrailSpark({
  k,
  at,
  grownPx,
}: {
  k: number;
  at: (l: number) => { x: number; y: number };
  grownPx: MotionValue<number>;
}) {
  // Each spark lags behind the head and jitters off the path a little.
  const lag = k * 9;
  const jitter = (k % 2 ? 1 : -1) * (2 + k * 0.6);
  const x = useTransform(grownPx, (l) => at(l - lag).x);
  const y = useTransform(grownPx, (l) => at(l - lag).y + Math.sin(l * 0.08 + k) * jitter);
  const opacity = useTransform(grownPx, (l) => (l > lag ? 0.9 - k * 0.11 : 0));
  return <motion.circle r={Math.max(0.8, 3 - k * 0.35)} fill="hsl(var(--primary))" style={{ x, y, opacity }} />;
}

function StopMarker({
  stop,
  index,
  grownPx,
  active,
}: {
  stop: StopPoint;
  index: number;
  grownPx: MotionValue<number>;
  active: boolean;
}) {
  const reached = useTransform(grownPx, (len): number => (len >= stop.len - 0.5 ? 1 : 0));
  const ringOpacity = useTransform(reached, [0, 1], [0.35, 1]);
  const dotScale = useTransform(reached, [0, 1], [0, 1]);

  return (
    <g transform={`translate(${stop.x} ${stop.y})`}>
      {active ? (
        <>
          {/* Bloom: petals spring open and slowly spin */}
          <motion.g
            key={`bloom-${index}`}
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 270 }}
            transition={{
              scale: { type: "spring", stiffness: 260, damping: 12 },
              rotate: { duration: 24, repeat: Infinity, ease: "linear" },
            }}
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
              <path
                key={r}
                d={leafPath(22)}
                transform={`rotate(${r})`}
                fill="hsl(var(--primary))"
                fillOpacity={0.22}
                stroke="hsl(var(--primary))"
                strokeOpacity={0.6}
                strokeWidth={1}
              />
            ))}
          </motion.g>
          <SparkBurst key={`burst-${index}`} />
        </>
      ) : null}
      <motion.circle
        r={11}
        fill="hsl(var(--background))"
        stroke="hsl(var(--primary))"
        strokeWidth={3}
        style={{ opacity: ringOpacity }}
      />
      <motion.circle r={active ? 6 : 4.5} fill="hsl(var(--primary))" style={{ scale: dotScale }} />
      <motion.g
        animate={{ y: active ? -8 : 0, scale: active ? 1.2 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
      >
        <text
          y={-24}
          textAnchor="middle"
          className={`${active ? "fill-primary" : "fill-muted-foreground"} font-mono`}
          fontSize={13}
          fontWeight={active ? 700 : 400}
          letterSpacing={1.5}
        >
          {String(index + 1).padStart(2, "0")}
        </text>
      </motion.g>
    </g>
  );
}

/** One-shot firework when you arrive at a role. Remounts (and replays) per arrival. */
function SparkBurst() {
  const rays = 14;
  return (
    <g>
      <motion.circle
        r={12}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth={2}
        initial={{ scale: 1, opacity: 0.9 }}
        animate={{ scale: 4, opacity: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      />
      {Array.from({ length: rays }, (_, i) => {
        const a = (i / rays) * Math.PI * 2 + rand(i) * 0.3;
        const dist = 34 + rand(i + 9) * 26;
        return (
          <motion.circle
            key={i}
            r={i % 3 === 0 ? 2.6 : 1.7}
            fill={i % 2 ? "hsl(var(--primary))" : "hsl(var(--foreground))"}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos(a) * dist, y: Math.sin(a) * dist + 8, opacity: 0 }}
            transition={{ duration: 0.8 + rand(i + 3) * 0.4, ease: [0.2, 0.8, 0.3, 1] }}
          />
        );
      })}
      {/* Gentle pulse while you linger */}
      <motion.circle
        r={11}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth={2}
        initial={{ scale: 1, opacity: 0.8 }}
        animate={{ scale: 2.2, opacity: 0 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.6 }}
      />
    </g>
  );
}

function FutureMarker({ point, grownPx }: { point: StopPoint; grownPx: MotionValue<number> }) {
  const opacity = useTransform(grownPx, (len): number => (len >= point.len - 0.5 ? 1 : 0.35));
  return (
    <motion.g transform={`translate(${point.x} ${point.y})`} style={{ opacity }}>
      <motion.circle
        r={13}
        fill="hsl(var(--background))"
        stroke="hsl(var(--primary))"
        strokeOpacity={0.8}
        strokeWidth={2}
        strokeDasharray="3 4"
        animate={{ rotate: -360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <text y={5} textAnchor="middle" className="fill-primary font-mono" fontSize={14} fontWeight={700}>
        ?
      </text>
      <text y={-22} textAnchor="middle" className="fill-muted-foreground font-mono" fontSize={12} letterSpacing={1.5}>
        NEXT
      </text>
    </motion.g>
  );
}
