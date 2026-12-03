import type { EpisodeDef } from "./types";

/** Wraps an episode definition (gives type checking). Register it in src/ep/index.ts. */
export const defineEpisode = (def: EpisodeDef): EpisodeDef => def;

export * from "./types";
export * from "./anim";
export * from "./kit";
export { useScene } from "./scene";
export { useTheme, useColor, ART_BOTTOM, W, H, FONT } from "./theme";
