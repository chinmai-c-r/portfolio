import { SKILLS, type Category } from "./skillsLayout";

/**
 * Procedural top-down brain. Everything lives in a fixed 1000×760 viewBox and is
 * generated from a seeded RNG, so the layout is identical on every load.
 */
export const VIEW_W = 1000;
export const VIEW_H = 760;

const CX = 500;
const CY = 385;
const GAP = 12; // longitudinal fissure
const A = 205; // hemisphere half-width
const B = 330; // hemisphere half-height
const N = 2.5; // superellipse exponent (boxier than an ellipse)

type Side = -1 | 1; // -1 = left hemisphere, 1 = right
type Pt = { x: number; y: number };

const mulberry32 = (seed: number) => () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const hemiCenter = (side: Side) => CX + side * (GAP / 2 + A);
/** Back of the brain is a little wider than the front. */
const egg = (lv: number) => 0.92 + 0.08 * lv;

/** 0 at the centre of a hemisphere, 1 on its edge, >1 outside. */
function hemiPower(x: number, y: number, side: Side) {
  let lu = (side * (x - hemiCenter(side))) / A;
  const lv = (y - CY) / B;
  if (lu > 0) lu /= egg(lv);
  return Math.abs(lu) ** N + Math.abs(lv) ** N;
}

