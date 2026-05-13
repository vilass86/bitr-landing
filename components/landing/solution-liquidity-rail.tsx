"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/** Dedicated right-rail graphic: liquidity path as an abstract rail (SVG). */
export function SolutionLiquidityRail() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-br from-sky-500/[0.06] via-transparent to-violet-500/[0.05] blur-2xl"
        aria-hidden
      />
      <div className="relative overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.06)] bg-[#060608]/90 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:p-6">
        <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-500">
          Liquidity rail
        </p>
        <svg
          viewBox="0 0 320 280"
          className="h-auto w-full text-zinc-500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <defs>
            <linearGradient id="railStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(56,189,248,0.35)" />
              <stop offset="50%" stopColor="rgba(167,139,250,0.28)" />
              <stop offset="100%" stopColor="rgba(148,163,184,0.2)" />
            </linearGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M 32 36 C 120 36, 120 92, 200 92 C 260 92, 260 148, 288 148 C 300 180, 260 210, 200 232 C 140 252, 80 244, 48 220"
            stroke="url(#railStroke)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="6 5"
            className="opacity-90"
          />

          {[
            { cx: 32, cy: 36, label: "Stake" },
            { cx: 200, cy: 92, label: "Pool" },
            { cx: 288, cy: 148, label: "LP" },
            { cx: 200, cy: 232, label: "Trade" },
            { cx: 48, cy: 220, label: "Settle" },
          ].map((n, i) => (
            <g key={n.label}>
              <motion.circle
                cx={n.cx}
                cy={n.cy}
                r="5"
                className="fill-zinc-950 stroke-white/25"
                strokeWidth="1"
                initial={{ scale: 0.6, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.35, delay: i * 0.06, ease }}
              />
              <text
                x={n.cx}
                y={n.cy + 18}
                textAnchor="middle"
                className="fill-zinc-500 font-mono text-[9px] uppercase tracking-[0.14em]"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>

        <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
          Capital → depth → price → finality
        </p>
      </div>
    </div>
  );
}
