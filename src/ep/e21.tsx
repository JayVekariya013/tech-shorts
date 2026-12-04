// e21 "100 Kauravas mare, to ye 101wa kaun tha jo bach gaya?"  (look: Pattachitra Scroll)
// Cast: Yuyutsu (brown + saffron warrior), Yudhishthira (white + yellow king), Dhritarashtra (old purple
// king, eyes closed), Kaurava soldiers (red + black), Pandava soldiers (white + blue), Yuyutsu's mother
// (green woman), Parikshit (child).
import React from "react";
import { Burst, Chariot, Character, Float, Label, Move, Prop, Setting, Sfx, Shake, defineEpisode, tween } from "../story";
import timing from "../timing/e21.json";

const YUYUTSU = { kind: "warrior", cloth: "brown", cloth2: "saffron", skin: "dusky" } as const;
const YUDHI = { kind: "king", cloth: "white", cloth2: "yellow", skin: "wheat" } as const;
const DHRITA = { kind: "king", cloth: "purple", cloth2: "red", skin: "wheat", old: true, mood: "closed" } as const;
const KAURAVA = { kind: "warrior", cloth: "red", cloth2: "black", skin: "wheat", weapon: "sword" } as const;
const PANDAVA = { kind: "warrior", cloth: "white", cloth2: "blue", skin: "wheat", weapon: "bow" } as const;
const MAA = { kind: "woman", cloth: "green", cloth2: "yellow", skin: "dusky" } as const;
const PARIKSHIT = { kind: "child", cloth: "yellow", cloth2: "saffron", skin: "wheat" } as const;

const G = 1272;

// Small soldiers on one side of the field
const Army: React.FC<{ side: "left" | "right"; who: typeof KAURAVA | typeof PANDAVA; at?: number; out?: number; size?: number }> = ({ side, who, at, out, size = 0.42 }) => {
  const xs = side === "left" ? [150, 270] : [820, 930];
  return (
    <>
      {xs.map((x, k) => (
        <Character key={x} {...who} x={x} y={G - 40 + k * 20} size={size} flip={side === "right"} at={at} out={out} />
      ))}
    </>
  );
};

