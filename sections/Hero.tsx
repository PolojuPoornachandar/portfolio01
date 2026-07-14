"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail, Sparkles } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { site } from "@/lib/data";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import { useMousePosition } from "@/hooks/useMousePosition";
import MagneticButton from "@/components/shared/MagneticButton";
import { Button } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/shared/icons";

export default function Hero() {
  const typed = useTypingEffect(site.taglineWords);
  const containerRef = useRef<HTMLDivElement>(null);
  const { x, y } = useMousePosition();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const parallaxX =
    typeof window !== "undefined"
      ? (x / window.innerWidth - 0.5) * 24
      : 0;
  const parallaxY =
    typeof window !== "undefined"
      ? (y / window.innerHeight - 0.5) * 24
      : 0;

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-32 pb-20"
    >
      <motion.div style={{ opacity, y: y1 }} className="section-container w-full">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-muted"
            >
              <Sparkles size={13} className="text-accent" />
              Available for new opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
            >
              Hi, I&apos;m{" "}
              <span className="text-gradient-accent">{site.firstName}</span>
              <br />
              Building intelligent
              <br />
              AI systems that scale.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 h-8 font-display text-lg font-medium text-accent md:text-xl"
            >
              {typed}
              <span className="ml-0.5 animate-pulse">|</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            >
              {site.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="a"
                href="#projects"
                className="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black hover:bg-white/90"
              >
                View My Work
              </MagneticButton>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">Get In Touch</a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-12 flex items-center gap-4"
            >
              {[
                { icon: GithubIcon, href: site.github, label: "GitHub" },
                { icon: LinkedinIcon, href: site.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${site.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  data-cursor="hover"
                  className="group rounded-full border border-white/10 p-3 text-muted transition-all hover:-translate-y-1 hover:border-accent/50 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right: profile visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto hidden aspect-square w-full max-w-md lg:block"
            style={{
              transform: `translate(${parallaxX}px, ${parallaxY}px)`,
            }}
          >
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-accent/30 via-accent-2/20 to-transparent blur-3xl" />

            <motion.div
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass relative flex h-full w-full items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/[0.08] shadow-2xl shadow-black/40"
            >
              <Image
                src="/images/profile.png"
                alt={site.name}
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 0px"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-accent/10" />

              <div className="absolute inset-0 rounded-[2.5rem] ring-1 ring-inset ring-white/[0.06]" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted"
        data-cursor="hover"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.a>
    </section>
  );
}
