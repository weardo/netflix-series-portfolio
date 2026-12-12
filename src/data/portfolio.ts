export type SectionId =
  | "continue"
  | "screenplay"
  | "skills"
  | "originals"
  | "journey"
  | "contact";

export type ProfileId = "main" | "client" | "engineer" | "creator";

export interface AudienceProfile {
  id: ProfileId;
  name: string;
  tagline: string;
  badge?: string;
  glyph: string;
  accentFrom: string;
  accentTo: string;
  usePortrait?: boolean;
  sectionOrder: SectionId[];
}

export interface EpisodeCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  targetSection: SectionId;
  watermark: string;
  gradient: string;
  accent: string;
  duration: string;
}

export interface SkillItem {
  code: string;
  name: string;
  primary?: boolean;
  proof: string;
  level: string;
}

export interface SkillGenre {
  id: string;
  label: string;
  subtitle: string;
  summary: string;
  skills: SkillItem[];
}

export interface OriginalProject {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  githubUrl?: string;
  theme: "crimson" | "amber" | "cyan" | "violet" | "emerald";
  artGlyph: "studio" | "sfx" | "crucible" | "webgl" | "ops";
  metrics: Array<{ label: string; value: string }>;
}

export interface JourneyEpisode {
  code: string;
  num: string;
  title: string;
  year: string;
  description: string;
  tags: string[];
  accent: "crimson" | "amber" | "cyan" | "violet" | "emerald";
}

export interface JourneySeason {
  id: string;
  seasonCode: string;
  shortLabel: string;
  title: string;
  period: string;
  synopsis: string;
  episodes: JourneyEpisode[];
}

export const PORTFOLIO_OWNER = {
  brandInitial: "A",
  firstName: "ABHISHEK",
  fullName: "Abhishek Janjalkar",
  seriesSubtitle: "THE SERIES",
  roleLine: "FOUNDER · AI SYSTEMS · FULL-STACK & 3D WEB",
  location: "Nashik, India",
  eraBadge: "AI · 3D",
  yearsLabel: "2021–Present",
  email: "hello@soupup.ai",
  portraitPath: "/portrait-cinema.webp",
  avatarPath: "/avatar-main.webp",
  synopsis:
    "Founder of SoupUp AI — engineering commercial AI video pipelines, 60 FPS WebGL worlds, and edge-native creator tools that compress agency timelines into seconds.",
  socials: {
    website: "https://soupup.ai",
    studio: "https://studio.soupup.ai",
    sfx: "https://sfx.soupup.ai",
    github: "https://github.com/weardo",
    linkedin: "https://www.linkedin.com/in/abhishekjanjalkar",
    instagram: "https://www.instagram.com/soupup.ai",
  },
  heroChips: [
    {
      label: "SoupUp Studio",
      sub: "LIVE AI VIDEO SAAS",
      position: "left",
    },
    {
      label: "506+ Free SFX",
      sub: "ZERO-AUTH MCP SERVER",
      position: "rightTop",
    },
    {
      label: "60 FPS WebGL",
      sub: "THREE.JS · R3F ENGINE",
      position: "rightBottom",
    },
  ],
};

export const AUDIENCE_PROFILES: AudienceProfile[] = [
  {
    id: "main",
    name: "Abhishek",
    tagline: "The full series, in order",
    badge: "MAIN",
    glyph: "A",
    accentFrom: "#B91C1C",
    accentTo: "#450A0A",
    usePortrait: true,
    sectionOrder: ["continue", "screenplay", "skills", "originals", "journey", "contact"],
  },
  {
    id: "client",
    name: "Founder / Client",
    tagline: "Shipped products, impact & contact first",
    glyph: "F",
    accentFrom: "#38BDF8",
    accentTo: "#1E3A5F",
    sectionOrder: ["originals", "screenplay", "continue", "journey", "skills", "contact"],
  },
  {
    id: "engineer",
    name: "Engineer",
    tagline: "Architecture, skill universe & systems first",
    glyph: "</>",
    accentFrom: "#4ADE80",
    accentTo: "#14532D",
    sectionOrder: ["skills", "originals", "screenplay", "journey", "continue", "contact"],
  },
  {
    id: "creator",
    name: "Creator",
    tagline: "AI video, SFX tools & 3D worlds first",
    glyph: "✦",
    accentFrom: "#FBBF24",
    accentTo: "#78350F",
    sectionOrder: ["originals", "journey", "continue", "skills", "screenplay", "contact"],
  },
];

