"use client";

import Counter from "../fx/Counter";
import { Reveal, SectionTitle } from "../fx/Reveal";

const metrics = [
  { to: 6, suffix: "+", label: "Years in industry" },
  { to: 5, suffix: "B+", label: "Pipeline records" },
  { to: 6, suffix: "", label: "Teams · startup → enterprise" },
];

const traits = ["Curious", "Direct", "Ownership-first", "Mentor by default"];

const About = () => (
  <section id="about-section" className="px-6 py-24">
    <div className="mx-auto max-w-5xl">
      <SectionTitle lead="Startup speed," accent="enterprise scale" />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-16">
        <Reveal x={-40} y={0}>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I&apos;m a Software Development Engineer 2 at{" "}
              <span className="font-semibold text-foreground">Autodesk</span>. Before that, I was on
              the founding team of an AI recruiting startup, shipped client products at an agency,
              and scaled analytics at Pluralsight.
            </p>
            <p>
              That path left me comfortable whether the playbook is blank or the codebase is huge —
              SLAs, reviews, and cross-team ownership included.
            </p>
            <p>
              I optimize for systems that stay calm in production, interfaces that feel fast, and
              teams that move with shared context instead of heroics.
            </p>
            <div className="pt-1">
              <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
                How I work
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {traits.map((trait) => (
                  <li key={trait}>
                    <span
                      data-cursor
                      className="inline-block rounded-full border border-border bg-background/80 px-3.5 py-1.5 text-sm text-foreground"
                    >
                      {trait}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal x={40} y={0} delay={0.1}>
          <div className="overflow-hidden rounded-2xl border bg-secondary/40">
            <ul className="divide-y divide-border sm:grid sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {metrics.map((m) => (
                <li key={m.label} className="px-5 py-8 text-center sm:py-10">
                  <p className="text-4xl font-extrabold tabular-nums tracking-tight text-primary">
                    <Counter to={m.to} suffix={m.suffix} />
                  </p>
                  <p className="mt-2 text-sm leading-snug text-muted-foreground">{m.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;