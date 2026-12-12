import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Play, Volume2, VolumeX } from "lucide-react";
import { PORTFOLIO_OWNER } from "../data/portfolio";
import { playCinemaIntroChord } from "../utils/cinemaSound";
import { AmbientEmbers, CinemaTimecode } from "./CinemaVisuals";
import { PortraitStage } from "./PortraitStage";

interface IntroSplashProps {
  muted: boolean;
  onToggleMute: () => void;
  onPlay: () => void;
  onSkip: () => void;
}

export function IntroSplash({
  muted,
  onToggleMute,
  onPlay,
  onSkip,
}: IntroSplashProps) {
  const letters = PORTFOLIO_OWNER.firstName.split("");

  // Subtle pointer-driven cinema parallax depth
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 65, damping: 20 });
  const smoothY = useSpring(my, { stiffness: 65, damping: 20 });

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const titleX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const titleY = useTransform(smoothY, [-0.5, 0.5], [6, -6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { innerWidth, innerHeight } = window;
    mx.set(e.clientX / innerWidth - 0.5);
    my.set(e.clientY / innerHeight - 0.5);
  };

  const handlePlay = () => {
    playCinemaIntroChord(muted);
    onPlay();
  };

  return (
    <motion.section
      key="intro-splash"
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(6px)" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#050508] px-5 py-10"
    >
      {/* Opening crimson cinema flare beam */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: [0, 1.15, 1], opacity: [0, 0.9, 0.35] }}
        transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-[28%] h-[1px] w-[72vw] max-w-2xl bg-gradient-to-r from-transparent via-[#E50914] to-transparent blur-[1px]"
      />

      {/* Ambient volumetric spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 66% 52% at 50% 42%, rgba(229,9,20,0.23) 0%, rgba(92,8,14,0.08) 46%, rgba(5,5,8,1) 78%)",
        }}
      />
      <div className="cinema-grain pointer-events-none absolute inset-0 opacity-50" />
      <div className="cinema-scanlines pointer-events-none absolute inset-0 opacity-60" />
      <AmbientEmbers />

      {/* Top Cinema Utility Bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[10px] font-semibold tracking-[0.2em] text-zinc-300 uppercase backdrop-blur-md transition hover:border-white/35 hover:text-white"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#E50914]" />
            )}
            <span className="hidden sm:inline">{muted ? "Muted" : "Audio"}</span>
          </button>

          <CinemaTimecode className="hidden text-[10px] tracking-[0.2em] text-zinc-500 sm:inline-flex" />
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="rounded-full border border-white/18 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold tracking-[0.24em] text-zinc-300 uppercase backdrop-blur-md transition hover:border-white/45 hover:bg-white/10 hover:text-white"
        >
          Skip Intro
        </button>
      </div>

      {/* Main Centered Cinema Poster Composition */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Letter-by-letter masked cinema title reveal */}
        <motion.div style={{ x: titleX, y: titleY }} className="relative z-20">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mb-1.5 font-mono text-[10px] font-medium tracking-[0.42em] text-zinc-400 uppercase"
          >
            AN ORIGINAL PRODUCTION
          </motion.p>

          <h1
            className="flex justify-center overflow-hidden font-display text-[clamp(4.8rem,15vw,9.8rem)] leading-[0.84] tracking-[0.06em]"
            aria-label={PORTFOLIO_OWNER.firstName}
          >
            {letters.map((ch, idx) => (
              <motion.span
                key={`${ch}-${idx}`}
                initial={{ y: "110%", opacity: 0, filter: "blur(6px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                transition={{
                  duration: 0.72,
                  delay: 0.12 + idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="title-luminous inline-block drop-shadow-[0_14px_42px_rgba(0,0,0,0.95)]"
              >
                {ch}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, letterSpacing: "0.9em" }}
            animate={{ opacity: 1, letterSpacing: "0.52em" }}
            transition={{ duration: 0.9, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-1.5 flex items-center justify-center gap-3.5"
          >
            <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#E50914] sm:w-14" />
            <span className="font-mono text-[11px] font-bold text-[#E50914] sm:text-xs">
              {PORTFOLIO_OWNER.seriesSubtitle}
            </span>
            <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#E50914] sm:w-14" />
          </motion.div>
        </motion.div>

        {/* Studio Cinema Portrait rising smoothly with subtle mouse parallax */}
        <motion.div
          style={{ x: portraitX, y: portraitY }}
          initial={{ opacity: 0, y: 28, scale: 1.05 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.0, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-1 sm:mt-2"
        >
          <PortraitStage variant="splash" />
        </motion.div>

        {/* Role Strip + Pulsing PLAY CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.58 }}
          className="relative z-30 -mt-10 flex flex-col items-center gap-4"
        >
          <p className="font-mono text-[10px] tracking-[0.26em] text-zinc-300/90 uppercase sm:text-[11px]">
            {PORTFOLIO_OWNER.roleLine}
          </p>

          <div className="relative">
            {/* Subtle pulsing aura ring */}
            <motion.span
              animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -inset-2 rounded-full border border-[#E50914]/60"
            />
            <button
              type="button"
              onClick={handlePlay}
              className="group relative inline-flex items-center gap-2.5 rounded-full bg-white px-9 py-3.5 text-xs font-bold tracking-[0.22em] text-black uppercase shadow-[0_0_42px_rgba(229,9,20,0.42)] transition duration-200 hover:scale-[1.04] hover:bg-zinc-100 active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5 fill-black text-black transition-transform group-hover:translate-x-0.5" />
              <span>Play</span>
            </button>
          </div>

          <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
            <span>4K HDR</span>
            <span>·</span>
            <span>5 Originals</span>
            <span>·</span>
            <span>5 Seasons</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
