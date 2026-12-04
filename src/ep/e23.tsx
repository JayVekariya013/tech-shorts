import React from "react";
import { Character, Animal, Prop, Label, Setting, Burst, Move, Shake, Float, Sfx, Sprite, Paint, defineEpisode, tween, type Place } from "../story";
import timing from "../timing/e23.json";

// the cast: same look in every scene
const MAYA = { kind: "demon", skin: "dark", cloth: "purple", cloth2: "yellow" } as const;
const ARJUN = { kind: "warrior", skin: "wheat", cloth: "white", cloth2: "red" } as const;
const KRISHNA = { kind: "deity", skin: "blue", cloth: "yellow", cloth2: "green", feather: true } as const;
const YUDHI = { kind: "king", skin: "wheat", cloth: "saffron", cloth2: "white" } as const;
const DURYO = { kind: "king", skin: "dusky", cloth: "red", cloth2: "black" } as const;

// the crystal floor-pool of the Mayasabha, the one Duryodhan fell into
const Pool: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint
      parts={[
        { role: "stone", d: "M-330,0 L-290,-70 L290,-70 L330,0 Z" },
        { role: "water", d: "M-280,-12 L-250,-60 L250,-60 L280,-12 Z" },
        { role: "white", d: "M-170,-36 C-120,-46 -80,-26 -30,-36 M40,-30 C90,-44 130,-24 180,-36", line: 6 },
      ]}
    />
  </Sprite>
);

// a row of flames along the forest floor
const Flames: React.FC<{ xs: number[]; y?: number; size?: number; at?: number }> = ({ xs, y = 1290, size = 0.8, at }) => (
  <>
    {xs.map((x, i) => (
      <Prop key={i} kind="fire" x={x} y={y} size={size * (i % 2 ? 0.85 : 1)} at={at} />
    ))}
  </>
);