export default defineEpisode({
  id: "e21",
  timing,
  look: "pattachitra",
  flags: { progress: true, chapters: true },
  accent: "orange",
  chapters: [
    { line: 0, title: "101wa kaun?" },
    { line: 1, title: "Kurukshetra" },
    { line: 7, title: "Yuyutsu" },
    { line: 10, title: "Granth kehta hai" },
  ],
  scenes: [
    // L0 "100 Kauravas mare, to ye 101wa kaun tha jo bach gaya?"
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Army side="left" who={KAURAVA} out={at("mare")} />
        <Army side="right" who={KAURAVA} out={at("mare")} />
        <Character {...YUYUTSU} x={540} y={G} size={1.05} mood={t < at("101wa") ? "calm" : "shock"} />
        <Label x={540} y={300} out={at("101wa")}>100 Kauravas</Label>
        <Burst x={580} y={560} at={at("101wa")} r={300} />
        <Label x={540} y={300} size={86} tone="danger" at={at("101wa")}>101wa?</Label>
        <Sfx name="ding" at={at("101wa")} volume={0.5} />
      </>
    ),
    // L1 "Socho, Kurukshetra mein dono senaayein aamne-saamne khadi hain."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="day" />
        <Move at={at("aamne")} dur={0.8} dx={70}>
          <Character {...PANDAVA} x={170} y={G} size={0.6} />
          <Character {...PANDAVA} x={330} y={G + 10} size={0.66} pose="aim" />
        </Move>
        <Move at={at("aamne")} dur={0.8} dx={-70}>
          <Character {...KAURAVA} x={910} y={G} size={0.6} flip />
          <Character {...KAURAVA} x={750} y={G + 10} size={0.66} flip pose="raise" />
        </Move>
        <Label x={540} y={300} at={at("kurukshetra")}>Kurukshetra</Label>
      </>
    ),
    // L2 "Shankh bajne hi wala hai, saans ruki hui hai."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="day" orb={false} />
        <Character {...PANDAVA} weapon="none" x={360} y={G + 120} size={1.4} pose="raise" mood={"calm"} />
        <Float amp={8} speed={1.4}>
          <Shake at={at("saans")} amp={4}>
            <Prop kind="conch" x={790} y={600} size={1.3} />
          </Shake>
        </Float>
        <Label x={720} y={300} at={at("saans")}>Saans ruki...</Label>
        <Sfx name="tick" at={at("saans")} volume={0.4} />
      </>
    ),
    // L3 "Tabhi Yudhishthira Kaurava side ko awaaz lagate hain."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="day" />
        <Character {...YUDHI} x={300} y={G} size={0.95} pose={t < at("awaaz") ? "stand" : "raise"} />
        <Army side="right" who={KAURAVA} at={at("kaurava")} size={0.55} />
        <Burst x={420} y={560} at={at("awaaz")} r={200} />
        <Label x={640} y={330} at={at("awaaz")}>Suno!</Label>
      </>
    ),
    // L4 "Bolte hain: jo bhi hamare saath aana chahe, abhi aa jaye."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="day" orb={false} />
        <Character {...YUDHI} x={460} y={G + 120} size={1.35} pose={t < at("abhi") ? "stand" : "bless"} mood="calm" />
        <Label x={540} y={300} at={at("abhi")}>Abhi aa jaye!</Label>
      </>
    ),
    // L5 "Khamoshi. Phir ek Kaurava apne rath se utarta hai."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Chariot x={640} y={G} size={0.85} flip rider={t < at("utarta") ? { ...YUYUTSU, weapon: "sword" } : undefined} />
        <Character {...YUYUTSU} x={250} y={G} size={0.9} flip at={at("utarta")} />
        <Label x={540} y={300} out={at("phir")}>Khamoshi...</Label>
        <Sfx name="clunk" at={at("utarta")} volume={0.4} />
      </>
    ),
    // L6 "Dhap, dhap, dhap, wo dono senaaon ke saamne Pandavon ki taraf chalta hai."
    ({ t, at, dur }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Army side="left" who={PANDAVA} size={0.5} />
        <Character {...YUYUTSU} x={tween(t, 0, dur, 760, 470)} y={G + Math.abs(Math.sin(t * 7)) * -14} size={0.95} flip />
        <Label x={540} y={300} at={at("pandavon")}>Pandavon ki taraf</Label>
        <Sfx name="clunk" at={at("dhap", 0)} volume={0.35} />
        <Sfx name="clunk" at={at("dhap", 1)} volume={0.35} />
        <Sfx name="clunk" at={at("dhap", 2)} volume={0.35} />
      </>
    ),
    // L7 "Uska naam Yuyutsu, Dhritarashtra ka apna beta."
    ({ t, at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Character {...YUYUTSU} x={640} y={G} size={1.05} flip pose={t < at("beta") ? "stand" : "namaste"} />
        <Character {...DHRITA} x={250} y={G} size={0.9} at={at("dhritarashtra")} />
        <Burst x={600} y={340} at={at("yuyutsu")} r={180} />
        <Label x={600} y={300} at={at("yuyutsu")} size={80}>Yuyutsu</Label>
      </>
    ),
    // L8 "Adi Parva ke mutabik, uski maa ek Vaishya sevika thi."
    ({ at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Float amp={10} speed={1.2}>
          <Prop kind="scroll" x={300} y={600} size={1.2} />
        </Float>
        <Label x={540} y={300}>Adi Parva</Label>
        <Character {...MAA} x={720} y={G} size={0.95} flip pose="namaste" at={at("maa")} />
        <Prop kind="pot" x={480} y={G} size={0.9} full at={at("sevika")} />
      </>
    ),
    // L9 "Par yahan sab galat samajhte hain, use gaddaar bolte hain."
    ({ t, at }) => (
      <>
        <Setting kind="village" time="dusk" />
        <Character kind="man" cloth="blue" x={180} y={G} size={0.6} pose={t < at("gaddaar") ? "stand" : "point"} mood="angry" />
        <Character kind="man" cloth="pink" x={900} y={G} size={0.6} flip pose={t < at("gaddaar") ? "stand" : "point"} mood="angry" />
        <Shake at={at("gaddaar")} amp={10}>
          <Character {...YUYUTSU} x={540} y={G} size={1} mood={t < at("gaddaar") ? "calm" : "sad"} />
        </Shake>
        <Label x={540} y={300} size={84} tone="danger" at={at("gaddaar")}>Gaddaar?</Label>
        <Sfx name="buzz" at={at("gaddaar")} volume={0.4} />
      </>
    ),
    // L10 "Bhishma Parva mein, yudh se pehle, pukaar sunkar wo Pandavon ki taraf jaata hai. Ise dharma ka chunaav maana jaata hai."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="day" />
        <Character {...YUDHI} x={260} y={G} size={0.9} pose={t < at("pukaar") ? "stand" : "bless"} />
        <Character {...YUYUTSU} x={tween(t, at("jaata"), 1.4, 840, 640)} y={G} size={0.95} flip pose={t < at("dharma") ? "stand" : "namaste"} />
        <Float amp={8}>
          <Prop kind="scroll" x={760} y={560} size={0.9} out={at("pukaar")} />
        </Float>
        <Label x={540} y={300} out={at("ise")}>Bhishma Parva</Label>
        <Burst x={540} y={330} at={at("dharma")} r={220} />
        <Label x={540} y={300} at={at("dharma")}>Dharma ka chunaav</Label>
        <Sfx name="success" at={at("dharma")} volume={0.4} />
      </>
    ),
    // L11 "Yudhishthira ne yudh ke baad use Dhritarashtra ki seva di."
    ({ t, at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Prop kind="throne" x={760} y={G} size={0.8} at={at("dhritarashtra")} />
        <Character {...DHRITA} x={760} y={G - 40} size={0.75} pose="sit" flip at={at("dhritarashtra")} />
        <Character {...YUDHI} x={220} y={G} size={0.8} pose={t < at("seva") ? "stand" : "point"} />
        <Character {...YUYUTSU} x={480} y={G} size={0.8} pose={t < at("seva") ? "stand" : "namaste"} />
        <Label x={540} y={300} at={at("seva")}>Seva</Label>
      </>
    ),
    // L12 "Pandavon ke mahaprasthan par Parikshit ke bade hone tak rajya use saunpa gaya."
    ({ at }) => (
      <>
        <Setting kind="palace" time="dusk" />
        <Move at={0.2} dur={2.2} dx={160}>
          {[760, 850, 940].map((x) => (
            <Character key={x} {...YUDHI} x={x - 40} y={G - 30} size={0.35} out={at("parikshit")} />
          ))}
        </Move>
        <Character {...YUYUTSU} x={340} y={G} size={1} pose="hold" />
        <Character {...PARIKSHIT} x={760} y={G} size={0.75} flip at={at("parikshit")} />
        <Float amp={10}>
          <Prop kind="crown" x={380} y={340} size={1} at={at("rajya")} />
        </Float>
        <Burst x={380} y={340} at={at("saunpa")} r={180} />
        <Sfx name="ding" at={at("saunpa")} volume={0.4} />
      </>
    ),
    // L13 "Ye original text hai, lok katha nahi, aur isiliye poochna padta hai..."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Character {...YUYUTSU} x={540} y={G} size={1.05} mood={t < at("poochna") ? "calm" : "shock"} />
        <Float amp={8}>
          <Prop kind="scroll" x={850} y={560} size={0.8} out={at("poochna")} />
        </Float>
        <Label x={540} y={300} at={at("original")} out={at("lok")}>Original text</Label>
        <Label x={540} y={300} at={at("lok")} out={at("poochna")} tone="alt">Lok katha nahi</Label>
        <Label x={540} y={300} at={at("poochna")}>100 Kauravas</Label>
      </>
    ),
  ],
});
