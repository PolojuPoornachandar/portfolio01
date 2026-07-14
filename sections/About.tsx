"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";
import { achievements, site, stats, timeline } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal, { RevealStagger, staggerItem } from "@/components/shared/Reveal";
import Counter from "@/components/shared/Counter";

const icons = [Briefcase, Award, GraduationCap, MapPin];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering intelligent systems, end to end."
          description="A closer look at how I work, what I value, and the path that got me here."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left: image + stats */}
          <div>
            <Reveal>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative mx-auto aspect-[3/2] w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-card"
              >
                <Image
                  src="/images/about.jpg"
                  alt={`${site.name} workspace illustration`}
                  fill
                  sizes="(min-width: 1024px) 32rem, 90vw"
                  className="object-contain"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.06]" />
              </motion.div>
            </Reveal>

            <RevealStagger className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <motion.div key={stat.label} variants={staggerItem}>
                  <Counter value={stat.value} suffix={stat.suffix} />
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </motion.div>
              ))}
            </RevealStagger>
          </div>

          {/* Right: bio + timeline */}
          <div>
            <Reveal>
              <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
                {site.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>

            <div className="mt-12">
              <Reveal>
                <h3 className="font-display text-xl font-semibold text-white">
                  Timeline
                </h3>
              </Reveal>
              <div className="mt-6 space-y-6 border-l border-white/[0.08] pl-6">
                {timeline.map((item, i) => (
                  <Reveal key={item.year} delay={i * 0.08}>
                    <div className="relative">
                      <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-accent/15" />
                      <p className="text-sm font-semibold text-accent">
                        {item.year}
                      </p>
                      <p className="text-sm text-muted md:text-base">
                        {item.label}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Achievement cards */}
        <RevealStagger className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-white/[0.08] bg-card p-6 transition-colors hover:border-accent/30 hover:bg-card-hover"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                  <Icon size={20} />
                </div>
                <h4 className="font-semibold text-white">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