export const CONTINUE_EPISODES: EpisodeCard[] = [
  {
    id: "ep-01",
    number: "EPISODE 01",
    title: "THE SCREENPLAY",
    subtitle: "Full track record • Resume & stats",
    targetSection: "screenplay",
    watermark: "CV",
    gradient: "from-violet-600/45 via-indigo-950/80 to-[#111118]",
    accent: "#8B5CF6",
    duration: "1 min read",
  },
  {
    id: "ep-02",
    number: "EPISODE 02",
    title: "MY ORIGINALS",
    subtitle: "5 Live Products • Studio, SFX, 3D",
    targetSection: "originals",
    watermark: "★",
    gradient: "from-[#E50914]/55 via-rose-950/80 to-[#111118]",
    accent: "#E50914",
    duration: "5 Originals",
  },
  {
    id: "ep-03",
    number: "EPISODE 03",
    title: "SKILL UNIVERSE",
    subtitle: "5 Genres • AI, Media, 3D & Cloud",
    targetSection: "skills",
    watermark: "{ }",
    gradient: "from-sky-500/45 via-slate-900/85 to-[#111118]",
    accent: "#38BDF8",
    duration: "23 Skills",
  },
  {
    id: "ep-04",
    number: "EPISODE 04",
    title: "THE JOURNEY",
    subtitle: "5 Seasons • From Code to Founder",
    targetSection: "journey",
    watermark: "S05",
    gradient: "from-amber-500/45 via-stone-900/85 to-[#111118]",
    accent: "#F59E0B",
    duration: "15 Episodes",
  },
  {
    id: "ep-05",
    number: "EPISODE 05",
    title: "LET'S BUILD",
    subtitle: "Collaborate • Advisory & Products",
    targetSection: "contact",
    watermark: "→",
    gradient: "from-emerald-500/40 via-zinc-900/85 to-[#111118]",
    accent: "#10B981",
    duration: "Direct line",
  },
];

export const SCREENPLAY_DATA = {
  experience: [
    {
      role: "Founder & Principal Engineer — SoupUp AI",
      period: "2024 – Present",
      bullets: [
        "Architected SoupUp Studio (studio.soupup.ai): multi-model AI video & UGC ad production platform with 418+ actors, node-based DAG workflows, 22-language voiceover mastering (-14 LUFS), and zero-downtime Oracle ARM64 blue/green deployments.",
        "Built & shipped SoupUp SFX (sfx.soupup.ai): 506 loudness-normalized SFX & Indian meme videos plus a zero-auth remote MCP server for AI video agents.",
        "Engineered Crucible (crucible.soupup.ai) venture assay engine and 60 FPS WebGL architectural visualization showcases (demos.soupup.ai).",
      ],
    },
    {
      role: "Full-Stack & Spatial Web Engineer — Independent & Client Builds",
      period: "2021 – 2024",
      bullets: [
        "Delivered production Next.js, TypeScript, PostgreSQL, and Three.js / React Three Fiber web applications for luxury real estate, D2C brands, and SaaS teams.",
        "Designed automated media pipelines (FFmpeg, Cloudflare R2, BullMQ, Redis) and real-time analytics/alerting telemetry.",
      ],
    },
  ],
  originalsList: [
    {
      name: "SoupUp Studio",
      stack: "Next.js, TypeScript, PostgreSQL, Redis, FFmpeg, Gemini, fal.ai",
      year: "2026",
    },
    {
      name: "SoupUp SFX + MCP Server",
      stack: "Cloudflare Workers, R2, EBU R128 FFmpeg, Model Context Protocol",
      year: "2026",
    },
    {
      name: "Crucible Venture Assay",
      stack: "Next.js, Multi-Lens LLM Orchestration, Structured Scoring",
      year: "2026",
    },
    {
      name: "Surya Haveli & Prestige 3D Tours",
      stack: "Three.js, React Three Fiber, GLSL, Draco/KTX2, 60 FPS WebGL",
      year: "2025",
    },
  ],
  highlights: [
    {
      title: "Zero-Downtime ARM64 Infrastructure",
      detail: "Self-managed Oracle Cloud ARM64 blue/green CI/CD via GHCR, Docker Compose, Nginx & Cloudflare Tunnel.",
    },
    {
      title: "Multi-Provider AI Routing & Unit Economics",
      detail: "Fail-closed smart routing across Gemini, fal.ai, WaveSpeed, ElevenLabs, and Sarvam with >=25% enforced gross margin.",
    },
    {
      title: "Broadcast-Grade Automated Media Engine",
      detail: "Custom FFmpeg DAG stitcher with -14 LUFS loudness mastering, voiceover-first pacing, and safe-zone ASS captions.",
    },
    {
      title: "60 FPS WebGL Performance Engineering",
      detail: "Instanced meshes, KTX2/WebP compression, and frameloop throttling for buttery architectural walkthroughs on mobile & laptop iGPUs.",
    },
  ],
  systemsLine:
    "Next.js • React • TypeScript • Node.js • Python • Three.js / R3F • PostgreSQL • Redis / BullMQ • FFmpeg • Docker • Cloudflare Workers & R2 • Google Cloud APIs • MCP",
  stats: [
    { value: "6+", label: "ORIGINALS" },
    { value: "506+", label: "FREE SFX" },
    { value: "60 FPS", label: "WEBGL" },
  ],
};

