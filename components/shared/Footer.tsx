"use client";

import { motion } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import { site } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] py-10">
      <div className="section-container flex flex-col items-center justify-between gap-6 md:flex-row">
        <p className="text-sm text-muted">
          &copy; {year} {site.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-4">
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
              className="rounded-full border border-white/10 p-2.5 text-muted transition-colors hover:border-accent/40 hover:text-white"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>

        <motion.button
          onClick={scrollTop}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          data-cursor="hover"
          aria-label="Back to top"
          className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-muted transition-colors hover:border-accent/40 hover:text-white"
        >
          Back to top
          <ArrowUp size={14} />
        </motion.button>
      </div>
    </footer>
  );
}
