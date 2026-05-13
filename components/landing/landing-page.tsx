"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Globe,
  Lock,
  Menu,
  Radar,
  Shield,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { HeroTyping } from "./hero-typing";
import { HeroProtocolViz } from "./hero-protocol-viz";
import { DeckCard, StackingDeck } from "./stacking-deck";
import { MacTitleBar } from "./mac-window";
import { ScrollDepthSection } from "./scroll-depth-section";
import { SolutionLiquidityRail } from "./solution-liquidity-rail";

const ParticleField = dynamic(
  () =>
    import("@/components/three/particle-field").then((m) => m.ParticleField),
  {
    ssr: false,
    loading: () => (
      <div
        className="pointer-events-none absolute inset-0 -z-10 min-h-[100svh] w-full bg-black"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(100%_72%_at_50%_-10%,rgba(148,163,184,0.08),transparent_58%)]" />
        <div className="absolute inset-0 animate-pulse bg-[radial-gradient(88%_55%_at_85%_78%,rgba(71,85,105,0.07),transparent_52%)]" />
      </div>
    ),
  }
);

const ease = [0.16, 1, 0.3, 1] as const;
const easeOut = [0.22, 1, 0.36, 1] as const;

function MouseSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (e: MouseEvent) => {
      el.style.background = `radial-gradient(900px circle at ${e.clientX}px ${e.clientY}px, rgba(248,250,252,0.03), transparent 42%)`;
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 z-[30]" />
  );
}

function useCountUp(target: number, inView: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 2200;
    const start = performance.now();
    function tick(now: number) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - t) ** 3;
      setVal(Math.round(eased * target));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, target]);
  return val;
}

function fade(delay = 0) {
  return {
    initial: { opacity: 0, y: 28 } as const,
    whileInView: { opacity: 1, y: 0 } as const,
    viewport: { once: true, amount: 0.15 } as const,
    transition: { duration: 0.6, ease, delay } as const,
  };
}

