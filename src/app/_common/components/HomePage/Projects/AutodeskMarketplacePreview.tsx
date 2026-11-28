"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";

type Listing = {
  id: string;
  name: string;
  publisher: string;
  price: string;
  rating: number;
  reviews: number;
  blurb: string;
  products: string[];
  types: ("desktop" | "web" | "mcp")[];
  os: string[];
  accent: string;
  featured?: boolean;
};

const LISTINGS: Listing[] = [
  {
    id: "detail-library",
    name: "Detail Library",
    publisher: "Caddex",
    price: "Free",
    rating: 4.2,
    reviews: 41,
    blurb: "AutoCAD blocks, Xrefs, PDF & LISP library with version control.",
    products: ["AutoCAD"],
    types: ["desktop"],
    os: ["Win 64", "English"],
    accent: "#e0f2fe",
  },
  {
    id: "pspotlight",
    name: "PSpotlight",
    publisher: "Pholio Productivity Apps",
    price: "Free",
    rating: 5,
    reviews: 2,
    blurb: "Fast search & navigation for AutoCAD sheet sets.",
    products: ["AutoCAD"],
    types: ["desktop"],
    os: ["Win 64"],
    accent: "#fef3c7",
  },
  {
    id: "pfolders",
    name: "PFolders",
    publisher: "Pholio Productivity Apps",
    price: "Free",
    rating: 4.5,
    reviews: 8,
    blurb: "Create & favorite project folder structures across teams.",
    products: ["AutoCAD"],
    types: ["desktop"],
    os: ["Win 64", "Mac"],
    accent: "#dbeafe",
  },
  {
    id: "maestro",
    name: "Maestro",
    publisher: "Dynamo Labs",
    price: "$49/mo",
    rating: 4.7,
    reviews: 19,
    blurb: "Custom Revit ribbon panels wired to your standards library.",
    products: ["Revit"],
    types: ["desktop"],
    os: ["Win 64"],
    accent: "#fce7f3",
  },
  {
    id: "clashtrix",
    name: "Clashtrix",
    publisher: "VDC Studio",
    price: "Trial",
    rating: 4.4,
    reviews: 12,
    blurb: "Navisworks clash grouping, reports, and ACC sync automation.",
    products: ["Navisworks"],
    types: ["desktop", "web"],
    os: ["Win 64", "Cloud"],
    accent: "#e7e5e4",
  },
  {
    id: "fusion-mcp",
    name: "Fusion design MCP",
    publisher: "Publisher preview",
    price: "Free",
    rating: 4.8,
    reviews: 6,
    blurb: "MCP server for parametric design queries & drawing exports.",
    products: ["Fusion"],
    types: ["mcp"],
    os: ["Cloud"],
    accent: "#cffafe",
  },
  {
    id: "publisher-wizard",
    name: "Publisher listing wizard",
    publisher: "Config-driven flow",
    price: "Shipped",
    rating: 5,
    reviews: 0,
    blurb: "Multi-step listing for desktop, web & MCP — the flow you built on NestJS + Next.js.",
    products: ["Revit", "Fusion", "AutoCAD"],
    types: ["web", "mcp"],
    os: ["Cloud"],
    accent: "#e0f4ff",
    featured: true,
  },
];

const SORT_OPTS = ["Most relevant", "Top rated", "Newest", "Price: low"] as const;

const NAV = ["By industry", "By product", "Publish", "For developers"];

type Props = {
  interactive?: boolean;
  className?: string;
};

const Stars = ({ value }: { value: number }) => {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <span className="text-[10px] text-amber-500" aria-hidden>
      {"★".repeat(full)}
      {half ? "½" : ""}
      <span className="text-zinc-400">{"☆".repeat(5 - full - (half ? 1 : 0))}</span>
    </span>
  );
};

