"use client";

import { motion } from "framer-motion";

const STEPS = [
  { title: "Creator stake", sub: "Capital seeds the pool" },
  { title: "Pool opens", sub: "AMM curve goes live" },
  { title: "LP depth", sub: "Liquidity compounds" },
  { title: "Users trade", sub: "Outcomes get a price" },
  { title: "Settlement", sub: "Oracle + PDAs finalize" },
] as const;

/** Desktop-only: vertical mechanism map beside hero copy */
export function HeroProtocolViz() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative hidden min-h-0 w-full max-w-[17.5rem] flex-col justify-center lg:flex"
      aria-hidden
    >
      <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-500">
        Liquidity path
      </p>
      <div className="rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.35)] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm">
        <ol className="space-y-0">
          {STEPS.map((step, i) => (
            <li key={step.title} className="relative flex gap-3">
              <div className="flex w-5 shrink-0 flex-col items-center pt-0.5">
                <span className="h-2 w-2 rounded-full border border-white/[0.12] bg-zinc-900 shadow-[0_0_0_3px_rgba(255,255,255,0.03)]" />
                {i < STEPS.length - 1 ? (
                  <span className="mt-1 w-px flex-1 min-h-[1.35rem] bg-gradient-to-b from-white/12 to-white/[0.02]" />
                ) : null}
              </div>
              <div className={`min-w-0 ${i < STEPS.length - 1 ? "pb-4" : ""}`}>
                <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-zinc-400">
                  {step.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-zinc-600">
                  {step.sub}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
}
