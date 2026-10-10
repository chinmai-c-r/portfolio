"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { Reveal, SectionTitle } from "../../fx/Reveal";
import { experiences } from "./utils";

const ExperienceSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience-section" className="bg-secondary/50 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionTitle lead="My" accent="Journey" />
        <div ref={ref} className="relative pl-10 md:pl-14">
          <div className="absolute bottom-0 left-3 top-0 w-0.5 bg-border md:left-5" />
          <motion.div
            className="absolute bottom-0 left-3 top-0 w-0.5 origin-top bg-primary shadow-[0_0_12px_hsl(var(--primary))] md:left-5"
            style={{ scaleY }}
          />
          <div className="space-y-8">
            {experiences.map((exp, i) => {
              const expandable = exp.points.length > 0;
              const isOpen = open === i;
              return (
                <Reveal key={i} x={60} y={0}>
                  <div className="relative">
                    <motion.span
                      className="absolute -left-[34px] top-7 h-4 w-4 rounded-full border-4 border-background bg-primary md:-left-[46px]"
                      whileInView={{ scale: [0, 1.6, 1] }}
                      viewport={{ once: true }}
                    />
                    <motion.div
                      whileHover={{ x: 6 }}
                      className={`rounded-xl border bg-background p-6 transition-shadow ${
                        isOpen ? "shadow-[0_0_30px_-8px_hsl(var(--primary))]" : ""
                      }`}
                    >
                      <div
                        data-cursor
                        className={`flex items-center justify-between gap-4 ${expandable ? "cursor-pointer" : ""}`}
                        onClick={() => expandable && setOpen(isOpen ? null : i)}
                      >
                        <div className="flex items-center gap-4">
                          {exp.logo ? (
                            <Image
                              src={exp.logo}
                              alt=""
                              width={44}
                              height={44}
                              unoptimized={exp.logo.endsWith(".svg")}
                              className={`rounded-lg ${exp.logo.endsWith(".svg") ? "bg-white p-1.5" : ""}`}
                            />
                          ) : (
                            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-xl font-black text-primary-foreground">
                              {exp.company[0]}
                            </span>
                          )}
                          <div>
                            <h3 className="text-xl font-semibold text-primary md:text-2xl">
                              {exp.company}
                              <span className="ml-3 rounded-full border px-2 py-0.5 align-middle text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                                {exp.type}
                              </span>
                            </h3>
                            <p>{exp.role}</p>
                            <p className="text-sm text-muted-foreground">{exp.period}</p>
                          </div>
                        </div>
                        {expandable && (
                          <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-primary">
                            ▼
                          </motion.span>
                        )}
                      </div>
                      {exp.summary && !expandable && (
                        <p className="mt-4 font-light text-muted-foreground">{exp.summary}</p>
                      )}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 space-y-4 font-light">
                              {exp.summary && <p>{exp.summary}</p>}
                              <ul className="space-y-3">
                                {exp.points.map((p, j) => (
                                  <motion.li
                                    key={j}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + j * 0.07 }}
                                    className="flex items-start gap-3"
                                  >
                                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                                    {p}
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
