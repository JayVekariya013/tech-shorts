import type React from "react";
import type { LookId } from "../story/looks";

export type Word = { shown: string; spoken: string; key: string; spokenKey: string; s: number; e: number };
export type Line = { i: number; text: string; shown: string; s: number; e: number; words: Word[] };
export type Timing = { episode: string; voice: string; speed: number; duration: number; lines: Line[] };

/** Experiment flags chosen by the pipeline's style agent (config.json "styles"). */
export type Flags = {
  /** dark background, glowing outlines */
  neon?: boolean;
  /** thin progress bar across the top */
  progress?: boolean;
  /** chapter chip at the top-left; needs EpisodeDef.chapters */
  chapters?: boolean;
};

export type SceneInfo = {
  /** seconds since this scene started (the scene starts just before its line is spoken) */
  t: number;
  /** length of this scene in seconds */
  dur: number;
  /** index of the script line */
  i: number;
  line: Line;
  flags: Flags;
  /** seconds (scene time) when `word` is spoken in this line. nth = which occurrence (0 = first). Throws if the word is not in the line. */
  at: (word: string, nth?: number) => number;
};

export type Scene = React.FC<SceneInfo>;

export type EpisodeDef = {
  id: string;
  timing: Timing;
  /** exactly one scene per script line, in order */
  scenes: Scene[];
  flags?: Flags;
  /** used when flags.chapters is on: the chip shows the title from that line onward */
  chapters?: { line: number; title: string }[];
  /** main accent colour (palette name), used for the progress bar and chapter chip */
  accent?: string;
  /** story look (see STORY-LOOKS.txt). Without it the episode renders in the original box-world style. */
  look?: LookId;
};
