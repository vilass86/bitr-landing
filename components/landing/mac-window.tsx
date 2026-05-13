"use client";

import type { ReactNode } from "react";

/** Traffic lights tuned for dark UI — inset depth, not flat candy dots */
export function MacTrafficLights({
  compact = false,
}: {
  compact?: boolean;
}) {
  const size = compact
    ? "h-[9px] w-[9px]"
    : "h-2.5 w-2.5 md:h-[11px] md:w-[11px]";
  const gap = compact ? "gap-[5px]" : "gap-[7px]";
  const rim =
    "shadow-[inset_0_-1px_1px_rgba(0,0,0,0.4)] ring-[0.5px] ring-black/40";

  return (
    <div className={`flex shrink-0 items-center ${gap}`} aria-hidden>
      <span
        className={`rounded-full bg-[#ff5f57] opacity-[0.92] ${size} ${rim}`}
      />
      <span
        className={`rounded-full bg-[#febc2f] opacity-[0.92] ${size} ${rim}`}
      />
      <span
        className={`rounded-full bg-[#28c840] opacity-[0.92] ${size} ${rim}`}
      />
    </div>
  );
}

export function MacTitleBar({
  compact = false,
  title,
  aside,
  uppercase = true,
  titleClassName,
}: {
  compact?: boolean;
  title: string;
  aside?: ReactNode;
  /** Set false for subtitles like `bitredict — mainnet` */
  uppercase?: boolean;
  /** Full typography override for the title cell (terminal strip, etc.) */
  titleClassName?: string;
}) {
  const defaultTitleTone = compact
    ? "text-[8px] tracking-[0.2em] text-zinc-500 md:text-[9px] md:tracking-[0.22em]"
    : "text-[9px] tracking-[0.24em] text-zinc-500 md:text-[10px] md:tracking-[0.26em]";

  return (
    <header
      className={`flex shrink-0 items-center gap-3 border-b border-white/[0.055] bg-[rgba(255,255,255,0.025)] backdrop-blur-sm ${
        compact
          ? "px-3 py-2 md:px-3.5 md:py-2"
          : "px-4 py-2.5 md:px-5 md:py-3"
      }`}
    >
      <MacTrafficLights compact={compact} />
      <p
        className={`min-w-0 flex-1 truncate text-left font-mono ${uppercase ? "uppercase" : ""} ${titleClassName ?? defaultTitleTone}`}
      >
        {title.trim() || "Window"}
      </p>
      {aside != null ? <div className="shrink-0">{aside}</div> : null}
    </header>
  );
}
