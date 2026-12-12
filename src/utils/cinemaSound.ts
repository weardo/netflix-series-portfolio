// Zero-dependency Web Audio synthesizer for subtle Netflix-inspired intro bass chord & UI ticks
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Plays a warm, cinematic two-pulse low bass "ta-dum" swell when clicking PLAY.
 */
export function playCinemaIntroChord(muted = false): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    const triggerPulse = (startOffset: number, dur: number, freqs: number[], gainPeak: number) => {
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now + startOffset);
      master.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.04);
      master.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(620, now + startOffset);
      filter.frequency.exponentialRampToValueAtTime(160, now + startOffset + dur);

      master.connect(filter);
      filter.connect(ctx.destination);

      for (const f of freqs) {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, now + startOffset);
        osc.connect(master);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + dur + 0.05);
      }
    };

    // Pulse 1 ("ta-") + Pulse 2 ("-dum" deep resonant chord)
    triggerPulse(0, 0.28, [73.42, 146.83], 0.12);
    triggerPulse(0.24, 1.35, [55.0, 110.0, 164.81, 220.0], 0.16);
  } catch {
    // Never break UI if audio playback is blocked
  }
}

export function playSoftTick(muted = false): void {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.045);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  } catch {
    // Ignore
  }
}
