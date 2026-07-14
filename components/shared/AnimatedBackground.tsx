"use client";

import { useEffect, useRef } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { x, y } = useMousePosition();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const offsetX = (x / width - 0.5) * 40;
    const offsetY = (y / height - 0.5) * 40;
    el.style.setProperty("--parallax-x", `${offsetX}px`);
    el.style.setProperty("--parallax-y", `${offsetY}px`);
  }, [x, y]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-bg"
    >
      {/* base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.15),transparent)]" />

      {/* grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* blobs */}
      <div
        className="absolute top-[-10%] left-[-5%] h-[45vw] w-[45vw] max-h-[600px] max-w-[600px] rounded-full bg-accent/25 blur-[120px] animate-blob"
        style={{
          transform:
            "translate(calc(var(--parallax-x, 0px) * 0.6), calc(var(--parallax-y, 0px) * 0.6))",
        }}
      />
      <div
        className="absolute top-[20%] right-[-10%] h-[40vw] w-[40vw] max-h-[520px] max-w-[520px] rounded-full bg-accent-2/20 blur-[130px] animate-blob"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-15%] left-[15%] h-[38vw] w-[38vw] max-h-[480px] max-w-[480px] rounded-full bg-success/10 blur-[130px] animate-blob"
        style={{ animationDelay: "-11s" }}
      />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(5,5,5,0.6)_100%)]" />
    </div>
  );
}
