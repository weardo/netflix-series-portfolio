import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { AUDIENCE_PROFILES, PORTFOLIO_OWNER, type ProfileId } from "../data/portfolio";
import { playSoftTick } from "../utils/cinemaSound";
import { PortraitStage } from "./PortraitStage";

interface ProfileSelectorProps {
  muted: boolean;
  onSelectProfile: (profileId: ProfileId) => void;
  onReplayIntro: () => void;
}

export function ProfileSelector({
  muted,
  onSelectProfile,
  onReplayIntro,
}: ProfileSelectorProps) {
  return (
    <motion.section
      key="profile-selector"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#07070A] px-5 py-16"
    >
      {/* Subtle crimson radial background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 50% at 50% 25%, rgba(229,9,20,0.14) 0%, transparent 65%)",
        }}
      />

      {/* Top brand bar */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 py-6 sm:px-10">
        <div className="flex items-center gap-2">
          <span className="font-display text-3xl leading-none text-[#E50914]">
            {PORTFOLIO_OWNER.brandInitial}
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[0.34em] text-zinc-300 uppercase">
            SERIES
          </span>
        </div>

        <button
          type="button"
          onClick={onReplayIntro}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-2 text-[11px] font-medium tracking-[0.16em] text-zinc-400 uppercase transition hover:border-white/35 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Replay Intro</span>
        </button>
      </div>

      {/* Main Picker */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold tracking-tight text-white sm:text-5xl"
        >
          Who&apos;s watching?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base"
        >
          Every profile watches the same true story of{" "}
          <span className="font-medium text-zinc-200">{PORTFOLIO_OWNER.fullName}</span> —
          it only changes what plays first.
        </motion.p>

        {/* 4 Netflix Profile Tiles */}
        <div className="mt-10 grid w-full max-w-3xl grid-cols-2 gap-5 sm:mt-12 sm:grid-cols-4 sm:gap-7">
          {AUDIENCE_PROFILES.map((profile, idx) => (
            <motion.button
              key={profile.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 + idx * 0.07 }}
              onClick={() => {
                playSoftTick(muted);
                onSelectProfile(profile.id);
              }}
              className="group flex flex-col items-center text-center focus:outline-none"
            >
              <div
                className="relative aspect-square w-full overflow-hidden rounded-xl border-2 border-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.65)] transition duration-250 group-hover:-translate-y-1.5 group-hover:border-white group-hover:shadow-[0_20px_48px_rgba(229,9,20,0.28)] group-focus-visible:border-white"
                style={{
                  background: `linear-gradient(145deg, ${profile.accentFrom} 0%, ${profile.accentTo} 100%)`,
                }}
              >
                {profile.usePortrait ? (
                  <PortraitStage variant="avatar" />
                ) : (
                  <div className="relative flex h-full w-full items-center justify-center">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.26),transparent_62%)]" />
                    <span className="font-display text-5xl tracking-wider text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-transform duration-250 group-hover:scale-110 sm:text-6xl">
                      {profile.glyph}
                    </span>
                  </div>
                )}

                {profile.badge && (
                  <span className="absolute top-2.5 right-2.5 rounded bg-[#E50914] px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.16em] text-white shadow">
                    {profile.badge}
                  </span>
                )}
              </div>

              <span className="mt-3.5 text-sm font-semibold text-zinc-200 transition group-hover:text-white sm:text-base">
                {profile.name}
              </span>
              <span className="mt-1 line-clamp-2 text-[11px] leading-snug text-zinc-500 transition group-hover:text-zinc-300">
                {profile.tagline}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Bottom cinema pulse indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-12 flex items-center gap-2.5 text-[11px] font-mono tracking-[0.22em] text-zinc-500 uppercase"
        >
          <span className="h-2 w-2 rounded-full bg-[#E50914] shadow-[0_0_10px_#E50914]" />
          <span>Switch profiles anytime from the top bar</span>
        </motion.div>
      </div>
    </motion.section>
  );
}
