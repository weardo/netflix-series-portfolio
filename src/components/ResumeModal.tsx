import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, Mail, MapPin, X } from "lucide-react";
import { PORTFOLIO_OWNER, SCREENPLAY_DATA } from "../data/portfolio";

interface ResumeModalProps {
  onClose: () => void;
  onDownloadPdf: () => void;
}

export function ResumeModal({ onClose, onDownloadPdf }: ResumeModalProps) {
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
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#101018] shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#14141F] px-6 py-4">
          <div>
            <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-[#E50914] uppercase">
              THE SCREENPLAY · RESUME
            </p>
            <h2 className="text-base font-bold text-white">{PORTFOLIO_OWNER.fullName}</h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onDownloadPdf}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-bold text-black transition hover:bg-zinc-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save / Print PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-zinc-200 transition hover:bg-white hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Sheet */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="rounded-xl border border-white/10 bg-white p-6 text-slate-900 shadow-inner sm:p-8">
            <ResumeDocumentContent />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function PrintableResumeSheet() {
  return (
    <div className="print-only-resume hidden bg-white p-8 text-slate-900">
      <ResumeDocumentContent />
    </div>
  );
}

function ResumeDocumentContent() {
  return (
    <div className="space-y-5 text-left">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-950">
            {PORTFOLIO_OWNER.fullName}
          </h1>
          <span className="font-mono text-xs font-semibold text-red-700">
            Founder · AI Systems &amp; Full-Stack / 3D Engineer
          </span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {PORTFOLIO_OWNER.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Mail className="h-3 w-3" /> {PORTFOLIO_OWNER.email}
          </span>
          <span>soupup.ai</span>
          <span>studio.soupup.ai</span>
          <span>sfx.soupup.ai</span>
        </div>
      </div>

      {/* Summary */}
      <div>
        <h2 className="font-mono text-[11px] font-bold tracking-[0.2em] text-red-700 uppercase">
          Executive Summary
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
          {PORTFOLIO_OWNER.synopsis}
        </p>
      </div>

      {/* Experience */}
      <div>
        <h2 className="font-mono text-[11px] font-bold tracking-[0.2em] text-red-700 uppercase">
          Experience
        </h2>
        <div className="mt-2.5 space-y-4">
          {SCREENPLAY_DATA.experience.map((exp) => (
            <div key={exp.role}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-950">{exp.role}</h3>
                <span className="font-mono text-[11px] text-slate-500">{exp.period}</span>
              </div>
              <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Shipped Products */}
      <div>
        <h2 className="font-mono text-[11px] font-bold tracking-[0.2em] text-red-700 uppercase">
          Shipped Products &amp; Systems
        </h2>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {SCREENPLAY_DATA.originalsList.map((item) => (
            <div
              key={item.name}
              className="rounded-lg border border-slate-200 bg-slate-50 p-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{item.name}</span>
                <span className="font-mono text-[10px] text-slate-500">{item.year}</span>
              </div>
              <p className="mt-0.5 text-[11px] text-slate-600">{item.stack}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Technical Stack */}
      <div>
        <h2 className="font-mono text-[11px] font-bold tracking-[0.2em] text-red-700 uppercase">
          Core Technologies
        </h2>
        <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-slate-700">
          {SCREENPLAY_DATA.systemsLine}
        </p>
      </div>
    </div>
  );
}
