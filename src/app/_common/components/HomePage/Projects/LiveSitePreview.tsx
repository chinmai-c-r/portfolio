"use client";

import { useEffect, useRef, useState } from "react";

/** Virtual viewport the site is rendered at before being scaled to fit the card. */
const SITE_W = 1366;

/**
 * Embeds the real, live site. It renders at a desktop width and is scaled down
 * to fill the container, so the layout matches what visitors see on a laptop
 * instead of collapsing to the mobile breakpoint.
 */
export default function LiveSitePreview({
  url,
  title,
  interactive,
  className = "",
}: {
  url: string;
  title: string;
  interactive: boolean;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ scale: 0, h: 0 });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const fit = () => {
      // Layout size (ignores the 3D flight transforms, unlike getBoundingClientRect).
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w) return;
      const scale = w / SITE_W;
      setSize({ scale, h: h / scale });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className={`overflow-hidden bg-zinc-950 ${className}`}>
      {!loaded ? (
        <div className="absolute inset-0 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
          <span className="animate-pulse">Loading live site…</span>
        </div>
      ) : null}
      {size.scale > 0 ? (
        <iframe
          src={url}
          title={title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${
            interactive ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{ width: SITE_W, height: size.h, transform: `scale(${size.scale})` }}
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
        />
      ) : null}
    </div>
  );
}
