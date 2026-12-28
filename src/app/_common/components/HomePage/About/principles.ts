export type Principle = {
  id: string;
  title: string;
  body: string;
  proof: string;
};

export const principles: Principle[] = [
  {
    id: "01",
    title: "Curious and direct",
    body:
      "I start by understanding the real problem—read the context, reproduce the issue, talk to whoever is affected. I keep people in the loop with plain language, name tradeoffs early, and give feedback that unblocks the team.",
    proof: "Ask why · say what you mean",
  },
  {
    id: "02",
    title: "Ship small, learn fast",
    body:
      "I break work into slices someone can actually use or test, ship that, then iterate from what we learn. I move quickly but leave enough structure—tests, flags, clear errors—so the next change is easy, not a rescue mission.",
    proof: "Thin slices · iterate in the open",
  },
  {
    id: "03",
    title: "Think beyond the UI",
    body:
      "Screens are only the surface. I design for auth, data contracts, integrations, rate limits, and observability up front so features don’t quietly fail when load or edge cases show up.",
    proof: "APIs · permissions · monitoring",
  },
  {
    id: "04",
    title: "Make it stable at scale",
    body:
      "When usage grows, I pay attention to speed, cost, and operability—measure before optimizing, roll out safely, and write notes future you (or on-call) can follow without a treasure hunt.",
    proof: "Performance · safe releases · docs",
  },
];

export type Metric =
  | { to: number; suffix: string; label: string }
  | { text: string; label: string };

export const metrics: Metric[] = [
  { to: 6, suffix: "+", label: "Years building product" },
  { text: "High-traffic", label: "Experience at scale" },
  { to: 5, suffix: "", label: "Teams · startup → enterprise" },
];