/* ── NAVBAR ───────────────────────────────────────────── */

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = [
    { href: "#manifesto", label: "Manifesto" },
    { href: "#protocol", label: "Protocol" },
    { href: "#solution", label: "Solution" },
    { href: "#demo", label: "Demo" },
    { href: "#metrics", label: "Metrics" },
    { href: "#features", label: "Features" },
    { href: "#infrastructure", label: "Architecture" },
  ] as const;

  return (
    <header className="bitredict-header fixed inset-x-0 top-0 z-[100] border-b border-[rgba(255,255,255,0.06)] bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="#top"
          aria-label="Bitredict home"
          className="flex min-w-0 shrink-0 items-center outline-none ring-offset-2 ring-offset-black transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-sky-400/40"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logo.png"
            alt="Bitredict"
            width={240}
            height={72}
            className="bitredict-logo-shift bitredict-logo-nav opacity-95"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-5 text-[13px] text-zinc-500 lg:flex lg:gap-7">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap transition-colors duration-200 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="#launch"
            className="inline-flex items-center gap-2 rounded-lg bg-sky-400 px-3 py-1.5 text-[12px] font-semibold text-zinc-950 btn-glow transition-transform active:scale-[0.98] sm:px-4 sm:text-[13px]"
          >
            Launch
            <ArrowRight size={14} className="opacity-90" aria-hidden />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-[rgba(255,255,255,0.06)] bg-white/[0.03] text-zinc-300 transition hover:border-white/[0.1] hover:text-white lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-14 z-[99] max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-[rgba(255,255,255,0.06)] bg-black/95 px-4 py-5 backdrop-blur-xl lg:hidden"
        >
          <nav className="mx-auto flex max-w-md flex-col gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-3 text-[15px] font-medium text-zinc-300 transition hover:bg-white/[0.05] hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#launch"
              className="mt-3 rounded-lg border border-[rgba(255,255,255,0.06)] px-3 py-3 text-center text-[15px] font-semibold text-white transition hover:bg-white/[0.06]"
              onClick={() => setMenuOpen(false)}
            >
              Launch app
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

/* ── HERO ───────────────────────────────────────────── */

function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pb-12 pt-[4.75rem] sm:pb-14 sm:pt-[5.25rem] md:pt-[5.75rem]"
    >
      <div className="absolute inset-0 -z-10 min-h-[100svh]">
        <ParticleField />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_65%_at_50%_-20%,rgba(56,189,248,0.08),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_88%_50%_at_50%_18%,rgba(248,250,252,0.04),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/90 to-transparent sm:h-48 md:h-56" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.42fr)] lg:gap-12 xl:gap-16">
        <div className="flex min-w-0 flex-col justify-center text-left lg:py-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-[rgba(255,255,255,0.06)] bg-white/[0.03] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:mb-8 sm:px-4 sm:text-[11px] sm:tracking-[0.26em]"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/90 ring-2 ring-emerald-500/20" />
            <span className="truncate">Liquidity-backed · Solana</span>
          </motion.div>

          <h1 className="max-w-[16ch] font-sans text-[clamp(2.35rem,10vw,4.25rem)] font-semibold leading-[0.95] tracking-[-0.045em] sm:max-w-[20ch] lg:max-w-none lg:text-[clamp(2.75rem,4.2vw,4.75rem)]">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="block"
            >
              Trade the future
            </motion.span>
            <span className="text-gradient">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="block"
              >
                of events.
              </motion.span>
            </span>
          </h1>

          <HeroTyping />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-5 max-w-xl text-[15px] leading-[1.55] text-zinc-500 sm:mt-6 sm:text-[16px] sm:leading-relaxed md:text-[17px]"
          >
            Creator-funded liquidity protocol for decentralized outcome markets.
            AMM depth, oracle settlement, non-custodial positions—all on Solana.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4"
          >
            <a
              href="#launch"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-6 py-3.5 text-[15px] font-semibold text-zinc-950 btn-glow transition-transform active:scale-[0.98] sm:w-auto sm:px-8 sm:py-4"
            >
              Launch app
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </a>
            <a
              href="#demo"
              className="inline-flex w-full items-center justify-center rounded-xl border border-[rgba(255,255,255,0.06)] bg-white/[0.02] px-6 py-3.5 text-[15px] font-medium text-white/80 transition hover:border-white/[0.12] hover:bg-white/[0.05] sm:w-auto sm:px-8 sm:py-4"
            >
              Watch demo
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: easeOut }}
            className="mt-8 w-full max-w-xl sm:mt-10 lg:max-w-2xl"
          >
            <div className="overflow-hidden rounded-lg border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-[6px] sm:rounded-xl">
              <div className="grid divide-y divide-white/[0.055] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {heroSpecPanels.map((spec, idx) => {
                  const SI = spec.icon;
                  return (
                    <motion.div
                      key={spec.label}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.65 + idx * 0.05,
                        ease: easeOut,
                      }}
                      className="group flex items-start gap-2.5 px-3 py-2.5 transition-colors duration-200 sm:flex-col sm:gap-1.5 sm:px-3 sm:py-3 md:px-4 hover:bg-white/[0.02]"
                    >
                      <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-[5px] border border-[rgba(255,255,255,0.06)] bg-black/30 sm:mx-auto sm:mt-0 sm:h-7 sm:w-7">
                        <SI
                          className="text-zinc-500 group-hover:text-zinc-300"
                          size={13}
                          strokeWidth={1.5}
                          aria-hidden
                        />
                      </div>
                      <div className="min-w-0 flex-1 sm:text-center">
                        <p className="font-mono text-[12px] font-medium tabular-nums leading-none tracking-tight text-zinc-100 sm:text-[13px]">
                          {spec.value}
                        </p>
                        <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-zinc-500 sm:text-[9px]">
                          {spec.label}
                        </p>
                        <p className="mt-1.5 text-[10px] leading-[1.4] text-zinc-600 sm:mt-2 sm:text-[11px] sm:leading-[1.42]">
                          {spec.sub}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        <HeroProtocolViz />
      </div>

      <div
        className="hero-protocol-lane group relative z-10 mt-auto w-full shrink-0 cursor-default border-t border-[rgba(255,255,255,0.06)] bg-black/55 py-3 backdrop-blur-md select-none sm:py-3.5"
        aria-hidden
      >
        <div className="lane-zone overflow-hidden">
          <div className="lane-flow items-center whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex shrink-0 items-center gap-4 px-5 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-zinc-500 transition-colors duration-500 [text-shadow:0_0_16px_rgba(248,250,252,0.04)] group-hover:text-zinc-400 sm:gap-5 sm:px-7 md:px-9"
              >
                <span
                  className="hidden h-3 w-px shrink-0 bg-gradient-to-b from-transparent via-zinc-600/40 to-transparent sm:block sm:h-[11px]"
                  aria-hidden
                />
                <span
                  aria-hidden
                  className="h-[2px] w-[2px] shrink-0 rounded-full bg-zinc-500/50 sm:hidden"
                />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── MANIFESTO ─────────────────────────────────────── */

function ManifestoSection() {
  return (
    <ScrollDepthSection
      id="manifesto"
      className="border-y border-[rgba(255,255,255,0.06)] bg-[#030304] px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-16 lg:gap-y-8">
        <motion.div {...fade()} className="max-w-xl lg:pt-1">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 sm:text-[11px] sm:tracking-[0.32em]">
            Manifesto
          </p>
          <h2 className="text-[clamp(1.65rem,5vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.04em] text-white">
            Markets fail when liquidity depends on speculation.
          </h2>
        </motion.div>
        <motion.div
          {...fade(0.06)}
          className="mt-10 space-y-5 text-[14px] leading-relaxed text-zinc-500 sm:space-y-6 sm:text-[15px] lg:mt-0"
        >
          <p className="text-white/75">Prediction systems today rely on:</p>
          <ul className="list-none space-y-2.5 border-l border-[rgba(255,255,255,0.06)] pl-5 sm:space-y-3">
            <li>Subsidies that evaporate</li>
            <li>External market makers</li>
            <li>Fragmented participation</li>
          </ul>
          <p className="font-medium text-white/88">
            We believe markets should be capitalized at creation.
          </p>
          <p className="text-zinc-500">
            Bitredict introduces creator-funded market formation—outcome pools
            where depth compounds instead of decaying after launch hype.
          </p>
        </motion.div>
      </div>
    </ScrollDepthSection>
  );
}

/* ── PROBLEM ───────────────────────────────────────── */

