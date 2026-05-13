"use client";

import { useEffect, useState } from "react";

const heroTypingTexts = [
  "CREATORS FUND LIQUIDITY",
  "USERS TRADE OUTCOMES",
  "MARKETS SCALE ONCHAIN",
  "PREDICTION BECOMES INFRASTRUCTURE",
];

export function HeroTyping() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = heroTypingTexts[index];

    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), 1200);
      return () => clearTimeout(t);
    }

    if (deleting && subIndex === 0) {
      const id = window.setTimeout(() => {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % heroTypingTexts.length);
      }, 0);
      return () => window.clearTimeout(id);
    }

    const timeout = setTimeout(
      () => {
        setSubIndex((prev) => (deleting ? prev - 1 : prev + 1));
      },
      deleting ? 40 : 70
    );

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  const line = heroTypingTexts[index].slice(0, subIndex);

  return (
    <h2 className="mt-6 min-h-[2.75rem] w-full max-w-xl font-mono text-[clamp(0.82rem,3.8vw,1.15rem)] font-semibold uppercase leading-snug tracking-[0.12em] text-zinc-300 sm:mt-8 sm:min-h-[3rem] sm:tracking-[0.14em] md:text-[clamp(0.95rem,1.35vw,1.2rem)]">
      <span className="text-zinc-200">{line}</span>
      <span className="text-zinc-500 animate-blink">|</span>
    </h2>
  );
}
