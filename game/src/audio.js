// audio.js — tiny WebAudio bells, no sound files.
// Finds climb a pentatonic ladder with the combo; misses thud softly.

let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, when, length, type = "sine", gain = 0.16) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const start = ac.currentTime + when;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(amp).connect(ac.destination);
  osc.start(start);
  osc.stop(start + length + 0.05);
}

const LADDER = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

export function playFind(comboStep) {
  const note = LADDER[Math.min(comboStep, LADDER.length - 1)];
  tone(note, 0, 0.5, "sine", 0.18);
  tone(note * 2, 0.02, 0.34, "triangle", 0.07);
}

export function playMiss() {
  tone(164.81, 0, 0.28, "triangle", 0.14);
  tone(155.56, 0.07, 0.3, "triangle", 0.1);
}

export function playHint() {
  tone(1567.98, 0, 0.4, "sine", 0.1);
  tone(2093.0, 0.12, 0.45, "sine", 0.08);
}

export function playSceneClear() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.65, "sine", 0.16));
}

export function playTimeUp() {
  [392.0, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.18, 0.55, "triangle", 0.14));
}

export function setSoundEnabled(on) {
  enabled = on;
  if (on) ensureContext();
}
