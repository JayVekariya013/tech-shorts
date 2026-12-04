// node scripts/make-audio.mjs            -> music for every episode in MOODS that has none yet (+ the sound effects)
// node scripts/make-audio.mjs e01        -> (re)make music for one episode
// node scripts/make-audio.mjs --force    -> remake everything
// Music is synthesised here from a seed (no samples, no licences): soft pad + pluck arpeggio + bass,
// with light drums for the energetic moods. Output: public/music/eNN.wav, public/sfx/*.wav.
// The music is mixed quietly under the voice in the video (see MUSIC_VOLUME in src/lib/Episode.tsx).
import { existsSync, readFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { writeWav } from "./lib/wav.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const RATE = 44100;

// One entry per episode. Give each a NEW seed so no two videos sound the same.
// mood: curious | upbeat | mysterious | calm | tense
export const MOODS = {
  e00: { seed: 101, mood: "curious" },
  e01: { seed: 217, mood: "mysterious" },
  e02: { seed: 342, mood: "tense" },
  e03: { seed: 468, mood: "curious" },
  e04: { seed: 593, mood: "mysterious" },
  e06: { seed: 846, mood: "tense" },
  e07: { seed: 927, mood: "calm" },
  e08: { seed: 1063, mood: "mysterious" },
  e09: { seed: 1189, mood: "mysterious" },
  e10: { seed: 1312, mood: "tense" },
  e11: { seed: 1447, mood: "mysterious" },
  e12: { seed: 1583, mood: "tense" },
  e13: { seed: 1721, mood: "tense" },
  e14: { seed: 1867, mood: "tense" },
  e15: { seed: 2003, mood: "mysterious" },
  e16: { seed: 2141, mood: "tense" },
  e17: { seed: 2279, mood: "mysterious" },
  e18: { seed: 2417, mood: "calm" },
  e19: { seed: 2557, mood: "mysterious" },
  e20: { seed: 2693, mood: "tense" },
  e21: { seed: 2837, mood: "mysterious" },
  e22: { seed: 2971, mood: "tense" },
  e23: { seed: 3109, mood: "mysterious" },
  e24: { seed: 3253, mood: "tense" },
  e25: { seed: 3397, mood: "tense" },
  e26: { seed: 3541, mood: "mysterious" },
  e27: { seed: 3689, mood: "tense" },
  e28: { seed: 3821, mood: "calm" },
  e29: { seed: 3967, mood: "mysterious" },
};

const PRESETS = {
  curious:    { bpm: 96,  scale: [0, 2, 4, 6, 7, 9, 11], root: 57, progs: [[0, 4, 5, 3], [0, 5, 3, 4], [0, 2, 5, 4]], drums: 0.5, arp: 1 },
  upbeat:     { bpm: 112, scale: [0, 2, 4, 5, 7, 9, 11], root: 60, progs: [[0, 4, 5, 3], [0, 3, 4, 4], [5, 3, 0, 4]], drums: 1, arp: 1 },
  mysterious: { bpm: 84,  scale: [0, 2, 3, 5, 7, 8, 10], root: 55, progs: [[0, 5, 6, 4], [0, 6, 5, 4], [0, 3, 5, 6]], drums: 0.3, arp: 0.7 },
  calm:       { bpm: 76,  scale: [0, 2, 4, 5, 7, 9, 11], root: 58, progs: [[0, 3, 0, 4], [0, 5, 3, 4], [3, 4, 0, 0]], drums: 0, arp: 0.6 },
  tense:      { bpm: 104, scale: [0, 2, 3, 5, 7, 8, 11], root: 53, progs: [[0, 0, 5, 4], [0, 6, 5, 4], [0, 3, 4, 4]], drums: 0.8, arp: 1 },
};

const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const TAU = Math.PI * 2;

function note(buf, start, dur, freq, { vol = 0.2, attack = 0.01, release = 0.2, shape = "tri", detune = 0 } = {}) {
  const a = Math.floor(start * RATE), n = Math.floor((dur + release) * RATE);
  for (let i = 0; i < n && a + i < buf.length; i++) {
    const t = i / RATE;
    const env = t < attack ? t / attack : t < dur ? 1 : Math.max(0, 1 - (t - dur) / release);
    let s = 0;
    for (const d of detune ? [-detune, 0, detune] : [0]) {
      const ph = (t * freq * (1 + d)) % 1;
      s += shape === "sine" ? Math.sin(TAU * ph) : shape === "tri" ? 1 - 4 * Math.abs(ph - 0.5) : Math.sin(TAU * ph) + 0.3 * Math.sin(TAU * ph * 2) * Math.exp(-t * 8);
    }
    buf[a + i] += (s / (detune ? 3 : 1)) * env * vol;
  }
}
function pluck(buf, start, freq, vol) {
  const a = Math.floor(start * RATE), n = Math.floor(0.6 * RATE);
  for (let i = 0; i < n && a + i < buf.length; i++) {
    const t = i / RATE, ph = t * freq;
    buf[a + i] += (Math.sin(TAU * ph) + 0.4 * Math.sin(TAU * ph * 2) + 0.15 * Math.sin(TAU * ph * 3)) * Math.exp(-t * 7) * Math.min(1, t * 400) * vol;
  }
}
function kick(buf, start, vol) {
  const a = Math.floor(start * RATE), n = Math.floor(0.25 * RATE);
  for (let i = 0; i < n && a + i < buf.length; i++) { const t = i / RATE; buf[a + i] += Math.sin(TAU * (50 * t + 60 * (1 - Math.exp(-t * 30)) / 30)) * Math.exp(-t * 14) * vol; }
}
function hat(buf, start, vol, r) {
  const a = Math.floor(start * RATE), n = Math.floor(0.05 * RATE); let prev = 0;
  for (let i = 0; i < n && a + i < buf.length; i++) { const x = r() * 2 - 1, hp = x - prev; prev = x; buf[a + i] += hp * Math.exp(-(i / RATE) * 90) * vol; }
}
function lowpass(buf, amount) { let y = 0; for (let i = 0; i < buf.length; i++) { y += amount * (buf[i] - y); buf[i] = y; } }

function makeMusic(ep, { seed, mood }, seconds) {
  const P = PRESETS[mood] || PRESETS.curious, r = rng(seed);
  const beat = 60 / P.bpm, bar = beat * 4, prog = P.progs[Math.floor(r() * P.progs.length)];
  const root = P.root + Math.floor(r() * 5) - 2;
  const deg = (d, oct = 0) => root + 12 * oct + P.scale[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7);
  const pattern = [0, 2, 4, 2, 7, 4, 2, 4].map((x) => (r() < 0.3 ? [0, 2, 4, 7][Math.floor(r() * 4)] : x));
  const pad = new Float32Array(Math.ceil((seconds + 2) * RATE)), lead = new Float32Array(pad.length), drums = new Float32Array(pad.length);
  for (let b = 0; b * bar < seconds; b++) {
    const t = b * bar, c = prog[b % prog.length];
    for (const k of [0, 2, 4]) note(pad, t, bar, hz(deg(c + k)), { vol: 0.09, attack: 0.4, release: 0.6, shape: "sine", detune: 0.003 });
    note(pad, t, beat * 1.8, hz(deg(c, -1)), { vol: 0.22, attack: 0.02, release: 0.2, shape: "sine" });
    note(pad, t + beat * 2, beat * 1.8, hz(deg(c, -1)), { vol: 0.18, attack: 0.02, release: 0.2, shape: "sine" });
    const intro = b === 0 && r() < 0.5; // sometimes the arp waits a bar
    if (!intro) for (let s = 0; s < 8; s++) if (r() < 0.85 * P.arp) pluck(lead, t + s * beat / 2, hz(deg(c + pattern[s], 1)), 0.07);
    if (P.drums > 0 && b > 0) for (let q = 0; q < 4; q++) {
      if (q % 2 === 0 && r() < P.drums) kick(drums, t + q * beat, 0.35 * P.drums);
      hat(drums, t + q * beat + beat / 2, 0.05 * P.drums, r);
    }
  }
  lowpass(pad, 0.25); lowpass(lead, 0.5);
  const mix = new Float32Array(Math.ceil(seconds * RATE));
  let peak = 0;
  for (let i = 0; i < mix.length; i++) { mix[i] = pad[i] + lead[i] + drums[i]; peak = Math.max(peak, Math.abs(mix[i])); }
  const fadeIn = 0.4 * RATE, fadeOut = 1.2 * RATE;
  for (let i = 0; i < mix.length; i++) mix[i] = (mix[i] / peak) * 0.8 * Math.min(1, i / fadeIn, (mix.length - i) / fadeOut);
  writeWav(join(ROOT, "public/music", ep + ".wav"), mix, RATE);
  console.log(`music: public/music/${ep}.wav  ${seconds.toFixed(1)}s, ${mood}, seed ${seed}, ${P.bpm} bpm`);
}

// Sound effects, usable in any scene as <Sfx name="beep" at={at("Beep")} />
const SFX = {
  beep: (b) => note(b, 0, 0.16, 1760, { vol: 0.5, attack: 0.003, release: 0.03, shape: "sine" }),
  ding: (b) => { note(b, 0, 0.05, 1568, { vol: 0.4, release: 0.8, shape: "sine" }); note(b, 0, 0.05, 2349, { vol: 0.2, release: 0.6, shape: "sine" }); },
  pop: (b) => { for (let i = 0; i < 0.09 * RATE; i++) { const t = i / RATE; b[i] += Math.sin(TAU * (300 * t + 3000 * t * t)) * Math.exp(-t * 45) * 0.7; } },
  click: (b) => { const r = rng(3); for (let i = 0; i < 0.02 * RATE; i++) b[i] += (r() * 2 - 1) * Math.exp(-(i / RATE) * 300) * 0.6; },
  clunk: (b) => { note(b, 0, 0.12, 110, { vol: 0.6, attack: 0.002, release: 0.15, shape: "tri" }); const r = rng(9); for (let i = 0; i < 0.06 * RATE; i++) b[i] += (r() * 2 - 1) * Math.exp(-(i / RATE) * 60) * 0.3; },
  buzz: (b) => { for (let i = 0; i < 0.35 * RATE; i++) { const t = i / RATE; b[i] += ((t * 130) % 1 < 0.5 ? 0.35 : -0.35) * Math.min(1, (0.35 - t) * 30); } },
  whoosh: (b) => { const r = rng(5); let y = 0; for (let i = 0; i < 0.45 * RATE; i++) { const t = i / RATE; y += (0.02 + 0.3 * Math.sin(Math.PI * t / 0.45)) * ((r() * 2 - 1) - y); b[i] += y * Math.sin(Math.PI * t / 0.45) * 1.2; } },
  error: (b) => { note(b, 0, 0.14, 330, { vol: 0.35, release: 0.03, shape: "tri" }); note(b, 0.16, 0.22, 247, { vol: 0.35, release: 0.05, shape: "tri" }); },
  success: (b) => { [523, 659, 784].forEach((f, k) => note(b, k * 0.08, 0.08, f, { vol: 0.3, release: 0.25, shape: "sine" })); },
  tick: (b) => note(b, 0, 0.01, 2500, { vol: 0.35, attack: 0.001, release: 0.02, shape: "sine" }),
};

mkdirSync(join(ROOT, "public/music"), { recursive: true });
mkdirSync(join(ROOT, "public/sfx"), { recursive: true });
const force = process.argv.includes("--force"), only = process.argv.slice(2).find((a) => !a.startsWith("--"));
for (const [name, fn] of Object.entries(SFX)) {
  const f = join(ROOT, "public/sfx", name + ".wav");
  if (existsSync(f) && !force) continue;
  const b = new Float32Array(RATE); fn(b);
  let end = b.length; while (end > 1 && Math.abs(b[end - 1]) < 1e-4) end--;
  writeWav(f, b.subarray(0, end + 10), RATE);
}
if (only && !MOODS[only]) { console.error(`make-audio: no MOODS entry for ${only}. Add one at the top of scripts/make-audio.mjs.`); process.exit(1); }
for (const [ep, m] of Object.entries(MOODS)) {
  if (only && ep !== only) continue;
  const timing = join(ROOT, "src/timing", ep + ".json");
  if (!only && !force && existsSync(join(ROOT, "public/music", ep + ".wav"))) continue;
  const seconds = existsSync(timing) ? JSON.parse(readFileSync(timing, "utf8")).duration + 0.5 : 75;
  makeMusic(ep, m, seconds);
}