function ProblemSection() {
  const total = problemOutcomes.length;

  return (
    <ScrollDepthSection
      id="protocol"
      className="bg-black px-4 pb-10 pt-24 sm:px-6 md:pb-16 md:pt-32"
    >
      <div className="mx-auto max-w-6xl text-left">
        <motion.div {...fade()} className="max-w-3xl">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-hot/90 sm:text-[11px] sm:tracking-[0.32em]">
            The Problem
          </p>
          <h2 className="text-[clamp(1.65rem,5.2vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.04em]">
            Prediction markets are structurally broken.
          </h2>
        </motion.div>

        <motion.div
          {...fade(0.06)}
          className="mt-8 max-w-2xl space-y-5 text-[14px] leading-relaxed text-white/50 sm:mt-10 sm:space-y-6 sm:text-[15px]"
        >
          <p className="text-white/70">
            Most prediction markets fail for the same reason:
          </p>
          <p>
            <span className="font-semibold text-white/90">
              Liquidity is not native. It is subsidized.
            </span>
          </p>
          <ul className="list-none space-y-2 border-l border-[rgba(255,255,255,0.06)] pl-5 sm:pl-6">
            <li>Creators have no capital at risk.</li>
            <li>Users have no pricing power.</li>
            <li>Markets collapse without incentives.</li>
          </ul>
        </motion.div>

        <motion.p
          {...fade(0.1)}
          className="mt-12 font-mono text-[11px] uppercase tracking-[0.28em] text-white/35"
        >
          Structural failure modes
        </motion.p>
        <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-white/40">
          Scroll—each layer locks in place while the next slides over. Read the
          full stack before the protocol answer.
        </p>

        <div className="mt-10">
          <StackingDeck spacingVariant="editorial">
            {problemOutcomes.map((p, i) => {
              const Icon = p.icon;
              return (
                <DeckCard
                  key={p.title}
                  index={i}
                  total={total}
                  eyebrow="Failure mode"
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                      <Icon
                        size={26}
                        className="text-zinc-400 transition-colors duration-300 group-hover:text-zinc-100"
                        strokeWidth={1.4}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-white md:text-2xl">
                        {p.title}
                      </h3>
                      <p className="mt-4 text-[15px] leading-relaxed text-white/48 md:text-[16px]">
                        {p.body}
                      </p>
                    </div>
                  </div>
                </DeckCard>
              );
            })}
          </StackingDeck>
        </div>

        <motion.p
          {...fade()}
          className="mt-8 max-w-2xl text-left text-[clamp(1.05rem,3.8vw,1.4rem)] font-semibold leading-snug tracking-tight text-white/85 sm:mt-10 md:mt-12"
        >
          Prediction markets are not a liquidity problem.{" "}
          <span className="text-gradient">They are a coordination problem.</span>
        </motion.p>

        <motion.p
          {...fade(0.06)}
          className="mt-8 max-w-2xl border-l-2 border-cyan/50 pl-5 font-mono text-[12px] font-medium uppercase tracking-[0.2em] text-cyan/90"
        >
          We fix market formation at the protocol level.
        </motion.p>
      </div>
    </ScrollDepthSection>
  );
}

/* ── SOLUTION ──────────────────────────────────────── */

function SolutionSection() {
  const total = solutionMechanism.length;

  return (
    <ScrollDepthSection
      id="solution"
      className="border-y border-[rgba(255,255,255,0.06)] bg-[#040408] px-4 pb-12 pt-24 sm:px-6 md:pb-20 md:pt-32"
    >
      <div className="mx-auto max-w-6xl text-left">
        <motion.div {...fade()} className="max-w-3xl">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-neon/90 sm:text-[11px] sm:tracking-[0.32em]">
            The Solution
          </p>
          <h2 className="text-[clamp(1.65rem,5vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.04em]">
            Creator-Funded Liquidity Markets
          </h2>
        </motion.div>

        <motion.div
          {...fade(0.06)}
          className="mt-8 max-w-2xl space-y-5 text-[14px] leading-relaxed text-white/50 sm:mt-10 sm:space-y-6 sm:text-[15px]"
        >
          <p className="text-base font-medium text-white/80 sm:text-lg">
            Bitredict introduces a new primitive:
          </p>
          <p className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            Markets are not created.{" "}
            <span className="text-gradient">They are funded.</span>
          </p>
          <ul className="list-none space-y-3">
            <li className="flex gap-3">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
              Creators launch outcome markets with real capital at stake.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
              Liquidity is dynamically expanded by LPs and participants.
            </li>
            <li className="flex gap-3">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" />
              Users trade conviction against real risk-backed pools.
            </li>
          </ul>
        </motion.div>

        <div className="relative my-12 sm:my-14 lg:my-20">
          <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.95fr)] lg:items-center lg:gap-14 xl:gap-16">
            <motion.div
              {...fade(0.06)}
              className="order-2 min-w-0 text-left lg:order-1"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500 sm:text-[11px]">
                Mechanism trace
              </p>
              <h3 className="mt-3 text-[clamp(1.15rem,3.5vw,1.65rem)] font-semibold leading-snug tracking-[-0.03em] text-white">
                Capital rides a single rail
              </h3>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-zinc-500 sm:text-[15px]">
                Each stage is a verifiable handoff: creators seed risk, the pool
                quotes outcomes, LPs add depth, traders move price, then oracles
                and PDAs lock settlement—no backstage custody.
              </p>
            </motion.div>
            <div className="order-1 min-w-0 lg:order-2">
              <SolutionLiquidityRail />
            </div>
          </div>
        </div>

        <motion.p
          {...fade(0.08)}
          className="mt-10 font-mono text-[10px] uppercase tracking-[0.28em] text-white/35 sm:mt-14 sm:text-[11px] sm:tracking-[0.32em]"
        >
          Core mechanism
        </motion.p>
        <p className="mt-2 max-w-xl text-[13px] text-white/40 sm:text-[14px]">
          Five protocol guarantees, revealed in sequence.
        </p>

        <div className="mt-8">
          <StackingDeck spacingVariant="rhythm">
            {solutionMechanism.map((line, i) => (
              <DeckCard
                key={line}
                index={i}
                total={total}
                eyebrow="Mechanism"
              >
                <p className="font-mono text-[13px] uppercase tracking-[0.12em] text-white/35 md:text-[14px]">
                  Protocol guarantee
                </p>
                <p className="mt-4 text-[1.2rem] font-medium leading-snug tracking-[-0.02em] text-white/92 md:text-[1.45rem]">
                  {line}
                </p>
              </DeckCard>
            ))}
          </StackingDeck>
        </div>

        <motion.div {...fade()} className="mt-6 md:mt-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/35 sm:text-[11px]">
            Outcome
          </p>
          <p className="mt-4 text-[13px] text-white/45 sm:text-[14px]">
            Markets that are:
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {solutionOutcomes.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[rgba(255,255,255,0.06)] bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium tracking-tight text-white/75 sm:px-4 sm:py-2 sm:text-[12px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.p
          {...fade(0.06)}
          className="mt-10 max-w-3xl border border-[rgba(255,255,255,0.06)] bg-white/[0.025] px-5 py-4 text-[clamp(1rem,3.5vw,1.28rem)] font-semibold leading-snug tracking-[-0.02em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] sm:mt-14 sm:px-6 sm:py-5"
        >
          We turn prediction markets into{" "}
          <span className="text-gradient">capitalized liquidity systems.</span>
        </motion.p>
      </div>
    </ScrollDepthSection>
  );
}

