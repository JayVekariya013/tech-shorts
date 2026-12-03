// Style lab: a separate Remotion entry point, so the episode pipeline (src/index.ts) is not affected.
// Preview with motion:  npx remotion studio src/stylelab/index.tsx
// Render the samples:   node scripts/style-samples.mjs
import "../lib/fonts";
import React from "react";
import { Composition, registerRoot } from "remotion";
import { StyleScene } from "./StyleScene";
import { LOOKS, type SceneId, type StyleId } from "./styles";

const Root: React.FC = () => (
  <>
    {(Object.keys(LOOKS) as StyleId[]).map((style) =>
      (["arjun", "yagya"] as SceneId[]).map((scene) => (
        <Composition key={style + scene} id={`lab-${style}-${scene}`} component={StyleScene} fps={30} width={1080} height={1920} durationInFrames={120} defaultProps={{ style, scene }} />
      )),
    )}
  </>
);

registerRoot(Root);
