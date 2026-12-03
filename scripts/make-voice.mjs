// node scripts/make-voice.mjs e01        (env: VOICE=af_heart  SPEED=1.08)
// Speaks every line of src/scripts.json[e01] with Kokoro (local, free, CPU), then writes
//   public/voice/e01.wav   the narration, lines joined with short gaps
//   src/timing/e01.json    when each line and each word starts/ends (seconds), used by at("word")
// Word times are estimated: the audio's own pauses anchor the punctuation, and words in between
// are spread by how many sounds (phonemes) they have. Accurate to roughly ±0.1 s.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
// kokoro-js and phonemizer are imported only for English voices: once loaded, their WASM error handler
// buries any later error under a dump of minified source.
import { parseLine, pauseAfter } from "./lib/text.mjs";
import { writeWav } from "./lib/wav.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ep = process.argv[2];
const scripts = JSON.parse(readFileSync(join(ROOT, "src/scripts.json"), "utf8"));
if (!ep || !scripts[ep]) { console.error(`usage: node scripts/make-voice.mjs <episode>  (known: ${Object.keys(scripts).join(", ")})`); process.exit(1); }
const VOICE = process.env.VOICE || "af_heart", SPEED = +(process.env.SPEED || 1.08);
const LEAD = 0.08, GAP = 0.12, TAIL = 0.3; // seconds: before the first line, between lines, after the last

const pron = Object.entries(JSON.parse(readFileSync(join(ROOT, "src/pronounce.json"), "utf8"))).filter(([k]) => !k.startsWith("_"));
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const respell = (s) => pron.reduce((t, [w, r]) => t.replace(new RegExp(`(?<![\\w-])${esc(w)}(?![\\w-])`, "g"), r), s);

