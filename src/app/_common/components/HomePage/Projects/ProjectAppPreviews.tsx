"use client";

import { useMemo, useState } from "react";

export type AppPreviewProps = {
  interactive?: boolean;
  className?: string;
};

const pe = (interactive: boolean) => (interactive ? "pointer-events-auto" : "pointer-events-none");

const MiniBars = ({ values, accent }: { values: number[]; accent: string }) => (
  <svg viewBox="0 0 120 32" className="h-8 w-full" aria-hidden>
    {values.map((v, i) => (
      <rect
        key={i}
        x={i * 14 + 2}
        y={32 - v}
        width={10}
        height={v}
        rx={2}
        fill={accent}
        opacity={0.35 + (i / values.length) * 0.55}
      />
    ))}
  </svg>
);

type Candle = { o: number; h: number; l: number; c: number };

const CRYPTO_CHARTS: Record<
  string,
  { label: string; price: string; chg: string; vol: string; high: string; low: string; candles: Candle[]; volumes: number[] }
> = {
  BTC: {
    label: "Bitcoin · BTC/USDT",
    price: "64,218.40",
    chg: "+2.41%",
    vol: "$28.4B",
    high: "64,892",
    low: "62,104",
    candles: [
      { o: 58, h: 62, l: 56, c: 61 },
      { o: 61, h: 63, l: 59, c: 60 },
      { o: 60, h: 65, l: 59, c: 64 },
      { o: 64, h: 66, l: 62, c: 63 },
      { o: 63, h: 67, l: 62, c: 66 },
      { o: 66, h: 68, l: 64, c: 65 },
      { o: 65, h: 70, l: 65, c: 69 },
      { o: 69, h: 71, l: 67, c: 68 },
      { o: 68, h: 72, l: 67, c: 71 },
      { o: 71, h: 73, l: 69, c: 72 },
      { o: 72, h: 74, l: 70, c: 71 },
      { o: 71, h: 75, l: 71, c: 74 },
    ],
    volumes: [4, 6, 8, 5, 9, 7, 11, 6, 10, 12, 8, 14],
  },
  ETH: {
    label: "Ethereum · ETH/USDT",
    price: "3,401.82",
    chg: "-0.76%",
    vol: "$12.1B",
    high: "3,488",
    low: "3,312",
    candles: [
      { o: 52, h: 54, l: 50, c: 51 },
      { o: 51, h: 53, l: 48, c: 49 },
      { o: 49, h: 52, l: 47, c: 50 },
      { o: 50, h: 51, l: 46, c: 47 },
      { o: 47, h: 49, l: 45, c: 48 },
      { o: 48, h: 50, l: 47, c: 49 },
      { o: 49, h: 52, l: 48, c: 50 },
      { o: 50, h: 51, l: 47, c: 48 },
      { o: 48, h: 50, l: 46, c: 47 },
      { o: 47, h: 49, l: 45, c: 46 },
      { o: 46, h: 48, l: 44, c: 45 },
      { o: 45, h: 47, l: 43, c: 44 },
    ],
    volumes: [5, 7, 6, 9, 8, 10, 7, 11, 9, 8, 10, 12],
  },
  SOL: {
    label: "Solana · SOL/USDT",
    price: "142.16",
    chg: "+5.12%",
    vol: "$2.8B",
    high: "148.2",
    low: "131.4",
    candles: [
      { o: 44, h: 48, l: 43, c: 47 },
      { o: 47, h: 50, l: 46, c: 49 },
      { o: 49, h: 53, l: 48, c: 52 },
      { o: 52, h: 55, l: 51, c: 54 },
      { o: 54, h: 56, l: 52, c: 55 },
      { o: 55, h: 58, l: 54, c: 57 },
      { o: 57, h: 60, l: 56, c: 59 },
      { o: 59, h: 62, l: 58, c: 61 },
      { o: 61, h: 64, l: 60, c: 63 },
      { o: 63, h: 66, l: 62, c: 65 },
      { o: 65, h: 68, l: 64, c: 67 },
      { o: 67, h: 70, l: 66, c: 69 },
    ],
    volumes: [3, 5, 8, 6, 9, 11, 10, 12, 13, 11, 14, 15],
  },
};

const ORDER_BOOK = {
  asks: [
    ["64,232", "0.84"],
    ["64,241", "1.12"],
    ["64,255", "0.43"],
    ["64,268", "2.01"],
  ],
  bids: [
    ["64,198", "1.55"],
    ["64,185", "0.92"],
    ["64,172", "1.78"],
    ["64,160", "0.66"],
  ],
};