export default function AutodeskMarketplacePreview({ interactive = true, className = "" }: Props) {
  const [query, setQuery] = useState("");
  const [sortIdx, setSortIdx] = useState(0);
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>("publisher-wizard");
  const [productFilter, setProductFilter] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<Listing["types"][number] | null>(null);
  const [checked, setChecked] = useState<Record<string, boolean>>({
    revit: false,
    fusion: false,
    autocad: true,
    mcp: false,
  });

  const activeChecks = useMemo(
    () =>
      Object.entries(checked)
        .filter(([, on]) => on)
        .map(([k]) => k),
    [checked],
  );

  const filtered = useMemo(() => {
    let items = [...LISTINGS];
    const q = query.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.publisher.toLowerCase().includes(q) ||
          l.blurb.toLowerCase().includes(q),
      );
    }
    if (productFilter) {
      items = items.filter((l) => l.products.includes(productFilter));
    }
    if (typeFilter) {
      items = items.filter((l) => l.types.includes(typeFilter));
    }
    if (activeChecks.length > 0) {
      const map: Record<string, string> = {
        revit: "Revit",
        fusion: "Fusion",
        autocad: "AutoCAD",
        mcp: "mcp",
      };
      items = items.filter((l) =>
        activeChecks.some((k) => {
          if (k === "mcp") return l.types.includes("mcp");
          return l.products.includes(map[k] ?? "");
        }),
      );
    }
    const sort = SORT_OPTS[sortIdx];
    if (sort === "Top rated") items.sort((a, b) => b.rating - a.rating);
    else if (sort === "Newest") items.reverse();
    else if (sort === "Price: low") items.sort((a, b) => a.price.localeCompare(b.price));
    return items;
  }, [query, productFilter, typeFilter, activeChecks, sortIdx]);

  const selected = LISTINGS.find((l) => l.id === selectedId);

  const toggleCheck = (key: string) => {
    if (!interactive) return;
    setChecked((c) => ({ ...c, [key]: !c[key] }));
  };

  const pointerClass = interactive ? "pointer-events-auto" : "pointer-events-none";

  return (
    <div
      className={`flex h-full min-h-0 flex-col overflow-hidden bg-[#f4f4f5] text-zinc-900 select-none ${pointerClass} ${className}`}
      onPointerDown={(e) => e.stopPropagation()}
    >
      <header className="flex h-9 shrink-0 items-center gap-4 border-b border-zinc-800 bg-[#1c1917] px-3 text-[10px] text-zinc-300">
        <span className="font-extrabold tracking-wide text-white">AUTODESK</span>
        <span className="hidden text-zinc-400 sm:inline">Design and Make Marketplace</span>
        <nav className="ml-auto hidden items-center gap-3 md:flex">
          {NAV.map((label) => (
            <button
              key={label}
              type="button"
              className="rounded px-1.5 py-0.5 transition hover:bg-white/10 hover:text-white"
              tabIndex={interactive ? 0 : -1}
            >
              {label}
            </button>
          ))}
          <span className="rounded bg-white/10 px-2 py-0.5 text-white">Sign in</span>
        </nav>
      </header>

      <div className="shrink-0 border-b border-zinc-200 bg-white px-3 py-2">
        <div className="flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-3 py-1.5 shadow-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0 text-zinc-400" aria-hidden>
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(e) => interactive && setQuery(e.target.value)}
            placeholder="Search apps, AI tools, MCP servers…"
            className="min-w-0 flex-1 bg-transparent text-[11px] text-zinc-800 outline-none placeholder:text-zinc-400"
            readOnly={!interactive}
            aria-label="Search marketplace"
          />
          {query ? (
            <button
              type="button"
              className="text-[10px] text-zinc-500 hover:text-zinc-800"
              onClick={() => setQuery("")}
              tabIndex={interactive ? 0 : -1}
            >
              Clear
            </button>
          ) : null}
        </div>
        <div className="mt-1.5 flex flex-wrap gap-1">
          {(["Revit", "Fusion", "AutoCAD", "MCP"] as const).map((pill) => {
            const isMcp = pill === "MCP";
            const active = isMcp ? typeFilter === "mcp" : productFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => {
                  if (!interactive) return;
                  if (isMcp) setTypeFilter(active ? null : "mcp");
                  else setProductFilter(active ? null : pill);
                }}
                className={`rounded-full border px-2 py-0.5 text-[9px] font-medium transition ${
                  active
                    ? "border-[#0696D7] bg-[#0696D7]/10 text-[#0369a1]"
                    : "border-zinc-300 bg-zinc-50 text-zinc-600 hover:border-zinc-400"
                }`}
                tabIndex={interactive ? 0 : -1}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        <AnimatePresence initial={false}>
          {filtersOpen ? (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "28%", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="hidden shrink-0 overflow-hidden border-r border-zinc-200 bg-white sm:block"
            >
              <div className="p-2">
                <button
                  type="button"
                  className="mb-2 w-full rounded-full border border-zinc-200 bg-zinc-50 px-2 py-1 text-left text-[9px] text-zinc-600"
                  onClick={() => interactive && setFiltersOpen(false)}
                  tabIndex={interactive ? 0 : -1}
                >
                  Hide filters ({activeChecks.length})
                </button>
                {[
                  { key: "revit", label: "Revit" },
                  { key: "fusion", label: "Fusion" },
                  { key: "autocad", label: "AutoCAD" },
                  { key: "mcp", label: "MCP servers" },
                ].map(({ key, label }) => (
                  <label
                    key={key}
                    className="mb-1 flex cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-[10px] hover:bg-zinc-50"
                  >
                    <input
                      type="checkbox"
                      checked={checked[key]}
                      onChange={() => toggleCheck(key)}
                      disabled={!interactive}
                      className="h-3 w-3 rounded border-zinc-300"
                    />
                    {label}
                  </label>
                ))}
                <div className="mt-2 space-y-1 border-t border-zinc-100 pt-2">
                  {["Industry", "Solution type", "Pricing"].map((row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-[9px] text-zinc-600"
                    >
                      {row}
                      <span className="text-zinc-400">▾</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.aside>
          ) : null}
        </AnimatePresence>

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-between border-b border-zinc-200 bg-[#fafafa] px-2 py-1.5">
            <div className="flex items-center gap-2">
              {!filtersOpen ? (
                <button
                  type="button"
                  className="hidden rounded border border-zinc-200 bg-white px-2 py-0.5 text-[9px] sm:inline"
                  onClick={() => interactive && setFiltersOpen(true)}
                  tabIndex={interactive ? 0 : -1}
                >
                  Show filters
                </button>
              ) : null}
              <p className="text-[11px] font-semibold text-zinc-900">Results</p>
              <span className="rounded-full bg-zinc-200 px-1.5 py-px text-[9px] text-zinc-600">
                {filtered.length} apps
              </span>
            </div>
            <button
              type="button"
              className="flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[9px] text-zinc-700"
              onClick={() => interactive && setSortIdx((i) => (i + 1) % SORT_OPTS.length)}
              tabIndex={interactive ? 0 : -1}
            >
              {SORT_OPTS[sortIdx]} <span className="text-zinc-400">▾</span>
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-2 [scrollbar-width:thin]">
            <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-3">
              {filtered.map((listing) => {
                const isSelected = selectedId === listing.id;
                return (
                  <motion.button
                    key={listing.id}
                    type="button"
                    layout
                    onClick={() => interactive && setSelectedId(listing.id)}
                    className={`relative flex flex-col rounded-lg border bg-white p-2 text-left shadow-sm transition ${
                      isSelected
                        ? "border-[#0696D7] ring-2 ring-[#0696D7]/30"
                        : listing.featured
                          ? "border-[#0696D7]/60"
                          : "border-zinc-200 hover:border-zinc-300"
                    }`}
                    whileHover={interactive ? { y: -2, boxShadow: "0 8px 20px rgba(0,0,0,.08)" } : undefined}
                    tabIndex={interactive ? 0 : -1}
                  >
                    {listing.featured ? (
                      <span className="mb-1 w-fit rounded bg-[#0696D7]/15 px-1.5 py-px text-[8px] font-bold uppercase tracking-wide text-[#0369a1]">
                        Your shipping lane
                      </span>
                    ) : null}
                    <div className="flex gap-2">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-zinc-700"
                        style={{ backgroundColor: listing.accent }}
                        aria-hidden
                      >
                        {listing.name.slice(0, 2).toUpperCase()}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[10px] font-semibold text-zinc-900">{listing.name}</p>
                        <p className="truncate text-[8px] text-zinc-500">{listing.publisher}</p>
                      </div>
                    </div>
                    <p className="mt-1 line-clamp-2 text-[8px] leading-snug text-zinc-600">{listing.blurb}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-1 pt-1.5">
                      <span className="text-[9px] font-semibold">{listing.price}</span>
                      <Stars value={listing.rating} />
                      {listing.types.includes("mcp") ? (
                        <span className="rounded bg-violet-100 px-1 text-[7px] font-medium text-violet-700">MCP</span>
                      ) : null}
                    </div>
                    <span className="mt-1.5 block w-full rounded-full bg-zinc-900 py-1 text-center text-[8px] font-semibold text-white">
                      View details
                    </span>
                  </motion.button>
                );
              })}
            </div>
            {filtered.length === 0 ? (
              <p className="py-8 text-center text-[10px] text-zinc-500">No matches — try another filter.</p>
            ) : null}
          </div>

          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="shrink-0 overflow-hidden border-t border-zinc-200 bg-white"
              >
                <div className="flex items-start gap-2 px-2 py-1.5">
                  <motion.span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#0696D7] mt-1"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    aria-hidden
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold text-zinc-900">
                      Preview drawer · <span className="text-[#0696D7]">{selected.name}</span>
                    </p>
                    <p className="text-[8px] text-zinc-600">{selected.blurb}</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {selected.products.map((p) => (
                        <span key={p} className="rounded bg-zinc-100 px-1 text-[7px] text-zinc-600">
                          {p}
                        </span>
                      ))}
                      {selected.os.map((o) => (
                        <span key={o} className="rounded border border-zinc-200 px-1 text-[7px] text-zinc-500">
                          {o}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-[7px] uppercase tracking-wider text-zinc-400">Illustrative</span>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}