export const SKILL_GENRES: SkillGenre[] = [
  {
    id: "ai-media",
    label: "AI & MEDIA PIPELINES",
    subtitle: "6 skills · Generative video, audio & agents",
    summary: "AI & Media — End-to-end generative pipelines from prompt to -14 LUFS master",
    skills: [
      {
        code: "FF",
        name: "FFmpeg Mastering",
        primary: true,
        proof: "SoupUp Studio DAG Stitcher • -14 LUFS loudnorm, xfade, ASS captions, SFX normalization",
        level: "Production Core",
      },
      {
        code: "GM",
        name: "Gemini 3.x & Maps Grounding",
        primary: true,
        proof: "SoupUp Studio Director & URL Scraper • Multimodal vision + Places API grounding",
        level: "Production Core",
      },
      {
        code: "MCP",
        name: "Model Context Protocol",
        proof: "sfx.soupup.ai/mcp • Zero-auth remote MCP server for AI video agents",
        level: "Shipped Live",
      },
      {
        code: "AI",
        name: "Vercel AI SDK & Tool Agents",
        proof: "SoupUp Agentic Remake & Workflow Architect • Streaming tool loops & steering",
        level: "Production Core",
      },
      {
        code: "VO",
        name: "ElevenLabs & Sarvam TTS",
        proof: "22-language UGC voiceovers (12 Indian + 10 Global) + acoustic room matching",
        level: "Production Core",
      },
      {
        code: "VID",
        name: "Wan 3.0 / Seedance / Kling",
        proof: "Multi-provider video routing (fal.ai, WaveSpeed, Ark) with fail-closed fallback",
        level: "Production Core",
      },
    ],
  },
  {
    id: "frontend-3d",
    label: "FRONTEND & 3D WEBGL",
    subtitle: "5 skills · Cinematic UI & real-time 3D",
    summary: "Frontend & 3D — 60 FPS interactive canvases & high-craft streaming interfaces",
    skills: [
      {
        code: "RE",
        name: "React 19 & Next.js",
        primary: true,
        proof: "SoupUp Studio App Router • SSR, streaming AI UI, React Flow node canvas",
        level: "Primary Stack",
      },
      {
        code: "3D",
        name: "Three.js & R3F",
        primary: true,
        proof: "Surya Haveli & Prestige Nautilus • 60 FPS architectural walkthroughs & custom shaders",
        level: "Primary Stack",
      },
      {
        code: "FM",
        name: "Framer Motion & GSAP",
        proof: "Netflix-grade transitions, shared layout animations & choreographed scroll rails",
        level: "Production Core",
      },
      {
        code: "TW",
        name: "Tailwind CSS v4",
        proof: "Design systems across soupup.ai, studio.soupup.ai, sfx.soupup.ai & demos",
        level: "Primary Stack",
      },
      {
        code: "AS",
        name: "Astro Static Sites",
        proof: "soupup.ai marketing hub • Zero-JS static edge builds deployed to Cloudflare",
        level: "Production Core",
      },
    ],
  },
  {
    id: "languages",
    label: "LANGUAGES",
    subtitle: "4 skills · TypeScript is the primary language",
    summary: "Languages — TypeScript across full-stack, Python for tooling & automation",
    skills: [
      {
        code: "TS",
        name: "TypeScript",
        primary: true,
        proof: "Strict-mode monorepo powering SoupUp Studio, DAG engine, billing & workers",
        level: "Primary",
      },
      {
        code: "PY",
        name: "Python",
        proof: "Media processing scripts, Blender 3D automation, GA4/ops tooling",
        level: "Production",
      },
      {
        code: "SQL",
        name: "PostgreSQL / SQL",
        proof: "Atomic credit ledgers, idempotent payment webhooks & workflow persistence",
        level: "Production",
      },
      {
        code: "SH",
        name: "Bash & Linux Ops",
        proof: "Blue/green zero-downtime deployment scripts, Oracle VPS & Docker orchestration",
        level: "Production",
      },
    ],
  },
  {
    id: "backend",
    label: "BACKEND & PAYMENTS",
    subtitle: "4 skills · Scalable APIs & billing",
    summary: "Backend — Durable queues, atomic wallets & global/India payment rails",
    skills: [
      {
        code: "ND",
        name: "Node.js Runtime",
        primary: true,
        proof: "High-concurrency media workers, BullMQ job runners & SSE streaming routes",
        level: "Primary",
      },
      {
        code: "BQ",
        name: "Redis & BullMQ",
        proof: "Durable background render queues, distributed rate limits & alert deduplication",
        level: "Production Core",
      },
      {
        code: "PAY",
        name: "Razorpay & Polar",
        proof: "Dual India (UPI/INR) + Global (USD) subscriptions, atomic credit grants & receipts",
        level: "Shipped Live",
      },
      {
        code: "SEC",
        name: "Auth, OAuth & Webhooks",
        proof: "Signed HMAC sessions, Google OAuth, OTP verification & in-app browser guards",
        level: "Production Core",
      },
    ],
  },
  {
    id: "infra",
    label: "INFRA & CLOUD",
    subtitle: "4 skills · Edge static & ARM64 servers",
    summary: "Infra & Cloud — Lean, fast, zero-bloat cloud architecture",
    skills: [
      {
        code: "CF",
        name: "Cloudflare Workers & R2",
        primary: true,
        proof: "soupup.ai, sfx.soupup.ai, studio-media.soupup.ai R2 CDN & Dynamic Redirects",
        level: "Production Core",
      },
      {
        code: "DK",
        name: "Docker & GHCR CI/CD",
        proof: "GitHub Actions ARM64 multi-stage builds + blue/green Nginx cutovers on Oracle",
        level: "Production Core",
      },
      {
        code: "OBS",
        name: "Grafana, Loki & GA4 API",
        proof: "Live server telemetry, Uptime Kuma, GA4 Data API scripts & 24/7 Telegram alerts",
        level: "Production Core",
      },
      {
        code: "GCP",
        name: "Google Cloud APIs",
        proof: "Places API (New), Analytics Data API, Drive Picker & OAuth 2.0 integrations",
        level: "Production Core",
      },
    ],
  },
];