function CryptoChartPanel({
  coin,
  range,
}: {
  coin: keyof typeof CRYPTO_CHARTS;
  range: string;
}) {
  const data = CRYPTO_CHARTS[coin];
  const bullish = data.chg.startsWith("+");

  return (
    <div className="relative min-h-[7.5rem] flex-1 rounded border border-white/10 bg-[#0c1018] p-1">
      <div className="mb-0.5 flex items-baseline justify-between gap-1">
        <div>
          <p className="text-[8px] font-medium text-zinc-300">{data.label}</p>
          <p className="text-[11px] font-bold tabular-nums text-white">${data.price}</p>
        </div>
        <span
          className={`rounded px-1 py-px text-[8px] font-semibold tabular-nums ${
            bullish ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"
          }`}
        >
          {data.chg}
        </span>
      </div>
      <svg viewBox="0 0 200 100" className="h-[6rem] w-full" aria-hidden>
        <defs>
          <linearGradient id={`ryki-area-${coin}-${range}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={bullish ? "#22d3ee" : "#f87171"} stopOpacity="0.35" />
            <stop offset="100%" stopColor={bullish ? "#22d3ee" : "#f87171"} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[15, 30, 45, 60].map((y) => (
          <line key={y} x1="0" y1={y} x2="200" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
        ))}
        <line x1="0" y1="68" x2="200" y2="68" stroke="rgba(255,255,255,0.1)" strokeWidth="0.6" />
        {data.candles.map((cdl, i) => {
          const x = 8 + i * 15;
          const green = cdl.c >= cdl.o;
          const color = green ? "#34d399" : "#f87171";
          const bodyTop = Math.min(cdl.o, cdl.c);
          const bodyH = Math.max(1.2, Math.abs(cdl.c - cdl.o));
          const yBase = 66;
          return (
            <g key={i}>
              <line x1={x + 3} y1={yBase - cdl.h + 4} x2={x + 3} y2={yBase - cdl.l + 4} stroke={color} strokeWidth="0.8" />
              <rect x={x} y={yBase - bodyTop - bodyH + 4} width={6} height={bodyH} fill={color} rx={0.4} />
            </g>
          );
        })}
        <polyline
          fill="none"
          stroke={bullish ? "#67e8f9" : "#fca5a5"}
          strokeWidth="1.2"
          opacity="0.9"
          points={data.candles.map((c, i) => `${8 + i * 15 + 3},${66 - c.c + 4}`).join(" ")}
        />
        <path
          fill={`url(#ryki-area-${coin}-${range})`}
          d={`M ${data.candles.map((c, i) => `${8 + i * 15 + 3} ${66 - c.c + 4}`).join(" L ")} L ${8 + (data.candles.length - 1) * 15 + 3} 66 L 11 66 Z`}
        />
        {data.volumes.map((v, i) => (
          <rect
            key={i}
            x={8 + i * 15}
            y={98 - Math.min(26, v * 1.8)}
            width={6}
            height={Math.min(26, v * 1.8)}
            fill={data.candles[i].c >= data.candles[i].o ? "rgba(52,211,153,0.45)" : "rgba(248,113,113,0.45)"}
            rx={0.3}
          />
        ))}
      </svg>
      <div className="absolute right-1 top-1 rounded bg-black/40 px-1 py-px font-mono text-[7px] text-cyan-400/80">{range}</div>
    </div>
  );
}

function RykiRsiMacd({ coin }: { coin: string }) {
  const rsi =
    coin === "BTC" ? "M 0 28 Q 25 22 50 26 T 100 20 T 150 24 T 200 18" : coin === "ETH"
      ? "M 0 24 Q 40 30 80 25 T 160 32 T 200 28"
      : "M 0 20 Q 30 14 70 18 T 140 12 T 200 16";
  return (
    <div className="grid grid-cols-2 gap-1">
      <div className="rounded border border-white/5 bg-[#0a0e14] p-1">
        <p className="text-[7px] text-zinc-500">RSI (14)</p>
        <svg viewBox="0 0 200 32" className="h-7 w-full" aria-hidden>
          <polyline fill="none" stroke="#a78bfa" strokeWidth="1" points={rsi} />
          <line x1="0" y1="8" x2="200" y2="8" stroke="rgba(248,113,113,0.35)" strokeDasharray="2 2" />
          <line x1="0" y1="24" x2="200" y2="24" stroke="rgba(52,211,153,0.35)" strokeDasharray="2 2" />
        </svg>
        <p className="text-[7px] tabular-nums text-violet-300">58.2</p>
      </div>
      <div className="rounded border border-white/5 bg-[#0a0e14] p-1">
        <p className="text-[7px] text-zinc-500">MACD</p>
        <svg viewBox="0 0 200 32" className="h-7 w-full" aria-hidden>
          <polyline fill="none" stroke="#22d3ee" strokeWidth="1" points="M 0 20 25 18 50 22 75 16 100 19 125 14 150 17 175 12 200 15" />
          <polyline fill="none" stroke="#f59e0b" strokeWidth="1" points="M 0 22 25 20 50 21 75 18 100 20 125 17 150 19 175 16 200 18" />
        </svg>
        <p className="text-[7px] tabular-nums text-cyan-400">+124.6</p>
      </div>
    </div>
  );
}

export function PluralsightAnalyticsPreview({ interactive = true, className = "" }: AppPreviewProps) {
  const [team, setTeam] = useState("Platform");
  const [range, setRange] = useState("90d");
  const teams = ["Platform", "Data eng", "Security"];

  return (
    <div
      className={`relative flex h-full min-h-0 flex-col overflow-hidden bg-[#0f0a18] text-violet-50 select-none ${pe(interactive)} ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(139,92,246,0.22),transparent_50%),radial-gradient(ellipse_at_88%_100%,rgba(168,85,247,0.14),transparent_45%)]"
        aria-hidden
      />
      <header className="relative z-10 flex h-9 shrink-0 items-center gap-3 border-b border-violet-500/20 bg-[#140f24]/95 px-3">
        <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-[10px] font-bold tracking-wider text-transparent">
          PLURALSIGHT
        </span>
        <span className="text-[9px] text-violet-300/80">Platform Analytics</span>
        <div className="ml-auto flex gap-1">
          {teams.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => interactive && setTeam(t)}
              className={`rounded px-2 py-0.5 text-[9px] ${
                team === t ? "bg-violet-500/25 text-violet-100" : "text-violet-400 hover:bg-violet-500/10"
              }`}
              tabIndex={interactive ? 0 : -1}
            >
              {t}
            </button>
          ))}
        </div>
      </header>
      <div className="relative z-10 flex min-h-0 flex-1">
        <aside className="hidden w-[26%] shrink-0 border-r border-violet-500/15 bg-[#120d1f]/90 p-2 sm:block">
          {["Overview", "Learners", "Courses", "Skills index", "Exports"].map((item, i) => (
            <button
              key={item}
              type="button"
              className={`mb-0.5 w-full rounded-md px-2 py-1 text-left text-[9px] ${
                i === 0 ? "bg-violet-500/20 text-violet-100" : "text-violet-400 hover:bg-violet-500/10"
              }`}
              tabIndex={interactive ? 0 : -1}
            >
              {item}
            </button>
          ))}
        </aside>
        <main className="min-w-0 flex-1 overflow-y-auto p-2 [scrollbar-width:thin]">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-[11px] font-semibold text-violet-100">{team} team · usage</h2>
            <div className="flex gap-1">
              {["7d", "30d", "90d"].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => interactive && setRange(r)}
                  className={`rounded border px-2 py-0.5 text-[9px] ${
                    range === r ? "border-violet-400 text-violet-200" : "border-violet-500/20 text-violet-400"
                  }`}
                  tabIndex={interactive ? 0 : -1}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { label: "Video sessions", val: "5.2B", delta: "+12%" },
              { label: "Active learners", val: "48.3k", delta: "+4.1%" },
              { label: "Cache hit rate", val: "94%", delta: "React Query" },
            ].map((m) => (
              <div key={m.label} className="rounded-lg border border-violet-500/20 bg-[#1a1228]/90 p-2">
                <p className="text-[8px] uppercase tracking-wide text-violet-400">{m.label}</p>
                <p className="text-sm font-bold tabular-nums text-white">{m.val}</p>
                <p className="text-[8px] text-fuchsia-300">{m.delta}</p>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-lg border border-violet-500/20 bg-[#1a1228]/90 p-2">
            <p className="mb-1 text-[9px] text-violet-300">Course progress · Kafka ingest (batched)</p>
            <MiniBars values={[12, 18, 14, 22, 28, 26, 30, 24]} accent="#a78bfa" />
          </div>
          <table className="mt-2 w-full text-[9px] text-violet-100">
            <thead className="text-violet-400">
              <tr>
                <th className="py-1 text-left font-medium">Course</th>
                <th className="py-1 text-right">Completion</th>
                <th className="py-1 text-right">Δ</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Kafka Streams", "67%", "+9%"],
                ["React Performance", "81%", "+3%"],
                ["TypeScript 5.x", "72%", "+6%"],
              ].map(([c, a, d]) => (
                <tr key={c} className="border-t border-violet-500/10">
                  <td className="py-1">{c}</td>
                  <td className="py-1 text-right tabular-nums">{a}</td>
                  <td className="py-1 text-right text-fuchsia-300">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </main>
      </div>
    </div>
  );
}

type AglintCandidate = {
  id: string;
  name: string;
  role: string;
  match: number;
  tags: string[];
  stage: string;
};

const AGLINT_PIPELINE: { id: string; title: string; count: number }[] = [
  { id: "inbound", title: "Inbound", count: 142 },
  { id: "parsed", title: "Parsed", count: 98 },
  { id: "vector", title: "Vector rank", count: 64 },
  { id: "screen", title: "AI screen", count: 37 },
  { id: "schedule", title: "Scheduling", count: 19 },
  { id: "offer", title: "Offer", count: 6 },
];

const AGLINT_CANDIDATES: AglintCandidate[] = [
  { id: "mc", name: "Maya Chen", role: "Sr FE", match: 94, tags: ["React", "Next"], stage: "screen" },
  { id: "ak", name: "Alex Kim", role: "Staff BE", match: 92, tags: ["FastAPI"], stage: "vector" },
  { id: "jl", name: "Jordan Lee", role: "EM", match: 88, tags: ["Lead"], stage: "schedule" },
  { id: "rs", name: "Riya Shah", role: "ML", match: 91, tags: ["LangChain"], stage: "parsed" },
  { id: "tn", name: "Tom Nguyen", role: "PM", match: 86, tags: ["B2B"], stage: "inbound" },
  { id: "ew", name: "Elena Wu", role: "DevRel", match: 89, tags: ["Content"], stage: "offer" },
  { id: "dk", name: "Dev Kumar", role: "SRE", match: 87, tags: ["K8s"], stage: "inbound" },
  { id: "lp", name: "Lena Park", role: "Design", match: 90, tags: ["Figma"], stage: "screen" },
];

const AGLINT_AGENTS = [
  { id: "source", label: "Sourcing agent", pct: 78, status: "Scraping Greenhouse · 980/min" },
  { id: "rank", label: "Ranking agent", pct: 92, status: "pgvector · 1.8ms p95" },
  { id: "sched", label: "Scheduling agent", pct: 64, status: "3 calendars negotiated" },
  { id: "sync", label: "ATS sync", pct: 100, status: "Ashby webhook OK" },
];

export function AglintRecruitingPreview({ interactive = true, className = "" }: AppPreviewProps) {
  const [tab, setTab] = useState<"pipeline" | "vector" | "agents" | "analytics">("pipeline");
  const [ats, setAts] = useState<"all" | "gh" | "lever" | "ashby">("all");
  const [stage, setStage] = useState("all");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState("ak");
  const [agentsOn, setAgentsOn] = useState(true);

  const filteredCandidates = useMemo(() => {
    const query = q.trim().toLowerCase();
    return AGLINT_CANDIDATES.filter((c) => {
      if (stage !== "all" && c.stage !== stage) return false;
      if (!query) return true;
      return (
        c.name.toLowerCase().includes(query) ||
        c.role.toLowerCase().includes(query) ||
        c.tags.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [q, stage]);

  const pick = AGLINT_CANDIDATES.find((c) => c.id === selected) ?? AGLINT_CANDIDATES[1];

  return (
    <div
      className={`relative flex h-full min-h-0 flex-col overflow-hidden bg-[#0f0f12] text-zinc-100 select-none ${pe(interactive)} ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_18%_0%,rgba(234,88,12,0.09),transparent_52%),radial-gradient(ellipse_at_82%_100%,rgba(251,146,60,0.06),transparent_48%)]" />

      <header className="relative z-10 flex h-8 shrink-0 items-center gap-1.5 border-b border-white/10 bg-[#14141a]/95 px-2">
        <span className="bg-gradient-to-r from-orange-200/95 to-amber-200/80 bg-clip-text text-[10px] font-bold text-transparent">
          aglint HQ
        </span>
        <span className="rounded border border-white/10 bg-white/[0.04] px-1 py-px text-[6.5px] text-zinc-400">
          acme-corp · RLS
        </span>
        <div className="ml-1 hidden gap-0.5 sm:flex">
          {[
            ["all", "All ATS"],
            ["gh", "Greenhouse"],
            ["lever", "Lever"],
            ["ashby", "Ashby"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => interactive && setAts(id as typeof ats)}
              className={`rounded px-1 py-px text-[6.5px] ${
                ats === id ? "bg-orange-500/15 text-orange-200" : "text-zinc-500 hover:text-zinc-300"
              }`}
              tabIndex={interactive ? 0 : -1}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => interactive && setQ(e.target.value)}
          placeholder="Semantic search…"
          className="ml-auto w-[38%] max-w-[9rem] rounded-full border border-white/10 bg-black/30 px-2 py-px text-[7px] text-zinc-200 outline-none placeholder:text-zinc-500"
          readOnly={!interactive}
        />
        <button
          type="button"
          onClick={() => interactive && setAgentsOn((v) => !v)}
          className={`rounded-full px-1.5 py-px text-[7px] font-semibold ${
            agentsOn ? "bg-orange-600/90 text-white" : "bg-zinc-700 text-zinc-300"
          }`}
          tabIndex={interactive ? 0 : -1}
        >
          Agents {agentsOn ? "ON" : "OFF"}
        </button>
      </header>

      <div className="relative z-10 flex shrink-0 gap-0.5 border-b border-white/10 bg-[#121218] px-2 py-0.5">
        {(["pipeline", "vector", "agents", "analytics"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => interactive && setTab(t)}
            className={`rounded px-1.5 py-0.5 text-[7px] capitalize ${
              tab === t ? "bg-orange-600/85 text-white" : "text-zinc-500 hover:text-zinc-300"
            }`}
            tabIndex={interactive ? 0 : -1}
          >
            {t}
          </button>
        ))}
        <span className="ml-auto self-center font-mono text-[6.5px] text-emerald-400/90">1M+ vectors · ~2ms</span>
      </div>

      {tab === "pipeline" && (
        <div className="relative z-10 grid min-h-0 flex-1 grid-rows-[1fr_auto]">
          <div className="grid min-h-0 grid-cols-[minmax(0,1.5fr)_minmax(0,0.55fr)] gap-1 p-1">
            <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-white/10 bg-[#18181f]/90">
              <div className="flex shrink-0 gap-0.5 overflow-x-auto border-b border-white/10 p-1 [scrollbar-width:thin]">
                <button
                  type="button"
                  onClick={() => interactive && setStage("all")}
                  className={`shrink-0 rounded px-1 py-px text-[6.5px] ${
                    stage === "all" ? "bg-orange-600/80 text-white" : "text-zinc-500"
                  }`}
                  tabIndex={interactive ? 0 : -1}
                >
                  All
                </button>
                {AGLINT_PIPELINE.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => interactive && setStage(col.id)}
                    className={`shrink-0 rounded px-1 py-px text-[6.5px] ${
                      stage === col.id ? "bg-orange-500/20 text-orange-200" : "text-zinc-400"
                    }`}
                    tabIndex={interactive ? 0 : -1}
                  >
                    {col.title} ({col.count})
                  </button>
                ))}
              </div>
              <div className="grid min-h-0 flex-1 grid-cols-3 gap-0.5 overflow-y-auto p-1 [scrollbar-width:thin] sm:grid-cols-4">
                {AGLINT_PIPELINE.map((col) => (
                  <div key={col.id} className="min-w-0 rounded border border-white/5 bg-black/20 p-0.5">
                    <p className="mb-0.5 truncate text-[6.5px] font-semibold text-zinc-400">{col.title}</p>
                    {AGLINT_CANDIDATES.filter((c) => c.stage === col.id)
                      .slice(0, 3)
                      .map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => interactive && setSelected(c.id)}
                          className={`mb-0.5 w-full rounded border px-1 py-0.5 text-left text-[6.5px] leading-tight ${
                            selected === c.id
                              ? "border-orange-500/40 bg-orange-500/10"
                              : "border-white/10 bg-white/[0.03]"
                          }`}
                          tabIndex={interactive ? 0 : -1}
                        >
                          <span className="font-semibold text-zinc-100">{c.name}</span>
                          <span className="block text-zinc-500">{c.role}</span>
                          <span className="text-emerald-400">{c.match}%</span>
                        </button>
                      ))}
                  </div>
                ))}
              </div>
            </div>

            <aside className="flex min-h-0 flex-col overflow-y-auto rounded-lg border border-white/10 bg-[#1a1a20] p-1.5 text-[7px] [scrollbar-width:thin]">
              <p className="text-[6.5px] uppercase text-zinc-500">Candidate dossier</p>
              <p className="text-[10px] font-bold text-white">{pick.name}</p>
              <p className="text-zinc-400">{pick.role} · {pick.match}% match</p>
              <div className="mt-1 flex flex-wrap gap-0.5">
                {pick.tags.map((t) => (
                  <span key={t} className="rounded bg-white/10 px-1 py-px text-[6.5px] text-zinc-300">
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-1.5 text-[6.5px] text-zinc-500">Resume parse · 1.2s · 1,000/min pipeline</p>
              <div className="mt-1 rounded bg-black/30 p-1 font-mono text-[6px] leading-relaxed text-zinc-400">
                Built vector search over 1M+ profiles; led multi-agent scheduling with Greenhouse + Lever sync.
              </div>
              <MiniBars values={[8, 12, 16, 14, 20, 18, 22]} accent="#ea580c" />
              <p className="mt-1 text-orange-300/90">Agent: 3 interview slots proposed</p>
            </aside>
          </div>
          <div className="shrink-0 overflow-hidden border-t border-white/10 bg-black/40 px-2 py-0.5 font-mono text-[6px] text-zinc-500">
            <p className="truncate">
              LIVE · resume_8842.pdf parsed · vector hit 0.94 · Ashby stage updated · scheduler agent DM sent · webhook 200
            </p>
          </div>
        </div>
      )}

      {tab === "vector" && (
        <div className="relative z-10 min-h-0 flex-1 space-y-1 overflow-y-auto p-1.5 text-[7px]">
          <div className="rounded-lg border border-white/10 bg-[#18181f] p-2">
            <p className="font-semibold text-zinc-200">pgvector · hybrid search</p>
            <p className="text-[6.5px] text-zinc-500">Query latency p95: 1.8ms · 1,042,881 indexed</p>
            <svg viewBox="0 0 200 70" className="mt-1 h-16 w-full" aria-hidden>
              {Array.from({ length: 40 }).map((_, i) => {
                const x = 5 + (i % 10) * 18;
                const y = 10 + Math.floor(i / 10) * 16 + (i % 3) * 4;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r={2.2}
                    fill={i === 17 ? "#ea580c" : "rgba(161,161,170,0.45)"}
                  />
                );
              })}
              <line x1="100" y1="8" x2="110" y2="22" stroke="#ea580c" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
          </div>
          <ul className="space-y-0.5">
            {filteredCandidates.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => interactive && setSelected(c.id)}
                  className="flex w-full items-center justify-between rounded border border-white/10 bg-white/[0.03] px-2 py-1"
                  tabIndex={interactive ? 0 : -1}
                >
                  <span>{c.name}</span>
                  <span className="text-emerald-400">{c.match}%</span>
                  <span className="text-zinc-500">{c.role}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tab === "agents" && (
        <div className="relative z-10 min-h-0 flex-1 space-y-1 overflow-y-auto p-1.5">
          <svg viewBox="0 0 200 48" className="h-12 w-full rounded border border-white/10 bg-black/30" aria-hidden>
            <rect x="8" y="16" width="36" height="16" rx="4" fill="rgba(234,88,12,0.35)" />
            <rect x="82" y="8" width="36" height="16" rx="4" fill="rgba(113,113,122,0.45)" />
            <rect x="82" y="28" width="36" height="16" rx="4" fill="rgba(52,211,153,0.28)" />
            <rect x="156" y="16" width="36" height="16" rx="4" fill="rgba(251,146,60,0.32)" />
            <path d="M44 24 H82 M118 16 L156 24 M118 36 L156 24" stroke="rgba(255,255,255,0.2)" fill="none" />
          </svg>
          {AGLINT_AGENTS.map((a) => (
            <div key={a.id} className="rounded border border-white/10 bg-[#18181f] p-1.5">
              <div className="flex justify-between text-[7px]">
                <span className="font-medium text-zinc-200">{a.label}</span>
                <span className="text-orange-300/90">{agentsOn ? `${a.pct}%` : "paused"}</span>
              </div>
              <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full bg-gradient-to-r from-orange-700 to-orange-500"
                  style={{ width: `${agentsOn ? a.pct : 12}%` }}
                />
              </div>
              <p className="mt-0.5 text-[6.5px] text-zinc-500">{a.status}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "analytics" && (
        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-2 gap-1 overflow-y-auto p-1.5 text-[7px]">
          {[
            { title: "Time-to-hire", val: "12.4d", bars: [10, 14, 12, 16, 11, 9, 13] },
            { title: "Parse throughput", val: "998/min", bars: [6, 8, 12, 14, 16, 18, 20] },
            { title: "Manual sched saved", val: "31%", bars: [4, 8, 10, 14, 18, 22, 24] },
            { title: "ATS sync errors", val: "0.02%", bars: [2, 1, 2, 1, 0, 1, 0] },
          ].map((m) => (
            <div key={m.title} className="rounded border border-white/10 bg-[#18181f] p-1.5">
              <p className="text-zinc-500">{m.title}</p>
              <p className="text-sm font-bold text-white">{m.val}</p>
              <MiniBars values={m.bars} accent="#ea580c" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const DRAWKIT_RELATED = [
  { id: "wellness", label: "Wellness vectors", tone: "#c7d2fe" },
  { id: "startup", label: "Startup scenes", tone: "#fbcfe8" },
  { id: "finance", label: "Finance 3D", tone: "#fde68a" },
];

export function DrawkitMarketplacePreview({ interactive = true, className = "" }: AppPreviewProps) {
  const [dim, setDim] = useState<"2D" | "3D">("2D");
  const [format, setFormat] = useState<"SVG" | "PNG">("SVG");
  const [queued, setQueued] = useState(false);
  const [query, setQuery] = useState("");
  const [related, setRelated] = useState("wellness");

  const sendLink = () => {
    if (!interactive) return;
    setQueued(true);
    window.setTimeout(() => setQueued(false), 1400);
  };

  return (
    <div
      className={`relative flex h-full min-h-0 flex-col overflow-hidden bg-[#fdf6eb] text-zinc-900 select-none ${pe(interactive)} ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="pointer-events-none absolute -left-8 top-16 h-24 w-24 rounded-full bg-pink-300/40 blur-2xl" aria-hidden />
      <div className="pointer-events-none absolute bottom-8 right-10 h-20 w-20 rounded-full bg-sky-200/50 blur-2xl" aria-hidden />

      <header className="relative z-10 flex h-8 shrink-0 items-center gap-2 border-b border-black/5 bg-[#fdf6eb]/90 px-2">
        <span className="text-[11px] font-bold tracking-tight">DrawKit</span>
        <nav className="hidden gap-2 text-[7px] text-zinc-600 md:flex">
          {["Illustrations", "Plug-Ins", "Plans"].map((n) => (
            <button key={n} type="button" className="hover:text-zinc-900" tabIndex={interactive ? 0 : -1}>
              {n}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex min-w-0 items-center gap-1">
          <input
            value={query}
            onChange={(e) => interactive && setQuery(e.target.value)}
            placeholder="Search packs…"
            className="hidden w-20 rounded-full border border-zinc-300 bg-white px-2 py-px text-[7px] outline-none sm:block"
            readOnly={!interactive}
          />
          <button
            type="button"
            className="rounded-full bg-[#ea4c8a] px-2 py-0.5 text-[7px] font-semibold text-white shadow-sm"
            tabIndex={interactive ? 0 : -1}
          >
            Upgrade Pro
          </button>
        </div>
      </header>

      <p className="shrink-0 px-2 pt-1 text-[6.5px] text-zinc-500">
        Home / Product / {dim} / Sleep &amp; Health Illustrations
      </p>

      <div className="relative z-10 grid min-h-0 flex-1 grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-1.5 overflow-y-auto p-1.5 [scrollbar-width:thin]">
        <div className="min-w-0 space-y-1">
          <div className="relative overflow-hidden rounded-xl border border-white/60 bg-gradient-to-br from-[#e8f4fc] via-[#fdf6eb] to-[#dbeafe] p-1 shadow-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/projects/drawkit-ref.png"
              alt=""
              className="h-[7.5rem] w-full rounded-lg object-cover object-[left_18%_top_28%]"
            />
            <span className="absolute left-2 top-2 rounded-full bg-white/90 px-1.5 py-px text-[7px] font-semibold text-sky-800">
              Hero preview
            </span>
            <div className="absolute bottom-1 right-1 flex gap-0.5">
              {(["2D", "3D"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => interactive && setDim(d)}
                  className={`rounded-full px-1.5 py-px text-[7px] font-medium ${
                    dim === d ? "bg-zinc-900 text-white" : "bg-white/80 text-zinc-600"
                  }`}
                  tabIndex={interactive ? 0 : -1}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1">
            {DRAWKIT_RELATED.map((pack) => (
              <button
                key={pack.id}
                type="button"
                onClick={() => interactive && setRelated(pack.id)}
                className={`rounded-lg border p-1 text-left text-[7px] ${
                  related === pack.id ? "border-pink-400 bg-white shadow-sm" : "border-zinc-200/80 bg-white/50"
                }`}
                tabIndex={interactive ? 0 : -1}
              >
                <div className="mb-0.5 h-8 w-full rounded" style={{ background: pack.tone }} aria-hidden />
                {pack.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-emerald-200/80 bg-emerald-50/80 px-2 py-1 text-[7px]">
            <span className="text-emerald-800">↓ 1,284 downloads today</span>
            <span className="font-mono text-emerald-600">Stripe ✓ · Supabase auth</span>
          </div>
        </div>

        <aside className="flex min-w-0 flex-col rounded-xl border border-white bg-white/95 p-2 shadow-md">
          <span className="w-fit rounded-md bg-zinc-900 px-1.5 py-0.5 text-[7px] font-medium text-white">Free</span>
          <h2 className="mt-1 text-[10px] font-bold leading-tight">Sleep &amp; Health Illustrations</h2>
          <p className="mt-0.5 text-[7px] leading-snug text-zinc-500">
            Next.js SSR catalog · search · premium Stripe checkout
          </p>
          <button
            type="button"
            onClick={sendLink}
            className={`mt-2 flex w-full items-center justify-center gap-1 rounded-full py-1.5 text-[8px] font-semibold text-white transition ${
              queued ? "bg-emerald-500" : "bg-[#ea4c8a] hover:bg-[#d63f7a]"
            }`}
            tabIndex={interactive ? 0 : -1}
          >
            {queued ? "Link sent ✓" : "Email download link →"}
          </button>
          <p className="mt-1.5 text-[6.5px] text-zinc-500">10 vectors · sleep, rest, insomnia, wellness</p>
          <dl className="mt-2 space-y-0.5 border-t border-zinc-100 pt-1 text-[7px]">
            <div className="flex justify-between">
              <dt className="text-zinc-500">Size</dt>
              <dd className="font-medium">25.4 MB</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-500">License</dt>
              <dd>DrawKit</dd>
            </div>
          </dl>
          <div className="mt-2 flex gap-1">
            {(["SVG", "PNG"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => interactive && setFormat(f)}
                className={`flex-1 rounded-full border py-1 text-[7px] font-medium ${
                  format === f ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-200 bg-zinc-50"
                }`}
                tabIndex={interactive ? 0 : -1}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="mt-2 rounded-lg bg-zinc-50 p-1">
            <p className="text-[6.5px] text-zinc-500">Pro conversion funnel (7d)</p>
            <MiniBars values={[6, 9, 8, 12, 15, 14, 18]} accent="#ea4c8a" />
          </div>
        </aside>
      </div>

      <button
        type="button"
        className="absolute bottom-2 right-2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-[#ea4c8a] text-[10px] text-white shadow-lg"
        aria-label="Support chat"
        tabIndex={interactive ? 0 : -1}
      >
        ?
      </button>
    </div>
  );
}

export function RykiCryptoPreview({ interactive = true, className = "" }: AppPreviewProps) {
  const [tab, setTab] = useState<"trade" | "portfolio" | "alerts">("trade");
  const [coin, setCoin] = useState<keyof typeof CRYPTO_CHARTS>("BTC");
  const [range, setRange] = useState("4H");

  const asset = CRYPTO_CHARTS[coin];

  return (
    <div
      className={`flex h-full min-h-0 flex-col overflow-hidden bg-[#050608] text-zinc-100 select-none ${pe(interactive)} ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <header className="flex h-8 shrink-0 items-center gap-2 border-b border-cyan-500/15 bg-[#0a0e16] px-2">
        <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-[10px] font-bold text-transparent">
          RYKI
        </span>
        <span className="hidden text-[7px] text-zinc-500 sm:inline">Pro terminal</span>
        <div className="ml-auto flex gap-0.5">
          {(["trade", "portfolio", "alerts"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => interactive && setTab(t)}
              className={`rounded px-1.5 py-0.5 text-[8px] capitalize ${
                tab === t ? "bg-cyan-500/20 text-cyan-300" : "text-zinc-500 hover:text-zinc-300"
              }`}
              tabIndex={interactive ? 0 : -1}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      <span className="flex flex-wrap gap-1 border-b border-white/5 bg-[#080b10] px-2 py-1">
        {(["1H", "4H", "1D", "1W"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => interactive && setRange(r)}
            className={`rounded px-1.5 py-px font-mono text-[7px] ${
              range === r ? "bg-white/10 text-cyan-300" : "text-zinc-500"
            }`}
            tabIndex={interactive ? 0 : -1}
          >
            {r}
          </button>
        ))}
        {(["BTC", "ETH", "SOL"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => interactive && setCoin(s)}
            className={`ml-0.5 rounded px-1.5 py-px font-mono text-[7px] ${
              coin === s ? "bg-violet-500/25 text-violet-200" : "text-zinc-500"
            }`}
            tabIndex={interactive ? 0 : -1}
          >
            {s}
          </button>
        ))}
      </span>

      {tab === "trade" ? (
        <div className="grid min-h-0 flex-1 grid-rows-[auto_1fr_auto] gap-1 overflow-y-auto p-1.5 [scrollbar-width:thin]">
          <div className="grid grid-cols-4 gap-1 text-[7px]">
            <StatCell label="24h Vol" value={asset.vol} />
            <StatCell label="24h High" value={asset.high} />
            <StatCell label="24h Low" value={asset.low} />
            <StatCell label="Funding" value="0.012%" accent />
          </div>

          <div className="flex min-h-0 gap-1">
            <CryptoChartPanel coin={coin} range={range} />
            <aside className="hidden w-[30%] shrink-0 flex-col rounded border border-white/10 bg-[#0a0e14] p-1 sm:flex">
              <p className="text-[7px] font-medium text-zinc-500">Order book</p>
              <div className="mt-0.5 space-y-px">
                {ORDER_BOOK.asks.map(([p, q]) => (
                  <div key={p} className="flex justify-between text-[7px] text-red-400/90">
                    <span className="tabular-nums">{p}</span>
                    <span className="text-zinc-500">{q}</span>
                  </div>
                ))}
              </div>
              <p className="my-0.5 text-center text-[8px] font-bold tabular-nums text-cyan-300">{asset.price}</p>
              <div className="space-y-px">
                {ORDER_BOOK.bids.map(([p, q]) => (
                  <div key={p} className="flex justify-between text-[7px] text-emerald-400/90">
                    <span className="tabular-nums">{p}</span>
                    <span className="text-zinc-500">{q}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>

          <RykiRsiMacd coin={coin} />

          <div className="flex items-center justify-between rounded border border-white/5 bg-[#0a0e14] px-2 py-1 text-[7px]">
            <span className="text-zinc-500">Depth · MongoDB ticks</span>
            <span className="text-emerald-400">Live · WS connected</span>
          </div>
        </div>
      ) : tab === "portfolio" ? (
        <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto p-2 text-[8px]">
          <p className="text-[7px] uppercase text-zinc-500">Net worth</p>
          <p className="text-base font-bold tabular-nums">$128,440.22</p>
          <div className="grid grid-cols-3 gap-1">
            {[
              { sym: "BTC", alloc: "54%", val: "$69.4k" },
              { sym: "ETH", alloc: "32%", val: "$41.1k" },
              { sym: "SOL", alloc: "14%", val: "$17.9k" },
            ].map((h) => (
              <button
                key={h.sym}
                type="button"
                onClick={() => interactive && setCoin(h.sym as keyof typeof CRYPTO_CHARTS)}
                className={`rounded border p-1 text-left ${
                  coin === h.sym ? "border-cyan-500/40 bg-cyan-500/10" : "border-white/10 bg-white/[0.03]"
                }`}
                tabIndex={interactive ? 0 : -1}
              >
                <p className="font-semibold">{h.sym}</p>
                <p className="tabular-nums text-zinc-400">{h.alloc}</p>
                <p className="tabular-nums text-zinc-300">{h.val}</p>
              </button>
            ))}
          </div>
          <AllocChart />
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-2 text-[8px]">
          {[
            { t: "Price", m: "BTC > $65,000 · limit fill" },
            { t: "Volatility", m: "ETH IV spike · review hedge" },
            { t: "Rebalance", m: "SOL overweight · trim 2%" },
          ].map((a) => (
            <div key={a.m} className="rounded border border-amber-500/25 bg-amber-500/10 px-2 py-1">
              <span className="text-[7px] uppercase text-amber-400/80">{a.t}</span>
              <p className="text-amber-100">{a.m}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatCell({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="rounded border border-white/5 bg-white/[0.03] px-1 py-0.5">
      <p className="text-zinc-500">{label}</p>
      <p className={`tabular-nums font-medium ${accent ? "text-cyan-400" : "text-zinc-200"}`}>{value}</p>
    </div>
  );
}

function AllocChart() {
  return (
    <svg viewBox="0 0 200 40" className="h-10 w-full rounded border border-white/5 bg-[#0a0e14]" aria-hidden>
      <rect x="0" y="8" width="108" height="24" fill="rgba(34,211,238,0.35)" rx="2" />
      <rect x="108" y="8" width="64" height="24" fill="rgba(167,139,250,0.35)" rx="2" />
      <rect x="172" y="8" width="28" height="24" fill="rgba(52,211,153,0.35)" rx="2" />
      <text x="4" y="22" fill="rgba(255,255,255,0.7)" fontSize="8">
        Allocation
      </text>
    </svg>
  );
}

type ShopgroStage = "audit" | "build" | "crawl" | "index" | "rank" | "convert";

const SHOPGRO_PIPELINE: { id: ShopgroStage; title: string; count: number }[] = [
  { id: "audit", title: "Audit", count: 4 },
  { id: "build", title: "Build", count: 7 },
  { id: "crawl", title: "Crawl", count: 12 },
  { id: "index", title: "Index", count: 318 },
  { id: "rank", title: "Rank", count: 89 },
  { id: "convert", title: "Convert", count: 22 },
];

const SHOPGRO_STORES = [
  {
    id: "bt-jayn",
    label: "Bean Theory",
    hood: "Jayanagar",
    city: "BLR",
    score: 82,
    footfall: "+18%",
    pages: 428,
    lcp: "1.9s",
    stage: "rank" as ShopgroStage,
    gmb: "verified",
    keywords: ["coffee near me", "specialty beans jayanagar", "best cafe 4th block"],
    competitors: ["Third Wave", "Blue Tokai"],
  },
  {
    id: "ut-ind",
    label: "Urban Threads",
    hood: "Indiranagar",
    city: "BLR",
    score: 76,
    footfall: "+9%",
    pages: 612,
    lcp: "2.4s",
    stage: "index" as ShopgroStage,
    gmb: "sync",
    keywords: ["boutique indiranagar", "ethnic wear 100ft rd"],
    competitors: ["Fabindia", "Manyavar"],
  },
  {
    id: "fc-korm",
    label: "FreshCart",
    hood: "Koramangala",
    city: "BLR",
    score: 91,
    footfall: "+24%",
    pages: 892,
    lcp: "1.6s",
    stage: "convert" as ShopgroStage,
    gmb: "verified",
    keywords: ["grocery delivery koramangala", "organic store 5th block"],
    competitors: ["BigBasket", "Zepto"],
  },
  {
    id: "sp-hsr",
    label: "SpiceRoute",
    hood: "HSR Layout",
    city: "BLR",
    score: 88,
    footfall: "+31%",
    pages: 356,
    lcp: "1.7s",
    stage: "crawl" as ShopgroStage,
    gmb: "pending",
    keywords: ["south indian hsr", "lunch thali sector 2"],
    competitors: ["Meghana", "MTR"],
  },
  {
    id: "gl-white",
    label: "GlowLab",
    hood: "Whitefield",
    city: "BLR",
    score: 74,
    footfall: "+6%",
    pages: 241,
    lcp: "2.8s",
    stage: "build" as ShopgroStage,
    gmb: "sync",
    keywords: ["skincare whitefield", "salon itpl"],
    competitors: ["Lakmé", "VLCC"],
  },
];

const SHOPGRO_GEO_PAGES = [
  { slug: "/blr/jayanagar/bean-theory", status: "200", idx: true, clicks: 412 },
  { slug: "/blr/koramangala/freshcart-organic", status: "200", idx: true, clicks: 980 },
  { slug: "/blr/indiranagar/urban-threads-sale", status: "200", idx: true, clicks: 221 },
  { slug: "/blr/hsr/spiceroute-lunch", status: "202", idx: false, clicks: 0 },
  { slug: "/blr/whitefield/glowlab-facial", status: "200", idx: true, clicks: 88 },
  { slug: "/blr/jayanagar/coffee-delivery", status: "200", idx: true, clicks: 156 },
  { slug: "/blr/koramangala/grocery-near-5th", status: "200", idx: true, clicks: 734 },
];

const SHOPGRO_CRAWL_JOBS = [
  { id: "sitemap-884", label: "Sitemap shard 884", pct: 100 },
  { id: "schema", label: "LocalBusiness JSON-LD", pct: 94 },
  { id: "gsc", label: "GSC URL inspect batch", pct: 67 },
  { id: "img", label: "WebP + lazy catalog", pct: 82 },
];

export function ShopgroSeoPreview({ interactive = true, className = "" }: AppPreviewProps) {
  const [tab, setTab] = useState<"fleet" | "geo" | "crawler" | "analytics">("fleet");
  const [region, setRegion] = useState<"all" | "blr" | "hyd">("blr");
  const [stage, setStage] = useState<"all" | ShopgroStage>("all");
  const [storeId, setStoreId] = useState("fc-korm");
  const [q, setQ] = useState("");
  const [retoolOn, setRetoolOn] = useState(true);
  const [geoPick, setGeoPick] = useState(SHOPGRO_GEO_PAGES[1].slug);

  const store = SHOPGRO_STORES.find((s) => s.id === storeId) ?? SHOPGRO_STORES[2];

  const filteredStores = useMemo(() => {
    const query = q.trim().toLowerCase();
    return SHOPGRO_STORES.filter((s) => {
      if (region !== "all" && s.city !== region.toUpperCase()) return false;
      if (stage !== "all" && s.stage !== stage) return false;
      if (!query) return true;
      return (
        s.label.toLowerCase().includes(query) ||
        s.hood.toLowerCase().includes(query) ||
        s.keywords.some((k) => k.toLowerCase().includes(query))
      );
    });
  }, [q, region, stage]);

  const geoPage = SHOPGRO_GEO_PAGES.find((p) => p.slug === geoPick) ?? SHOPGRO_GEO_PAGES[0];

  return (
    <div
      className={`relative flex h-full min-h-0 flex-col overflow-hidden bg-[#ecfdf5] text-emerald-950 select-none ${pe(interactive)} ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(16,185,129,0.18),transparent_45%),radial-gradient(ellipse_at_100%_100%,rgba(245,158,11,0.12),transparent_40%)]"
        aria-hidden
      />

      <header className="relative z-10 flex h-8 shrink-0 items-center gap-1.5 border-b border-emerald-200/80 bg-white/95 px-2">
        <span className="text-[10px] font-bold tracking-tight text-emerald-700">Shopgro</span>
        <span className="rounded border border-emerald-200 bg-emerald-50 px-1 py-px text-[6.5px] text-emerald-800">
          hyperlocal · 847 tenants
        </span>
        <div className="ml-0.5 hidden gap-0.5 sm:flex">
          {[
            ["all", "All regions"],
            ["blr", "Bengaluru"],
            ["hyd", "Hyderabad"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => interactive && setRegion(id as typeof region)}
              className={`rounded px-1 py-px text-[6.5px] ${
                region === id ? "bg-emerald-600 text-white" : "text-emerald-600 hover:bg-emerald-50"
              }`}
              tabIndex={interactive ? 0 : -1}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => interactive && setQ(e.target.value)}
          placeholder="Search stores · keywords…"
          className="ml-auto w-[36%] max-w-[8.5rem] rounded-full border border-emerald-200 bg-white px-2 py-px text-[7px] text-emerald-900 outline-none placeholder:text-emerald-400"
          readOnly={!interactive}
        />
        <button
          type="button"
          onClick={() => interactive && setRetoolOn((v) => !v)}
          className={`rounded-full px-1.5 py-px text-[7px] font-semibold ${
            retoolOn ? "bg-amber-500 text-white" : "bg-zinc-300 text-zinc-700"
          }`}
          tabIndex={interactive ? 0 : -1}
        >
          Retool {retoolOn ? "LIVE" : "OFF"}
        </button>
      </header>

      <div className="relative z-10 flex shrink-0 gap-0.5 border-b border-emerald-100 bg-white/80 px-2 py-0.5">
        {(["fleet", "geo", "crawler", "analytics"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => interactive && setTab(t)}
            className={`rounded px-1.5 py-0.5 text-[7px] capitalize ${
              tab === t ? "bg-emerald-600 text-white" : "text-emerald-600 hover:text-emerald-800"
            }`}
            tabIndex={interactive ? 0 : -1}
          >
            {t}
          </button>
        ))}
        <span className="ml-auto self-center font-mono text-[6.5px] text-emerald-700">
          12.4k geo URLs · p95 LCP 1.9s
        </span>
      </div>

      {tab === "fleet" && (
        <div className="relative z-10 grid min-h-0 flex-1 grid-rows-[1fr_auto]">
          <div className="grid min-h-0 grid-cols-[minmax(0,0.42fr)_minmax(0,1.1fr)_minmax(0,0.5fr)] gap-1 p-1">
            <aside className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-emerald-200 bg-white">
              <p className="shrink-0 border-b border-emerald-100 px-1.5 py-0.5 text-[6.5px] font-semibold uppercase text-emerald-600">
                Store fleet ({filteredStores.length})
              </p>
              <ul className="min-h-0 flex-1 overflow-y-auto p-1 [scrollbar-width:thin]">
                {filteredStores.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => interactive && setStoreId(s.id)}
                      className={`mb-0.5 w-full rounded-md border px-1.5 py-1 text-left text-[7px] leading-snug ${
                        storeId === s.id
                          ? "border-emerald-400 bg-emerald-50 shadow-sm"
                          : "border-transparent hover:border-emerald-100 hover:bg-emerald-50/60"
                      }`}
                      tabIndex={interactive ? 0 : -1}
                    >
                      <span className="font-semibold text-emerald-900">{s.label}</span>
                      <span className="block text-emerald-600">
                        {s.hood} · {s.score} score
                      </span>
                      <span className="text-amber-700">{s.footfall} footfall</span>
                    </button>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-emerald-200 bg-white/90">
              <div className="flex shrink-0 gap-0.5 overflow-x-auto border-b border-emerald-100 p-1 [scrollbar-width:thin]">
                <button
                  type="button"
                  onClick={() => interactive && setStage("all")}
                  className={`shrink-0 rounded px-1 py-px text-[6.5px] ${
                    stage === "all" ? "bg-emerald-600 text-white" : "text-emerald-600"
                  }`}
                  tabIndex={interactive ? 0 : -1}
                >
                  All stages
                </button>
                {SHOPGRO_PIPELINE.map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => interactive && setStage(col.id)}
                    className={`shrink-0 rounded px-1 py-px text-[6.5px] ${
                      stage === col.id ? "bg-amber-500 text-white" : "text-emerald-700"
                    }`}
                    tabIndex={interactive ? 0 : -1}
                  >
                    {col.title} ({col.count})
                  </button>
                ))}
              </div>
              <div className="grid min-h-0 flex-1 grid-cols-3 gap-0.5 overflow-y-auto p-1 [scrollbar-width:thin] sm:grid-cols-3">
                {SHOPGRO_PIPELINE.map((col) => (
                  <div key={col.id} className="min-w-0 rounded border border-emerald-100 bg-emerald-50/40 p-0.5">
                    <p className="mb-0.5 truncate text-[6.5px] font-semibold text-emerald-800">{col.title}</p>
                    {SHOPGRO_STORES.filter((s) => s.stage === col.id)
                      .slice(0, 3)
                      .map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => interactive && setStoreId(s.id)}
                          className={`mb-0.5 w-full rounded border px-1 py-0.5 text-left text-[6.5px] ${
                            storeId === s.id
                              ? "border-amber-400 bg-amber-50"
                              : "border-emerald-100 bg-white"
                          }`}
                          tabIndex={interactive ? 0 : -1}
                        >
                          <span className="font-medium text-emerald-900">{s.label}</span>
                          <span className="block text-emerald-600">{s.hood}</span>
                          <span className="text-[6px] text-amber-800">{s.pages} pages</span>
                        </button>
                      ))}
                  </div>
                ))}
              </div>
            </div>

            <aside className="flex min-h-0 flex-col overflow-y-auto rounded-lg border border-emerald-200 bg-white p-1.5 text-[7px] [scrollbar-width:thin]">
              <p className="text-[6.5px] uppercase text-emerald-600">Store dossier</p>
              <p className="text-[10px] font-bold text-emerald-900">
                {store.label} · {store.hood}
              </p>
              <p className="text-emerald-700">
                Rank {store.score} · LCP {store.lcp} · GMB {store.gmb}
              </p>
              <ShopgroKeywordChips keywords={store.keywords} />
              <p className="mt-1 text-[6.5px] text-emerald-600">Competitors in local pack</p>
              <ul className="mt-0.5 space-y-px text-[6.5px] text-emerald-800">
                {store.competitors.map((c) => (
                  <li key={c} className="flex justify-between rounded bg-emerald-50 px-1 py-px">
                    <span>{c}</span>
                    <span className="text-amber-700">−2 pos</span>
                  </li>
                ))}
              </ul>
              <MiniBars values={[6, 10, 14, 18, 16, 20, 22, 24]} accent="#059669" />
              <p className="mt-1 text-[6.5px] text-emerald-600">Catalog SSR · geo schema · CDN purge OK</p>
              <div className="mt-1 rounded border border-emerald-100 bg-emerald-50/80 p-1 font-mono text-[6px] leading-relaxed text-emerald-800">
                /sitemap-blr-{store.id}.xml · {store.pages} URLs · last crawl 4m ago
              </div>
            </aside>
          </div>
          <div className="shrink-0 overflow-hidden border-t border-emerald-200 bg-white/90 px-2 py-0.5 font-mono text-[6px] text-emerald-700">
            <p className="truncate">
              LIVE · GSC impression spike +14% · Koramangala cluster revalidated · Retool alert: CWV dip Whitefield ·
              crawler queue 12 pending · footfall model refresh 22:04 IST
            </p>
          </div>
        </div>
      )}

      {tab === "geo" && (
        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-[minmax(0,0.55fr)_minmax(0,0.45fr)] gap-1 p-1">
          <div className="flex min-h-0 flex-col overflow-hidden rounded-lg border border-emerald-200 bg-white">
            <div className="relative h-24 shrink-0 border-b border-emerald-100 bg-gradient-to-br from-emerald-100 to-teal-50">
              <svg viewBox="0 0 200 90" className="h-full w-full" aria-hidden>
                {[
                  [48, 42],
                  [72, 28],
                  [118, 38],
                  [92, 58],
                  [140, 52],
                ].map(([x, y], i) => (
                  <g key={i}>
                    <circle
                      cx={x}
                      cy={y}
                      r={storeId === SHOPGRO_STORES[i]?.id ? 6 : 4}
                      fill={i === 2 ? "#059669" : "rgba(5,150,105,0.45)"}
                    />
                    <text x={x + 4} y={y - 6} fontSize="6" fill="#065f46">
                      {SHOPGRO_STORES[i]?.hood.slice(0, 6)}
                    </text>
                  </g>
                ))}
                <path
                  d="M40 70 Q100 20 160 65"
                  stroke="rgba(5,150,105,0.35)"
                  strokeWidth="1.5"
                  fill="none"
                  strokeDasharray="4 3"
                />
              </svg>
              <span className="absolute left-2 top-1 rounded bg-white/90 px-1 py-px text-[6.5px] font-medium text-emerald-800">
                Geo heatmap · Bengaluru
              </span>
            </div>
            <ul className="min-h-0 flex-1 overflow-y-auto p-1 text-[7px] [scrollbar-width:thin]">
              {SHOPGRO_GEO_PAGES.map((p) => (
                <li key={p.slug}>
                  <button
                    type="button"
                    onClick={() => interactive && setGeoPick(p.slug)}
                    className={`mb-0.5 flex w-full items-center justify-between gap-1 rounded border px-1 py-0.5 text-left ${
                      geoPick === p.slug ? "border-emerald-400 bg-emerald-50" : "border-emerald-100 bg-white"
                    }`}
                    tabIndex={interactive ? 0 : -1}
                  >
                    <span className="truncate font-mono text-[6.5px] text-emerald-900">{p.slug}</span>
                    <span className={p.idx ? "text-emerald-600" : "text-amber-600"}>
                      {p.idx ? "indexed" : "pending"}
                    </span>
                    <span className="tabular-nums text-emerald-700">{p.clicks} clk</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <aside className="flex min-h-0 flex-col overflow-y-auto rounded-lg border border-emerald-200 bg-white p-1.5 text-[7px]">
            <p className="text-[6.5px] uppercase text-emerald-600">Landing page inspector</p>
            <p className="font-mono text-[8px] font-semibold text-emerald-900">{geoPage.slug}</p>
            <div className="mt-1 grid grid-cols-2 gap-1">
              <p className="rounded bg-emerald-50 px-1 py-0.5">
                HTTP <span className="font-semibold">{geoPage.status}</span>
              </p>
              <p className="rounded bg-emerald-50 px-1 py-0.5">
                Clicks <span className="font-semibold">{geoPage.clicks}</span>
              </p>
            </div>
            <p className="mt-1 text-[6.5px] text-emerald-600">Structured data</p>
            <pre className="mt-0.5 overflow-hidden rounded border border-emerald-100 bg-emerald-50/50 p-1 font-mono text-[5.5px] leading-relaxed text-emerald-800">
              {`"@type": "LocalBusiness"\n"geo": { "lat": 12.93, "lng": 77.62 }\n"openingHours": "Mo-Sa"`}
            </pre>
            <MiniBars values={[4, 8, 12, 16, 20, 18, 22]} accent="#10b981" />
            <p className="mt-1 text-emerald-700">Hreflang · canonical · internal links 38</p>
          </aside>
        </div>
      )}

      {tab === "crawler" && (
        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-2 gap-1 p-1.5">
          <div className="space-y-1 overflow-y-auto [scrollbar-width:thin]">
            <p className="text-[7px] font-semibold text-emerald-800">Crawler orchestration</p>
            {SHOPGRO_CRAWL_JOBS.map((j) => (
              <div key={j.id} className="rounded-lg border border-emerald-200 bg-white p-1.5">
                <div className="flex justify-between text-[7px]">
                  <span className="font-medium text-emerald-900">{j.label}</span>
                  <span className="text-amber-700">{j.pct}%</span>
                </div>
                <div className="mt-0.5 h-1 overflow-hidden rounded-full bg-emerald-100">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500" style={{ width: `${j.pct}%` }} />
                </div>
              </div>
            ))}
            <svg viewBox="0 0 200 50" className="h-12 w-full rounded-lg border border-emerald-200 bg-white" aria-hidden>
              <polyline
                points="0,40 25,35 50,38 75,28 100,30 125,18 150,22 175,12 200,8"
                fill="none"
                stroke="#059669"
                strokeWidth="2"
              />
              <text x="4" y="12" fontSize="7" fill="#047857">
                Pages crawled / hr
              </text>
            </svg>
          </div>
          <div className="flex flex-col gap-1 overflow-y-auto text-[7px]">
            <p className="font-semibold text-emerald-800">Indexation queue</p>
            {[
              { u: "sitemap-blr-koramangala-09.xml", n: 2400, ok: true },
              { u: "sitemap-blr-jayanagar-02.xml", n: 890, ok: true },
              { u: "sitemap-hyd-gachibowli-01.xml", n: 412, ok: false },
            ].map((row) => (
              <div
                key={row.u}
                className="rounded border border-emerald-100 bg-white px-1.5 py-1 font-mono text-[6.5px] text-emerald-800"
              >
                {row.u} · {row.n} URLs · {row.ok ? "200" : "retry"}
              </div>
            ))}
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-1.5">
              <p className="font-medium text-amber-900">Retool · alert rules</p>
              <p className="text-[6.5px] text-amber-800">
                {retoolOn ? "CWV regression · index drop · GMB sync fail" : "Alerts paused for maintenance"}
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === "analytics" && (
        <div className="relative z-10 grid min-h-0 flex-1 grid-cols-2 gap-1 overflow-y-auto p-1.5 text-[7px] [scrollbar-width:thin]">
          {[
            { title: "Organic sessions", val: "48.2k", bars: [8, 12, 14, 18, 22, 20, 26] },
            { title: "Local pack avg", val: "3.2", bars: [6, 8, 7, 9, 8, 10, 9] },
            { title: "Page load Δ", val: "−20%", bars: [18, 16, 14, 12, 10, 9, 8] },
            { title: "Geo CTR", val: "4.8%", bars: [4, 6, 8, 10, 12, 11, 14] },
            { title: "Catalog renders", val: "1.1M/wk", bars: [10, 12, 14, 16, 18, 20, 22] },
            { title: "Mobile vitals", val: "92", bars: [12, 14, 16, 18, 20, 22, 24] },
          ].map((m) => (
            <div key={m.title} className="rounded-lg border border-emerald-200 bg-white p-1.5">
              <p className="text-emerald-600">{m.title}</p>
              <p className="text-sm font-bold text-emerald-900">{m.val}</p>
              <MiniBars values={m.bars} accent="#059669" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ShopgroKeywordChips({ keywords }: { keywords: string[] }) {
  return (
    <div className="mt-1 flex flex-wrap gap-0.5">
      {keywords.map((k) => (
        <span key={k} className="rounded-full bg-emerald-100 px-1 py-px text-[6.5px] text-emerald-800">
          {k}
        </span>
      ))}
    </div>
  );
}

const COOLER_SPECS = [
  "CPU: AMD RYZEN 7600X",
  "MB: B650M",
  "RAM: 2 x 8GB RGB DDR5",
  "GPU: RTX 4060",
  "SSD: 1x 1TB NVME",
  "PSU: 650W",
  "Cooling Type: 360mm AIO",
  "System: Windows 11 Pro Included",
  "WIFI included",
  "VR Ready",
];

export function CoolerPowerBuilderPreview({ interactive = true, className = "" }: AppPreviewProps) {
  const [qty, setQty] = useState(1);
  const [openSection, setOpenSection] = useState<string | null>("warranty");
  const [added, setAdded] = useState(false);

  const bumpQty = (delta: number) => {
    if (!interactive) return;
    setQty((q) => Math.max(1, Math.min(3, q + delta)));
  };

  const addToCart = () => {
    if (!interactive) return;
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      className={`flex h-full min-h-0 flex-col overflow-hidden bg-white text-zinc-900 select-none ${pe(interactive)} ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <div className="shrink-0 bg-[#4a7c3f] py-0.5 text-center text-[7px] font-medium tracking-wide text-white">
        Free Shipping in U.S. &amp; Canada · Free Shipping in U.S. &amp; Canada
      </div>

      <header className="flex h-8 shrink-0 items-center gap-2 border-b border-zinc-200 bg-white px-2">
        <span className="font-serif text-[11px] font-bold tracking-tight">
          COOLER<span className="font-light italic">POWER</span>
        </span>
        <nav className="hidden gap-2 text-[7px] text-zinc-600 md:flex">
          {["HOME", "PRODUCTS", "CONTACT", "SHOP ON AMAZON"].map((item) => (
            <button key={item} type="button" className="hover:text-zinc-900" tabIndex={interactive ? 0 : -1}>
              {item}
            </button>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1.5 text-[7px] text-zinc-500">
          <span className="rounded border border-zinc-200 px-1 py-px">Canada (CAD $)</span>
          <span aria-hidden>🔍</span>
          <span aria-hidden>👤</span>
          <span aria-hidden>🛒</span>
        </div>
      </header>

      <p className="shrink-0 border-b border-zinc-100 bg-zinc-50 px-2 py-0.5 text-[7px] text-zinc-500">
        Home <span className="text-zinc-400">›</span>{" "}
        <span className="text-zinc-700">AIGO LAN BLACK (7600X / RTX 4060)</span>
      </p>

      <div className="grid min-h-0 flex-1 grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-2 overflow-y-auto p-2 [scrollbar-width:thin]">
        <div className="relative aspect-[4/5] max-h-full w-full overflow-hidden rounded-sm bg-gradient-to-br from-[#c45c26] via-[#8b3d12] to-[#3d1a08]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/projects/cooler-power-pdp.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-[center_35%] scale-[1.35]"
          />
        </div>

        <div className="min-w-0 text-[8px] leading-snug">
          <h1 className="text-[11px] font-bold uppercase leading-tight text-zinc-900">
            AIGO LAN BLACK (7600X / RTX 4060)
          </h1>
          <p className="mt-0.5 text-[7px] text-zinc-500">LUXEBYTE</p>

          <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
            <span className="text-sm font-bold tabular-nums">$1,749.00 CAD</span>
            <span className="text-[8px] text-zinc-400 line-through">$1,899.00</span>
            <span className="rounded-sm bg-red-600 px-1 py-px text-[7px] font-semibold text-white">SALE</span>
          </div>

          <ul className="mt-2 list-disc space-y-0.5 pl-3 text-[7px] text-zinc-700">
            {COOLER_SPECS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <div className="flex items-center rounded border border-zinc-300">
              <button
                type="button"
                onClick={() => bumpQty(-1)}
                className="px-1.5 py-0.5 text-zinc-600"
                tabIndex={interactive ? 0 : -1}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="min-w-[1.25rem] border-x border-zinc-300 px-1 text-center tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => bumpQty(1)}
                className="px-1.5 py-0.5 text-zinc-600"
                tabIndex={interactive ? 0 : -1}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={addToCart}
              className={`rounded border px-2 py-1 text-[7px] font-semibold uppercase tracking-wide transition ${
                added ? "border-emerald-600 bg-emerald-50 text-emerald-800" : "border-zinc-900 bg-white text-zinc-900"
              }`}
              tabIndex={interactive ? 0 : -1}
            >
              {added ? "Added ✓" : "Add to cart"}
            </button>
          </div>

          <p className="mt-1 text-[7px] font-medium text-red-600">Only 2 piece in stock!</p>

          <button
            type="button"
            className="mt-1.5 w-full rounded bg-zinc-900 py-1.5 text-[8px] font-semibold uppercase tracking-wide text-white"
            tabIndex={interactive ? 0 : -1}
          >
            Buy it now
          </button>

          <div className="mt-2 space-y-0.5 border-t border-zinc-200 pt-1">
            {[
              { id: "warranty", label: "Warranty" },
              { id: "shipping", label: "PC Free Shipping in US & Canada" },
            ].map(({ id, label }) => (
              <div key={id} className="border-b border-zinc-200">
                <button
                  type="button"
                  onClick={() => interactive && setOpenSection(openSection === id ? null : id)}
                  className="flex w-full items-center justify-between py-1 text-left text-[7px] font-medium"
                  tabIndex={interactive ? 0 : -1}
                >
                  {label}
                  <span className="text-zinc-400">{openSection === id ? "▴" : "▾"}</span>
                </button>
                {openSection === id ? (
                  <p className="pb-1 text-[6.5px] leading-snug text-zinc-500">
                    {id === "warranty"
                      ? "1-year parts & labour · Canadian support line included."
                      : "Flat-rate shipping across US & Canada on complete systems."}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}