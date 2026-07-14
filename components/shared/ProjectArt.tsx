"use client";

import { motion } from "framer-motion";

const wrapperClass = "h-full w-full";

function Node({
  x,
  y,
  w,
  h,
  label,
  sub,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width={w}
        height={h}
        rx="8"
        fill="rgba(255,255,255,0.05)"
        stroke="rgba(255,255,255,0.16)"
      />
      <text x={w / 2} y={h / 2 - (sub ? 3 : -3)} textAnchor="middle" fontSize="11" fontWeight="600" fill="#ffffff">
        {label}
      </text>
      {sub && (
        <text x={w / 2} y={h / 2 + 12} textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.55)">
          {sub}
        </text>
      )}
    </g>
  );
}

export function RagPipelineArt() {
  return (
    <svg viewBox="0 0 400 250" className={wrapperClass} role="img" aria-label="Diagram of a retrieval-augmented generation pipeline">
      <Node x={16} y={105} w={78} h={44} label="Query" />
      <g transform="translate(126 90)">
        <rect width="78" height="74" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
        <text x="39" y="16" textAnchor="middle" fontSize="9" fontWeight="600" fill="#ffffff">
          FAISS
        </text>
        {[
          [20, 32],
          [40, 28],
          [58, 38],
          [30, 50],
          [50, 55],
          [22, 58],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="3"
            fill={i === 1 ? "#ffffff" : "rgba(255,255,255,0.4)"}
            animate={i === 1 ? { scale: [1, 1.5, 1] } : { opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </g>
      <Node x={236} y={90} w={78} h={74} label="LLM" sub="generation" />
      <Node x={346} y={95} w={40} h={64} label="" />
      <text x="366" y="130" textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.6)">
        Answer
      </text>
      {[122, 128].map((cy, i) => (
        <motion.rect
          key={i}
          x={352}
          y={cy}
          height="3"
          rx="1.5"
          fill="rgba(255,255,255,0.5)"
          initial={{ width: 0 }}
          animate={{ width: 26 }}
          transition={{ duration: 1, delay: 1.2 + i * 0.3, repeat: Infinity, repeatDelay: 2.5, repeatType: "reverse" }}
        />
      ))}
      {[
        [94, 127, 126, 127],
        [204, 127, 236, 127],
        [314, 127, 346, 127],
      ].map(([x1, y1, x2, y2], i) => (
        <g key={i}>
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <motion.circle
            r="3"
            fill="#ffffff"
            animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0, 1, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
          />
        </g>
      ))}
    </svg>
  );
}

export function AgentWorkflowArt() {
  const satellites = [
    { label: "Search", angle: -90 },
    { label: "Retrieve", angle: 0 },
    { label: "Reason", angle: 90 },
    { label: "Respond", angle: 180 },
  ];
  const cx = 200;
  const cy = 125;
  const r = 78;

  return (
    <svg viewBox="0 0 400 250" className={wrapperClass} role="img" aria-label="Diagram of an autonomous agent workflow">
      {satellites.map((s, i) => {
        const rad = (s.angle * Math.PI) / 180;
        const sx = cx + r * Math.cos(rad);
        const sy = cy + r * Math.sin(rad);
        return (
          <g key={s.label}>
            <line x1={cx} y1={cy} x2={sx} y2={sy} stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
            <motion.circle
              r="3"
              fill="#ffffff"
              animate={{ cx: [cx, sx], cy: [cy, sy], opacity: [0, 1, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
            />
            <rect x={sx - 34} y={sy - 15} width="68" height="30" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.16)" />
            <text x={sx} y={sy + 4} textAnchor="middle" fontSize="9" fontWeight="600" fill="#ffffff">
              {s.label}
            </text>
          </g>
        );
      })}
      <motion.circle
        cx={cx}
        cy={cy}
        r="30"
        fill="rgba(255,255,255,0.08)"
        stroke="rgba(255,255,255,0.3)"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
        Agent
      </text>
    </svg>
  );
}

export function SearchRankingArt() {
  const results = [
    { width: 210, opacity: 1 },
    { width: 170, opacity: 0.8 },
    { width: 140, opacity: 0.6 },
    { width: 110, opacity: 0.45 },
  ];

  return (
    <svg viewBox="0 0 400 250" className={wrapperClass} role="img" aria-label="Diagram of a semantic search results ranking">
      <g transform="translate(30 34)">
        <rect width="260" height="30" rx="15" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
        <circle cx="18" cy="15" r="6" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
        <line x1="22.5" y1="19.5" x2="27" y2="24" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
        <motion.rect
          x="38"
          y="12"
          height="6"
          rx="3"
          fill="rgba(255,255,255,0.5)"
          initial={{ width: 0 }}
          animate={{ width: [0, 150, 150, 0] }}
          transition={{ duration: 3, repeat: Infinity, times: [0, 0.4, 0.85, 1] }}
        />
      </g>
      {results.map((r, i) => (
        <g key={i} transform={`translate(30 ${88 + i * 32})`}>
          <text x="0" y="14" fontSize="11" fontWeight="700" fill="#ffffff">
            {i + 1}
          </text>
          <rect x="18" y="2" width="240" height="20" rx="6" fill="rgba(255,255,255,0.04)" />
          <motion.rect
            x="18"
            y="2"
            height="20"
            rx="6"
            fill={i === 0 ? "#ffffff" : "rgba(255,255,255,0.35)"}
            fillOpacity={i === 0 ? 0.18 : 1}
            initial={{ width: 0 }}
            animate={{ width: r.width }}
            transition={{ duration: 0.9, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
          />
        </g>
      ))}
    </svg>
  );
}

export function DriftMonitorArt() {
  const baseline = "M20,150 L70,148 L120,152 L170,149 L220,151 L270,148 L320,150 L370,149";
  const drifted = "M20,150 L70,140 L120,155 L170,120 L220,160 L270,105 L320,175 L370,95";

  return (
    <svg viewBox="0 0 400 250" className={wrapperClass} role="img" aria-label="Diagram of model performance monitoring and drift detection">
      <line x1="20" y1="100" x2="370" y2="100" stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" />
      <text x="374" y="103" fontSize="8" fill="rgba(255,255,255,0.5)">
        threshold
      </text>
      <path d={baseline} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
      <motion.path
        d={drifted}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5, repeatType: "reverse" }}
      />
      <motion.circle
        cx="270"
        cy="105"
        r="5"
        fill="#f87171"
        animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.3, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      />
      <g transform="translate(230 40)">
        <rect width="150" height="34" rx="8" fill="rgba(248,113,113,0.12)" stroke="rgba(248,113,113,0.4)" />
        <text x="10" y="15" fontSize="9" fontWeight="700" fill="#f87171">
          Drift alert
        </text>
        <text x="10" y="27" fontSize="7" fill="rgba(255,255,255,0.6)">
          Accuracy below threshold
        </text>
      </g>
      <g transform="translate(20 190)">
        <text fontSize="8" fill="rgba(255,255,255,0.5)">
          Model performance over time
        </text>
      </g>
    </svg>
  );
}
