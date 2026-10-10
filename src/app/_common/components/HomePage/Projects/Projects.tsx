"use client";

import Link from "next/link";
import { Reveal, SectionTitle } from "../../fx/Reveal";
import TiltCard from "../../fx/TiltCard";
import { projects } from "./utils";

const Projects = () => (
  <section id="portfolio-section" className="px-6 py-24">
    <div className="mx-auto max-w-6xl">
      <SectionTitle lead="Things I've" accent="Built" />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => {
          const card = (
            <TiltCard className="group h-full overflow-hidden rounded-2xl border bg-secondary">
              <div className={`relative overflow-hidden ${i === 0 ? "h-72 md:h-96" : "h-48"} bg-background/60`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="h-full w-full object-contain p-4 transition-transform duration-700 group-hover:scale-110"
                />
                <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/10 transition-all duration-1000 group-hover:left-[150%]" />
              </div>
              <div className="space-y-3 p-6" style={{ transform: "translateZ(30px)" }}>
                <h3 className="flex items-center justify-between text-xl font-semibold text-primary">
                  {p.name}
                  {p.link && <span className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>}
                </h3>
                <p className="text-sm text-muted-foreground">{p.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {p.technologies.map((t) => (
                    <span key={t} className="rounded-full bg-primary/15 px-2.5 py-1 text-xs text-primary">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          );
          return (
            <Reveal key={p.name} delay={(i % 2) * 0.15} className={`h-full ${i === 0 ? "md:col-span-2" : ""}`}>
              {p.link ? (
                <Link href={p.link} target="_blank" className="block h-full">
                  {card}
                </Link>
              ) : (
                card
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
