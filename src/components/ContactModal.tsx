import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, X } from "lucide-react";
import { PORTFOLIO_OWNER } from "../data/portfolio";

interface ContactModalProps {
  onClose: () => void;
}

export function ContactModal({ onClose }: ContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_OWNER.email}`;
    }
  };

  const quickLinks = [
    {
      label: "LinkedIn",
      sub: "Direct founder & engineering DMs",
      href: PORTFOLIO_OWNER.socials.linkedin,
    },
    {
      label: "GitHub",
      sub: "Open repositories & builds",
      href: PORTFOLIO_OWNER.socials.github,
    },
    {
      label: "SoupUp Studio",
      sub: "Try the live AI video studio",
      href: PORTFOLIO_OWNER.socials.studio,
    },
    {
      label: "Instagram (@soupup.ai)",
      sub: "Daily AI video & creator drops",
      href: PORTFOLIO_OWNER.socials.instagram,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/14 bg-[#111119] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.9)] sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-zinc-300 transition hover:bg-white hover:text-black"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-[10px] font-bold tracking-[0.28em] text-[#E50914] uppercase">
          DIRECT LINE
        </p>
        <h2 className="mt-1 font-display text-4xl tracking-[0.04em] text-white sm:text-5xl">
          LET&apos;S BUILD SOMETHING REAL
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
          AI video pipelines, interactive 3D WebGL experiences, or strategic partnerships with
          SoupUp AI — reach out directly.
        </p>

        {/* Primary Email Box */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E50914]/35 bg-[#E50914]/10 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E50914] text-white">
              <Mail className="h-4 w-4" />
            </span>
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-zinc-400 uppercase">
                Email
              </p>
              <p className="text-sm font-bold text-white">{PORTFOLIO_OWNER.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-bold text-black transition hover:bg-zinc-200"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
            <a
              href={`mailto:${PORTFOLIO_OWNER.email}?subject=Let's%20Build%20Together`}
              className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-xs font-semibold text-white transition hover:border-white/45"
            >
              <span>Open Mail</span>
            </a>
          </div>
        </div>

        {/* Social Channels */}
        <div className="mt-5 space-y-2">
          {quickLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-white/28 hover:bg-white/[0.06]"
            >
              <div>
                <div className="text-sm font-semibold text-white">{item.label}</div>
                <div className="text-[11px] text-zinc-400">{item.sub}</div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
