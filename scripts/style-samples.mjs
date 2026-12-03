// node scripts/style-samples.mjs [style ...]
// Renders every style-lab sample to out/style-samples/<n>-<style>-<scene>.jpg plus one labelled sheet per scene.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import sharp from "sharp";
import { ROOT } from "./lib/remotion.mjs";

const ALL = [
  ["silhouette", "1. Epic Silhouette"], ["papercut", "2. Layered Paper Cut"], ["puppet", "3. Leather Shadow Puppet"],
  ["pattachitra", "4. Pattachitra Scroll"], ["madhubani", "5. Madhubani Line Art"], ["warli", "6. Warli Tribal Art"],
];
const only = process.argv.slice(2);
const styles = ALL.filter(([id]) => !only.length || only.includes(id));
const dir = join(ROOT, "out/style-samples");
mkdirSync(dir, { recursive: true });

const serveUrl = await bundle({ entryPoint: join(ROOT, "src/stylelab/index.tsx"), rootDir: ROOT, onProgress: () => {} });
const browser = await openBrowser("chrome", { logLevel: "error" });
try {
  for (const scene of ["arjun", "yagya"]) {
    for (const [id, label] of styles) {
      const composition = await selectComposition({ serveUrl, id: `lab-${id}-${scene}`, puppeteerInstance: browser, logLevel: "error" });
      const output = join(dir, `${label[0]}-${id}-${scene}.jpg`);
      await renderStill({ composition, serveUrl, frame: 45, output, imageFormat: "jpeg", jpegQuality: 92, puppeteerInstance: browser, logLevel: "error" });
      console.log("rendered", output);
    }
  }
} finally { await browser.close({ silent: true }); }

if (!only.length) {
  const w = 540, h = 960, head = 70, gap = 16;
  for (const scene of ["arjun", "yagya"]) {
    const layers = [];
    for (const [k, [id, label]] of ALL.entries()) {
      const left = gap + (k % 3) * (w + gap), top = gap + Math.floor(k / 3) * (h + head + gap);
      const title = Buffer.from(`<svg width="${w}" height="${head}"><rect width="${w}" height="${head}" fill="#111"/><text x="${w / 2}" y="46" font-family="Arial" font-size="32" font-weight="bold" fill="#fff" text-anchor="middle">${label}</text></svg>`);
      layers.push({ input: title, left, top });
      layers.push({ input: await sharp(join(dir, `${k + 1}-${id}-${scene}.jpg`)).resize(w, h).toBuffer(), left, top: top + head });
    }
    const out = join(dir, `sheet-${scene}.jpg`);
    await sharp({ create: { width: 3 * w + 4 * gap, height: 2 * (h + head) + 3 * gap, channels: 3, background: "#2b2b2b" } }).composite(layers).jpeg({ quality: 90 }).toFile(out);
    console.log("sheet", out);
  }
}
