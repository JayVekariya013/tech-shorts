import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { selectComposition } from "@remotion/renderer";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");

export function episodeInfo(ep) {
  const scripts = JSON.parse(readFileSync(join(ROOT, "src/scripts.json"), "utf8"));
  if (!ep || !scripts[ep]) throw new Error(`unknown episode "${ep}" (src/scripts.json has: ${Object.keys(scripts).join(", ")})`);
  const missing = [`src/timing/${ep}.json`, `public/voice/${ep}.wav`, `src/ep/${ep}.tsx`].filter((f) => !existsSync(join(ROOT, f)));
  if (missing.length) throw new Error(`${ep} is not ready, missing: ${missing.join(", ")} (run make-voice.mjs, then write the scene file)`);
  const registry = readFileSync(join(ROOT, "src/ep/index.ts"), "utf8");
  if (!new RegExp(`\\b${ep}\\b`).test(registry)) throw new Error(`${ep} is not registered in src/ep/index.ts`);
  return { ...scripts[ep], id: `${ep}-${scripts[ep].slug}` };
}

export async function prepare(ep, inputProps) {
  const info = episodeInfo(ep);
  const serveUrl = await bundle({ entryPoint: join(ROOT, "src/index.ts"), rootDir: ROOT, onProgress: () => {} });
  const composition = await selectComposition({ serveUrl, id: info.id, inputProps, logLevel: "error" });
  return { info, serveUrl, composition };
}
