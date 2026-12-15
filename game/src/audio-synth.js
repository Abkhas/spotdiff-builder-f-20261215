// Tiny WebAudio synth: auction bell, find chime, burn thud, birdsong.
// No audio files; everything is oscillators created on first input.
let ctx = null;
function ensure() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}
function tone(freq, dur, type = "sine", gain = 0.08, when = 0) {
  const c = ensure(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.value = freq;
  const t = c.currentTime + when;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur);
}
export const sfx = {
  find(streak) { tone(660 + streak * 40, 0.18, "triangle", 0.1); tone(990 + streak * 40, 0.24, "sine", 0.07, 0.07); },
  burn() { tone(160, 0.3, "sawtooth", 0.06); tone(110, 0.4, "sine", 0.09, 0.05); },
  bell() { tone(1568, 0.5, "sine", 0.09); tone(2093, 0.35, "sine", 0.05, 0.02); },
  claim() { tone(880, 0.15, "square", 0.04); tone(587, 0.25, "square", 0.04, 0.12); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, "triangle", 0.09, i * 0.13)); }
};
