import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download, Info, MapPin, Play } from "lucide-react";
import { ORIGINALS, PORTFOLIO_OWNER, type AudienceProfile } from "../data/portfolio";
import { FpsPulse, LufsMeter, RollingNumber } from "./CinemaVisuals";
import { PortraitStage } from "./PortraitStage";

interface HeroBillboardProps {
  activeProfile: AudienceProfile;
  onReplayIntro: () => void;
  onOpenResume: () => void;
  onJumpToScreenplay: () => void;
}

export function HeroBillboard({
  activeProfile,
  onReplayIntro,
  onOpenResume,
  onJumpToScreenplay,
}: HeroBillboardProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Multi-layer smooth cinema parallax
  const portraitParallax = useTransform(scrollYProgress, [0, 1], [0, 68]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const chip1Y = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const chip2Y = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const chip3Y = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-14"
    >
      {/* Ambient cinematic key glow */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 62% 60% at 72% 46%, rgba(229,9,20,0.2) 0%, rgba(120,16,22,0.06) 44%, transparent 72%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left: Series Metadata, Title & Primary CTAs */}
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* A SERIES + Active Profile Badge */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2">
              <span className="font-display text-2xl leading-none text-[#E50914]">
                {PORTFOLIO_OWNER.brandInitial}
              </span>
              <span className="font-mono text-[11px] font-semibold tracking-[0.38em] text-zinc-300 uppercase">
                SERIES
              </span>
            </div>
            <span className="h-3.5 w-px bg-white/15" />
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] text-zinc-300 uppercase">
              {activeProfile.name} Cut
            </span>
          </div>

          {/* Massive Luminous Display Title */}
          <h1 className="title-luminous mt-3 font-display text-[clamp(4.4rem,10.5vw,7.8rem)] leading-[0.86] tracking-[0.04em]">
            {PORTFOLIO_OWNER.firstName}
          </h1>
          <p className="mt-1 font-mono text-xs font-bold tracking-[0.44em] text-[#E50914] sm:text-sm">
            {PORTFOLIO_OWNER.seriesSubtitle}
          </p>

          {/* Compact Streaming Metadata Strip */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs text-zinc-300">
            <span className="rounded border border-[#E50914]/50 bg-[#E50914]/15 px-2 py-0.5 font-mono text-[10px] font-bold text-[#ff5660]">
              {PORTFOLIO_OWNER.eraBadge}
            </span>
            <span className="font-mono text-[11px] text-zinc-300">{PORTFOLIO_OWNER.yearsLabel}</span>
            <span className="text-zinc-600">•</span>
            <span className="font-mono text-[11px]">{ORIGINALS.length} Originals</span>
            <span className="text-zinc-600">•</span>
            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-300">
              <MapPin className="h-3 w-3 text-[#E50914]" />
              {PORTFOLIO_OWNER.location}
            </span>
          </div>

          {/* Role Strip */}
          <p className="mt-3.5 font-mono text-[10px] tracking-[0.22em] text-zinc-400 uppercase sm:text-[11px]">
            {PORTFOLIO_OWNER.roleLine}
          </p>

          {/* Tight Editorial Synopsis */}
          <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
            {PORTFOLIO_OWNER.synopsis}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onReplayIntro}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-white px-6 py-3 text-xs font-bold tracking-[0.08em] text-black uppercase transition hover:bg-zinc-200 active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-black text-black transition-transform group-hover:translate-x-0.5" />
              <span>Play Intro</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg border border-white/18 bg-white/[0.06] px-5 py-3 text-xs font-semibold tracking-[0.06em] text-white uppercase backdrop-blur-md transition hover:border-white/40 hover:bg-white/[0.11]"
            >
              <Download className="h-3.5 w-3.5 text-zinc-200" />
              <span>View Resume</span>
            </button>

            <button
              type="button"
              onClick={onJumpToScreenplay}
              aria-label="Jump to The Screenplay"
              title="Jump to The Screenplay"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-white/[0.04] text-zinc-200 transition hover:border-white/45 hover:bg-white/10 hover:text-white"
            >
              <Info className="h-4 w-4" />
            </button>
          </div>
        </motion.div>

        {/* Right: Portrait Stage + Parallax Uncommon Telemetry Chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-[430px]">
            <motion.div style={{ y: portraitParallax, scale: portraitScale }}>
              <PortraitStage variant="hero" />
            </motion.div>

            {/* Chip 1 — Left: Live Audio LUFS Broadcast VU Meter */}
            <motion.div
              style={{ y: chip1Y }}
              className="absolute bottom-14 left-0 z-30 rounded-xl border border-white/14 bg-[#101018]/86 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.8)] backdrop-blur-md sm:-left-6"
            >
              <div className="flex items-center gap-3">
                <LufsMeter />
                <div>
                  <div className="font-mono text-xs font-bold text-white">-14 LUFS</div>
                  <div className="font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                    SoupUp Studio DSP
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Chip 2 — Top Right: Odometer Rolling Asset Count */}
            <motion.div
              style={{ y: chip2Y }}
              className="absolute top-12 right-0 z-30 rounded-xl border border-white/14 bg-[#101018]/86 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.8)] backdrop-blur-md sm:-right-3"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                <span className="font-mono text-xs font-bold text-white">
                  <RollingNumber value={506} suffix="+" /> SFX
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                Zero-Auth MCP Live
              </p>
            </motion.div>

            {/* Chip 3 — Bottom Right: Live 60 FPS Frame-Pacing Sparkline */}
            <motion.div
              style={{ y: chip3Y }}
              className="absolute right-2 bottom-4 z-30 rounded-xl border border-white/14 bg-[#101018]/86 px-3.5 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.8)] backdrop-blur-md sm:right-0"
            >
              <div className="flex items-center gap-2.5">
                <div>
                  <div className="font-mono text-xs font-bold text-white">
                    <RollingNumber value={60} /> FPS
                  </div>
                  <div className="font-mono text-[9px] tracking-[0.16em] text-zinc-400 uppercase">
                    WebGL · R3F
                  </div>
                </div>
                <FpsPulse />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