/* ── TERMINAL ──────────────────────────────────────── */

function TerminalSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const [progress, setProgress] = useState(0);

  const allText = terminalLines.map((l) => l.text).join("\n");

  useEffect(() => {
    if (!isInView || progress >= allText.length) return;
    const ch = allText[progress];
    const delay = ch === "\n" ? 180 : progress < 90 ? 32 : 16;
    const timeout = setTimeout(() => setProgress((p) => p + 1), delay);
    return () => clearTimeout(timeout);
  }, [isInView, progress, allText]);

  const visibleText = allText.slice(0, progress);
  const visibleLines = visibleText.split("\n");

  return (
    <ScrollDepthSection
      id="demo"
      className="bg-black px-4 py-20 pt-24 sm:px-6 md:py-32 md:pt-32"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-10 xl:gap-14">
          <motion.div {...fade()} className="mb-10 max-w-md text-left lg:mb-0 lg:pt-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.28em] text-cyan sm:text-[11px] sm:tracking-[0.32em]">
              Live Demo
            </p>
            <h2 className="text-[clamp(1.55rem,4.5vw,2.65rem)] font-bold leading-[1.08] tracking-[-0.04em]">
              Watch a market come to life
            </h2>
            <p className="mt-4 text-[13px] leading-relaxed text-zinc-500 sm:text-[14px]">
              Typed trace of pool creation—same mental model as the CLI you ship
              to operators.
            </p>
          </motion.div>

          <motion.div {...fade(0.08)} ref={ref} className="relative min-w-0">
            <div className="absolute -inset-4 rounded-3xl bg-cyan/[0.02] blur-2xl sm:-inset-6 sm:blur-3xl" />
            <div className="gradient-border relative rounded-xl sm:rounded-2xl">
              <div className="overflow-hidden rounded-xl border border-[rgba(255,255,255,0.06)] bg-[#070708] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_16px_48px_-32px_rgba(0,0,0,0.82)] sm:rounded-2xl">
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
                <MacTitleBar
                  uppercase={false}
                  titleClassName="text-[10px] tracking-[0.04em] text-white/25 sm:text-[11px] md:text-[12px]"
                  title="bitredict — solana-mainnet"
                />
                <div className="min-h-[220px] overflow-x-auto bg-[#08080c] p-4 font-mono text-[11px] leading-relaxed sm:min-h-[260px] sm:p-5 sm:text-[12px] md:min-h-[280px] md:p-6 md:text-[13px]">
                  {visibleLines.map((line, i) => {
                    const meta = terminalLines[i];
                    return (
                      <div key={i} className={meta?.color ?? "text-white/45"}>
                        {line}
                        {i === visibleLines.length - 1 &&
                          progress < allText.length && (
                            <span className="ml-0.5 inline-block h-3.5 w-[6px] translate-y-[2px] bg-cyan/90 animate-blink sm:h-4 sm:w-[7px]" />
                          )}
                      </div>
                    );
                  })}
                  {progress >= allText.length && (
                    <div className="mt-1 text-white/45">
                      ${" "}
                      <span className="inline-block h-3.5 w-[6px] translate-y-[2px] bg-cyan/50 animate-blink sm:h-4 sm:w-[7px]" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </ScrollDepthSection>
  );
}

/* ── FLOW ──────────────────────────────────────────── */

function FlowSection() {
  return (
    <ScrollDepthSection
      id="flow"
      className="border-y border-[rgba(255,255,255,0.06)] bg-white/[0.012] px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...fade()} className="max-w-xl text-left">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.32em] text-cyan">
            Flow
          </p>
          <h2 className="text-[clamp(1.85rem,3.8vw,2.75rem)] font-bold tracking-[-0.04em]">
            From idea to tradable market in seconds
          </h2>
        </motion.div>
        <div className="relative mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-4 lg:gap-8">
          <div
            className="absolute top-[34px] left-0 right-0 hidden h-px bg-gradient-to-r from-transparent via-white/12 to-transparent lg:block"
            aria-hidden
          />
          {flowSteps.map((s, i) => (
            <motion.div
              key={s.title}
              {...fade(0.07 * i)}
              className="group relative"
            >
              <div className="overflow-hidden rounded-[14px] border border-white/[0.07] bg-[#070708] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_16px_48px_-32px_rgba(0,0,0,0.75)] transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-white/[0.1] hover:shadow-[0_24px_64px_-40px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.045)] md:rounded-[15px]">
                <MacTitleBar
                  compact
                  title={s.title}
                  aside={
                    <span className="font-mono text-[8px] tabular-nums tracking-[0.06em] text-zinc-600 md:text-[9px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  }
                />
                <div className="bg-[#08080c] px-5 pb-6 pt-5 text-center md:px-6">
                  <p className="text-[12px] leading-relaxed text-white/38">
                    {s.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </ScrollDepthSection>
  );
}

/* ── FEATURES ──────────────────────────────────────── */

function FeaturesSection() {
  const total = features.length;

  return (
    <ScrollDepthSection
      id="features"
      className="bg-black px-4 pb-10 pt-24 sm:px-6 md:pb-16 md:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...fade()} className="max-w-2xl">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.32em] text-zinc-500">
            Capabilities
          </p>
          <h2 className="text-[clamp(1.85rem,3.8vw,2.75rem)] font-bold tracking-[-0.04em]">
            Built for serious infrastructure
          </h2>
          <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-zinc-500 md:text-[14px]">
            Compact stacking cards — minimal footprint, maximum signal.
          </p>
        </motion.div>

        <div className="mt-12">
          <StackingDeck spacingVariant="editorial">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <DeckCard
                  key={f.title}
                  index={i}
                  total={total}
                  eyebrow="Capability"
                  compact
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                      <Icon
                        size={16}
                        className="text-zinc-500 transition-colors duration-200 group-hover:text-zinc-300"
                        strokeWidth={1.35}
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <h3 className="text-[14px] font-semibold leading-snug tracking-[-0.02em] text-zinc-50 md:text-[15px]">
                        {f.title}
                      </h3>
                      <p className="text-pretty text-[12px] leading-[1.6] text-zinc-500 md:text-[13px] md:leading-relaxed">
                        {f.body}
                      </p>
                    </div>
                  </div>
                </DeckCard>
              );
            })}
          </StackingDeck>
        </div>
      </div>
    </ScrollDepthSection>
  );
}

/* ── METRICS ─────────────────────────────────────── */

function MetricsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.12 });

  return (
    <ScrollDepthSection
      id="metrics"
      className="border-y border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.01)] px-4 py-20 sm:px-6 md:py-28 md:pt-32"
    >
      <div ref={sectionRef} className="mx-auto max-w-6xl">
        <motion.div {...fade()} className="mb-2 max-w-xl">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.32em] text-zinc-500">
            Technical specs
          </p>
          <h2 className="text-[clamp(1.72rem,3.5vw,2.6rem)] font-semibold tracking-[-0.035em] text-white">
            Numbers that matter
          </h2>
        </motion.div>
        <p className="mb-10 max-w-xl text-[13px] leading-[1.65] text-zinc-500 md:mb-14 md:text-[14px] md:leading-relaxed">
          Comparative telemetry in a fixed grid: every tile enters once, counts
          up, and lifts slightly on hover—no stacked scroll, no gimmicks.
        </p>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {metrics.map((m, i) => (
            <MetricStatCard key={m.label} m={m} i={i} inView={inView} />
          ))}
        </div>
      </div>
    </ScrollDepthSection>
  );
}

