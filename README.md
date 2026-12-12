# NETFLIX-STYLE STREAMING PORTFOLIO ("THE SERIES")

A **100% static (\$0/month, zero backend server)** interactive Netflix-inspired personal portfolio built with **React 19, TypeScript, Tailwind CSS v4, and Framer Motion**.

Created by **Abhishek Janjalkar** ([@soupup.ai](https://www.instagram.com/soupup.ai) · [soupup.ai](https://soupup.ai)).

---

## Features

- **Cinema Opening Splash** — Letter-by-letter masked title reveal, crimson rim-lit portrait stage with pointer parallax, floating embers, Web Audio synthesized `"ta-dum"` bass intro chord, and `SKIP INTRO`.
- **"Who's watching?" Profile Switcher** — 4 audience profiles (`MAIN`, `Founder / Client`, `Engineer`, `Creator`) that dynamically reorder page sections and persist in `localStorage`.
- **Parallax Hero Billboard + Live HUD Telemetry** — Multi-layer scroll parallax, live `24fps` timecode, animated `-14 LUFS` audio VU meter, `60 FPS` frame-pacing sparkline, and odometer rolling counters.
- **Continue Exploring Row** — Tracks watched sections via scroll progress and saves episode progress bars locally.
- **The Screenplay + Built-In 1-Page PDF Export** — Editorial 3-column summary with animated SVG radial arc gauges and a `@media print` stylesheet so **Download PDF** exports a crisp 1-page resume directly from the browser.
- **My Skill Universe** — Interactive genre switcher with 5-bar mastery signal indicators and a live production proof console.
- **Originals Carousel + Detail Modals** — Color-graded widescreen posters with custom animated vector canvases and a live crimson scroll rail.
- **My Journey (Seasons & Episodes)** — Spring-animated season pill switcher with parallax episode watermarks.

---

## Quick Start (2 Minutes)

```bash
git clone https://github.com/weardo/netflix-series-portfolio.git
cd netflix-series-portfolio
npm install
npm run dev
```

---

## Make It Yours

1. **Edit your info, projects, skills, and seasons** in one single file:
   - `src/data/portfolio.ts`
2. **Swap your portrait & avatar:**
   - Replace `public/portrait-cinema.webp` (3:4 dark studio portrait) and `public/avatar-main.webp` (1:1 profile avatar).
3. **Deploy for \$0/month (100% Static):**
   - **Cloudflare Workers Static Assets:** `npm run build && npx wrangler deploy`
   - **Vercel / Netlify / GitHub Pages:** Connect repo → Build command `npm run build`, Output directory `dist`.

---

## Built With

- React 19 + TypeScript + Vite 6
- Tailwind CSS v4
- Framer Motion 12
- Lucide React

If you build something cool with this template, tag **[@soupup.ai](https://www.instagram.com/soupup.ai)** on Instagram — or check out our AI video studio at **[studio.soupup.ai](https://studio.soupup.ai)**!
