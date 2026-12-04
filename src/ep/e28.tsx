import React from "react";
import { Character, Prop, Label, Setting, Burst, Move, Shake, Float, Sfx, Sprite, Paint, circle, defineEpisode, useScene, type Place } from "../story";
import timing from "../timing/e28.json";

// Yamraj: dark-skinned god of death in red and black, with his danda (mace). Yamuna: his twin sister, dusky, in blue.
const YAMRAJ = { kind: "deity", skin: "dark", cloth: "red", cloth2: "black", weapon: "mace" } as const;
const YAMUNA = { kind: "woman", skin: "dusky", cloth: "blue", cloth2: "yellow" } as const;

// A clay diya. Origin = the ground under it. `lit` = when the flame catches (scene seconds).
const Diya: React.FC<Place & { lit?: number }> = ({ lit = 0, ...p }) => {
  const { t } = useScene();
  const on = t >= lit, f = 1 + Math.sin(t * 9) * 0.06;
  return (
    <Sprite {...p}>
      <Paint parts={[
        { role: "brick", d: "M-110,-40 C-100,8 80,8 96,-40 L150,-64 C150,-52 130,-36 104,-30 C96,-60 -96,-64 -110,-40 Z" },
        { role: "wood2", d: "M-106,-42 C-60,-56 60,-56 98,-44", line: 8 },
        { role: "gold", d: "M-60,-14 L80,-14", line: 6 },
      ]} />
      {on && (
        <g transform={`translate(132,-70) scale(${f})`}>
          <Paint flat parts={[
            { role: "fire", d: "M0,0 C-34,-24 -30,-70 4,-120 C30,-70 34,-24 0,0 Z" },
            { role: "fire2", d: "M0,-6 C-16,-20 -14,-46 2,-72 C16,-46 16,-20 0,-6 Z" },
          ]} />
        </g>
      )}
    </Sprite>
  );
};

// The red tika on a forehead. Origin = its centre.
const Tika: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint flat parts={[{ role: "brick", d: "M0,-16 C9,-6 9,8 0,16 C-9,8 -9,-6 0,-16 Z", color: "#c8141e" }]} />
  </Sprite>
);

// A rakhi: a thread with a flower in the middle. Origin = its centre.
const Rakhi: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "cloth", d: "M-300,20 C-200,-20 200,-20 300,20", line: 12 },
      ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return { role: "gold" as const, d: circle(Math.cos(a) * 62, Math.sin(a) * 62, 44) };
      }),
      { role: "cloth2", d: circle(0, 0, 58) },
      { role: "gold", d: circle(0, 0, 26) },
    ]} />
  </Sprite>
);

// tika on a standing figure of size s at (x, y); flip = figure faces left
const tikaAt = (x: number, y: number, s: number, flip = false) => ({ x: x + (flip ? -36 : 36) * s, y: y - 656 * s });

