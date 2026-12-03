import "./lib/fonts";
import React from "react";
import { Composition } from "remotion";
import { episodes } from "./ep";
import { EpisodeView, FPS } from "./EpisodeView";
import scripts from "./scripts.json";

// One composition per registered episode, id "<episode>-<slug>" (e.g. "e01-qr-backup-math").
export const Root: React.FC = () => (
  <>
    {episodes.map((def) => {
      const sc = (scripts as Record<string, { slug: string }>)[def.id];
      if (!sc) return null;
      return (
        <Composition key={def.id} id={`${def.id}-${sc.slug}`} component={EpisodeView} fps={FPS} width={1080} height={1920}
          durationInFrames={Math.ceil(def.timing.duration * FPS)} defaultProps={{ id: def.id, review: false }} />
      );
    })}
  </>
);
