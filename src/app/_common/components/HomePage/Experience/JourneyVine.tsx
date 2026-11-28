"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import { Footprint, type FootSide } from "./footprint";
import { JOURNEY_VINE_D, JOURNEY_VIEWBOX, pointAt } from "./journeyPath";

type JourneyVineProps = {
  stageCount: number;
  vineProgress: MotionValue<number>;
};

type FootstepPoint = { at: number; x: number; y: number; rot: number; side: FootSide };

const STRIDE_PX = 40;
const LATERAL_OFFSET = 22;
const FOOT_SCALE = 1.62;

export default function JourneyVine({ stageCount, vineProgress }: JourneyVineProps) {
  const measureRef = useRef<SVGPathElement>(null);
  const [pathLen, setPathLen] = useState(0);
  const [footsteps, setFootsteps] = useState<FootstepPoint[]>([]);
  const [walker, setWalker] = useState({ x: 0, y: 0, t: 0 });

  const grownPx = useTransform(vineProgress, (v) => Math.max(0, v * pathLen));
  const dashArray = useMotionTemplate`${grownPx} ${pathLen}`;
  const fadeIn = useTransform(vineProgress, [0, 0.1], [0.4, 1]);

  useLayoutEffect(() => {
    const vine = measureRef.current;
    if (!vine) return;

    const measure = () => {
      const L = vine.getTotalLength();
      if (!L) return;
      setPathLen(L);

      const steps: FootstepPoint[] = [];
      let fi = 0;
      for (let l = 24; l < L - 6; l += STRIDE_PX) {
        const side: FootSide = fi % 2 === 0 ? "left" : "right";
        const p = pointAt(vine, l, L);
        const sign = side === "left" ? -1 : 1;
        const rad = (p.t * Math.PI) / 180;
        const nx = -Math.sin(rad);
        const ny = Math.cos(rad);
        steps.push({
          at: l,
          x: p.x + nx * LATERAL_OFFSET * sign,
          y: p.y + ny * LATERAL_OFFSET * sign,
          rot: p.t + sign * 11,
          side,
        });
        fi += 1;
      }
      setFootsteps(steps);

      const start = pointAt(vine, 0, L);
      setWalker({ x: start.x, y: start.y, t: start.t });
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [stageCount]);

  useMotionValueEvent(grownPx, "change", (len) => {
    const vine = measureRef.current;
    if (!vine || pathLen <= 0) return;
    const at = Math.min(pathLen, len);
    const p = pointAt(vine, at, pathLen);
    setWalker({ x: p.x, y: p.y, t: p.t });
  });

  return (
    <motion.div
      className="pointer-events-none relative h-full w-full text-foreground"
      style={{ opacity: fadeIn }}
    >
      <svg
        viewBox={`0 0 ${JOURNEY_VIEWBOX.w} ${JOURNEY_VIEWBOX.h}`}
        className="h-full w-full overflow-visible"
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
          strokeWidth={3.5}
          strokeDasharray="2 12"
          strokeLinecap="round"
          className="text-foreground"
        />
        <motion.path
          d={JOURNEY_VINE_D}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth={4.5}
          strokeLinecap="round"
          style={{ strokeDasharray: dashArray }}
        />

        <g className="opacity-90">{/* trail behind walker */}
          {footsteps.map((step, idx) => (
            <FootstepMarker key={idx} step={step} grownPx={grownPx} index={idx} />
          ))}
        </g>

        {pathLen > 0 ? (
          <PathWalker x={walker.x} y={walker.y} t={walker.t} grownPx={grownPx} pathLen={pathLen} />
        ) : null}
      </svg>
    </motion.div>
  );
}

function FootstepMarker({
  step,
  grownPx,
  index,
}: {
  step: FootstepPoint;
  grownPx: MotionValue<number>;
  index: number;
}) {
  /** Only show prints the walker has passed — muted “disabled” trail */
  const opacity = useTransform(grownPx, (len) => {
    const passed = len - step.at;
    if (passed < 2) return 0;
    if (passed < 10) return 0.2 + (passed / 10) * 0.18;
    return Math.max(0.12, 0.32 - index * 0.002);
  });
  const stamp = useTransform(grownPx, (len) => {
    const passed = len - step.at;
    if (passed < 2) return 0;
    if (passed < 8) return 0.85 + (passed / 8) * 0.15;
    return 1;
  });

  const trailScale = useTransform(stamp, (s) => s * FOOT_SCALE);

  return (
    <motion.g
      style={{ opacity, scale: trailScale }}
      transform={`translate(${step.x} ${step.y}) rotate(${step.rot})`}
    >
      <Footprint side={step.side} variant="trail" />
    </motion.g>
  );
}

function PathWalker({
  x,
  y,
  t,
  grownPx,
  pathLen,
}: {
  x: number;
  y: number;
  t: number;
  grownPx: MotionValue<number>;
  pathLen: number;
}) {
  const stridePhase = useTransform(grownPx, (len) => (pathLen > 0 ? (len / STRIDE_PX) % 1 : 0));
  const leftLift = useTransform(stridePhase, (p) => (p < 0.5 ? -9 * Math.sin(p * Math.PI) : 1.5));
  const rightLift = useTransform(stridePhase, (p) => (p >= 0.5 ? -9 * Math.sin((p - 0.5) * Math.PI) : 1.5));
  const leftSwing = useTransform(stridePhase, (p) => (p < 0.5 ? -4 + p * 14 : 3));
  const rightSwing = useTransform(stridePhase, (p) => (p >= 0.5 ? -4 + (p - 0.5) * 14 : 3));
  const leftOp = useTransform(stridePhase, (p) => (p < 0.48 ? 1 : 0.4));
  const rightOp = useTransform(stridePhase, (p) => (p >= 0.52 ? 1 : 0.4));
  const leftTilt = useTransform(stridePhase, (p) => -10 + p * 22);
  const rightTilt = useTransform(stridePhase, (p) => 10 - (p - 0.5) * 22);
  const rad = (t * Math.PI) / 180;
  const nx = -Math.sin(rad);
  const ny = Math.cos(rad);

  return (
    <g transform={`translate(${x} ${y}) rotate(${t})`}>
      <motion.g
        style={{
          opacity: leftOp,
          y: leftLift,
          x: leftSwing,
          rotate: leftTilt,
          scale: FOOT_SCALE,
        }}
        transform={`translate(${nx * -LATERAL_OFFSET} ${ny * -LATERAL_OFFSET})`}
      >
        <Footprint side="left" variant="active" />
      </motion.g>
      <motion.g
        style={{
          opacity: rightOp,
          y: rightLift,
          x: rightSwing,
          rotate: rightTilt,
          scale: FOOT_SCALE,
        }}
        transform={`translate(${nx * LATERAL_OFFSET} ${ny * LATERAL_OFFSET})`}
      >
        <Footprint side="right" variant="active" />
      </motion.g>
    </g>
  );
}
