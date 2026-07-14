"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Calendar } from "lucide-react";
import { experience } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/badge";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Career"
          title="Where I've made an impact."
          description="Three-plus years building production ML and GenAI systems at scale."
        />

        <div ref={containerRef} className="relative">
          {/* track */}
          <div className="absolute left-[19px] top-0 bottom-0 hidden w-px bg-white/[0.08] md:block" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[19px] top-0 hidden w-px bg-gradient-to-b from-accent via-accent-2 to-transparent md:block"
          />

          <div className="space-y-14">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.05}>
                <div className="relative pl-0 md:pl-16">
                  <div className="absolute left-0 top-1 hidden h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-card font-display text-xs font-bold text-white md:flex">
                    {job.logo}
                  </div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/[0.08] bg-card p-6 transition-colors hover:border-accent/30 hover:bg-card-hover md:p-8"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-white md:text-2xl">
                          {job.role}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-accent">
                          {job.company}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] px-3 py-1 text-xs text-muted">
                        <Calendar size={12} />
                        {job.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                      {job.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {job.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex gap-3 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {job.tech.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