function MetricStatCard({
  m,
  i,
  inView,
}: {
  m: (typeof metrics)[number];
  i: number;
  inView: boolean;
}) {
  const count = useCountUp(m.target, inView);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: i * 0.055, ease: easeOut }}
      whileHover={{
        y: -4,
        transition: { duration: 0.22, ease: easeOut },
      }}
      className="group relative"
    >
      <div className="relative flex min-h-[11.5rem] flex-col overflow-hidden rounded-[15px] border border-white/[0.07] bg-[#070708] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_20px_56px_-36px_rgba(0,0,0,0.82)] transition-[border-color,box-shadow] duration-300 sm:min-h-[12rem] md:rounded-[16px] hover:border-white/[0.1] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.055),0_28px_72px_-42px_rgba(0,0,0,0.68)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent md:inset-x-0" />

        <MacTitleBar
          title={m.label}
          aside={
            <span className="font-mono text-[9px] tabular-nums tracking-[0.06em] text-zinc-600 md:text-[10px]">
              {String(i + 1).padStart(2, "0")}
            </span>
          }
        />

        <div className="flex flex-1 flex-col bg-[#08080c] px-5 pb-6 pt-5 md:px-6 md:pb-7 md:pt-6">
          <div className="flex-1 font-mono text-[clamp(1.85rem,5.2vw,2.75rem)] font-semibold tabular-nums leading-none tracking-[-0.04em] text-white">
            {m.prefix}
            {m.target > 0 ? count.toLocaleString() : m.display}
            {m.suffix}
          </div>
          <p className="mt-5 text-[12px] leading-[1.55] text-zinc-500 md:mt-6 md:text-[13px] md:leading-relaxed">
            {m.hint}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

