import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { ORIGINALS, PORTFOLIO_OWNER, type OriginalProject } from "../data/portfolio";
import { OriginalArtworkCanvas } from "./CinemaVisuals";

interface OriginalsSectionProps {
  onSelectProject: (project: OriginalProject) => void;
}

const THEME_POSTERS: Record<
  OriginalProject["theme"],
  { bg: string; ringHover: string; accentText: string }
> = {
  crimson: {
    bg: "from-[#A90814]/65 via-[#2C080E]/88 to-[#0E0E15]",
    ringHover: "hover:border-[#E50914]/70",
    accentText: "text-[#ff646e]",
  },
  amber: {
    bg: "from-amber-600/55 via-[#2B1A08]/88 to-[#0E0E15]",
    ringHover: "hover:border-amber-400/65",
    accentText: "text-amber-300",
  },
  cyan: {
    bg: "from-sky-500/55 via-[#092030]/88 to-[#0E0E15]",
    ringHover: "hover:border-sky-400/65",
    accentText: "text-sky-300",
  },
  violet: {
    bg: "from-violet-600/55 via-[#1C1036]/88 to-[#0E0E15]",
    ringHover: "hover:border-violet-400/65",
    accentText: "text-violet-300",
  },
  emerald: {
    bg: "from-emerald-600/50 via-[#0A261B]/88 to-[#0E0E15]",
    ringHover: "hover:border-emerald-400/65",
    accentText: "text-emerald-300",
  },
};

export function OriginalsSection({ onSelectProject }: OriginalsSectionProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [scrollPct, setScrollPct] = useState(22);
  const [activeIdx, setActiveIdx] = useState(1);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const update = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) {
        setScrollPct(100);
        setActiveIdx(1);
        return;
      }
      const ratio = el.scrollLeft / maxScroll;
      setScrollPct(Math.max(18, Math.min(100, Math.round(18 + ratio * 82))));
      setActiveIdx(
        Math.min(ORIGINALS.length, Math.max(1, Math.round(ratio * (ORIGINALS.length - 1)) + 1))
      );
    };

    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scrollByCard = (dir: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  return (
    <section id="originals" className="relative scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header Row */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl leading-none text-[#E50914]">
                {PORTFOLIO_OWNER.brandInitial}
              </span>
              <span className="font-mono text-[11px] font-bold tracking-[0.34em] text-[#E50914] uppercase">
                ORIGINALS
              </span>
            </div>
            <h2 className="title-luminous mt-1 font-display text-5xl leading-none tracking-[0.04em] sm:text-6xl">
              FEATURED PRODUCTIONS
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll originals left"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:border-white/35 hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll originals right"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:border-white/35 hover:bg-white/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Dramatic Tall Full-Bleed Cinema Poster Cards (matching frame_6 — less text, more visual craft!) */}
        <div
          ref={scrollerRef}
          className="no-scrollbar -mx-5 flex gap-5 overflow-x-auto px-5 pb-4 snap-x snap-mandatory sm:mx-0 sm:px-0"
        >
          {ORIGINALS.map((project, idx) => {
            const theme = THEME_POSTERS[project.theme];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={`group relative flex h-[435px] w-[315px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br ${theme.bg} p-6 shadow-[0_24px_60px_rgba(0,0,0,0.75)] transition duration-350 hover:-translate-y-1.5 sm:w-[400px] ${theme.ringHover}`}
              >
                {/* Top specular glass highlight */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                {/* Animated Interactive Vector Artwork occupying upper-right cinema stage */}
                <div className="pointer-events-none absolute top-10 right-0 h-48 w-64 transition-transform duration-500 group-hover:scale-105">
                  <OriginalArtworkCanvas glyph={project.artGlyph} />
                </div>

                {/* Top Meta Bar */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 rounded bg-black/45 px-2.5 py-1 backdrop-blur-md">
                    <span className="font-display text-lg leading-none text-[#E50914]">
                      {PORTFOLIO_OWNER.brandInitial}
                    </span>
                    <span className="font-mono text-[9px] font-bold tracking-[0.24em] text-white uppercase">
                      ORIGINAL
                    </span>
                  </div>
                  <span className="rounded-full border border-white/18 bg-black/40 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-200 backdrop-blur-md">
                    {project.year}
                  </span>
                </div>

                {/* Bottom Poster Content — Clean, Punchy, Zero Text Wall */}
                <div className="relative z-10 mt-auto">
                  <p className={`font-mono text-[10px] font-semibold tracking-[0.2em] uppercase ${theme.accentText}`}>
                    {project.category}
                  </p>

                  <h3 className="mt-1.5 font-display text-[2.95rem] leading-[0.9] tracking-[0.03em] text-white drop-shadow">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-zinc-300/90 sm:text-sm">
                    {project.tagline} — {project.metrics.map((m) => `${m.value} ${m.label}`).join(" · ")}.
                  </p>

                  {/* Minimal Stack Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/12 bg-black/40 px-2 py-0.5 font-mono text-[10px] text-zinc-300 backdrop-blur-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Clean Primary + Secondary Actions */}
                  <div className="mt-5 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-black transition hover:bg-zinc-200"
                    >
                      <Play className="h-3.5 w-3.5 fill-black text-black" />
                      <span>View Project</span>
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-black/45 px-3.5 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition hover:border-white/45 hover:bg-white/10"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Crimson Scroll Progress Rail underneath Originals */}
        <div className="mt-5 flex items-center gap-4">
          <span className="font-mono text-[10px] font-bold tracking-[0.26em] text-[#E50914] uppercase">
            ORIGINALS
          </span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-[#E50914] shadow-[0_0_12px_rgba(229,9,20,0.85)] transition-all duration-150"
              style={{ width: `${scrollPct}%` }}
            />
          </div>
          <span className="font-mono text-[10px] tabular-nums text-zinc-400">
            0{activeIdx} / 0{ORIGINALS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
