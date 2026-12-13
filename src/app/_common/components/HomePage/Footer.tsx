"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "../fx/Reveal";

const EMAIL = "chinmaicoder@gmail.com";

// mailto: does nothing on machines without a desktop mail client, so open
// Gmail compose in the browser instead and show the address with a copy button.
const links = [
  ["Email", `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`],
  ["LinkedIn", "https://www.linkedin.com/in/chinmai-c-r"],
  ["GitHub", "https://github.com/chinmai-c-r"],
];

const Footer = () => {
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <footer
      id="contact-section"
      className="relative overflow-hidden px-6 pb-8 pt-28 text-center"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-primary/20 blur-[120px]" />
      <Reveal className="relative">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground">
          What&apos;s next?
        </p>
        <h2 className="mt-4 text-5xl font-extrabold md:text-7xl">
          Let&apos;s build <span className="text-primary">something great</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
          Open to interesting conversations about engineering, AI products, and
          ambitious ideas.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {links.map(([label, href]) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full border border-primary px-8 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {label}
            </motion.a>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          {EMAIL}{" "}
          <button
            type="button"
            onClick={copyEmail}
            className="ml-2 font-semibold text-primary underline-offset-4 hover:underline"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </p>
      </Reveal>
      <p className="relative mt-24 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Chinmai C R · Bengaluru, India
      </p>
    </footer>
  );
};

export default Footer;
