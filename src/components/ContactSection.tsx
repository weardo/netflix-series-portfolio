import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { PORTFOLIO_OWNER } from "../data/portfolio";
import { CinemaTimecode, SpotlightCard } from "./CinemaVisuals";

interface ContactSectionProps {
  onOpenContactModal: () => void;
  onReplayIntro: () => void;
}

export function ContactSection({
  onOpenContactModal,
  onReplayIntro,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_OWNER.email}`;
    }
  };

  const links = [
    { label: "SoupUp AI", href: PORTFOLIO_OWNER.socials.website },
    { label: "SoupUp Studio", href: PORTFOLIO_OWNER.socials.studio },
    { label: "SoupUp SFX", href: PORTFOLIO_OWNER.socials.sfx },
    { label: "GitHub", href: PORTFOLIO_OWNER.socials.github },
    { label: "LinkedIn", href: PORTFOLIO_OWNER.socials.linkedin },
    { label: "Instagram", href: PORTFOLIO_OWNER.socials.instagram },
  ];

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 pt-14 pb-20 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <SpotlightCard
            className="rounded-3xl border border-white/12 bg-gradient-to-br from-[#190A0D] via-[#101018] to-[#0A0A10] p-8 text-center shadow-[0_28px_80px_rgba(0,0,0,0.82)] sm:p-12 lg:p-16"
            spotlightColor="rgba(229, 9, 20, 0.16)"
          >
            {/* Ambient crimson cinema glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(229,9,20,0.22) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="font-mono text-[11px] font-bold tracking-[0.34em] text-[#E50914] uppercase">
                SEASON 05 FINALE
              </p>
              <h2 className="title-luminous mt-3 font-display text-5xl leading-[0.92] tracking-[0.04em] sm:text-7xl">
                LET&apos;S BUILD THE NEXT ORIGINAL
              </h2>
              <p className="mt-3 font-serif text-xl italic text-zinc-300 sm:text-2xl">
                AI video pipelines, 60 FPS WebGL worlds, or ambitious collaborations.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onOpenContactModal}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E50914] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_32px_rgba(229,9,20,0.45)] transition hover:bg-[#ff2430]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Start a Conversation</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-6 py-3.5 text-xs font-semibold text-zinc-100 backdrop-blur-md transition hover:border-white/40 hover:bg-white/[0.12]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied {PORTFOLIO_OWNER.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-300" />
                      <span>{PORTFOLIO_OWNER.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${PORTFOLIO_OWNER.email}`}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 transition hover:border-white/40 hover:text-white"
                  aria-label="Send email"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              {/* External Ecosystem Links */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 border-t border-white/10 pt-7">
                {links.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/35 px-3.5 py-1.5 font-mono text-[10px] text-zinc-300 transition hover:border-white/30 hover:text-white"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3 w-3 text-zinc-500" />
                  </a>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Minimal Credits Footer */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-3 px-2 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} {PORTFOLIO_OWNER.fullName}</span>
            <CinemaTimecode className="hidden text-[10px] tracking-[0.16em] text-zinc-600 sm:inline-flex" />
          </div>
          <button
            type="button"
            onClick={onReplayIntro}
            className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase transition hover:text-white"
          >
            ↺ Replay Opening Credits
          </button>
        </footer>
      </div>
    </section>
  );
}
