"use client";

import {
  motion,
  useMotionTemplate,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import {
  FOOT_ANCHOR_X,
  FOOT_ANCHOR_Y,
  Footprint,
  type FootSide,
} from "./footprint";
import {
  JOURNEY_VINE_D,
  JOURNEY_VIEWBOX,
  lenAtX,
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
type FootstepPoint = {
  at: number;
  fade: number;
  x: number;
  y: number;
  rot: number;
  side: FootSide;
};

/** Footprint ~16×21 in viewBox units — small icons hugging the path like the reference. */
const FOOT_SCALE = 0.36;
const STRIDE_PX = 46;
const LATERAL_OFFSET = 17;
const TOE_SPLAY_DEG = 3;
/** Fraction of the gap between roles during which the trail rests at a stop. */
const HALT_HOLD = 0.4;
/** Keep footprints clear of the stop markers. */
const STOP_CLEARANCE_PX = 26;
/** Keep footprints out of the stop ring + number label (drawn above the ring). */
const LABEL_CLEARANCE = 44;

export default function JourneyVine({
  stageCount,
  progress,
  futureProgress,
  activeIndex,
}: JourneyVineProps) {
  const measureRef = useRef<SVGPathElement>(null);
  const [pathLen, setPathLen] = useState(0);
  const [footsteps, setFootsteps] = useState<FootstepPoint[]>([]);

  const [stops, setStops] = useState<StopPoint[]>([]);
  const stopsRef = useRef<StopPoint[]>([]);
  stopsRef.current = stops;

  /** Piecewise progress: glide between stops, then hold (halt) at each one. */
  const [endPt, setEndPt] = useState<StopPoint | null>(null);
  const endRef = useRef<StopPoint | null>(null);
  endRef.current = endPt;

  const grownPx = useTransform(
    [progress, futureProgress],
    ([u, f]: number[]) => {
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
    },
  );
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
      const lastStop = stopPts[stopPts.length - 1]?.len ?? L;
      const endLen = lenAtX(vine, 1340, L);
      const endPoint = vine.getPointAtLength(endLen);
      setEndPt({ len: endLen, x: endPoint.x, y: endPoint.y });

      const steps: FootstepPoint[] = [];
      let fi = 0;
      for (let l = STRIDE_PX * 0.6; l < endLen - 4; l += STRIDE_PX) {
        if (stopPts.some((sp) => Math.abs(sp.len - l) < STOP_CLEARANCE_PX))
          continue;
        const side: FootSide = fi % 2 === 0 ? "left" : "right";
        const p = pointAt(vine, l, L);
        const sign = side === "left" ? -1 : 1;
        const rad = (p.t * Math.PI) / 180;
        const nx = -Math.sin(rad);
        const ny = Math.cos(rad);
        const fx = p.x + nx * LATERAL_OFFSET * sign;
        const fy = p.y + ny * LATERAL_OFFSET * sign;
        if (
          stopPts.some(
            (sp) => Math.hypot(fx - sp.x, fy - (sp.y - 12)) < LABEL_CLEARANCE,
          )
        )
          continue;
        steps.push({
          at: l,
          fade:
            l <= lastStop
              ? 1
              : Math.max(0.15, 1 - (l - lastStop) / (endLen - lastStop)),
          x: p.x + nx * LATERAL_OFFSET * sign,
          y: p.y + ny * LATERAL_OFFSET * sign,
          rot: p.footRot + sign * TOE_SPLAY_DEG,
          side,
        });
        fi += 1;
      }
      setFootsteps(steps);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [stageCount]);

  return (
    <motion.div
      className="pointer-events-none relative h-full w-full text-foreground"
      style={{ opacity: fadeIn }}
    >
      <svg
        viewBox={`0 0 ${JOURNEY_VIEWBOX.w} ${JOURNEY_VIEWBOX.h}`}
        className="h-full w-full overflow-hidden"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <path
          ref={measureRef}
          d={JOURNEY_VINE_D}
          fill="none"
          stroke="transparent"
          strokeWidth={1}
        />
        <path
          d={JOURNEY_VINE_D}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.14}
          strokeWidth={2}
          strokeLinecap="round"
          strokeDasharray={`${endPt?.len ?? 0} ${pathLen}`}
          className="text-foreground"
        />
        <motion.path
          d={JOURNEY_VINE_D}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={2.5}
          strokeLinecap="round"
          style={{ strokeDasharray: dashArray }}
        />

        <g className="text-foreground">
          {footsteps.map((step, idx) => (
            <FootstepMarker key={idx} step={step} grownPx={grownPx} />
          ))}
        </g>

        {endPt ? <FutureMarker point={endPt} grownPx={grownPx} /> : null}

        {stops.map((stop, idx) => (
          <StopMarker
            key={idx}
            stop={stop}
            index={idx}
            grownPx={grownPx}
            active={idx === activeIndex}
          />
        ))}
      </svg>
    </motion.div>
  );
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
  const reached = useTransform(grownPx, (len): number =>
    len >= stop.len - 0.5 ? 1 : 0,
  );
  const ringOpacity = useTransform(reached, [0, 1], [0.35, 1]);
  const dotScale = useTransform(reached, [0, 1], [0, 1]);

  return (
    <g transform={`translate(${stop.x} ${stop.y})`}>
      {active ? (
        <motion.circle
          r={11}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          initial={{ scale: 1, opacity: 0.8 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
        />
      ) : null}
      <motion.circle
        r={11}
        fill="hsl(var(--background))"
        stroke="hsl(var(--primary))"
        strokeWidth={3}
        style={{ opacity: ringOpacity }}
      />
      <motion.circle
        r={active ? 6 : 4.5}
        fill="hsl(var(--primary))"
        style={{ scale: dotScale }}
      />
      <text
        y={-19}
        textAnchor="middle"
        className={`${active ? "fill-primary" : "fill-muted-foreground"} font-mono`}
        fontSize={14}
        fontWeight={active ? 700 : 400}
        letterSpacing={1.5}
      >
        {String(index + 1).padStart(2, "0")}
      </text>
    </g>
  );
}

function FutureMarker({
  point,
  grownPx,
}: {
  point: StopPoint;
  grownPx: MotionValue<number>;
}) {
  const opacity = useTransform(grownPx, (len): number =>
    len >= point.len - 0.5 ? 1 : 0,
  );
  return (
    <motion.g
      transform={`translate(${point.x} ${point.y})`}
      style={{ opacity }}
    >
      <circle
        r={11}
        fill="hsl(var(--background))"
        stroke="hsl(var(--primary))"
        strokeOpacity={0.7}
        strokeWidth={2}
        strokeDasharray="3 4"
      />
      <text
        y={5}
        textAnchor="middle"
        className="fill-primary font-mono"
        fontSize={14}
        fontWeight={700}
      >
        ?
      </text>
      <text
        y={-20}
        textAnchor="middle"
        className="fill-muted-foreground font-mono"
        fontSize={12}
        letterSpacing={1.5}
      >
        NEXT
      </text>
    </motion.g>
  );
}

function FootstepMarker({
  step,
  grownPx,
}: {
  step: FootstepPoint;
  grownPx: MotionValue<number>;
}) {
  const opacity = useTransform(grownPx, (len) => {
    if (len >= step.at) return step.fade;
    return 0.12;
  });

  return (
    <motion.g
      style={{
        opacity,
        translateX: step.x,
        translateY: step.y,
        rotate: step.rot,
        scale: FOOT_SCALE,
      }}
    >
      <g transform={`translate(${-FOOT_ANCHOR_X} ${-FOOT_ANCHOR_Y})`}>
        <Footprint side={step.side} />
      </g>
    </motion.g>
  );
}
