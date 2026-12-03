// node scripts/sheet.mjs e01 [36]  -> out/review/e01.jpg
// A contact sheet: N stills (6 per row) with a red label "L<line> · <time>" and a dashed red line
// at y=1380 (art must stay above it). Every script line gets at least one still, taken when the
// scene's props have appeared (about 70% into the scene). Open the jpg and look for empty scenes,
// cut-off or overlapping text, art below the red line, unreadable small text, broken shapes.
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { openBrowser, renderStill } from "@remotion/renderer";
import sharp from "sharp";
import { prepare, ROOT } from "./lib/remotion.mjs";

const ep = process.argv[2], N = +(process.argv[3] || 36), COLS = 6, SCALE = 0.25;
const t0 = Date.now();
const { composition, serveUrl } = await prepare(ep, { id: ep, review: true });
const fps = composition.fps, total = composition.durationInFrames;
const timing = JSON.parse(readFileSync(join(ROOT, "src/timing", ep + ".json"), "utf8"));
const starts = timing.lines.map((l, i) => (i === 0 ? 0 : Math.max(0, l.s - 0.06)));
const ends = starts.map((s, i) => (i + 1 < starts.length ? starts[i + 1] : total / fps));

// one still per line at 70%, then fill the rest proportionally to scene length
const picks = new Set(starts.map((s, i) => Math.min(total - 1, Math.round((s + 0.7 * (ends[i] - s)) * fps))));
for (let k = 0; picks.size < N && k < N * 4; k++) {
  const f = Math.round(((k % N) + 0.5) / N * total + Math.floor(k / N) * 7) % total;
  picks.add(f);
}
// never sample the first 0.2 s of a scene (props are still popping in), it would look empty
const settle = (f) => { const t = f / fps; const s = starts.find((x) => t >= x && t < x + 0.2); return s === undefined ? f : Math.min(total - 1, Math.round((s + 0.2) * fps)); };
const frames = [...new Set([...picks].map(settle))].sort((a, b) => a - b).slice(0, N);

const browser = await openBrowser("chrome", { logLevel: "error" });
const tiles = [];
try {
  for (const frame of frames) {
    const { buffer } = await renderStill({ composition, serveUrl, frame, inputProps: { id: ep, review: true }, imageFormat: "jpeg", jpegQuality: 85, scale: SCALE, puppeteerInstance: browser, logLevel: "error" });
    tiles.push(buffer);
  }
} finally { await browser.close({ silent: true }); }

const w = Math.round(1080 * SCALE), h = Math.round(1920 * SCALE), gap = 6, rows = Math.ceil(tiles.length / COLS);
mkdirSync(join(ROOT, "out/review"), { recursive: true });
const out = join(ROOT, "out/review", ep + ".jpg");
await sharp({ create: { width: COLS * w + (COLS + 1) * gap, height: rows * h + (rows + 1) * gap, channels: 3, background: "#333" } })
  .composite(tiles.map((input, k) => ({ input, left: gap + (k % COLS) * (w + gap), top: gap + Math.floor(k / COLS) * (h + gap) })))
  .jpeg({ quality: 85 }).toFile(out);
console.log(`sheet: out/review/${ep}.jpg  ${tiles.length} stills, ${timing.lines.length} lines (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
