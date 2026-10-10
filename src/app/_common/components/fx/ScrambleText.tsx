"use client";

import { useEffect, useState } from "react";

const CHARS = "!<>-_\\/[]{}—=+*^?#01";

// Decrypts `text` letter by letter. Re-runs when `text` changes or on hover.
const ScrambleText = ({ text, className = "" }: { text: string; className?: string }) => {
  const [out, setOut] = useState(text);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let f = 0;
    const id = setInterval(() => {
      f++;
      setOut(
        text
          .split("")
          .map((c, i) =>
            c === " " || i < f / 2 ? c : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join("")
      );
      if (f / 2 >= text.length) {
        clearInterval(id);
        setOut(text);
      }
    }, 35);
    return () => clearInterval(id);
  }, [text, run]);

  return (
    <span className={className} onMouseEnter={() => setRun((r) => r + 1)} aria-label={text}>
      {out}
    </span>
  );
};

export default ScrambleText;
