import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Download, Eye, Layers, Sparkles } from "lucide-react";
import { PORTFOLIO_OWNER, SCREENPLAY_DATA } from "../data/portfolio";
import { RadialStatRing, SpotlightCard } from "./CinemaVisuals";

interface ScreenplaySectionProps {
  onViewResume: () => void;
  onDownloadResume: () => void;
}

export function ScreenplaySection({
  onViewResume,
  onDownloadResume,
}: ScreenplaySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [-40, 48]);

  return (
    <section
      ref={sectionRef}
      id="screenplay"
      className="relative scroll-mt-20 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Kicker */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#E50914]" />
            <span className="font-mono text-[11px] font-bold tracking-[0.32em] text-[#E50914] uppercase">
              THE SCREENPLAY
            </span>
          </div>
          <span className="hidden font-mono text-[10px] tracking-[0.2em] text-zinc-500 uppercase sm:inline">
            REEL 01 · EXECUTIVE SUMMARY
          </span>
        </div>

        {/* Main 3-Column Cinema Resume Sheet */}
        <SpotlightCard
          className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#12121B] via-[#0D0D14] to-[#09090F] p-6 shadow-[0_28px_72px_rgba(0,0,0,0.75)] sm:p-8 lg:p-10"
          spotlightColor="rgba(229, 9, 20, 0.1)"
        >
          {/* Parallax crimson studio glow */}
          <motion.div
            style={{ y: glowY }}
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
          >
            <div
              className="h-full w-full rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(229,9,20,0.5), transparent 70%)",
              }}
            />
          </motion.div>

          <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
            {/* Column 1: Concise Timeline + Shipped Originals */}
            <div className="space-y-6 lg:col-span-4 lg:border-r lg:border-white/8 lg:pr-6">
              <div>
                <h3 className="font-mono text-[10px] font-bold tracking-[0.26em] text-zinc-400 uppercase">
                  Credits
                </h3>
                <div className="mt-4 space-y-4">
                  <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-white">Founder · SoupUp AI</h4>
                      <span className="font-mono text-[10px] text-[#ff525c]">2024–Now</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      Built Studio (418+ AI actors, 30 DAG workflows), SFX + MCP (506 assets), and Crucible.
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-sm font-bold text-white">Full-Stack &amp; 3D Engineer</h4>
                      <span className="font-mono text-[10px] text-zinc-400">2021–2024</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      Shipped Next.js SaaS, FFmpeg media automation, and 60 FPS Three.js walkthroughs.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/8 pt-5">
                <h3 className="font-mono text-[10px] font-bold tracking-[0.26em] text-zinc-400 uppercase">
                  Originals Roster
                </h3>
                <div className="mt-3 space-y-2">
                  {SCREENPLAY_DATA.originalsList.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.025] px-3 py-2 transition hover:bg-white/[0.05]"
                    >
                      <span className="truncate text-xs font-semibold text-zinc-100">
                        {item.name}
                      </span>
                      <span className="shrink-0 rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                        {item.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Core Engineering Pillars (Visual & Compact) */}
            <div className="space-y-5 lg:col-span-4 lg:border-r lg:border-white/8 lg:pr-6">
              <h3 className="font-mono text-[10px] font-bold tracking-[0.26em] text-zinc-400 uppercase">
                Signature Systems
              </h3>
              <div className="space-y-3">
                {[
                  {
                    title: "Zero-Downtime ARM64 Ops",
                    sub: "Blue/green Docker + Nginx + GHCR on Oracle Cloud.",
                  },
                  {
                    title: "Broadcast -14 LUFS Engine",
                    sub: "Automated FFmpeg DAG stitcher, ducking & ASS captions.",
                  },
                  {
                    title: "Fail-Closed AI Routing",
                    sub: "Gemini, fal.ai, WaveSpeed & Sarvam with margin guards.",
                  },
                  {
                    title: "60 FPS WebGL Playbook",
                    sub: "Instanced meshes & KTX2 compression for mobile + iGPU.",
                  },
                ].map((h) => (
                  <div
                    key={h.title}
                    className="group rounded-xl border border-white/8 bg-white/[0.02] p-3.5 transition hover:border-[#E50914]/35 hover:bg-white/[0.035]"
                  >
                    <h4 className="flex items-center gap-2 text-xs font-bold text-white">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#E50914]" />
                      <span>{h.title}</span>
                    </h4>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                      {h.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-white/8 pt-4 font-mono text-[10px] text-zinc-400">
                <Layers className="h-3.5 w-3.5 shrink-0 text-[#E50914]" />
                <span className="truncate">
                  TS · Next.js · Three.js · FFmpeg · Postgres · Cloudflare
                </span>
              </div>
            </div>

            {/* Column 3: Editorial Serif Sidebar + Uncommon Radial Arc Stat Rings */}
            <div className="flex flex-col justify-between lg:col-span-4">
              <div>
                <h2 className="font-serif text-4xl leading-[1.04] text-white sm:text-[2.85rem]">
                  Every episode, <span className="italic text-zinc-300">on one page.</span>
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                  {PORTFOLIO_OWNER.fullName}&apos;s full engineering dossier — inspect inline or
                  export a clean 1-page PDF directly from your browser.
                </p>

                {/* Primary Cream/White + Dark Action Buttons (matches frame_4) */}
                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={onViewResume}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4EFE6] px-5 py-3 text-xs font-bold tracking-[0.06em] text-black uppercase transition hover:bg-white"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={onDownloadResume}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/16 bg-white/[0.04] px-5 py-3 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:border-white/35 hover:bg-white/[0.09]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#E50914]" />
                    <span>Download PDF</span>
                  </button>
                </div>
              </div>

              {/* Uncommon Animated SVG Radial Arc Rings instead of plain number boxes */}
              <div className="mt-7 grid grid-cols-3 gap-2.5">
                <RadialStatRing
                  value={6}
                  suffix="+"
                  label="Originals"
                  progress={86}
                  accent="#E50914"
                />
                <RadialStatRing
                  value={506}
                  suffix="+"
                  label="Free SFX"
                  progress={94}
                  accent="#F59E0B"
                />
                <RadialStatRing
                  value={60}
                  label="FPS WebGL"
                  progress={100}
                  accent="#38BDF8"
                />
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
