import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { PORTFOLIO_OWNER, type OriginalProject } from "../data/portfolio";

interface ProjectModalProps {
  project: OriginalProject;
  onClose: () => void;
}

const MODAL_GRADIENT: Record<OriginalProject["theme"], string> = {
  crimson: "from-[#E50914]/50 via-[#4A0810]/70 to-[#111119]",
  amber: "from-amber-500/45 via-amber-950/75 to-[#111119]",
  cyan: "from-sky-500/45 via-cyan-950/75 to-[#111119]",
  violet: "from-violet-500/45 via-indigo-950/75 to-[#111119]",
  emerald: "from-emerald-500/45 via-emerald-950/75 to-[#111119]",
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/14 bg-[#111119] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
      >
        {/* Top Hero Banner */}
        <div
          className={`relative bg-gradient-to-br ${MODAL_GRADIENT[project.theme]} px-6 pt-6 pb-7 sm:px-8 sm:pt-8`}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-zinc-200 transition hover:bg-white hover:text-black"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded bg-black/50 px-2.5 py-1">
              <span className="font-display text-lg leading-none text-[#E50914]">
                {PORTFOLIO_OWNER.brandInitial}
              </span>
              <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-white uppercase">
                ORIGINAL
              </span>
            </span>
            <span className="font-mono text-xs text-zinc-200">{project.year}</span>
          </div>

          <p className="mt-4 font-mono text-[10px] font-semibold tracking-[0.22em] text-white/75 uppercase">
            {project.category}
          </p>
          <h2 className="mt-1 font-display text-5xl leading-none tracking-[0.04em] text-white sm:text-6xl">
            {project.title}
          </h2>
          <p className="mt-2 text-sm font-medium text-zinc-100 sm:text-base">
            {project.tagline}
          </p>
        </div>

        {/* Content Body */}
        <div className="space-y-6 p-6 sm:p-8">
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center"
              >
                <div className="font-display text-2xl tracking-wider text-white sm:text-3xl">
                  {m.value}
                </div>
                <div className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-zinc-400 uppercase">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          {/* Synopsis */}
          <div>
            <h3 className="font-mono text-[11px] font-bold tracking-[0.24em] text-zinc-400 uppercase">
              Production Brief
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              {project.description}
            </p>
          </div>

          {/* Architecture Highlights */}
          <div>
            <h3 className="font-mono text-[11px] font-bold tracking-[0.24em] text-zinc-400 uppercase">
              Engineering Highlights
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E50914]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="font-mono text-[11px] font-bold tracking-[0.24em] text-zinc-400 uppercase">
              Stack
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Footer */}
          <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E50914] px-5 py-3 text-xs font-bold tracking-[0.16em] text-white uppercase transition hover:bg-[#ff1e2b]"
            >
              <span>Launch Live Production</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/18 bg-white/[0.05] px-5 py-3 text-xs font-semibold text-zinc-100 transition hover:border-white/40 hover:bg-white/[0.1]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
