"use client";

import { useEffect, useState } from "react";

const heroTypingTexts = [
  "Trade outcomes, not opinions.",
  "Creators fund market liquidity.",
  "Prediction becomes a market primitive.",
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
    <h2 className="mx-auto mt-8 min-h-[2.5rem] max-w-xl font-mono text-[clamp(1.05rem,2.5vw,1.45rem)] font-medium leading-snug tracking-tight text-zinc-300 md:min-h-[2.75rem]">
      <span className="text-zinc-200">{line}</span>
      <span className="text-zinc-400 animate-blink">|</span>
    </h2>
  );
}
