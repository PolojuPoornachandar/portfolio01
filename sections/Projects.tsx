"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import { RevealStagger, staggerItem } from "@/components/shared/Reveal";
import TiltCard from "@/components/shared/TiltCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/shared/icons";
import {
  AgentWorkflowArt,
  DriftMonitorArt,
  RagPipelineArt,
  SearchRankingArt,
} from "@/components/shared/ProjectArt";

const artByTitle: Record<string, () => React.JSX.Element> = {
  "LLM-Powered RAG Assistant": RagPipelineArt,
  "Agentic Knowledge Assistant": AgentWorkflowArt,
  "Semantic Search & Ranking Engine": SearchRankingArt,
  "Model Monitoring & Drift Detection": DriftMonitorArt,
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work."
          description="Production-grade AI systems spanning retrieval, agents, ranking, and ML observability."
        />

        <RevealStagger className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => {
            const Art = artByTitle[project.title];
            return (
            <motion.div key={project.title} variants={staggerItem} className="group">
              <TiltCard className="group h-full">
                <div className="glass relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] transition-colors group-hover:border-accent/30">
                  <div
                    className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br p-6 ${project.accent}`}
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
                    <div className="relative h-full w-full transition-transform duration-500 group-hover:scale-105">
                      {Art && <Art />}
                    </div>
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-accent md:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted md:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>

                    <div className="mt-7 flex items-center gap-3">
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="hover"
                        >
                          <GithubIcon size={15} />
                          Code
                        </a>
                      </Button>
                      <Button asChild size="sm">
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="hover"
                        >
                          Live Demo
                          <ArrowUpRight size={15} />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
