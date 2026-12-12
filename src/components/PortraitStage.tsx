import { useState } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_OWNER } from "../data/portfolio";

interface PortraitStageProps {
  variant?: "splash" | "hero" | "avatar";
  className?: string;
}

export function PortraitStage({
  variant = "hero",
  className = "",
}: PortraitStageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const src =
    variant === "avatar"
      ? PORTFOLIO_OWNER.avatarPath || PORTFOLIO_OWNER.portraitPath
      : PORTFOLIO_OWNER.portraitPath;

  const showPhoto = Boolean(src) && !imgFailed;

  if (variant === "avatar") {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-gradient-to-br from-[#B91C1C] via-[#7F1D1D] to-[#140406] ${className}`}
      >
        {showPhoto ? (
          <img
            src={src}
            alt={PORTFOLIO_OWNER.fullName}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.22),transparent_68%)]" />
            <span className="font-display text-5xl tracking-wider text-white">AJ</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative flex items-end justify-center select-none ${className}`}>
      {/* Breathing volumetric crimson cinema halo */}
      <motion.div
        animate={{ opacity: [0.7, 0.95, 0.7], scale: [0.97, 1.03, 0.97] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 -z-10 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(229,9,20,0.38) 0%, rgba(136,19,25,0.18) 46%, transparent 72%)",
        }}
      />

      {/* Subtle architectural concentric lens reticle */}
      <svg
        viewBox="0 0 420 420"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 opacity-40 sm:h-[430px] sm:w-[430px]"
        aria-hidden="true"
      >
        <circle
          cx="210"
          cy="210"
          r="176"
          fill="none"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        <circle
          cx="210"
          cy="210"
          r="138"
          fill="none"
          stroke="rgba(229,9,20,0.22)"
          strokeWidth="1"
        />
      </svg>

      {showPhoto ? (
        <div
          className={`relative z-10 overflow-hidden ${
            variant === "splash"
              ? "h-[300px] w-[270px] sm:h-[365px] sm:w-[330px]"
              : "h-[370px] w-[330px] sm:h-[465px] sm:w-[410px]"
          }`}
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 52% 58% at 50% 48%, black 34%, rgba(0,0,0,0.72) 52%, rgba(0,0,0,0.22) 68%, transparent 82%)",
            maskImage:
              "radial-gradient(ellipse 52% 58% at 50% 48%, black 34%, rgba(0,0,0,0.72) 52%, rgba(0,0,0,0.22) 68%, transparent 82%)",
          }}
        >
          <img
            src={src}
            alt={PORTFOLIO_OWNER.fullName}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top contrast-[1.06] saturate-[1.04]"
          />
          {/* Subtle crimson cinema rim glaze harmonizer */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, transparent 56%, rgba(229,9,20,0.2) 100%)",
            }}
          />
        </div>
      ) : (
        <div
          className={`relative z-10 flex items-center justify-center ${
            variant === "splash" ? "h-[280px] w-[250px]" : "h-[340px] w-[310px]"
          }`}
        >
          <span className="font-display text-8xl tracking-widest text-white/85">AJ</span>
        </div>
      )}

      {/* Bottom seamless cinema void dissolve */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28"
        style={{
          background: "linear-gradient(to top, #060609 14%, transparent 100%)",
        }}
      />
    </div>
  );
}
