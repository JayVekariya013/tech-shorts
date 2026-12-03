// Contact pages of everything in the story kit, in every look. A separate Remotion entry point.
// Render: node scripts/story-gallery.mjs     Preview: npx remotion studio src/story/gallery.tsx
import "../lib/fonts";
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneCtx } from "../lib/scene";
import { Animal, type AnimalKind } from "./animals";
import { Character, type Kind, type Pose, type Mood } from "./characters";
import { LookCtx, LookDefs, LOOKS, type LookId } from "./looks";
import { Chariot, Fly, Label, Prop, type PropKind } from "./props";
import { LookFrame, Setting, type SettingKind, type TimeOfDay } from "./settings";

const KINDS: Kind[] = ["warrior", "king", "man", "sage", "woman", "queen", "child", "deity", "demon"];
const POSES: [Pose, Mood][] = [["stand", "calm"], ["bless", "happy"], ["namaste", "closed"], ["point", "angry"], ["aim", "angry"], ["raise", "shock"], ["hold", "sad"], ["sit", "closed"]];
const ANIMALS: AnimalKind[] = ["mongoose", "snake", "horse", "elephant", "deer", "cow", "bird", "fish"];
const PROPS: PropKind[] = ["fire", "altar", "tree", "hut", "throne", "pot", "bowl", "scroll", "lotus", "sun", "moon", "rock", "bow", "arrow", "sword", "mace", "chakra", "conch", "coins", "crown", "scales", "dice", "drum", "palace", "mountain"];
const FLOATS = new Set<PropKind>(["scroll", "lotus", "sun", "moon", "bow", "arrow", "sword", "mace", "chakra", "conch", "coins", "crown", "dice"]);
const SETTINGS: [SettingKind, TimeOfDay][] = [["battlefield", "dusk"], ["palace", "day"], ["forest", "day"], ["yagya", "dusk"], ["village", "day"], ["river", "dusk"], ["mountain", "night"], ["sky", "day"], ["cave", "night"], ["plain", "night"]];

type Page = "cast" | "poses" | "animals" | "props" | `set-${number}`;

const Content: React.FC<{ page: Page }> = ({ page }) => {
  if (page === "cast")
    return (
      <>
        <Setting kind="plain" time="day" orb={false} />
        {KINDS.map((k, i) => <Character key={k} kind={k} x={220 + (i % 3) * 330} y={520 + Math.floor(i / 3) * 520} size={0.54} weapon={k === "warrior" ? "bow" : k === "sage" ? "staff" : k === "demon" ? "mace" : "none"} heads={k === "demon" ? 10 : 1} halo={k === "deity"} feather={k === "deity"} skin={k === "deity" ? "blue" : undefined} />)}
        {KINDS.map((k, i) => <Label key={k} x={220 + (i % 3) * 330} y={560 + Math.floor(i / 3) * 520} size={40}>{k}</Label>)}
      </>
    );
  if (page === "poses")
    return (
      <>
        <Setting kind="plain" time="day" orb={false} />
        {POSES.map(([p, m], i) => <Character key={p} kind={i % 2 ? "king" : "warrior"} pose={p} mood={m} weapon={p === "aim" ? "bow" : p === "raise" ? "sword" : "none"} x={300 + (i % 2) * 500} y={460 + Math.floor(i / 2) * 430} size={0.47} />)}
        {POSES.map(([p], i) => <Label key={p} x={150 + (i % 2) * 500} y={120 + Math.floor(i / 2) * 430} size={38}>{p}</Label>)}
        <Character kind="sage" old weapon="trishul" x={160} y={1860} size={0.2} /><Character kind="man" old x={380} y={1860} size={0.2} /><Character kind="king" weapon="chakra" x={600} y={1860} size={0.2} /><Character kind="king" old weapon="sword" x={860} y={1860} size={0.2} />
      </>
    );
  if (page === "animals")
    return (
      <>
        <Setting kind="plain" time="day" orb={false} />
        {ANIMALS.map((a, i) => <Animal key={a} kind={a} x={300 + (i % 2) * 500} y={330 + Math.floor(i / 2) * 285} size={a === "mongoose" || a === "elephant" ? 0.65 : 0.7} gold={0.5} flying={a === "bird"} />)}
        <Chariot x={380} y={1880} size={0.62} rider={{ kind: "warrior", pose: "aim", weapon: "bow" }} />
        <Animal kind="mongoose" x={880} y={1800} size={0.4} gold={1} />
        <Fly from={[620, 1500]} to={[960, 1520]} at={0} dur={0.01} size={0.8} kind="snake-arrow" />
      </>
    );
  if (page === "props")
    return (
      <>
        <Setting kind="plain" time="day" orb={false} />
        {PROPS.map((p, i) => {
          const x = 140 + (i % 4) * 266, y = 260 + Math.floor(i / 4) * 258;
          const size = p === "palace" ? 0.34 : p === "mountain" ? 0.26 : p === "throne" ? 0.32 : 0.4;
          return <React.Fragment key={p}><Prop kind={p} x={x} y={FLOATS.has(p) ? y - 80 : y} size={size} full tilt={0.6} /><Label x={x} y={y + 34} size={28}>{p}</Label></React.Fragment>;
        })}
      </>
    );
  const [kind, time] = SETTINGS[Number(page.slice(4))];
  return (
    <>
      <Setting kind={kind} time={time} />
      <Character kind="warrior" weapon="bow" x={330} y={1275} size={0.8} />
      <Character kind="sage" pose="bless" x={760} y={1275} size={0.8} flip />
      <Label x={540} y={250}>{`${kind} · ${time}`}</Label>
    </>
  );
};

const Gallery: React.FC<{ look: LookId; page: Page }> = ({ look, page }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), L = LOOKS[look];
  const info = { t: frame / fps, dur: 4, i: 0, line: { i: 0, text: "", shown: "", s: 0, e: 4, words: [] }, flags: {}, at: () => 0 };
  return (
    <LookCtx.Provider value={L}>
      <SceneCtx.Provider value={info}>
        <AbsoluteFill style={{ overflow: "hidden" }}>
          <LookDefs look={L} />
          <Content page={page} />
          {page.startsWith("set-") && <LookFrame look={L} />}
        </AbsoluteFill>
      </SceneCtx.Provider>
    </LookCtx.Provider>
  );
};

const PAGES: Page[] = ["cast", "poses", "animals", "props", ...SETTINGS.map((_, i) => `set-${i}` as Page)];
registerRoot(() => (
  <>
    {(Object.keys(LOOKS) as LookId[]).map((look) => PAGES.map((page) => (
      <Composition key={look + page} id={`g-${look}-${page}`} component={Gallery} fps={30} width={1080} height={1920} durationInFrames={120} defaultProps={{ look, page }} />
    )))}
  </>
));