export default defineEpisode({
  id: "e28", timing, look: "papercut",
  flags: { progress: true },
  scenes: [
    // L0 "Maut ke devta ko ghar bula liya! Kaun thi woh?"
    ({ at }) => (
      <>
        <Setting kind="village" time="dusk" />
        <Prop kind="hut" x={790} y={1270} size={1.0} at={at("ghar")} />
        <Character {...YAMRAJ} x={330} y={1280} size={1.0} mood="angry" />
        <Label x={540} y={330} at={at("Kaun")}>Kaun thi woh?</Label>
        <Sfx name="pop" at={at("ghar")} volume={0.4} />
      </>
    ),
    // L1 "Socho, tum Yamraj ho, jiske naam se saans ruk jaati hai."
    ({ at }) => (
      <>
        <Setting kind="cave" time="night" />
        <Shake at={at("saans")} amp={14}>
          <Character {...YAMRAJ} x={480} y={1290} size={1.15} mood="angry" />
        </Shake>
        <Label x={540} y={260} at={at("Yamraj")} tone="danger">Yamraj</Label>
        <Sfx name="clunk" at={at("saans")} volume={0.5} />
      </>
    ),
    // L2 "Saalon se koi tumhe ghar nahi bulata."
    ({ t, at }) => (
      <>
        <Setting kind="mountain" time="night" />
        <Character {...YAMRAJ} weapon="none" x={420} y={1280} size={1.0} pose="sit" mood={t < at("nahi") ? "calm" : "sad"} />
        <Label x={500} y={420} at={at("nahi")}>Koi nahi bulata</Label>
      </>
    ),
    // L3 "Puranon ke anusaar Yamuna unki judwa behen thi, Surya dev ki santaan."
    ({ at }) => (
      <>
        <Setting kind="river" time="day" orb={false} />
        <Float amp={8}><Prop kind="sun" x={820} y={260} size={0.6} at={at("Surya")} /></Float>
        <Burst x={820} y={260} at={at("Surya")} />
        <Character {...YAMRAJ} x={330} y={1280} size={0.9} />
        <Character {...YAMUNA} x={760} y={1280} size={0.9} flip pose="namaste" at={at("Yamuna")} mood="happy" />
        <Label x={420} y={380} at={at("judwa")} tone="alt">Judwa behen</Label>
      </>
    ),
    // L4 "Woh bulati rahi, Yamraj har baar taal dete."
    ({ at }) => (
      <>
        <Setting kind="village" time="day" />
        <Prop kind="hut" x={260} y={1270} size={0.9} />
        <Character {...YAMUNA} x={460} y={1280} size={0.9} pose="raise" mood={"happy"} />
        <Move at={at("taal")} dur={0.8} dx={110}>
          <Character {...YAMRAJ} x={780} y={1280} size={0.9} mood="closed" />
        </Move>
        <Label x={540} y={330} at={at("taal")}>Har baar taal</Label>
      </>
    ),
    // L5 "Phir Kartik ke ujale pakh ki dwitiya ko, woh chal pade."
    ({ at }) => (
      <>
        <Setting kind="plain" time="night" orb={false} />
        <Float amp={10}><Prop kind="moon" x={760} y={440} size={0.9} /></Float>
        <Label x={420} y={330} at={at("dwitiya")} tone="alt">Kartik Dwitiya</Label>
        <Move at={at("chal")} dur={0.9} dx={340}>
          <Character {...YAMRAJ} x={240} y={1280} size={0.95} mood="happy" />
        </Move>
        <Sfx name="whoosh" at={at("chal")} volume={0.4} />
      </>
    ),
    // L6 "Yamuna ne diya jalaya, tika lagaya."
    ({ t, at }) => {
      const tk = tikaAt(740, 1280, 0.95, true);
      return (
        <>
          <Setting kind="village" time="dusk" />
          <Character {...YAMUNA} x={320} y={1280} size={0.95} pose={t < at("tika") ? "hold" : "point"} mood="happy" />
          <Character {...YAMRAJ} x={740} y={1280} size={0.95} flip mood={t < at("tika") ? "calm" : "happy"} />
          <Diya x={490} y={1290} size={1.2} lit={at("jalaya")} />
          <Tika {...tk} size={1.0} at={at("lagaya")} />
          <Sfx name="ding" at={at("jalaya")} volume={0.4} />
        </>
      );
    },
    // L7 "Haath se bana khaana khilaya, pehli baar kisi ne pyaar se."
    ({ t, at }) => (
      <>
        <Setting kind="village" time="dusk" />
        <Character {...YAMUNA} x={330} y={1280} size={0.95} pose="hold" mood="happy" />
        <Character {...YAMRAJ} weapon="none" x={760} y={1280} size={0.95} flip pose="sit" mood={t < at("pyaar") ? "calm" : "happy"} />
        <Prop kind="bowl" x={560} y={1290} size={0.9} full at={at("khaana")} />
        <Label x={540} y={330} at={at("pyaar")}>Pyaar se</Label>
      </>
    ),
    // L8 "Yamraj bole, "Maango, jo maangna hai.""
    ({ at }) => (
      <>
        <Setting kind="village" time="dusk" />
        <Burst x={720} y={620} at={at("maango")} r={260} />
        <Character {...YAMRAJ} x={740} y={1280} size={1.05} flip pose="bless" mood="happy" halo />
        <Character {...YAMUNA} x={330} y={1280} size={0.9} pose="namaste" mood="happy" />
        <Label x={420} y={330} at={at("maango")}>Maango!</Label>
        <Sfx name="success" at={at("maango")} volume={0.4} />
      </>
    ),
    // L9 "Bhai Dooj ko aksar Raksha Bandhan samjhte hain, par katha Yamraj-Yamuna ki hai."
    ({ at }) => (
      <>
        <Setting kind="plain" time="day" orb={false} />
        <Label x={540} y={300}>Bhai Dooj</Label>
        <Float amp={8}><Rakhi x={540} y={760} size={1.1} out={at("par")} /></Float>
        <Label x={540} y={1000} tone="danger" at={at("Raksha")} out={at("par")}>Raksha Bandhan?</Label>
        <Character {...YAMRAJ} x={720} y={1280} size={0.9} flip at={at("par") + 0.35} mood="happy" />
        <Character {...YAMUNA} x={340} y={1280} size={0.9} at={at("par") + 0.35} mood="happy" />
      </>
    ),
    // L10 "Parampara mein is din Yama ki pooja aur behen ke ghar bhojan ka vidhaan hai."
    ({ at }) => (
      <>
        <Setting kind="yagya" time="day" />
        <Prop kind="altar" x={300} y={1280} size={0.85} />
        <Character kind="man" x={560} y={1280} size={0.85} flip pose="namaste" at={at("pooja")} />
        <Character kind="woman" cloth="green" cloth2="red" x={800} y={1280} size={0.85} flip pose="hold" mood="happy" at={at("behen")} />
        <Prop kind="bowl" x={680} y={1290} size={0.6} full at={at("bhojan")} />
        <Label x={540} y={430} at={at("pooja")}>Yama ki pooja</Label>
      </>
    ),
    // L11 "Maana jaata hai, Yamuna ke vardaan se tika aur bhojan paane wale bhai ko akaal mrityu ka bhay nahi rehta."
    ({ t, at }) => (
      <>
        <Setting kind="river" time="day" />
        <Character {...YAMUNA} x={320} y={1280} size={1.0} pose="bless" mood="happy" halo={t >= at("vardaan")} />
        <Burst x={360} y={700} at={at("vardaan")} />
        <Character kind="man" x={740} y={1280} size={0.95} flip mood={t < at("bhay") ? "calm" : "happy"} pose={t < at("bhay") ? "stand" : "namaste"} />
        <Tika {...tikaAt(740, 1280, 0.95, true)} at={at("tika")} />
        <Label x={540} y={320} at={at("akaal")} size={60}>Akaal mrityu ka bhay</Label>
        <Label x={540} y={460} at={at("nahi")} tone="alt">Nahi!</Label>
      </>
    ),
    // L12 "Isi wajah se ise Yama Dwitiya bhi kehte hain."
    ({ at }) => (
      <>
        <Setting kind="plain" time="night" orb={false} />
        <Float amp={10}><Prop kind="moon" x={540} y={620} size={1.1} /></Float>
        <Diya x={480} y={1270} size={1.6} lit={0.05} />
        <Label x={540} y={330} at={at("Dwitiya")} size={80}>Yama Dwitiya</Label>
        <Sfx name="ding" at={at("Dwitiya")} volume={0.4} />
      </>
    ),
    // L13 "Aaj bhi har tika mein wahi vardaan zinda hai, aur Yamuna wahi thi, jisne"
    ({ at }) => (
      <>
        <Setting kind="village" time="dusk" />
        <Prop kind="hut" x={900} y={1270} size={0.7} />
        <Character {...YAMRAJ} x={290} y={1280} size={1.0} mood="happy" />
        <Tika {...tikaAt(290, 1280, 1.0)} at={at("tika")} />
        <Character {...YAMUNA} x={640} y={1280} size={0.85} flip pose="raise" mood="happy" at={at("Yamuna")} />
        <Label x={540} y={330} at={at("vardaan")} out={at("aur")}>Wahi vardaan</Label>
      </>
    ),
  ],
});
