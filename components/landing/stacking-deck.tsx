"use client";

import { Children } from "react";
import { motion } from "framer-motion";
import { MacTitleBar } from "./mac-window";

const easePro = [0.22, 1, 0.36, 1] as const;

const spacing = {
  editorial:
    "mb-[min(52svh,calc(100svh-5.5rem))] md:mb-[min(72svh,calc(100svh-6.25rem))]",
  rhythm:
    "mb-[min(42svh,calc(100svh-5.25rem))] md:mb-[min(58svh,calc(100svh-5.75rem))]",
} as const;

export type DeckSpacing = keyof typeof spacing;

export function StackingDeck({
  children,
  spacingVariant = "editorial",
  className = "",
  stickyTop = "top-[4.75rem] sm:top-[5.5rem] md:top-[6.75rem]",
}: {
  children: React.ReactNode;
  spacingVariant?: DeckSpacing;
  className?: string;
  stickyTop?: string;
}) {
  const items = Children.toArray(children);
  const gap = spacing[spacingVariant];

  return (
    <div className={`relative mx-auto w-full max-w-[40rem] lg:max-w-[44rem] ${className}`}>
      {items.map((child, i) => (
        <div
          key={i}
          className={`sticky ${stickyTop} px-0 sm:px-0 ${
            i < items.length - 1 ? gap : "pb-8 md:pb-12"
          }`}
          style={{ zIndex: 20 + i }}
        >
          {child}
        </div>
      ))}
    </div>
  );
}


export function DeckCard({
  index,
  total,
  eyebrow,
  children,
  className = "",
  /** Tighter chrome + padding — minimal footprint */
  compact = false,
}: {
  index: number;
  total: number;
  eyebrow?: string;
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}) {
  const n = String(index + 1).padStart(2, "0");
  const t = String(total).padStart(2, "0");
  const title = eyebrow?.trim() || "Card";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: easePro }}
      whileHover={{
        y: -1,
        transition: { duration: 0.28, ease: easePro },
      }}
      className={`group relative ${className}`}
    >
      <div
        className={`relative overflow-hidden border border-white/[0.07] bg-[#070708] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_20px_56px_-36px_rgba(0,0,0,0.85)] transition-[border-color,box-shadow] duration-300 group-hover:border-white/[0.1] group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.055),0_28px_72px_-40px_rgba(0,0,0,0.9)] ${
          compact
            ? "rounded-[13px] md:rounded-[15px]"
            : "rounded-[15px] md:rounded-[18px]"
        }`}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <MacTitleBar
          compact={compact}
          title={title}
          aside={
            <span
              className={`tabular-nums tracking-[0.08em] text-zinc-600 ${
                compact
                  ? "text-[8px] md:text-[9px]"
                  : "text-[9px] md:text-[10px]"
              }`}
            >
              <span className="font-mono text-zinc-500">{n}</span>
              <span className="mx-0.5 text-zinc-700">/</span>
              <span className="font-mono text-zinc-600">{t}</span>
            </span>
          }
        />

        <div
          className={`relative bg-[#08080c] ${
            compact
              ? "px-3.5 pb-3.5 pt-3 md:px-4 md:pb-4 md:pt-3.5"
              : "px-5 pb-6 pt-5 md:px-7 md:pb-8 md:pt-6"
          }`}
        >
          {children}
        </div>
      </div>
    </motion.article>
  );
}