export const ORIGINALS: OriginalProject[] = [
  {
    id: "soupup-studio",
    title: "SOUPUP STUDIO",
    tagline: "AI Video & UGC Ad Production Platform",
    category: "AI VIDEO · SAAS · NODE WORKFLOWS",
    year: "2026",
    description:
      "Turn any product URL, Google Maps link, or script into a broadcast-ready 1080p commercial Reel in 60 seconds — complete with 418+ licensed actors, 30 visual ComfyUI-style workflows, 22-language voices, and -14 LUFS FFmpeg mastering.",
    highlights: [
      "30 visual node-based DAG workflows + 1-click Workflow App Mode (including Google Business → 5-Shot Local Reels)",
      "Multi-provider AI routing across Gemini 3.x, fal.ai, WaveSpeed, ElevenLabs & Sarvam with fail-closed cost guards",
      "Dual Razorpay (INR/UPI) + Polar (Global USD) billing with atomic credit ledger & automatic refunds on failures",
      "Zero-downtime ARM64 blue/green deployments on Oracle Cloud with 24/7 Telegram balance & usage alerts",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "FFmpeg", "Gemini 3.x", "Cloudflare R2"],
    liveUrl: "https://studio.soupup.ai",
    githubUrl: "https://github.com/weardo",
    theme: "crimson",
    artGlyph: "studio",
    metrics: [
      { label: "AI Actors", value: "418+" },
      { label: "Workflows", value: "30" },
      { label: "Audio Master", value: "-14 LUFS" },
    ],
  },
  {
    id: "soupup-sfx",
    title: "SOUPUP SFX & MCP",
    tagline: "506 Free Normalized Sound Effects + AI Agent MCP Server",
    category: "AUDIO INFRA · MCP · CREATOR TOOLS",
    year: "2026",
    description:
      "A zero-ads, no-login sound effects & Indian meme video library engineered for Reels/Shorts editors — paired with a zero-auth remote MCP server at sfx.soupup.ai/mcp so AI video agents can search and pull mastered audio directly.",
    highlights: [
      "506 curated, EBU R128 loudness-normalized audio assets (320 CC0 WAVs, 83 Indian meme SFX, 32 Reels/YT WAVs) + 40 MP4 meme clips",
      "Live interactive waveform auditioning and instant WAV/MP3/MP4/ZIP downloads on Cloudflare edge",
      "Remote zero-auth Model Context Protocol (MCP) endpoint enabling autonomous AI video editors to score scenes",
    ],
    stack: ["Cloudflare Workers", "Cloudflare R2", "FFmpeg EBU R128", "MCP", "TypeScript"],
    liveUrl: "https://sfx.soupup.ai",
    theme: "amber",
    artGlyph: "sfx",
    metrics: [
      { label: "Curated SFX", value: "506" },
      { label: "Ads / Logins", value: "Zero" },
      { label: "Agent API", value: "Live MCP" },
    ],
  },
  {
    id: "crucible",
    title: "CRUCIBLE ASSAY",
    tagline: "10-Lens Venture Thesis & Startup Validation Engine",
    category: "AI STRATEGY · SAAS · VENTURE ANALYSIS",
    year: "2026",
    description:
      "Pressure-tests raw startup ideas across ten structured analytical lenses — market timing, moat durability, distribution loops, unit economics, and execution risks — delivering an investor-grade dossier in minutes.",
    highlights: [
      "Structured multi-lens LLM evaluation pipeline scoring defensibility, GTM wedges, and hidden failure modes",
      "Clean executive dossier view built for founders validating ideas before burning months of engineering time",
      "Hosted on self-managed Oracle ARM64 infrastructure behind Cloudflare Tunnel & Grafana telemetry",
    ],
    stack: ["Next.js", "TypeScript", "Gemini", "PostgreSQL", "Docker", "Cloudflare"],
    liveUrl: "https://crucible.soupup.ai",
    theme: "cyan",
    artGlyph: "crucible",
    metrics: [
      { label: "Lenses", value: "10" },
      { label: "Turnaround", value: "< 2 min" },
      { label: "Runtime", value: "Oracle ARM" },
    ],
  },
  {
    id: "spatial-3d",
    title: "SURYA HAVELI 3D",
    tagline: "60 FPS Real-Time Architectural WebGL Experiences",
    category: "3D WEBGL · THREE.JS · SPATIAL WEB",
    year: "2025",
    description:
      "Photorealistic interactive architectural walkthroughs and luxury real-estate configurators running smoothly at 60 FPS on integrated laptop GPUs and mobile browsers — zero plugins, instant web link.",
    highlights: [
      "Battle-tested 60 FPS React Three Fiber optimization standard: instancing, KTX2/WebP textures, baked lighting & adaptive DPR",
      "Interactive room-to-room camera transitions, lighting/material toggles, and spatial annotations",
      "Engineered for luxury hospitality & real-estate sales decks across mobile and desktop",
    ],
    stack: ["Three.js", "React Three Fiber", "GLSL", "Blender", "Vite", "TypeScript"],
    liveUrl: "https://demos.soupup.ai",
    theme: "violet",
    artGlyph: "webgl",
    metrics: [
      { label: "Frame Rate", value: "60 FPS" },
      { label: "Device Target", value: "Mobile + iGPU" },
      { label: "Install", value: "Zero" },
    ],
  },
  {
    id: "soupup-ops",
    title: "SOUPUP OPS ENGINE",
    tagline: "Zero-Downtime Infra, GA4 Forensics & Telegram Ops",
    category: "DEVOPS · AUTOMATION · OBSERVABILITY",
    year: "2026",
    description:
      "End-to-end solo-founder operations stack: automated GHCR ARM64 blue/green cutovers, direct GA4 Data API crawler-vs-human attribution, and 24/7 Telegram alerts for AI provider balances, signups, renders, and payments.",
    highlights: [
      "Blue/green zero-downtime Oracle Cloud deployments with automated PostgreSQL migrations & health-gated Nginx reloads",
      "Real-time Telegram alerts on low/exhausted balances, every AI render spend, new signups, and Razorpay/Polar payments",
      "Zero-dependency GA4 Data API forensics separating real humans from Meta/AWS link-preview crawlers",
    ],
    stack: ["Docker", "Nginx", "GitHub Actions", "Grafana", "GA4 Data API", "Telegram Bot"],
    liveUrl: "https://status.soupup.ai",
    theme: "emerald",
    artGlyph: "ops",
    metrics: [
      { label: "Deploy Downtime", value: "0 sec" },
      { label: "Monitoring", value: "24/7 Phone" },
      { label: "Static Cost", value: "$0 / mo" },
    ],
  },
];