// English voices (a*/b*) run in kokoro-js. Anything else (Hindi hm_omega, hf_alpha...) runs in Python
// Kokoro via scripts/kokoro_tts.py, speaking scripts.json[ep].voice: the same lines in Devanagari,
// exactly one voiced word per spoken word, so captions (Roman) and timing still line up word for word.
const ENGLISH = /^[ab][fm]_/.test(VOICE);
const allUnits = scripts[ep].lines.map((l) => parseLine(l));
let synth;
if (ENGLISH) {
  console.log(`voice: loading Kokoro (${VOICE}, speed ${SPEED})...`);
  const [{ KokoroTTS }, { phonemize }] = await Promise.all([import("kokoro-js"), import("phonemizer")]);
  const tts = await KokoroTTS.from_pretrained("onnx-community/Kokoro-82M-v1.0-ONNX", { dtype: "q8", device: "cpu" });
  synth = async (i, units) => {
    const a = await tts.generate(units.map((u) => respell(u.spoken)).join(" "), { voice: VOICE, speed: SPEED });
    const weights = [];
    for (const u of units) weights.push(Math.max(2, (await phonemize(respell(u.spoken).replace(/[^\w\s'-]/g, ""), "en-us")).join("").replace(/\s/g, "").length));
    return { audio: a.audio, rate: a.sampling_rate, weights };
  };
} else {
  const voiced = scripts[ep].voice;
  if (!Array.isArray(voiced) || voiced.length !== allUnits.length)
    throw new Error(`${VOICE} is not an English voice, so scripts.json["${ep}"].voice must hold the ${allUnits.length} lines in Devanagari (one word per spoken word)`);
  const words = voiced.map((v, i) => {
    const w = v.trim().split(/\s+/);
    if (w.length !== allUnits[i].length) throw new Error(`voice line ${i} has ${w.length} words, the script line has ${allUnits[i].length}:\n  ${scripts[ep].lines[i]}\n  ${v}`);
    return w;
  });
  const py = process.env.KOKORO_PY || join(ROOT, ".venv-tts", process.platform === "win32" ? "Scripts/python.exe" : "bin/python");
  const tmp = join(ROOT, "scratch", "voice-" + ep);
  console.log(`voice: Python Kokoro (${VOICE}, speed ${SPEED})...`);
  const r = spawnSync(py, [join(ROOT, "scripts/kokoro_tts.py")], {
    input: JSON.stringify({ voice: VOICE, speed: SPEED, outDir: tmp, lines: words }), maxBuffer: 64 << 20,
    env: { ...process.env, PYTHONIOENCODING: "utf-8" }, stdio: ["pipe", "pipe", "pipe"],
  });
  const err = (r.stderr || "").toString("utf8");
  process.stderr.write(err.split("\n").filter((l) => /^\s*py \d/.test(l)).join("\n") + "\n");
  if (r.error) throw new Error(`could not start ${py} (create tech-shorts/.venv-tts with kokoro installed): ${r.error.message}`);
  if (r.status !== 0) {
    const why = err.split("\n").filter((l) => l.trim() && !/warn/i.test(l)).slice(-6).join("\n");
    const hint = r.status === 103 ? "\n(103 = the venv cannot find its base Python; see .venv-tts/pyvenv.cfg 'home')" : "";
    throw new Error(`kokoro_tts.py exited ${r.status}: ${why}${hint}`);
  }
  const res = JSON.parse(r.stdout.toString("utf8"));
  synth = async (i) => {
    const b = readFileSync(res.lines[i].file);
    return { audio: new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), rate: res.rate, weights: res.lines[i].weights };
  };
}

let RATE = 24000;
const out = [], lines = [];
const pushSilence = (sec) => out.push(new Float32Array(Math.round(sec * RATE)));
const lengthSoFar = () => out.reduce((n, a) => n + a.length, 0) / RATE;
pushSilence(LEAD);

for (const [i, text] of scripts[ep].lines.entries()) {
  const units = allUnits[i];
  const { audio, rate, weights } = await synth(i, units);
  RATE = rate;

  // 10 ms loudness frames -> where speech starts/ends and where the pauses are
  const hop = Math.round(RATE / 100), nF = Math.floor(audio.length / hop), rms = new Float32Array(nF);
  for (let f = 0; f < nF; f++) { let s = 0; for (let k = f * hop; k < (f + 1) * hop; k++) s += audio[k] * audio[k]; rms[f] = Math.sqrt(s / hop); }
  const peak = Math.max(...rms), quiet = (f) => rms[f] < peak * 0.06;
  let first = 0, last = nF - 1;
  while (first < nF && quiet(first)) first++;
  while (last > first && quiet(last)) last--;
  const gaps = [];
  for (let f = first, run = -1; f <= last; f++) {
    if (quiet(f)) { if (run < 0) run = f; }
    else if (run >= 0) { if (f - run >= 8) gaps.push({ s: run / 100, e: f / 100, len: f - run }); run = -1; }
  }

  // phoneme weight per word (at least 2 so tiny words still get time) comes from synth()
  const pauses = units.map(pauseAfter);
  const total = weights.reduce((x, y) => x + y, 0) + pauses.reduce((x, y) => x + y * 3, 0);
  const t0 = first / 100, t1 = (last + 1) / 100;

  // expected end time of each punctuated word -> match to the real pauses in order
  const breaks = [];
  let acc = 0;
  units.forEach((u, k) => { acc += weights[k]; if (pauses[k] && k < units.length - 1) breaks.push({ k, at: t0 + (acc / total) * (t1 - t0) }); acc += pauses[k] * 3; });
  const anchors = []; // { k: word index ending before the gap, s, e }
  const chosen = gaps.sort((x, y) => y.len - x.len).slice(0, breaks.length).sort((x, y) => x.s - y.s);
  let bi = 0;
  for (const g of chosen) {
    let best = -1, bestD = Infinity;
    for (let j = bi; j < breaks.length; j++) { const d = Math.abs(breaks[j].at - (g.s + g.e) / 2); if (d < bestD) { bestD = d; best = j; } }
    if (best >= 0 && bestD < 0.6) { anchors.push({ k: breaks[best].k, s: g.s, e: g.e }); bi = best + 1; }
  }

  // spread words inside each anchored segment by phoneme weight
  const words = [];
  let segStart = t0, from = 0;
  for (const seg of [...anchors, { k: units.length - 1, s: t1, e: t1 }]) {
    const idx = []; for (let k = from; k <= seg.k; k++) idx.push(k);
    const w = idx.reduce((n, k) => n + weights[k], 0);
    let t = segStart;
    for (const k of idx) { const d = (weights[k] / w) * (seg.s - segStart); words[k] = { s: t, e: t + d }; t += d; }
    segStart = seg.e; from = seg.k + 1;
  }

  // keep a little air around the speech, then append
  const cutA = Math.max(0, Math.round((t0 - 0.03) * RATE)), cutB = Math.min(audio.length, Math.round((t1 + 0.06) * RATE));
  const offset = lengthSoFar() - cutA / RATE;
  out.push(audio.slice(cutA, cutB));
  if (i < scripts[ep].lines.length - 1) pushSilence(GAP);
  const r = (x) => +(x + offset).toFixed(3);
  lines.push({
    i, text: units.map((u) => u.spoken).join(" "), shown: units.map((u) => u.shown).join(" "), s: r(t0), e: r(t1),
    words: units.map((u, k) => ({ shown: u.shown, spoken: u.spoken, key: u.key, spokenKey: u.spokenKey, s: r(words[k].s), e: r(words[k].e) })),
  });
  console.log(`  ${String(i).padStart(2)} ${(t1 - t0).toFixed(2)}s  ${anchors.length}/${breaks.length} pauses matched  ${text.slice(0, 60)}`);
}
pushSilence(TAIL);

const all = new Float32Array(out.reduce((n, a) => n + a.length, 0));
let p = 0; for (const a of out) { all.set(a, p); p += a.length; }
let peak = 0; for (const x of all) peak = Math.max(peak, Math.abs(x));
if (peak > 0) for (let k = 0; k < all.length; k++) all[k] *= 0.9 / peak;

mkdirSync(join(ROOT, "public/voice"), { recursive: true });
mkdirSync(join(ROOT, "src/timing"), { recursive: true });
writeWav(join(ROOT, "public/voice", ep + ".wav"), all, RATE);
const duration = +(all.length / RATE).toFixed(3);
writeFileSync(join(ROOT, "src/timing", ep + ".json"), JSON.stringify({ episode: ep, voice: VOICE, speed: SPEED, duration, lines }, null, 1));
const nWords = lines.reduce((n, l) => n + l.words.length, 0);
console.log(`voice: public/voice/${ep}.wav  ${duration.toFixed(1)}s, ${nWords} words (${Math.round(nWords / duration * 60)} wpm)  timing: src/timing/${ep}.json`);
