/** Stock-style walking footprint (toe toward -Y). */

export type FootSide = "left" | "right";

const SOLE =
  "M 0 10 C -7 8 -8 3.5 -7.5 -0.5 C -7 -4.5 -5.5 -8.5 -3.2 -10.5 " +
  "C -1.4 -11.8 -0.4 -12.2 0 -12.5 C 0.4 -12.2 1.4 -11.8 3.2 -10.5 " +
  "C 5.5 -8.5 7 -4.5 7.5 -0.5 C 8 3.5 7 8 0 10 Z";

const TOES: [number, number, number][] = [
  [-4.5, -9.2, 1.6],
  [-2.1, -10.6, 1.75],
  [0, -11, 1.85],
  [2.1, -10.6, 1.75],
  [4.5, -9.2, 1.6],
];

export type FootVariant = "active" | "trail";

export function Footprint({ side, variant = "active" }: { side: FootSide; variant?: FootVariant }) {
  const mirror = side === "right";
  const trail = variant === "trail";

  return (
    <g transform={mirror ? "scale(-1, 1)" : undefined}>
      <path
        d={SOLE}
        fill={trail ? "hsl(var(--muted-foreground) / 0.28)" : "hsl(var(--foreground))"}
        stroke="none"
      />
      {TOES.map(([cx, cy, r], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill={trail ? "hsl(var(--muted-foreground) / 0.32)" : "hsl(var(--foreground))"}
        />
      ))}
    </g>
  );
}