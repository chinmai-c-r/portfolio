/** Solid bare-foot silhouette (matches journey-footprint.svg). Toes toward -Y. */
export type FootSide = "left" | "right";

export const FOOT_W = 48;
export const FOOT_H = 64;
export const FOOT_ANCHOR_X = 24;
export const FOOT_ANCHOR_Y = 32;

/** Sole: wide ball, narrow arch, rounded heel (left foot, big toe on the right). */
const SOLE =
  "M13 25 C9 30 12 39 15 46 C16.5 52 17 62 24 62 C31 62 32.5 54 30 48 C28 42 27 38 31 34 C37 30 41 24 38 20 C35 16 29 17 25 18 C20 16.5 15 19 13 25 Z";

/** [cx, cy, rx, ry, rotation°] — big toe first, then four small toes arcing outward. */
const TOES: [number, number, number, number, number][] = [
  [34.5, 11, 4.6, 5.4, 12],
  [26.5, 8, 3, 3.7, 4],
  [19.5, 9, 2.7, 3.3, -8],
  [14, 12.8, 2.4, 3, -20],
  [10, 18, 2.1, 2.7, -32],
];

export function Footprint({ side }: { side: FootSide }) {
  const mirror = side === "right";
  return (
    <g transform={mirror ? `translate(${FOOT_W} 0) scale(-1 1)` : undefined} fill="currentColor">
      <path d={SOLE} />
      {TOES.map(([cx, cy, rx, ry, rot], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} transform={`rotate(${rot} ${cx} ${cy})`} />
      ))}
    </g>
  );
}