export const JOURNEY_SEASONS: JourneySeason[] = [
  {
    id: "s01",
    seasonCode: "SEASON 01",
    shortLabel: "The Beginning",
    title: "S01 · FIRST PRINCIPLES",
    period: "2021 · 3 Episodes",
    synopsis:
      "Falling down the rabbit hole of web systems, interactive graphics, and shipping fast without waiting for permission.",
    episodes: [
      {
        code: "S01 · EPISODE 01",
        num: "E01",
        title: "HELLO WORLD TO REAL APPS",
        year: "2021",
        description:
          "Built the first production full-stack web apps from scratch — obsessing over clean UI, fast load times, and shipping directly to real users.",
        tags: ["JavaScript", "React", "Node.js"],
        accent: "violet",
      },
      {
        code: "S01 · EPISODE 02",
        num: "E02",
        title: "SYSTEMS & DATABASES",
        year: "2022",
        description:
          "Moved beyond CRUD into relational modeling, auth security, payment state machines, and resilient API design.",
        tags: ["TypeScript", "PostgreSQL", "REST"],
        accent: "cyan",
      },
      {
        code: "S01 · EPISODE 03",
        num: "E03",
        title: "DESIGNING FOR CRAFT",
        year: "2022",
        description:
          "Developed a sharp eye for editorial typography, micro-interactions, and interfaces that feel alive rather than template-built.",
        tags: ["UI/UX", "Tailwind", "Motion"],
        accent: "crimson",
      },
    ],
  },
  {
    id: "s02",
    seasonCode: "SEASON 02",
    shortLabel: "Cloud & Scale",
    title: "S02 · CLOUD & INFRASTRUCTURE",
    period: "2023 · 3 Episodes",
    synopsis:
      "Taking full ownership of the metal — Linux servers, containers, reverse proxies, and edge CDN infrastructure.",
    episodes: [
      {
        code: "S02 · EPISODE 01",
        num: "E01",
        title: "DOCKER & ARM64 OPS",
        year: "2023",
        description:
          "Mastered multi-stage Docker builds, Nginx routing, Redis queues, and self-hosted PostgreSQL on lean ARM64 cloud servers.",
        tags: ["Docker", "Linux", "Nginx"],
        accent: "emerald",
      },
      {
        code: "S02 · EPISODE 02",
        num: "E02",
        title: "EDGE AT ZERO COST",
        year: "2023",
        description:
          "Adopted Cloudflare Workers, R2 object storage, and Tunnels to serve global media and static web apps with near-zero latency and cost.",
        tags: ["Cloudflare", "R2", "Workers"],
        accent: "amber",
      },
      {
        code: "S02 · EPISODE 03",
        num: "E03",
        title: "OBSERVABILITY FIRST",
        year: "2024",
        description:
          "Wired Prometheus, Grafana, Loki, and Uptime Kuma so every service reports health, latency, and errors before users notice.",
        tags: ["Grafana", "Loki", "Uptime Kuma"],
        accent: "cyan",
      },
    ],
  },
  {
    id: "s03",
    seasonCode: "SEASON 03",
    shortLabel: "Real-Time 3D",
    title: "S03 · SPATIAL 3D & WEBGL",
    period: "2024–2025 · 3 Episodes",
    synopsis:
      "Pushing browser GPUs to render photorealistic architecture and interactive 3D worlds at locked 60 FPS.",
    episodes: [
      {
        code: "S03 · EPISODE 01",
        num: "E01",
        title: "SURYA HAVELI 3D",
        year: "2025",
        description:
          "Crafted an interactive 3D architectural visualization experience combining Blender asset pipelines with React Three Fiber.",
        tags: ["Three.js", "R3F", "Blender"],
        accent: "violet",
      },
      {
        code: "S03 · EPISODE 02",
        num: "E02",
        title: "THE 60 FPS STANDARD",
        year: "2025",
        description:
          "Codified a strict WebGL performance playbook — instanced geometry, Draco/KTX2 textures, and shader tuning for mobile & iGPUs.",
        tags: ["WebGL", "GLSL", "Optimization"],
        accent: "cyan",
      },
      {
        code: "S03 · EPISODE 03",
        num: "E03",
        title: "DEMOS.SOUPUP.AI",
        year: "2025",
        description:
          "Launched a dedicated interactive showcase portal demonstrating real-time spatial web experiences straight in the browser.",
        tags: ["Spatial Web", "Vite", "Cloudflare"],
        accent: "amber",
      },
    ],
  },
  {
    id: "s04",
    seasonCode: "SEASON 04",
    shortLabel: "Building SoupUp",
    title: "S04 · BUILDING REAL PRODUCTS",
    period: "2026 · 3 Episodes",
    synopsis:
      "Launching the SoupUp AI ecosystem — commercial AI video production, loudness-mastered SFX + MCP, and venture analysis.",
    episodes: [
      {
        code: "S04 · EPISODE 01",
        num: "E01",
        title: "SOUPUP STUDIO",
        year: "2026",
        description:
          "Shipped a full commercial AI video & UGC ad studio with 418+ actors, 30 visual node workflows, Google Maps → Local Reels, and -14 LUFS mastering.",
        tags: ["Next.js", "FFmpeg", "Gemini 3.x"],
        accent: "crimson",
      },
      {
        code: "S04 · EPISODE 02",
        num: "E02",
        title: "SOUPUP SFX & MCP",
        year: "2026",
        description:
          "Curated and EBU-R128 normalized 506 sound effects + 40 Indian meme clips with a zero-auth remote MCP server for AI agents.",
        tags: ["MCP", "Cloudflare R2", "Audio DSP"],
        accent: "amber",
      },
      {
        code: "S04 · EPISODE 03",
        num: "E03",
        title: "CRUCIBLE & OPS",
        year: "2026",
        description:
          "Launched Crucible 10-lens venture validation alongside 24/7 Telegram provider balance & usage telemetry across the entire SoupUp fleet.",
        tags: ["AI Agents", "GA4 API", "Telegram Ops"],
        accent: "cyan",
      },
    ],
  },
  {
    id: "s05",
    seasonCode: "SEASON 05",
    shortLabel: "What's Next",
    title: "S05 · DISTRIBUTION & SCALE",
    period: "Now · 3 Episodes",
    synopsis:
      "Scaling SoupUp Studio to creators, local businesses, and D2C brands worldwide — and collaborating with ambitious builders.",
    episodes: [
      {
        code: "S05 · EPISODE 01",
        num: "E01",
        title: "1-CLICK WORKFLOW APPS",
        year: "Now",
        description:
          "Turning complex multi-model AI video DAGs into dead-simple 1-click apps for local businesses, agencies, and performance marketers.",
        tags: ["Workflow Apps", "Local Reels", "UGC"],
        accent: "crimson",
      },
      {
        code: "S05 · EPISODE 02",
        num: "E02",
        title: "CREATOR DISTRIBUTION",
        year: "Now",
        description:
          "Dogfooding SoupUp Studio daily with Before → After Reels, free FFmpeg/AI cheat sheets at soupup.ai/free, and creator partnerships.",
        tags: ["Growth", "Reels", "Open Resources"],
        accent: "amber",
      },
      {
        code: "S05 · EPISODE 03",
        num: "E03",
        title: "NEXT COLLABORATION",
        year: "Open",
        description:
          "Always excited to partner on ambitious AI video infrastructure, custom 3D web showcases, or high-impact founding engineering challenges.",
        tags: ["Partnerships", "Enterprise", "Build"],
        accent: "emerald",
      },
    ],
  },
];
