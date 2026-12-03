// node scripts/render.mjs e01  -> out/e01-<slug>.mp4  (1080x1920, 60 fps, H.264 + AAC)
import { existsSync, mkdirSync, statSync, renameSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { renderMedia } from "@remotion/renderer";
import { prepare, ROOT } from "./lib/remotion.mjs";

const ep = process.argv[2], t0 = Date.now();
if (!existsSync(join(ROOT, "public/music", ep + ".wav"))) {
  console.error(`render: public/music/${ep}.wav is missing. Add ${ep} to MOODS in scripts/make-audio.mjs and run node scripts/make-audio.mjs`);
  process.exit(1);
}
const { info, composition, serveUrl } = await prepare(ep, { id: ep, review: false });
mkdirSync(join(ROOT, "out"), { recursive: true });
const file = join(ROOT, "out", `${info.id}.mp4`);
let last = -1;
await renderMedia({
  composition, serveUrl, codec: "h264", crf: 18, audioCodec: "aac", outputLocation: file, inputProps: { id: ep, review: false }, logLevel: "error",
  onProgress: ({ progress }) => { const p = Math.floor(progress * 10); if (p !== last) { last = p; process.stdout.write(`render ${p * 10}% `); } },
});
// Loudness-normalise to -14 LUFS (YouTube's reference) with Remotion's bundled ffmpeg; video is copied untouched.
const tmp = file.replace(/\.mp4$/, ".loud.mp4");
try {
  execFileSync("node", [join(ROOT, "node_modules/@remotion/cli/remotion-cli.js"), "ffmpeg", "-v", "error", "-y", "-i", file, "-c:v", "copy",
    "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", tmp], { cwd: ROOT, stdio: "inherit" });
  renameSync(tmp, file);
} catch (e) { if (existsSync(tmp)) unlinkSync(tmp); console.warn("\nrender: loudness pass failed, keeping the un-normalised audio:", e.message); }
console.log(`\nrender: out/${info.id}.mp4  ${(statSync(file).size / 1e6).toFixed(1)} MB, ${(composition.durationInFrames / composition.fps).toFixed(1)}s (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
