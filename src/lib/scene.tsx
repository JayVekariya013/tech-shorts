import { createContext, useContext } from "react";
import type { Line, SceneInfo } from "./types";

export const SceneCtx = createContext<SceneInfo | null>(null);

/** Inside a scene: { t, dur, at, line, i, flags }. */
export const useScene = (): SceneInfo => {
  const s = useContext(SceneCtx);
  if (!s) throw new Error("useScene() must be used inside an episode scene");
  return s;
};

// must match keyOf in scripts/lib/text.mjs
export const keyOf = (s: string) =>
  s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9%'$.-]/g, "").replace(/^[.'-]+|[.'-]+$/g, "");

export function makeAt(line: Line, sceneStart: number) {
  return (word: string, nth = 0): number => {
    const k = keyOf(word);
    const exact = line.words.filter((w) => w.key === k || w.spokenKey === k);
    const loose = line.words.filter((w) => w.key.startsWith(k) || w.spokenKey.startsWith(k));
    const hit = (exact.length > nth ? exact : loose)[nth];
    if (!hit) throw new Error(`at("${word}"${nth ? `, ${nth}` : ""}): that word is not in line ${line.i}: "${line.shown}"`);
    return Math.max(0, hit.s - sceneStart);
  };
}
