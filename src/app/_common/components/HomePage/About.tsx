"use client";

import Counter from "../fx/Counter";
import { Reveal, SectionTitle } from "../fx/Reveal";
import TiltCard from "../fx/TiltCard";

const stats = [
  { to: 6, suffix: "+", label: "Years in industry" },
  { to: 5, suffix: "B+", label: "Records pipelines handled" },
  { to: 2, suffix: "ms", label: "Vector search latency" },
  { to: 6, suffix: "", label: "Teams, startup to enterprise" },
];

const About = () => (
  <section id="about-section" className="px-6 py-24">
    <div className="mx-auto max-w-5xl">
      <SectionTitle lead="Startup speed," accent="enterprise scale" />
      <div className="grid items-center gap-10 md:grid-cols-2">
        <Reveal x={-60} y={0}>
          <div className="space-y-4 text-lg text-muted-foreground">
            <p>
              I&apos;m a Software Development Engineer 2 at{" "}
              <span className="font-semibold text-primary">Autodesk</span>. Before that, I
              was on the founding team of an AI recruiting startup, shipped
              client products at an agency, and scaled analytics at Pluralsight.
            </p>
            <p>
              That mix means I&apos;m equally comfortable moving fast with no
              rulebook and navigating the rigor of large codebases, SLAs and
              cross-team ownership.
            </p>
            <p>
              I care about boring-in-production systems, fast interfaces, and
              leaving every codebase better than I found it.
            </p>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <TiltCard className="rounded-xl border bg-secondary p-6 text-center">
                <div className="text-4xl font-extrabold text-primary">
                  <Counter to={s.to} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
