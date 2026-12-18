// Tiny WebAudio synth: pour, clink, thud and a win arpeggio.
// No audio files; everything is oscillators and filtered noise.

let ctx = null;
let enabled = true;

export function setSound(on) { enabled = on; }
export function soundOn() { return enabled; }

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, dur, type = "sine", gain = 0.12, when = 0, slideTo = null) {
  if (!enabled) return;
  const ac = ensure();
  if (!ac) return;
  const t = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export const sfx = {
  play() { tone(520, 0.12, "triangle", 0.1, 0, 780); },
  hit() { tone(160, 0.18, "square", 0.08, 0, 70); tone(900, 0.06, "sine", 0.05, 0.02); },
  block() { tone(300, 0.14, "triangle", 0.1, 0, 420); },
  hurt() { tone(220, 0.22, "sawtooth", 0.07, 0, 110); },
  draw() { tone(660, 0.08, "sine", 0.06, 0, 880); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.28, "triangle", 0.11, i * 0.11)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, "triangle", 0.1, i * 0.13)); },
};
