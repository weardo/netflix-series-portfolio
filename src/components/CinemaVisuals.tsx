import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import type { OriginalProject } from "../data/portfolio";

/**
 * Spring-interpolated mechanical rolling number (uncommon odometer counter)
 */
interface RollingNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

export function RollingNumber({
  value,
  prefix = "",
  suffix = "",
  durationMs = 680,
  className = "",
}: RollingNumberProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, durationMs]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Interactive pointer-tracking radial spotlight card with 1px specular top edge
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(229, 9, 20, 0.14)",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Top 1px specular glass edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      {/* Pointer-following glow */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}% ${pos.y}%, ${spotlightColor}, transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Uncommon Live Broadcast Timecode (HH:MM:SS:FF @ 24fps)
 */
export function CinemaTimecode({ className = "" }: { className?: string }) {
  const [frames, setFrames] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setFrames((f) => f + 3);
    }, 125); // 8 updates/sec advancing 3 frames = 24fps cadence with tiny CPU
    return () => window.clearInterval(id);
  }, []);

  const ff = String(frames % 24).padStart(2, "0");
  const totalSec = Math.floor(frames / 24);
  const ss = String(totalSec % 60).padStart(2, "0");
  const mm = String(Math.floor(totalSec / 60) % 60).padStart(2, "0");

  return (
    <span className={`inline-flex items-center gap-2 font-mono tabular-nums ${className}`}>
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#E50914] shadow-[0_0_8px_#E50914]" />
      <span>
        TC 00:{mm}:{ss}:{ff}
      </span>
    </span>
  );
}

/**
 * Uncommon Broadcast Audio VU Meter representing "-14 LUFS" visually instead of static text
 */