function hemispherePath(side: Side, seed: number) {
  const hx = hemiCenter(side);
  const pts: string[] = [];
  const steps = 220;
  for (let i = 0; i <= steps; i++) {
    const th = (i / steps) * Math.PI * 2;
    const c = Math.cos(th);
    const s = Math.sin(th);
    const u = Math.sign(c) * Math.abs(c) ** (2 / N);
    const v = Math.sign(s) * Math.abs(s) ** (2 / N);
    // Bumpy cortex edge; flatter along the fissure.
    const bump = u > 0 ? 1 : 0.35;
    const wob = 1 + bump * (0.013 * Math.sin(th * 27 + seed) + 0.007 * Math.sin(th * 53 + seed * 2));
    const x = hx + side * A * u * (u > 0 ? egg(v) : 1) * wob;
    const y = CY + B * v * wob;
    pts.push(`${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return `${pts.join(" ")} Z`;
}

/** Smooth wandering folds (gyri/sulci) that stay inside a hemisphere. */
function foldPaths(side: Side, rand: () => number) {
  const out: string[] = [];
  let tries = 0;
  while (out.length < 22 && tries++ < 400) {
    const x0 = hemiCenter(side) + (rand() - 0.5) * 2 * A;
    const y0 = CY + (rand() - 0.5) * 2 * B;
    if (hemiPower(x0, y0, side) > 0.8) continue;
    let ang = rand() * Math.PI * 2;
    const pts: Pt[] = [{ x: x0, y: y0 }];
    const len = 7 + Math.floor(rand() * 8);
    for (let k = 0; k < len; k++) {
      ang += (rand() - 0.5) * 1.3;
      const p = pts[pts.length - 1];
      const n = { x: p.x + Math.cos(ang) * 24, y: p.y + Math.sin(ang) * 24 };
      if (hemiPower(n.x, n.y, side) > 0.9) break;
      pts.push(n);
    }
    if (pts.length < 4) continue;
    let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let k = 1; k < pts.length - 1; k++) {
      const mx = (pts[k].x + pts[k + 1].x) / 2;
      const my = (pts[k].y + pts[k + 1].y) / 2;
      d += ` Q${pts[k].x.toFixed(1)} ${pts[k].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    out.push(d);
  }
  return out;
}

/** Front of the brain for frontend/backend, the back (occipital) for platform. */
const SPLIT_FRONT = CY + 0.12 * B;
const SPLIT_BACK = CY + 0.28 * B;

function inRegion(p: Pt, cat: Category, side: Side) {
  if (side * (p.x - CX) < GAP / 2 + 44) return false;
  if (hemiPower(p.x, p.y, side) > 0.62) return false;
  return cat === "platform" ? p.y > SPLIT_BACK : p.y < SPLIT_FRONT;
}

export type Neuron = Pt & { label: string; cat: Category; side: Side; w: number };
export type Synapse = { a: number; b: number; cx: number; cy: number; len: number };

function layoutNeurons(rand: () => number): Neuron[] {
  let platformCount = 0;
  const neurons: Neuron[] = SKILLS.map((s) => {
    const side: Side =
      s.cat === "frontend" ? 1 : s.cat === "backend" ? -1 : platformCount++ % 2 ? 1 : -1;
    let p: Pt = { x: CX, y: CY };
    for (let t = 0; t < 500; t++) {
      p = { x: CX + side * rand() * 420, y: 40 + rand() * 680 };
      if (inRegion(p, s.cat, side)) break;
    }
    return { ...p, label: s.label, cat: s.cat, side, w: s.label.length * 8.4 + 22 };
  });

  // Relax so label boxes don't overlap, while staying inside their region.
  for (let it = 0; it < 260; it++) {
    for (let i = 0; i < neurons.length; i++) {
      for (let j = i + 1; j < neurons.length; j++) {
        const a = neurons[i];
        const b = neurons[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ox = (a.w + b.w) / 2 + 10 - Math.abs(dx);
        const oy = 50 - Math.abs(dy);
        if (ox <= 0 || oy <= 0) continue;
        // Resolve along the axis of least penetration.
        if (ox / 1.6 < oy) {
          const m = (ox / 2) * 0.5 * (dx < 0 ? -1 : 1);
          a.x -= m;
          b.x += m;
        } else {
          const m = (oy / 2) * 0.5 * (dy < 0 ? -1 : 1);
          a.y -= m;
          b.y += m;
        }
      }
    }
    for (const n of neurons) {
      if (inRegion(n, n.cat, n.side)) continue;
      // Pull back toward the region's heart.
      const tx = hemiCenter(n.side) - n.side * 20;
      const ty = n.cat === "platform" ? CY + 0.58 * B : CY - 0.38 * B;
      n.x += (tx - n.x) * 0.06;
      n.y += (ty - n.y) * 0.06;
    }
  }
  return neurons;
}

function wireSynapses(neurons: Neuron[], rand: () => number): Synapse[] {
  const key = new Set<string>();
  const out: Synapse[] = [];
  const add = (a: number, b: number) => {
    const k = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (a === b || key.has(k)) return;
    key.add(k);
    const p = neurons[a];
    const q = neurons[b];
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const len = Math.hypot(dx, dy);
    const bend = (rand() - 0.5) * 0.5;
    out.push({ a, b, cx: (p.x + q.x) / 2 - dy * bend, cy: (p.y + q.y) / 2 + dx * bend, len });
  };
  const dist = (i: number, j: number) => Math.hypot(neurons[i].x - neurons[j].x, neurons[i].y - neurons[j].y);

  neurons.forEach((_, i) => {
    neurons
      .map((_, j) => j)
      .filter((j) => j !== i && neurons[j].side === neurons[i].side)
      .sort((x, y) => dist(i, x) - dist(i, y))
      .slice(0, 3)
      .forEach((j) => add(i, j));
  });

  // Corpus callosum: a handful of bridges across the fissure.
  const left = neurons.map((n, i) => ({ n, i })).filter((o) => o.n.side === -1);
  const right = neurons.map((n, i) => ({ n, i })).filter((o) => o.n.side === 1);
  left
    .flatMap((l) => right.map((r) => ({ a: l.i, b: r.i, d: dist(l.i, r.i) })))
    .sort((x, y) => x.d - y.d)
    .filter((_, k) => k % 3 === 0)
    .slice(0, 6)
    .forEach((e) => add(e.a, e.b));
  return out;
}

export type Brain = {
  hemispheres: { side: Side; d: string }[];
  folds: string[];
  neurons: Neuron[];
  synapses: Synapse[];
  adjacency: number[][]; // neuron index → synapse indices
  lobes: Record<Category, Pt>;
};

export function buildBrain(): Brain {
  const rand = mulberry32(20261231);
  const neurons = layoutNeurons(rand);
  const synapses = wireSynapses(neurons, rand);
  const adjacency = neurons.map(() => [] as number[]);
  synapses.forEach((s, i) => {
    adjacency[s.a].push(i);
    adjacency[s.b].push(i);
  });
  return {
    hemispheres: ([-1, 1] as Side[]).map((side) => ({ side, d: hemispherePath(side, side === 1 ? 1.7 : 4.1) })),
    folds: [...foldPaths(-1, rand), ...foldPaths(1, rand)],
    neurons,
    synapses,
    adjacency,
    lobes: {
      backend: { x: hemiCenter(-1), y: CY - 0.35 * B },
      frontend: { x: hemiCenter(1), y: CY - 0.35 * B },
      platform: { x: CX, y: CY + 0.62 * B },
    },
  };
}

/** Point on a synapse's quadratic curve at t (0 = a, 1 = b). */
export function synapsePoint(s: Synapse, neurons: Neuron[], t: number): Pt {
  const p = neurons[s.a];
  const q = neurons[s.b];
  const u = 1 - t;
  return {
    x: u * u * p.x + 2 * u * t * s.cx + t * t * q.x,
    y: u * u * p.y + 2 * u * t * s.cy + t * t * q.y,
  };
}
