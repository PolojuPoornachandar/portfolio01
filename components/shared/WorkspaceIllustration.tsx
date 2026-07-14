"use client";

import { motion } from "framer-motion";

const codeLineWidths = [58, 42, 66, 34, 50, 60, 30];
const barHeights = [22, 38, 28, 48, 34, 44, 26];
const nodes = [
  { cx: 40, cy: 26 },
  { cx: 90, cy: 14 },
  { cx: 140, cy: 30 },
  { cx: 185, cy: 12 },
  { cx: 230, cy: 28 },
];
const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [0, 2],
  [2, 4],
];
const flowSteps = ["Data", "Train", "Evaluate", "Deploy"];
const gridCells = Array.from({ length: 9 });

export default function WorkspaceIllustration() {
  return (
    <motion.svg
      viewBox="0 0 400 400"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      role="img"
      aria-label="Animated illustration of a machine learning engineer's workspace with a whiteboard, dual monitors, and floating data nodes"
    >
      <defs>
        <linearGradient id="wsBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="wsScreen" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#111827" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
        <linearGradient id="wsBar" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="400" height="400" rx="32" fill="url(#wsBg)" />

      <motion.g
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <g transform="translate(60 26)">
          {links.map(([a, b], i) => (
            <motion.line
              key={`${a}-${b}`}
              x1={nodes[a].cx}
              y1={nodes[a].cy}
              x2={nodes[b].cx}
              y2={nodes[b].cy}
              stroke="#3b82f6"
              strokeOpacity="0.3"
              strokeWidth="1.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: i * 0.15, ease: "easeOut" }}
            />
          ))}
          {nodes.map((n, i) => (
            <motion.circle
              key={i}
              cx={n.cx}
              cy={n.cy}
              r="4.5"
              fill={i % 2 === 0 ? "#3b82f6" : "#8b5cf6"}
              animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.15, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
            />
          ))}
        </g>
      </motion.g>

      <g transform="translate(214 62)">
        <rect width="150" height="86" rx="8" fill="#f5f5f0" fillOpacity="0.9" />
        <text x="10" y="18" fontSize="11" fontWeight="700" fill="#111827">
          THE ML PROCESS
        </text>
        {flowSteps.map((step, i) => (
          <g key={step} transform={`translate(${8 + i * 35} 30)`}>
            <rect width="28" height="16" rx="3" fill="none" stroke="#3b3b3b" strokeWidth="1.2" />
            <text x="14" y="11" fontSize="6" fill="#111827" textAnchor="middle">
              {step}
            </text>
            {i < flowSteps.length - 1 && (
              <motion.line
                x1="28"
                y1="8"
                x2="35"
                y2="8"
                stroke="#3b82f6"
                strokeWidth="1.2"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              />
            )}
          </g>
        ))}
        <text x="10" y="58" fontSize="6" fill="#4b5563">
          Understand the problem
        </text>
        <text x="10" y="68" fontSize="6" fill="#4b5563">
          Validate assumptions
        </text>
        <text x="10" y="78" fontSize="6" fill="#4b5563">
          Iterate continuously
        </text>
      </g>

      <motion.g
        transform="translate(178 34)"
        animate={{ y: [0, -5, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <rect width="30" height="26" fill="#fbbf24" fillOpacity="0.85" />
        <text x="4" y="12" fontSize="6" fill="#3b1e00">
          Be
        </text>
        <text x="4" y="20" fontSize="6" fill="#3b1e00">
          curious
        </text>
      </motion.g>

      <rect x="30" y="300" width="340" height="14" rx="6" fill="#1a1a1a" />
      <rect x="46" y="314" width="10" height="46" fill="#161616" />
      <rect x="344" y="314" width="10" height="46" fill="#161616" />

      <g transform="translate(56 150)">
        <rect x="0" y="0" width="130" height="94" rx="8" fill="#111111" stroke="rgba(255,255,255,0.08)" />
        <rect x="8" y="8" width="114" height="78" rx="4" fill="url(#wsScreen)" />
        {codeLineWidths.map((w, i) => (
          <motion.rect
            key={i}
            x={16}
            y={16 + i * 9}
            height="4"
            rx="2"
            fill={i % 3 === 0 ? "#8b5cf6" : "#3b82f6"}
            initial={{ width: 0 }}
            animate={{ width: w }}
            transition={{
              duration: 0.8,
              delay: 0.6 + i * 0.15,
              ease: "easeOut",
              repeat: Infinity,
              repeatDelay: 4.4,
              repeatType: "reverse",
            }}
          />
        ))}
        <motion.rect
          x={16 + codeLineWidths[codeLineWidths.length - 1] + 3}
          y={16 + (codeLineWidths.length - 1) * 9 - 3}
          width="3"
          height="5"
          rx="1"
          fill="#ffffff"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
        />
        <rect x="55" y="94" width="20" height="8" fill="#1a1a1a" />
        <rect x="30" y="102" width="70" height="6" rx="3" fill="#1a1a1a" />
      </g>

      <g transform="translate(214 150)">
        <rect x="0" y="0" width="130" height="94" rx="8" fill="#111111" stroke="rgba(255,255,255,0.08)" />
        <rect x="8" y="8" width="52" height="78" rx="4" fill="url(#wsScreen)" />
        {gridCells.map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const shade = [0.15, 0.35, 0.6, 0.8, 0.3, 0.5, 0.2, 0.45, 0.65][i];
          return (
            <motion.rect
              key={i}
              x={12 + col * 15}
              y={16 + row * 22}
              width="13"
              height="20"
              fill="#3b82f6"
              initial={{ opacity: 0.1 }}
              animate={{ opacity: [0.1, shade, 0.1] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
            />
          );
        })}
        <rect x="64" y="8" width="58" height="78" rx="4" fill="url(#wsScreen)" />
        {barHeights.slice(0, 5).map((h, i) => (
          <motion.rect
            key={i}
            x={70 + i * 10}
            width="6"
            rx="2"
            fill="url(#wsBar)"
            y={78 - h * 0.6}
            initial={{ height: 0, y: 78 }}
            animate={{ height: h * 0.6, y: 78 - h * 0.6 }}
            transition={{
              duration: 1,
              delay: 0.4 + i * 0.08,
              ease: [0.16, 1, 0.3, 1],
              repeat: Infinity,
              repeatDelay: 3.5,
              repeatType: "reverse",
            }}
          />
        ))}
        <rect x="55" y="94" width="20" height="8" fill="#1a1a1a" />
        <rect x="30" y="102" width="70" height="6" rx="3" fill="#1a1a1a" />
      </g>

      <g transform="translate(150 232)">
        <rect x="0" y="0" width="100" height="60" rx="6" fill="#1c1c1c" stroke="rgba(255,255,255,0.08)" />
        <rect x="6" y="6" width="88" height="44" rx="3" fill="#0f0f0f" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${10 + i * 21} 14)`}>
            <rect width="16" height="16" rx="3" fill="none" stroke="#3b82f6" strokeOpacity="0.5" />
            <motion.circle
              cx="8"
              cy="8"
              r="2"
              fill="#8b5cf6"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25 }}
            />
          </g>
        ))}
      </g>

      <g transform="translate(110 270)">
        <rect width="34" height="16" rx="4" fill="#161616" stroke="rgba(255,255,255,0.06)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={4 + i * 6} y="4" width="3.5" height="3.5" rx="1" fill="#2a2a2a" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={`r-${i}`} x={4 + i * 6} y="9" width="3.5" height="3.5" rx="1" fill="#2a2a2a" />
        ))}
        <motion.ellipse
          cx="12"
          cy="7"
          rx="6"
          ry="4.5"
          fill="#e8b487"
          animate={{ cy: [7, 4, 7] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.ellipse
          cx="24"
          cy="9"
          rx="6"
          ry="4.5"
          fill="#e8b487"
          animate={{ cy: [9, 5.5, 9] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: 0.45 }}
        />
      </g>

      <g transform="translate(78 250)">
        <rect x="0" y="6" width="20" height="20" rx="3" fill="#1d1d1d" />
        <path d="M20 10 Q30 10 28 18 Q26 24 20 22" fill="none" stroke="#1d1d1d" strokeWidth="3" />
        <text x="2" y="18" fontSize="4.5" fill="#8b5cf6">
          EAT
        </text>
        <motion.path
          d="M4 4 Q6 -2 9 4"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          animate={{ opacity: [0.2, 0.6, 0.2], y: [0, -3, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </g>

      <g transform="translate(300 244)">
        <rect x="4" y="18" width="18" height="14" rx="3" fill="#1d1d1d" />
        <motion.path
          d="M13 18 C13 4 4 4 2 -2"
          stroke="#22c55e"
          strokeOpacity="0.7"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={{ rotate: [0, 3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "13px 18px" }}
        />
        <motion.path
          d="M13 18 C13 2 22 6 24 -2"
          stroke="#22c55e"
          strokeOpacity="0.5"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={{ rotate: [0, -3, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          style={{ transformOrigin: "13px 18px" }}
        />
      </g>

      <g transform="translate(155 210)">
        <rect x="30" y="70" width="30" height="60" rx="10" fill="#141414" />
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M18 62 Q45 48 72 62 L72 48 Q45 34 18 48 Z" fill="#1f2937" />
          <ellipse cx="45" cy="42" rx="16" ry="18" fill="#2b2b2b" />
          <path d="M30 30 Q45 20 60 30 Q62 40 58 44 Q56 34 45 32 Q34 34 32 44 Q28 40 30 30 Z" fill="#141414" />
          <rect x="35" y="40" width="8" height="4" rx="2" fill="none" stroke="#8b5cf6" strokeWidth="1" />
          <rect x="47" y="40" width="8" height="4" rx="2" fill="none" stroke="#8b5cf6" strokeWidth="1" />
          <path d="M20 96 Q22 60 45 58 Q68 60 70 96 Z" fill="#181818" />
          <motion.path
            d="M30 62 Q45 70 60 62"
            stroke="#0a0a0a"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            animate={{ d: ["M30 62 Q45 70 60 62", "M30 63 Q45 66 60 63", "M30 62 Q45 70 60 62"] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </motion.g>
      </g>
    </motion.svg>
  );
}
