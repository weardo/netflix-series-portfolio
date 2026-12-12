import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ChevronDown, Menu, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import {
  AUDIENCE_PROFILES,
  PORTFOLIO_OWNER,
  type AudienceProfile,
  type ProfileId,
  type SectionId,
} from "../data/portfolio";
import { CinemaTimecode } from "./CinemaVisuals";

interface TopNavbarProps {
  activeProfile: AudienceProfile;
  activeSection: SectionId | "home";
  muted: boolean;
  onToggleMute: () => void;
  onSelectProfile: (id: ProfileId) => void;
  onOpenProfiles: () => void;
  onReplayIntro: () => void;
  onOpenContact: () => void;
  onNavigate: (target: SectionId | "home") => void;
}

const NAV_ITEMS: Array<{ id: SectionId | "home"; label: string }> = [
  { id: "home", label: "Home" },
  { id: "screenplay", label: "Screenplay" },
  { id: "skills", label: "Skills" },
  { id: "originals", label: "Originals" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export function TopNavbar({
  activeProfile,
  activeSection,
  muted,
  onToggleMute,
  onSelectProfile,
  onOpenProfiles,
  onReplayIntro,
  onOpenContact,
  onNavigate,
}: TopNavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#060609]/88 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.7)]"
          : "bg-gradient-to-b from-[#060609]/92 via-[#060609]/55 to-transparent"
      }`}
    >
      {/* Smooth spring scroll-progress cinema scrubber rail along top edge */}
      <motion.div
        style={{ scaleX: smoothScroll, transformOrigin: "0% 50%" }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#E50914] via-[#ff3844] to-[#E50914] shadow-[0_0_10px_#E50914]"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[68px] sm:px-8">
        {/* Brand Logo + Live Timecode */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="group flex items-center gap-2 focus:outline-none"
          >
            <span className="font-display text-3xl leading-none text-[#E50914] transition group-hover:scale-105">
              {PORTFOLIO_OWNER.brandInitial}
            </span>
            <span className="font-mono text-[10px] font-semibold tracking-[0.34em] text-zinc-200 uppercase">
              SERIES
            </span>
          </button>

          <CinemaTimecode className="hidden border-l border-white/10 pl-4 text-[10px] tracking-[0.16em] text-zinc-500 xl:inline-flex" />
        </div>

        {/* Desktop Nav Links with Shared Animated Underline */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-xs font-medium tracking-[0.05em] transition ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute sound" : "Mute sound"}
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-zinc-300 transition hover:border-white/30 hover:text-white sm:inline-flex"
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#E50914]" />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="hidden rounded-full bg-[#E50914] px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-white uppercase shadow-[0_0_24px_rgba(229,9,20,0.35)] transition hover:bg-[#ff2430] sm:inline-flex"
          >
            Let&apos;s Build
          </button>

          {/* Active Profile Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setProfileMenuOpen((v) => !v)}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] py-1 pr-2.5 pl-1 text-xs text-zinc-200 transition hover:border-white/35"
            >
              {activeProfile.usePortrait && PORTFOLIO_OWNER.avatarPath ? (
                <img
                  src={PORTFOLIO_OWNER.avatarPath}
                  alt={activeProfile.name}
                  className="h-7 w-7 rounded-full object-cover object-top"
                />
              ) : (
                <span
                  className="flex h-7 w-7 items-center justify-center rounded-full font-display text-sm text-white"
                  style={{
                    background: `linear-gradient(135deg, ${activeProfile.accentFrom}, ${activeProfile.accentTo})`,
                  }}
                >
                  {activeProfile.glyph}
                </span>
              )}
              <span className="hidden max-w-[96px] truncate text-xs font-medium sm:inline">
                {activeProfile.name}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-zinc-400 transition-transform ${
                  profileMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2.5 w-60 overflow-hidden rounded-xl border border-white/12 bg-[#101018]/98 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.88)] backdrop-blur-xl">
                <div className="px-3 py-2 font-mono text-[9px] tracking-[0.22em] text-zinc-500 uppercase">
                  Switch Viewing Cut
                </div>
                {AUDIENCE_PROFILES.map((p) => {
                  const selected = p.id === activeProfile.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onSelectProfile(p.id);
                        setProfileMenuOpen(false);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                        selected
                          ? "bg-white/10 text-white"
                          : "text-zinc-300 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md font-display text-sm text-white"
                        style={{
                          background: `linear-gradient(135deg, ${p.accentFrom}, ${p.accentTo})`,
                        }}
                      >
                        {p.usePortrait && PORTFOLIO_OWNER.avatarPath ? (
                          <img
                            src={PORTFOLIO_OWNER.avatarPath}
                            alt={p.name}
                            className="h-full w-full object-cover object-top"
                          />
                        ) : (
                          p.glyph
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-semibold">{p.name}</div>
                        <div className="truncate text-[10px] text-zinc-400">{p.tagline}</div>
                      </div>
                      {selected && <span className="h-2 w-2 rounded-full bg-[#E50914]" />}
                    </button>
                  );
                })}

                <div className="my-1.5 h-px bg-white/10" />

                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onOpenProfiles();
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                >
                  <span>Who&apos;s watching screen</span>
                  <span className="font-mono text-[10px] text-zinc-500">4</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onReplayIntro();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#E50914]" />
                  <span>Replay Opening Intro</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-200 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0A0A10]/98 px-5 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  activeSection === item.id
                    ? "bg-[#E50914]/15 text-white"
                    : "text-zinc-300 hover:bg-white/[0.05]"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="mt-2 rounded-lg bg-[#E50914] px-4 py-2.5 text-center text-xs font-bold tracking-[0.18em] text-white uppercase"
            >
              Let&apos;s Build
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
