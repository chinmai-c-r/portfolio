/** Vine path from Rakshanda artifact (viewBox 0 0 1400 250). */
export const JOURNEY_VINE_D =
  "M-30 160 C80 95 210 100 300 130 S470 205 560 165 S700 50 790 90 S880 225 975 195 S1090 105 1170 130 S1300 170 1440 100";

export const JOURNEY_VIEWBOX = { w: 1400, h: 250 };

export function stageXs(count: number): number[] {
  if (count <= 1) return [700];
  const min = 175;
  const max = 1225;
  return Array.from({ length: count }, (_, i) => min + ((max - min) * i) / (count - 1));
}

export function lenAtX(path: SVGPathElement, targetX: number, totalLen: number): number {
  let lo = 0;
  let hi = totalLen;
  for (let i = 0; i < 30; i++) {
    const m = (lo + hi) / 2;
    if (path.getPointAtLength(m).x < targetX) lo = m;
    else hi = m;
  }
  return lo;
}

export function pointAt(path: SVGPathElement, l: number, totalLen: number) {
  const len = Math.max(0, Math.min(totalLen, l));
  const a = path.getPointAtLength(len);
  const sample = Math.min(6, Math.max(2, totalLen * 0.004));
  const b = path.getPointAtLength(Math.min(totalLen, len + sample));
  const c = path.getPointAtLength(Math.max(0, len - sample));
  const dx = b.x - c.x;
  const dy = b.y - c.y;
  const t = (Math.atan2(dy, dx) * 180) / Math.PI;
  /** Local footprint toes point to -Y; rotate +90° so they follow path forward */
  const footRot = t + 90;
  return { x: a.x, y: a.y, t, footRot };
}

export const leafPath = (s: number) =>
  `M0 0 C${-s * 0.95} ${-s * 0.12} ${-s * 0.8} ${-s * 0.85} 0 ${-s} C${s * 0.8} ${-s * 0.85} ${s * 0.95} ${-s * 0.12} 0 0Z`;