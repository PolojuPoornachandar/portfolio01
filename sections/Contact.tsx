"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { site } from "@/lib/data";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import MagneticButton from "@/components/shared/MagneticButton";
import { GithubIcon, LinkedinIcon } from "@/components/shared/icons";

type Status = "idle" | "loading" | "success" | "error";

const contactDetails = [
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, "")}` },
  { icon: MapPin, label: "Location", value: site.location, href: undefined },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="section-container">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something great."
          description="Have a role, project, or idea in mind? I'd love to hear about it."
        />

        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* Left: details */}
          <div className="space-y-4">
            {contactDetails.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.06}>
                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-card p-5 transition-colors hover:border-accent/30">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-medium text-white hover:text-accent md:text-base"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-white md:text-base">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="flex items-center gap-3 pt-2">
                {[
                  { icon: GithubIcon, href: site.github, label: "GitHub" },
                  { icon: LinkedinIcon, href: site.linkedin, label: "LinkedIn" },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    data-cursor="hover"
                    className="rounded-full border border-white/10 p-3 text-muted transition-all hover:-translate-y-1 hover:border-accent/50 hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl border border-white/[0.08] p-6 md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label className="mb-2 block text-xs font-medium text-muted">
                    Name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent/50"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label className="mb-2 block text-xs font-medium text-muted">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent/50"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-medium text-muted">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project or role..."
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-accent/50"
                  />
                </div>
              </div>

              {status === "error" && (
                <p className="mt-4 text-sm text-red-400">{error}</p>
              )}

              <MagneticButton
                as="button"
                type="submit"
                disabled={status === "loading"}
                className="mt-6 w-full rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white hover:bg-accent/90"
              >
                <span className="flex w-full items-center justify-center gap-2">
                  {status === "loading" && (
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    >
                      <Loader2 size={16} />
                    </motion.span>
                  )}
                  {status === "success" && <CheckCircle2 size={16} />}
                  {status === "idle" && <Send size={16} />}
                  {status === "success"
                    ? "Message Sent"
                    : status === "loading"
                    ? "Sending..."
                    : "Send Message"}
                </span>
              </MagneticButton>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
