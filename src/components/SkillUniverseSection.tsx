import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_GENRES } from "../data/portfolio";
import { playSoftTick } from "../utils/cinemaSound";
import { SpotlightCard } from "./CinemaVisuals";

interface SkillUniverseSectionProps {
  muted: boolean;
}

/**
 * Uncommon 5-bar studio signal-strength meter for skill depth
 */
function DepthSignal({ primary }: { primary?: boolean }) {
  const filled = primary ? 5 : 4;
  return (
    <div className="flex items-end gap-[2.5px]" aria-label={primary ? "Primary mastery" : "Production mastery"}>
      {[1, 2, 3, 4, 5].map((bar) => (
        <span
          key={bar}
          className={`w-[3px] rounded-full transition-colors ${
            bar <= filled ? "bg-[#E50914]" : "bg-white/15"
          }`}
          style={{ height: `${5 + bar * 2.2}px` }}
        />
      ))}
    </div>
  );
}

export function SkillUniverseSection({ muted }: SkillUniverseSectionProps) {
  const [activeGenreId, setActiveGenreId] = useState(SKILL_GENRES[0].id);
  const [selectedSkillCode, setSelectedSkillCode] = useState<string>(
    SKILL_GENRES[0].skills[0].code
  );

  const activeGenre =
    SKILL_GENRES.find((g) => g.id === activeGenreId) ?? SKILL_GENRES[0];

  const activeSkill =
    activeGenre.skills.find((s) => s.code === selectedSkillCode) ??
    activeGenre.skills[0];

  const handleGenreChange = (genreId: string) => {
    playSoftTick(muted);
    setActiveGenreId(genreId);
    const nextGenre = SKILL_GENRES.find((g) => g.id === genreId);
    if (nextGenre?.skills[0]) {
      setSelectedSkillCode(nextGenre.skills[0].code);
    }
  };

  return (
    <section id="skills" className="relative scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header Row */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex flex-col gap-[3px]">
                <span className="h-[2px] w-5 bg-[#E50914]" />
                <span className="h-[2px] w-5 bg-[#E50914]" />
              </span>
              <span className="font-mono text-[11px] font-bold tracking-[0.32em] text-[#E50914] uppercase">
                GENRES
              </span>
            </div>
            <h2 className="title-luminous mt-2 font-display text-5xl leading-none tracking-[0.04em] sm:text-6xl">
              MY SKILL UNIVERSE
            </h2>
          </div>

          <p className="max-w-[260px] text-xs leading-relaxed text-zinc-400 sm:text-right">
            Hover or tap any module to inspect where it ships live.
          </p>
        </div>

        {/* Left Genre Rail + Right Sleek Interactive Skill Tiles (matches frame_5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Vertical Genre Selector */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {SKILL_GENRES.map((genre) => {
              const isActive = genre.id === activeGenre.id;
              return (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => handleGenreChange(genre.id)}
                  className={`relative flex shrink-0 flex-col rounded-xl border px-4 py-3 text-left transition duration-200 lg:w-full ${
                    isActive
                      ? "border-white/18 bg-white/[0.06] text-white shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
                      : "border-transparent bg-transparent text-zinc-500 hover:border-white/10 hover:bg-white/[0.025] hover:text-zinc-200"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeGenreRail"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[#E50914] shadow-[0_0_12px_#E50914]"
                    />
                  )}
                  <span className="font-display text-2xl leading-none tracking-[0.05em]">
                    {genre.label}
                  </span>
                  <span className="mt-1 font-mono text-[10px] text-zinc-500">
                    {genre.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Skill Tiles + Live Proof Bar */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-white/10 bg-[#0D0D14]/95 p-5 sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-zinc-300">
                  {activeGenre.summary}
                </p>
                <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                  0{activeGenre.skills.length} MODULES
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGenre.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-3"
                >
                  {activeGenre.skills.map((skill) => {
                    const isFocused = selectedSkillCode === skill.code;
                    return (
                      <div
                        key={skill.code}
                        role="button"
                        tabIndex={0}
                        onMouseEnter={() => setSelectedSkillCode(skill.code)}
                        onClick={() => {
                          playSoftTick(muted);
                          setSelectedSkillCode(skill.code);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedSkillCode(skill.code);
                          }
                        }}
                        className="focus:outline-none"
                      >
                        <SpotlightCard
                          className={`group flex h-full min-h-[126px] cursor-pointer flex-col justify-between rounded-xl border p-4 transition duration-250 ${
                            isFocused
                              ? "border-[#E50914]/70 bg-gradient-to-br from-[#230E13] via-[#15111B] to-[#111119] shadow-[0_0_28px_rgba(229,9,20,0.2)]"
                              : "border-white/10 bg-[#13131C]/85 hover:border-white/25"
                          }`}
                          spotlightColor="rgba(229,9,20,0.2)"
                        >
                          <div className="relative z-10 flex items-start justify-between gap-2">
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-lg font-mono text-[11px] font-bold tracking-wider transition ${
                                isFocused
                                  ? "bg-[#E50914] text-white shadow-[0_0_16px_rgba(229,9,20,0.55)]"
                                  : "border border-[#E50914]/35 bg-[#E50914]/12 text-[#ff5660]"
                              }`}
                            >
                              {skill.code}
                            </span>

                            <DepthSignal primary={skill.primary} />
                          </div>

                          <div className="relative z-10 mt-4">
                            <div className="flex items-center gap-1.5">
                              <h3 className="text-sm font-bold text-white leading-tight">
                                {skill.name}
                              </h3>
                            </div>
                            <div className="mt-1.5 flex items-center gap-2">
                              {skill.primary && (
                                <span className="rounded bg-[#E50914] px-1.5 py-0.5 font-mono text-[8px] font-bold tracking-[0.16em] text-white uppercase">
                                  Primary
                                </span>
                              )}
                              <span className="font-mono text-[9px] text-zinc-500 uppercase">
                                {skill.level}
                              </span>
                            </div>
                          </div>
                        </SpotlightCard>
                      </div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {/* Dedicated Crisp Live-Proof Inspection Bar (keeps skill cards uncluttered!) */}
              <AnimatePresence mode="wait">
                {activeSkill && (
                  <motion.div
                    key={activeSkill.code}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-4 flex flex-col justify-between gap-2 rounded-xl border border-[#E50914]/25 bg-black/45 px-4 py-3 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]" />
                      <p className="text-xs text-zinc-200">
                        <span className="font-semibold text-white">{activeSkill.name}:</span>{" "}
                        {activeSkill.proof}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] tracking-[0.18em] text-[#ff5862] uppercase">
                      LIVE IN PROD
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
