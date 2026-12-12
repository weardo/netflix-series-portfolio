import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { CONTINUE_EPISODES, type SectionId } from "../data/portfolio";

interface ContinueExploringProps {
  watchedProgress: Record<SectionId, number>;
  onJumpToSection: (section: SectionId) => void;
}

export function ContinueExploring({
  watchedProgress,
  onJumpToSection,
}: ContinueExploringProps) {
  return (
    <section id="continue" className="relative py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header Row */}
        <div className="mb-4 flex flex-col justify-between gap-1.5 sm:flex-row sm:items-end">
          <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Continue Exploring
          </h2>
          <p className="font-mono text-[10px] tracking-[0.14em] text-zinc-500">
            Progress tracks what you&apos;ve watched so far
          </p>
        </div>

        {/* Sleek Compact Streaming Episode Row (matches reference frame_3) */}
        <div className="no-scrollbar -mx-5 flex gap-3.5 overflow-x-auto px-5 pb-2 snap-x snap-mandatory sm:mx-0 sm:px-0">
          {CONTINUE_EPISODES.map((ep, idx) => {
            const pct = Math.max(8, Math.min(100, watchedProgress[ep.targetSection] ?? 12));
            return (
              <motion.button
                key={ep.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => onJumpToSection(ep.targetSection)}
                className={`group relative flex h-[142px] w-[250px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br ${ep.gradient} p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-white/35 hover:shadow-[0_18px_38px_rgba(0,0,0,0.75)] sm:w-[264px]`}
              >
                {/* Top specular edge */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                {/* Giant Right-Aligned Background Watermark */}
                <span className="pointer-events-none absolute -top-2 right-2 font-display text-[5.2rem] leading-none text-white/[0.11] transition-transform duration-300 group-hover:scale-110 group-hover:text-white/[0.16]">
                  {ep.watermark}
                </span>

                {/* Top Row: Play circle on right */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-[9px] font-bold tracking-[0.22em] text-[#ff5862] uppercase">
                    {ep.number}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition duration-200 group-hover:scale-110 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <Play className="h-3 w-3 translate-x-[1px] fill-current" />
                  </span>
                </div>

                {/* Bottom Title + 1-line micro-meta */}
                <div className="relative z-10 pb-1">
                  <h3 className="font-display text-2xl leading-none tracking-[0.04em] text-white">
                    {ep.title}
                  </h3>
                  <p className="mt-1 truncate text-[11px] text-zinc-300/80">
                    {ep.subtitle}
                  </p>
                </div>

                {/* Full-bleed edge-to-edge bottom Netflix crimson watch progress bar */}
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/12">
                  <div
                    className="h-full bg-[#E50914] shadow-[0_0_8px_#E50914] transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
