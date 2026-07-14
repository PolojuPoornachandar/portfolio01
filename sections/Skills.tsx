"use client";

import {
  BrainCircuit,
  Cloud,
  Cpu,
  Database,
  Layers,
  Network,
  ScanSearch,
  Server,
  Sparkles,
  SquareTerminal,
  Workflow,
  Zap,
} from "lucide-react";
import { skills } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import SkillRing from "@/components/shared/SkillRing";

const iconFor: Record<string, typeof Cpu> = {
  Python: SquareTerminal,
  PyTorch: BrainCircuit,
  "LLMs / GenAI": Sparkles,
  "RAG Systems": ScanSearch,
  "Vector Search / FAISS": Network,
  "Azure / AWS": Cloud,
  MLOps: Workflow,
  "Spark / PySpark": Layers,
  "Kubernetes / Docker": Server,
  SQL: Database,
  NLP: Zap,
  TensorFlow: Cpu,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I build production AI with."
          description="A snapshot of the languages, frameworks, and platforms I use to ship reliable ML systems."
        />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {skills.map((skill, i) => (
            <SkillRing
              key={skill.name}
              name={skill.name}
              level={skill.level}
              icon={iconFor[skill.name] ?? Cpu}
              delay={(i % 6) * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