export default defineEpisode({
  id: "e23",
  timing,
  look: "pattachitra",
  flags: { progress: true, chapters: true },
  accent: "orange",
  chapters: [
    { line: 0, title: "Ek aur jaan" },
    { line: 1, title: "Khandava ki aag" },
    { line: 6, title: "Ehsaan" },
    { line: 9, title: "Mayasabha" },
  ],
  scenes: [
    // L0 "Jis aag mein Sharngaka chidiyaan bach gayi, usi aag mein ek aur jaan bachi, aur usne Pandavon ka mahal bana diya. Kaun thi woh jaan?"
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Flames xs={[170, 910]} size={0.95} />
        <Float amp={14} speed={1.4}>
          <Animal kind="bird" flying x={330} y={600} size={0.75} at={at("chidiyaan")} />
          <Animal kind="bird" flying x={760} y={520} size={0.7} flip at={at("chidiyaan")} />
        </Float>
        <Character {...MAYA} x={540} y={1280} size={0.95} at={at("jaan")} pose={t < at("kaun") ? "stand" : "namaste"} mood={t < at("kaun") ? "shock" : "calm"} />
        <Label x={540} y={300} at={at("kaun")}>Kaun thi?</Label>
      </>
    ),
    // L1 "Socho, tum Khandava van mein ho, chaaron taraf aag hi aag."
    ({ at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Move at={0} dur={3.2} scale={1.08}>
          <Prop kind="tree" x={540} y={1270} size={1.05} />
          <Flames xs={[300, 780]} size={0.9} at={at("chaaron")} />
          <Flames xs={[140, 940]} size={1} at={at("aag")} />
        </Move>
        <Label x={540} y={300} at={at("khandava")}>Khandava van</Label>
      </>
    ),
    // L2 "Lapatein pedon se uth rahi hain, bhaagne ka raasta band."
    ({ at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Shake at={at("band")} amp={10}>
          <Prop kind="tree" x={250} y={1280} size={0.95} />
          <Prop kind="tree" x={830} y={1280} size={0.95} />
          <Prop kind="fire" x={250} y={900} size={0.8} at={at("pedon")} />
          <Prop kind="fire" x={830} y={900} size={0.8} at={at("uth")} />
          <Flames xs={[400, 540, 680]} size={0.75} at={at("bhaagne")} />
        </Shake>
        <Label x={540} y={300} tone="danger" at={at("band")}>Raasta band!</Label>
      </>
    ),
    // L3 "Mahabharat, Adi Parva ke Khandava-daha mein ek asura bhaagta aaya: Maya."
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Flames xs={[160, 920]} size={0.9} />
        <Prop kind="scroll" x={540} y={560} size={0.9} out={at("asura")} />
        <Move at={at("bhaagta")} dur={0.9} dx={-300}>
          <Character {...MAYA} x={840} y={1280} size={1} at={at("asura")} flip pose={t < at("maya") ? "raise" : "stand"} mood="shock" />
        </Move>
        <Label x={540} y={300} out={at("asura")}>Adi Parva</Label>
        <Label x={540} y={300} at={at("maya")} tone="alt">Maya</Label>
      </>
    ),
    // L4 "Woh seedha Arjun ke kadmon mein gira, "Mujhe bacha lo.""
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Flames xs={[130]} size={0.8} />
        <Character {...ARJUN} x={760} y={1280} size={0.95} flip weapon="bow" pose="hold" mood={t < at("gira") ? "calm" : "shock"} at={at("arjun")} />
        <Character {...MAYA} x={330} y={1280} size={0.85} pose={t < at("gira") ? "stand" : "sit"} mood="sad" />
        <Label x={540} y={300} size={60} at={at("mujhe")}>Mujhe bacha lo!</Label>
      </>
    ),
    // L5 "Arjun ne daya dikhayi, aur Maya ko jaane diya."
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="dusk" />
        <Character {...ARJUN} x={760} y={1280} size={0.95} flip pose={t < at("daya") ? "stand" : "bless"} mood="calm" />
        <Move at={at("jaane")} dur={1} dx={-70}>
          <Character {...MAYA} x={330} y={1280} size={0.85} pose={t < at("jaane") ? "sit" : "stand"} mood={t < at("daya") ? "sad" : "happy"} />
        </Move>
        <Label x={540} y={300} tone="alt" at={at("daya")}>Daya</Label>
      </>
    ),
    // L6 "Maya ne ehsaan chukane ki thaani."
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="dusk" orb={false} />
        <Burst x={590} y={720} at={at("thaani")} color="yellow" r={320} />
        <Character {...MAYA} x={500} y={1280} size={1.1} pose={t < at("ehsaan") ? "stand" : "namaste"} mood={t < at("thaani") ? "calm" : "happy"} />
        <Label x={540} y={250} size={60} at={at("ehsaan")}>Ehsaan chukana</Label>
      </>
    ),
    // L7 "Original text kehta hai, woh Arjun ke liye banana chahta tha."
    ({ t, at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Float amp={10} speed={1.2}>
          <Prop kind="scroll" x={540} y={520} size={0.9} />
        </Float>
        <Character {...MAYA} x={300} y={1280} size={0.8} pose={t < at("arjun") ? "stand" : "point"} mood="happy" />
        <Character {...ARJUN} x={790} y={1280} size={0.8} flip at={at("arjun")} mood={t < at("banana") ? "calm" : "happy"} />
        <Label x={540} y={290} at={at("original")}>Original text</Label>
      </>
    ),
    // L8 "Par Krishna ne use Yudhishthir ke liye banane bheja."
    ({ t, at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Character {...MAYA} x={240} y={1280} size={0.72} mood="calm" />
        <Character {...KRISHNA} x={520} y={1280} size={0.8} halo at={at("krishna")} pose={t < at("yudhishthir") ? "bless" : "point"} mood="happy" />
        <Character {...YUDHI} x={850} y={1280} size={0.75} flip at={at("yudhishthir")} pose="namaste" mood="calm" />
        <Label x={540} y={290} at={at("yudhishthir")} tone="alt">Yudhishthir</Label>
      </>
    ),
    // L9 "Sabha Parva ke mutabik, Maya ne Mayasabha banayi. Whoosh, chamakta mahal!"
    ({ t, at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Burst x={640} y={980} at={at("whoosh")} color="yellow" r={420} />
        <Move at={at("mayasabha")} dur={0.8} scale={1}>
          <Prop kind="palace" x={680} y={1280} size={1} at={at("mayasabha")} />
        </Move>
        <Character {...MAYA} x={240} y={1280} size={0.7} pose={t < at("maya") ? "stand" : "raise"} mood="happy" />
        <Sfx name="whoosh" at={at("whoosh")} volume={0.5} />
        <Label x={540} y={300} out={at("mayasabha")}>Sabha Parva</Label>
        <Label x={540} y={300} at={at("mayasabha")} tone="alt">Mayasabha</Label>
      </>
    ),
    // L10 "Wahi sabha, jahan Duryodhan phisla aur sabke saamne sharminda hua."
    ({ t, at }) => {
      const fall = tween(t, at("phisla"), 0.4, 0, 1);
      return (
        <>
          <Setting kind="palace" time="day" />
          <Pool x={500} y={1290} size={1} />
          <Shake at={at("phisla")} amp={10}>
            <Character {...DURYO} x={500} y={1270 + fall * 40} size={0.85} rot={fall * -14} at={at("duryodhan")} mood={t < at("phisla") ? "calm" : t < at("sharminda") ? "shock" : "sad"} />
          </Shake>
          <Character {...YUDHI} x={870} y={1280} size={0.55} flip at={at("sabke")} mood="shock" />
          <Character kind="queen" skin="dusky" cloth="pink" x={160} y={1280} size={0.55} at={at("saamne")} mood="happy" />
          <Sfx name="clunk" at={at("phisla")} volume={0.5} />
          <Label x={540} y={300} tone="danger" at={at("sharminda")}>Sharminda!</Label>
        </>
      );
    },
    // L11 "Us beizzati se aage ki kahani ka mod shuru hua, jo yuddh tak pahunchi."
    ({ t, at }) => (
      <>
        <Setting kind={t < at("yuddh") ? "palace" : "battlefield"} time="dusk" />
        <Burst x={540} y={760} at={at("yuddh")} color="red" r={360} />
        <Character {...DURYO} x={440} y={1280} size={1.05} weapon="mace" pose={t < at("mod") ? "stand" : "hold"} mood={t < at("mod") ? "sad" : "angry"} />
        <Label x={540} y={250} size={60} out={at("yuddh")}>Kahani ka mod</Label>
        <Label x={540} y={250} size={60} tone="danger" at={at("yuddh")}>Yuddh!</Label>
      </>
    ),
    // L12 "Ek asura par kiya rahem, aur sab shuru hua us aag se, jis"
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Flames xs={[170, 910]} size={0.95} />
        <Character {...ARJUN} x={760} y={1280} size={0.85} flip pose={t < at("rahem") ? "stand" : "bless"} mood="calm" />
        <Character {...MAYA} x={330} y={1280} size={0.85} pose="namaste" mood="happy" />
        <Label x={540} y={300} at={at("rahem")}>Rahem</Label>
      </>
    ),
  ],
});