export function LufsMeter() {
  const bars = [
    { h: 42, color: "bg-emerald-400", dur: "0.9s", delay: "0.0s" },
    { h: 68, color: "bg-emerald-400", dur: "1.1s", delay: "0.12s" },
    { h: 82, color: "bg-emerald-400", dur: "0.85s", delay: "0.25s" },
    { h: 92, color: "bg-amber-400", dur: "1.05s", delay: "0.18s" },
    { h: 74, color: "bg-amber-400", dur: "0.95s", delay: "0.35s" },
    { h: 56, color: "bg-[#E50914]", dur: "1.2s", delay: "0.08s" },
  ];

  return (
    <div className="flex items-end gap-[3px] h-5" aria-hidden="true">
      {bars.map((b, i) => (
        <span
          key={i}
          className={`animate-eq w-[3px] rounded-full ${b.color}`}
          style={{
            height: `${b.h}%`,
            ["--eq-dur" as string]: b.dur,
            ["--eq-delay" as string]: b.delay,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Uncommon 60 FPS Frame-Pacing Sparkline indicator
 */
export function FpsPulse() {
  return (
    <svg viewBox="0 0 64 20" className="h-4 w-14 overflow-visible" aria-hidden="true">
      <motion.path
        d="M 2 14 L 12 14 L 16 5 L 21 16 L 26 10 L 32 14 L 40 14 L 44 4 L 49 16 L 54 11 L 62 11"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0.25, opacity: 0.5 }}
        animate={{ pathLength: [0.25, 1, 1], opacity: [0.6, 1, 0.7] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="62" cy="11" r="2.2" fill="#38BDF8" />
    </svg>
  );
}

/**
 * Radial SVG Arc Ring Gauge (uncommon visual stat tile for Screenplay)
 */
interface RadialStatRingProps {
  value: number;
  suffix?: string;
  label: string;
  progress: number; // 0..100
  accent?: string;
}

export function RadialStatRing({
  value,
  suffix = "",
  label,
  progress,
  accent = "#E50914",
}: RadialStatRingProps) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const dashOffset = circumference - (circumference * progress) / 100;

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-black/45 px-2 py-3.5 text-center"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <svg className="-rotate-90 h-16 w-16" viewBox="0 0 64 64" aria-hidden="true">
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="3.5"
          />
          <motion.circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: inView ? dashOffset : circumference }}
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <span className="absolute font-display text-xl tracking-wide text-white">
          <RollingNumber value={value} suffix={suffix} />
        </span>
      </div>
      <span className="mt-1.5 font-mono text-[9px] tracking-[0.2em] text-zinc-400 uppercase">
        {label}
      </span>
    </div>
  );
}

/**
 * Floating Cinema Embers for the Opening Splash & Hero Atmosphere
 */
export function AmbientEmbers() {
  const embers = [
    { left: "14%", bottom: "12%", size: 3, dur: "7.5s", delay: "0s" },
    { left: "26%", bottom: "8%", size: 2, dur: "9.2s", delay: "1.4s" },
    { left: "41%", bottom: "16%", size: 2.5, dur: "6.8s", delay: "0.7s" },
    { left: "63%", bottom: "10%", size: 3, dur: "8.4s", delay: "2.1s" },
    { left: "77%", bottom: "18%", size: 2, dur: "7.1s", delay: "0.4s" },
    { left: "86%", bottom: "12%", size: 2.5, dur: "9.6s", delay: "1.8s" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {embers.map((e, i) => (
        <span
          key={i}
          className="animate-ember absolute rounded-full bg-[#ff4b55] shadow-[0_0_10px_#E50914]"
          style={{
            left: e.left,
            bottom: e.bottom,
            width: `${e.size}px`,
            height: `${e.size}px`,
            ["--ember-dur" as string]: e.dur,
            ["--ember-delay" as string]: e.delay,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Rich animated vector blueprint artwork inside each Originals poster card
 */
export function OriginalArtworkCanvas({
  glyph,
}: {
  glyph: OriginalProject["artGlyph"];
}) {
  switch (glyph) {
    case "studio":
      return (
        <svg viewBox="0 0 280 180" className="h-full w-full" aria-hidden="true">
          {/* DAG workflow nodes + traveling signal pulse */}
          <g stroke="rgba(255,255,255,0.28)" fill="none" strokeWidth="1.2">
            <rect x="24" y="34" width="66" height="40" rx="8" />
            <rect x="122" y="24" width="76" height="44" rx="8" />
            <rect x="132" y="96" width="84" height="44" rx="8" />
            <path d="M 90 54 C 106 54, 106 46, 122 46" />
            <path d="M 90 54 C 110 54, 108 118, 132 118" />
            <path d="M 198 46 C 228 46, 228 118, 216 118" strokeDasharray="3 4" />
          </g>
          {/* Play triangle inside center node */}
          <polygon points="154,39 154,53 167,46" fill="rgba(255,255,255,0.45)" />
          {/* Traveling data pulse */}
          <motion.circle
            r="3"
            fill="#FF3B47"
            animate={{ cx: [90, 106, 122], cy: [54, 50, 46], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            r="2.5"
            fill="#FFFFFF"
            animate={{ cx: [90, 110, 132], cy: [54, 86, 118], opacity: [0, 1, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: 0.7, ease: "easeInOut" }}
          />
        </svg>
      );

    case "sfx":
      return (
        <div className="flex h-full w-full items-center justify-end gap-1.5 pr-6 opacity-45" aria-hidden="true">
          {[32, 64, 92, 48, 100, 74, 88, 42, 96, 62, 78, 38, 66, 30].map((h, i) => (
            <span
              key={i}
              className="animate-eq w-1.5 rounded-full bg-gradient-to-t from-amber-500/30 via-amber-200/70 to-white"
              style={{
                height: `${h * 0.78}%`,
                ["--eq-dur" as string]: `${0.85 + (i % 5) * 0.16}s`,
                ["--eq-delay" as string]: `${(i % 6) * 0.1}s`,
              }}
            />
          ))}
        </div>
      );

    case "crucible":
      return (
        <svg viewBox="0 0 260 180" className="h-full w-full opacity-35" aria-hidden="true">
          <g transform="translate(150, 86)" stroke="white" fill="none">
            <motion.g
              animate={{ rotate: 360 }}
              transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            >
              <polygon
                points="0,-64 55,-32 55,32 0,64 -55,32 -55,-32"
                strokeWidth="1.2"
              />
              <polygon
                points="0,-42 36,-21 36,21 0,42 -36,21 -36,-21"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <line x1="0" y1="-64" x2="0" y2="64" strokeWidth="0.7" opacity="0.5" />
              <line x1="-55" y1="-32" x2="55" y2="32" strokeWidth="0.7" opacity="0.5" />
              <line x1="55" y1="-32" x2="-55" y2="32" strokeWidth="0.7" opacity="0.5" />
            </motion.g>
            {/* Scored thesis polygon */}
            <polygon
              points="0,-52 44,-18 32,26 0,48 -46,20 -34,-28"
              fill="rgba(56,189,248,0.22)"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
          </g>
        </svg>
      );

    case "webgl":
      return (
        <svg viewBox="0 0 260 180" className="h-full w-full opacity-35" aria-hidden="true">
          <motion.g
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            stroke="white"
            fill="none"
            strokeWidth="1.25"
          >
            <polygon points="150,24 212,54 150,84 88,54" fill="rgba(167,139,250,0.14)" />
            <polyline points="88,54 88,116 150,146 212,116 212,54" />
            <line x1="150" y1="84" x2="150" y2="146" />
            <line x1="150" y1="24" x2="150" y2="84" strokeDasharray="3 4" opacity="0.5" />
          </motion.g>
        </svg>
      );

    case "ops":
      return (
        <svg viewBox="0 0 260 180" className="h-full w-full opacity-40" aria-hidden="true">
          <line x1="16" y1="100" x2="244" y2="100" stroke="rgba(255,255,255,0.14)" strokeDasharray="4 4" />
          <motion.path
            d="M 16 100 L 66 100 L 82 62 L 98 122 L 118 36 L 138 108 L 154 84 L 168 100 L 244 100"
            fill="none"
            stroke="#34D399"
            strokeWidth="2"
            strokeLinejoin="round"
            initial={{ pathLength: 0.2, opacity: 0.5 }}
            animate={{ pathLength: 1, opacity: [0.65, 1, 0.75] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="118" cy="36" r="4" fill="#34D399" />
        </svg>
      );
  }
}