/* ── INFRA ─────────────────────────────────────────── */

function InfraSection() {
  return (
    <ScrollDepthSection
      id="infrastructure"
      className="bg-black px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div {...fade()} className="max-w-xl">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.32em] text-cyan">
            Architecture
          </p>
          <h2 className="text-[clamp(1.85rem,3.8vw,2.75rem)] font-bold tracking-[-0.04em]">
            Built fully onchain
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-white/42">
            Solana-native programs with deterministic oracle rails. Custody
            stays with PDAs, execution with auditable bytecode.
          </p>
        </motion.div>
        <div className="mt-14 grid min-h-0 gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.94fr)] lg:items-stretch lg:gap-10">
          <motion.div
            {...fade(0.05)}
            className="flex h-full min-h-0 min-w-0 flex-col gap-5 md:gap-6"
          >
            {infraItems.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="flex shrink-0 flex-col overflow-hidden rounded-[12px] border border-white/[0.07] bg-[#070708] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_12px_40px_-28px_rgba(0,0,0,0.72)] transition-[border-color,box-shadow] duration-300 hover:border-white/[0.1] hover:shadow-[0_20px_56px_-34px_rgba(0,0,0,0.75)] md:rounded-[13px]"
                >
                  <MacTitleBar compact title={b.title} />
                  <div className="bg-[#08080c]">
                    <div className="group flex flex-col items-center justify-center px-4 py-3.5 text-center md:px-5 md:py-4">
                      <Icon
                        size={16}
                        strokeWidth={1.5}
                        className="mb-2 shrink-0 text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300"
                        aria-hidden
                      />
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/35 md:text-[12px]">
                        Protocol guarantee
                      </p>
                      <p className="mt-3 max-w-[28ch] text-pretty text-[1.05rem] font-medium leading-snug tracking-[-0.02em] text-white/90 md:mt-3.5 md:text-[1.15rem] md:leading-snug lg:text-[1.2rem]">
                        {b.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
          <motion.div
            {...fade(0.1)}
            className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden max-lg:min-h-[18rem]"
          >
            <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-[14px] border border-white/[0.07] bg-[#070708] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_16px_48px_-32px_rgba(0,0,0,0.75)] md:rounded-[16px]">
              <MacTitleBar
                uppercase={false}
                titleClassName="text-[8px] tracking-[0.14em] text-white/35 md:text-[9px] md:tracking-[0.16em]"
                title="settlement_surface.rs"
              />
              <pre className="min-h-0 flex-1 overflow-x-auto overflow-y-auto overscroll-contain bg-[#08080c] p-5 font-mono text-[11px] leading-[1.75] text-white/55 md:p-6 md:text-[12px]">
                <code className="block whitespace-pre">{codeSnippet}</code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </ScrollDepthSection>
  );
}

/* ── CTA ───────────────────────────────────────────── */

function CtaFooter() {
  const footerCols = [
    {
      heading: "Product",
      links: [
        { href: "#solution", label: "Solution" },
        { href: "#demo", label: "Demo" },
        { href: "#features", label: "Capabilities" },
        { href: "#launch", label: "Launch" },
      ],
    },
    {
      heading: "Protocol",
      links: [
        { href: "#protocol", label: "Problem" },
        { href: "#metrics", label: "Metrics" },
        { href: "#infrastructure", label: "Architecture" },
        { href: "#flow", label: "Flow" },
      ],
    },
    {
      heading: "Labs",
      links: [
        { href: "#top", label: "Overview" },
        { href: "#", label: "Documentation" },
        { href: "#", label: "Status" },
        { href: "#", label: "Contact" },
      ],
    },
  ];

  const year = new Date().getFullYear();

  return (
    <footer id="launch" className="relative overflow-hidden bg-black">
      {/* Ambient depth — restrained, no neon circus */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_50%_at_50%_-10%,rgba(56,189,248,0.07),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_85%_75%,rgba(167,139,250,0.05),transparent_50%)]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(248,250,252,0.45) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
        aria-hidden
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/[0.14] to-transparent" />

      <section className="relative z-[1] px-6 py-24 md:py-32">
        <div className="absolute inset-0 grid-bg opacity-50" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-[#030304]" />

        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
          <motion.h2
            {...fade()}
            className="text-[clamp(2rem,5vw,3.35rem)] font-bold leading-[1.05] tracking-[-0.045em]"
          >
            Start building markets.{" "}
            <span className="text-gradient">Not betting on them.</span>
          </motion.h2>
          <motion.p
            {...fade(0.08)}
            className="mt-6 max-w-md text-[14px] leading-relaxed text-zinc-500"
          >
            Wire into creator-funded liquidity. Deploy where conviction already
            lives. Settle with infrastructure you can replay.
          </motion.p>
          <motion.div
            {...fade(0.14)}
            className="mt-10 flex flex-wrap justify-center gap-3 md:gap-4"
          >
            <a
              href="#"
              className="rounded-xl bg-white px-9 py-3.5 text-[14px] font-bold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_18px_48px_-14px_rgba(255,255,255,0.22)] transition-transform hover:brightness-[1.03] active:scale-[0.98]"
            >
              Explore Markets
            </a>
            <a
              href="#"
              className="rounded-xl border border-white/[0.12] bg-white/[0.03] px-9 py-3.5 text-[14px] font-semibold text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur transition hover:border-white/20 hover:bg-white/[0.06]"
            >
              Read Docs
            </a>
          </motion.div>
        </div>
      </section>

      <div className="relative z-[1] border-t border-white/[0.06] bg-[#030304]/95 backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />

        <div className="relative mx-auto max-w-6xl px-6 py-14 md:py-16">
          <div className="rounded-[20px] border border-white/[0.055] bg-[rgba(255,255,255,0.015)] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.04),0_40px_100px_-60px_rgba(0,0,0,0.85)] md:p-10 md:rounded-[22px]">
            <div className="grid gap-12 md:grid-cols-12 md:gap-10 lg:gap-14">
              <div className="md:col-span-4 lg:col-span-4">
                <Link
                  href="#top"
                  aria-label="Bitredict home"
                  className="group relative inline-block outline-none ring-offset-2 ring-offset-[#030304] focus-visible:ring-2 focus-visible:ring-sky-400/50"
                >
                  <div
                    className="pointer-events-none absolute -inset-4 rounded-[22px] bg-gradient-to-br from-sky-400/20 via-transparent to-violet-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden
                  />
                  <Image
                    src="/logo.png"
                    alt="Bitredict"
                    width={260}
                    height={72}
                    className="bitredict-logo-shift bitredict-logo-footer relative z-10 opacity-90 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </Link>
                <p className="mt-8 max-w-xs text-[13px] leading-[1.65] text-zinc-500">
                  Creator-funded markets, AMM liquidity, and PDA-bound
                  settlement—engineered for Solana-grade finality.
                </p>
              </div>

              <div className="grid min-w-0 gap-10 sm:grid-cols-3 md:col-span-8 lg:col-span-8">
                {footerCols.map((col) => (
                  <div key={col.heading} className="min-w-0">
                    <p className="flex items-center gap-2 font-mono text-[9px] font-semibold uppercase tracking-[0.26em] text-zinc-400">
                      <span
                        className="h-px w-6 bg-gradient-to-r from-sky-400/50 to-transparent"
                        aria-hidden
                      />
                      {col.heading}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {col.links.map((lnk) => (
                        <li key={lnk.href + lnk.label}>
                          <a
                            href={lnk.href}
                            className="group/link inline-flex items-center gap-2 text-[13px] text-zinc-500 transition-colors duration-200 hover:text-white"
                          >
                            <span className="h-px w-0 bg-white/40 transition-all duration-300 group-hover/link:w-3" />
                            {lnk.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-8 border-t border-white/[0.055] pt-10 md:flex-row md:items-center md:justify-between md:gap-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600">
                © {year} Bitredict Labs
              </p>
              <div className="flex flex-wrap items-center gap-4 md:justify-end">
                <a
                  href="#top"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600 transition hover:text-zinc-400"
                >
                  Back to top
                </a>
                <span
                  className="hidden h-3 w-px bg-white/[0.08] md:inline-block"
                  aria-hidden
                />
                <a
                  href="https://solana.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full border border-white/[0.09] bg-[#070708] px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition hover:border-white/[0.14] hover:bg-[#0a0a0c]"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
                    Built on
                  </span>
                  <Image
                    src="/solana-.png"
                    alt="Solana"
                    width={88}
                    height={26}
                    className="h-[19px] w-auto object-contain opacity-95"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── MAIN ──────────────────────────────────────────── */

export function LandingPage() {
  return (
    <div id="landing-root" className="relative bg-black">
      <MouseSpotlight />
      <Navbar />
      <HeroSection />
      <ManifestoSection />
      <ProblemSection />
      <SolutionSection />
      <TerminalSection />
      <FlowSection />
      <FeaturesSection />
      <MetricsSection />
      <InfraSection />
      <CtaFooter />
    </div>
  );
}

/* ── DATA ──────────────────────────────────────────── */

const heroSpecPanels: {
  icon: LucideIcon;
  value: string;
  label: string;
  sub?: string;
}[] = [
  {
    icon: Zap,
    value: "< 400ms",
    label: "Settlement",
    sub: "Sub-second confirmations on Solana.",
  },
  {
    icon: Shield,
    value: "Non-custodial",
    label: "Custody",
    sub: "Positions stay in wallets you control.",
  },
  {
    icon: BadgeCheck,
    value: "PDA-verified",
    label: "Oracle",
    sub: "Authority locked to deterministic PDAs.",
  },
];

const marqueeItems = [
  "CREATOR-FUNDED MARKETS",
  "ONCHAIN OUTCOME TRADING",
  "AMM-POWERED LIQUIDITY",
  "PROGRAMMABLE EVENT POOLS",
  "DYNAMIC POOL SCALING",
  "EVENT LIQUIDITY LAYER",
  "PEER-TO-POOL MARKETS",
  "RISK-BACKED ODDS",
  "DECENTRALIZED SETTLEMENT",
  "LIQUIDITY-FIRST DESIGN",
  "CAPITALIZED PREDICTION MARKETS",
];

const problemOutcomes: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Shallow liquidity",
    body: "Depth evaporates when incentives are artificial—signal never compounds.",
    icon: BarChart3,
  },
  {
    title: "Manipulated pricing",
    body: "Subsidized books distort real conviction; users can’t trust the tape.",
    icon: Radar,
  },
  {
    title: "Dead markets after launch",
    body: "Launch hype without locked capital means fast decay and ghost pools.",
    icon: TrendingUp,
  },
  {
    title: "No creator alignment",
    body: "Issuers exit early; traders hold the bag when the subsidy ends.",
    icon: Users,
  },
  {
    title: "No scalable formation",
    body: "Coordination fails across ecosystems without native, risk-backed liquidity.",
    icon: Globe,
  },
];

const solutionMechanism = [
  "Creators define market structure and odds",
  "Creators stake capital to open liquidity",
  "LPs expand market depth",
  "Users trade outcomes in AMM-style pools",
  "Settlement is fully onchain",
];

const solutionOutcomes = [
  "Self-funded",
  "Continuously liquid",
  "Creator-aligned",
  "Composable",
  "Scalable without subsidies",
];

const terminalLines: { text: string; color: string }[] = [
  { text: "$ bitredict create-market \\", color: "text-white" },
  {
    text: '    --event "ETH > $5000 by EOY" \\',
    color: "text-white",
  },
  {
    text: "    --stake 5.0 SOL --oracle guided",
    color: "text-white",
  },
  { text: "", color: "" },
  {
    text: "⟐ Initializing market pool...",
    color: "text-white/45",
  },
  {
    text: "⟐ Creator stake locked: 5.00 SOL",
    color: "text-white/45",
  },
  {
    text: "⟐ Oracle authority → PDA(Gx7f...k9mR)",
    color: "text-white/45",
  },
  {
    text: "⟐ AMM curve deployed: constant-product",
    color: "text-white/45",
  },
  { text: "⟐ Pool status: LIVE", color: "text-neon" },
  { text: "", color: "" },
  {
    text: "✓ Market 0x7f3a...8c2d is now tradeable",
    color: "text-cyan",
  },
  {
    text: "  Explorer → solscan.io/tx/4kR9...df2e",
    color: "text-white/25",
  },
];

const flowSteps = [
  {
    title: "Create",
    body: "Define the event, stake parameters, and oracle configuration.",
  },
  {
    title: "Fund",
    body: "Creator locks SOL as the initial liquidity seed. AMM takes over.",
  },
  {
    title: "Trade",
    body: "Users buy positions. Dynamic odds reflect real-time conviction.",
  },
  {
    title: "Settle",
    body: "Oracle verifies outcome. PDA triggers deterministic payouts.",
  },
];

const features: {
  title: string;
  body: string;
  icon: LucideIcon;
}[] = [
  {
    icon: Shield,
    title: "PDA-Locked Authority",
    body: "No hot key can settle any pool. Authority lives exclusively in Program Derived Addresses.",
  },
  {
    icon: Users,
    title: "Creator Economics",
    body: "Market creators earn from pool activity. Aligned incentives, not zero-sum extraction.",
  },
  {
    icon: Globe,
    title: "Dual Oracle System",
    body: "Guided oracles for speed. Optimistic oracles for dispute resolution. Both settle via PDA.",
  },
  {
    icon: TrendingUp,
    title: "AMM Liquidity Curves",
    body: "Dynamic pricing reflects real participation. No hidden order books or subsidized depth.",
  },
  {
    icon: Zap,
    title: "Sub-second Settlement",
    body: "Solana-native execution with settlement finality measured in milliseconds, not minutes. Every trade confirms before you blink.",
  },
  {
    icon: Lock,
    title: "Fully Non-Custodial",
    body: "Your keys, your positions. Settlement routes through verifiable smart contract logic—never a backend, never a hot wallet.",
  },
];

const metrics: {
  label: string;
  target: number;
  prefix: string;
  suffix: string;
  display: string;
  hint: string;
}[] = [
  {
    label: "Settlement",
    target: 400,
    prefix: "< ",
    suffix: "ms",
    display: "",
    hint: "Average onchain finality",
  },
  {
    label: "Oracle Paths",
    target: 2,
    prefix: "",
    suffix: "",
    display: "",
    hint: "Guided + Optimistic",
  },
  {
    label: "Hot Key Risk",
    target: 0,
    prefix: "",
    suffix: "",
    display: "0",
    hint: "PDA-only settlement",
  },
  {
    label: "Onchain",
    target: 100,
    prefix: "",
    suffix: "%",
    display: "",
    hint: "Full execution transparency",
  },
];

const infraItems: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Solana-grade Performance",
    body: "Sub-second settlements for real-time sports and culture cycles without sacrificing deterministic guarantees.",
    icon: Zap,
  },
  {
    title: "Hybrid Oracle Topology",
    body: "Guided and optimistic rails cooperate so bots and communities can escalate disputes with clear finality paths.",
    icon: Shield,
  },
  {
    title: "Composable Program Stack",
    body: "Program Derived Accounts lock authority—apps route liquidity without inheriting brittle custody models.",
    icon: Lock,
  },
];

const codeSnippet = `/// Pool settlement routes through deterministic PDAs.
/// No human key can invoke settlement directly.

pub fn settle_pool(ctx: Context<SettlePool>) -> Result<()> {
    let oracle = &ctx.accounts.oracle_authority;

    require!(
        oracle.key() == ctx.accounts.config.guided_oracle
        || oracle.key() == ctx.accounts.config.optimistic_oracle,
        ErrorCode::UnauthorizedOracle
    );

    let pool = &mut ctx.accounts.pool;
    pool.status = PoolStatus::Settled;

    emit!(PoolSettled {
        pool: pool.key(),
        oracle: oracle.key(),
        outcome: pool.winning_outcome,
    });

    Ok(())
}`;
