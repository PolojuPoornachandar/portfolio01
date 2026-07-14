"use client";

import { motion } from "framer-motion";
import { ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  strength?: number;
  as?: "button" | "a";
  target?: string;
  rel?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}

export default function MagneticButton({
  children,
  className,
  onClick,
  href,
  strength = 0.35,
  as = "button",
  target,
  rel,
  disabled,
  type,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    setPos({ x, y });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const Comp = as === "a" ? "a" : "button";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.3 }}
      className="inline-block"
      data-cursor="hover"
    >
      <Comp
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        disabled={disabled}
        type={as === "button" ? type ?? "button" : undefined}
        className={cn(
          "relative inline-flex items-center justify-center transition-colors disabled:cursor-not-allowed disabled:opacity-70",
          className
        )}
      >
        <motion.span
          animate={{ x: pos.x * 0.4, y: pos.y * 0.4 }}
          transition={{ type: "spring", stiffness: 150, damping: 12 }}
          className="inline-flex items-center gap-2"
        >
          {children}
        </motion.span>
      </Comp>
    </motion.div>
  );
}
