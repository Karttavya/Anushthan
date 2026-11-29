/**
 * Synthesizes a gentle resonant temple ghanti (bell) chime using Web Audio API
 * so Vidhi mode works completely offline with zero external audio assets.
 */
export function playTempleBell(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const partials = [
      { freq: 528, gain: 0.22, decay: 2.4 },
      { freq: 1056, gain: 0.11, decay: 1.8 },
      { freq: 1588, gain: 0.06, decay: 1.2 },
    ];

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(p.gain, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    }
  } catch {
    // Audio playback may be blocked if user hasn't interacted yet; ignore safely.
  }
}
