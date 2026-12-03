// node scripts/story-gallery.mjs [look ...]
// Renders the story kit contact pages to out/story-gallery/ (cast, poses, animals, props, and a sheet of all settings).
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, getCompositions } from "@remotion/renderer";
import sharp from "sharp";
import { ROOT } from "./lib/remotion.mjs";

const looks = process.argv.slice(2).length ? process.argv.slice(2) : ["papercut", "puppet", "pattachitra"];
const dir = join(ROOT, "out/story-gallery");
mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: join(ROOT, "src/story/gallery.tsx"), rootDir: ROOT, onProgress: () => {} });
const browser = await openBrowser("chrome", { logLevel: "error" });
try {
  const comps = await getCompositions(serveUrl, { puppeteerInstance: browser, logLevel: "error" });
  for (const look of looks) {
    const settings = [];
    for (const composition of comps.filter((c) => c.id.startsWith(`g-${look}-`))) {
      const output = join(dir, `${composition.id.slice(2)}.jpg`);
      await renderStill({ composition, serveUrl, frame: 45, output, imageFormat: "jpeg", jpegQuality: 88, puppeteerInstance: browser, logLevel: "error" });
      if (composition.id.includes("-set-")) settings.push(output);
    }
    const w = 432, h = 768;
    const layers = await Promise.all(settings.map(async (f, k) => ({ input: await sharp(f).resize(w, h).toBuffer(), left: (k % 5) * (w + 8), top: Math.floor(k / 5) * (h + 8) })));
    await sharp({ create: { width: 5 * w + 32, height: 2 * h + 8, channels: 3, background: "#222" } }).composite(layers).jpeg({ quality: 86 }).toFile(join(dir, `${look}-settings.jpg`));
    console.log("done", look);
  }
} finally { await browser.close({ silent: true }); }
