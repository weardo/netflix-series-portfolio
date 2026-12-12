import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { JOURNEY_SEASONS, type JourneyEpisode } from "../data/portfolio";
import { playSoftTick } from "../utils/cinemaSound";
import { SpotlightCard } from "./CinemaVisuals";

interface JourneySectionProps {
  muted: boolean;
}

const EPISODE_GRADIENTS: Record<JourneyEpisode["accent"], string> = {
  crimson: "from-[#E50914]/42 via-[#380810]/58 to-[#101018]",
  amber: "from-amber-500/38 via-amber-950/55 to-[#101018]",
  cyan: "from-sky-500/38 via-slate-900/65 to-[#101018]",
  violet: "from-violet-500/38 via-indigo-950/65 to-[#101018]",
  emerald: "from-emerald-500/38 via-emerald-950/60 to-[#101018]",
};

export function JourneySection({ muted }: JourneySectionProps) {
  const [activeSeasonId, setActiveSeasonId] = useState("s04");
  const activeSeason =
    JOURNEY_SEASONS.find((s) => s.id === activeSeasonId) ?? JOURNEY_SEASONS[0];

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [-16, 20]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative scroll-mt-20 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-[#E50914]" />
              <span className="font-mono text-[11px] font-bold tracking-[0.32em] text-[#E50914] uppercase">
                SEASONS &amp; EPISODES
              </span>
            </div>
            <h2 className="title-luminous mt-2 font-display text-5xl leading-none tracking-[0.04em] sm:text-6xl">
              MY JOURNEY
            </h2>
          </div>

          <p className="font-mono text-[11px] tracking-[0.14em] text-zinc-500 uppercase">
            5 Seasons · 15 Episodes · Select a season
          </p>
        </div>

        {/* Horizontal Season Pill Switcher */}
        <div className="no-scrollbar mb-7 flex gap-2.5 overflow-x-auto pb-2">
          {JOURNEY_SEASONS.map((season) => {
            const isActive = season.id === activeSeason.id;
            return (
              <button
                key={season.id}
                type="button"
                onClick={() => {
                  playSoftTick(muted);
                  setActiveSeasonId(season.id);
                }}
                className={`relative shrink-0 rounded-full border px-5 py-2.5 text-left transition ${
                  isActive
                    ? "border-white text-black"
                    : "border-white/12 bg-white/[0.03] text-zinc-300 hover:border-white/30 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSeasonPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em] uppercase">
                    {season.seasonCode}
                  </span>
                  <span
                    className={`hidden text-[11px] sm:inline ${
                      isActive ? "text-zinc-700" : "text-zinc-500"
                    }`}
                  >
                    · {season.shortLabel}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Season Synopsis + Episode Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSeason.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.26 }}
          >
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-3xl tracking-[0.04em] text-white sm:text-4xl">
                  {activeSeason.title}
                </h3>
                <p className="mt-1 max-w-2xl text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {activeSeason.synopsis}
                </p>
              </div>
              <span className="shrink-0 font-mono text-[10px] font-semibold tracking-[0.2em] text-[#ff5660] uppercase">
                {activeSeason.period}
              </span>
            </div>

            {/* 3 Episode Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {activeSeason.episodes.map((ep, idx) => (
                <motion.div
                  key={ep.code}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                >
                  <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#101018] transition duration-300 hover:-translate-y-1 hover:border-white/28 hover:shadow-[0_20px_48px_rgba(0,0,0,0.75)]">
                    {/* Top Color Wash with Parallax Watermark E01/E02/E03 */}
                    <div
                      className={`relative h-32 w-full overflow-hidden bg-gradient-to-br ${EPISODE_GRADIENTS[ep.accent]} p-5`}
                    >
                      <motion.span
                        style={{ y: watermarkY }}
                        className="pointer-events-none absolute -right-1 -bottom-5 font-display text-[6.4rem] leading-none text-white/[0.12] transition-transform duration-300 group-hover:scale-105"
                      >
                        {ep.num}
                      </motion.span>

                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-white/85 uppercase">
                          {ep.code}
                        </span>
                        <span className="rounded bg-black/45 px-2 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-sm">
                          {ep.year}
                        </span>
                      </div>

                      <h4 className="relative z-10 mt-6 font-display text-3xl leading-none tracking-[0.04em] text-white drop-shadow">
                        {ep.title}
                      </h4>
                    </div>

                    {/* Episode Details — Clean & Concise */}
                    <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
                      <p className="line-clamp-3 text-xs leading-relaxed text-zinc-400">
                        {ep.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-3.5">
                        {ep.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
