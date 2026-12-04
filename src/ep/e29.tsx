import React from "react";
import { Character, Prop, Fly, Label, Setting, Burst, Move, Shake, Float, Sfx, Sprite, Paint, circle, useLook, defineEpisode, tween, type Place, type Part } from "../story";
import timing from "../timing/e29.json";

// the cast: same look in every scene
const RAM = { kind: "warrior", skin: "blue", cloth: "yellow", cloth2: "red" } as const;
const DEVI = { kind: "queen", skin: "fair", cloth: "red", cloth2: "yellow", halo: true, weapon: "trishul" } as const;
const RAVAN = { kind: "demon", skin: "dark", cloth: "black", cloth2: "red", heads: 10 } as const;
const AGASTYA = { kind: "sage", skin: "wheat", cloth: "saffron", cloth2: "white", old: true } as const;
const LOG = { kind: "man", skin: "wheat", cloth: "white", cloth2: "saffron" } as const;

// one neel kamal head (about 120 x 100), drawn around its centre
const kamalHead: Part[] = [
  ...[-40, -20, 20, 40].map((a): Part => ({ role: "cloth", d: `M0,30 C${a - 30},6 ${a * 1.3 - 12},-30 ${a * 1.4},${Math.abs(a) - 62} C${a + 20},-18 ${a / 2 + 26},6 0,30 Z` })),
  { role: "cloth", d: "M0,32 C-36,4 -26,-38 0,-66 C26,-38 36,4 0,32 Z" },
  { role: "white", d: "M0,22 C-14,0 -10,-30 0,-48 C10,-30 14,0 0,22", line: 5 },
];
const SLOTS: [number, number][] = [
  [-150, -70], [-90, -78], [-30, -82], [30, -82], [90, -78], [150, -70],
  [-120, -130], [-60, -138], [0, -142], [60, -138], [120, -130],
  [-30, -192], [30, -192],
];

// the hero prop: a brass thaali heaped with blue lotuses; `fill` 0..1 = how many are left. Ground point = bottom of the plate.
const Thaali: React.FC<Place & { fill?: number }> = ({ fill = 1, ...p }) => {
  const look = useLook();
  const n = Math.round(fill * SLOTS.length);
  return (
    <Sprite {...p}>
      <Paint parts={[
        { role: "wood2", d: "M-120,0 L-100,-30 L100,-30 L120,0 Z" },
        { role: "gold", d: "M-230,-50 C-230,-90 230,-90 230,-50 C230,-10 -230,-10 -230,-50 Z" },
        { role: "furGold2", d: "M-190,-52 C-190,-78 190,-78 190,-52 C190,-28 -190,-28 -190,-52 Z" },
      ]} />
      {SLOTS.slice(0, n).map(([x, y], i) => (
        <Paint key={i} transform={`translate(${x},${y}) scale(0.9)`} paints={{ cloth: look.cloth.blue }} parts={kamalHead} />
      ))}
    </Sprite>
  );
};

// a big open eye (about 420 x 220), centre = its middle
const Aankh: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "skin", d: "M-230,0 C-120,-150 120,-150 230,0 C120,150 -120,150 -230,0 Z" },
      { role: "eyeWhite", d: "M-190,0 C-100,-110 100,-110 190,0 C100,110 -100,110 -190,0 Z" },
      { role: "iris", d: circle(0, 0, 70) },
      { role: "ink", d: circle(0, 0, 30) },
      { role: "ink", d: "M-230,0 C-120,-150 120,-150 230,0", line: 12 },
    ]} />
  </Sprite>
);

export default defineEpisode({
  id: "e29",
  timing,
  look: "pattachitra",
  flags: { progress: true, chapters: true },
  accent: "blue",
  chapters: [
    { line: 0, title: "Ek kamal kam" },
    { line: 5, title: "Devi ki pariksha" },
    { line: 9, title: "Granth kya kehte" },
    { line: 12, title: "Akal Bodhan" },
  ],
  scenes: [
    // L0 "Ek kamal kam pad gaya, aur Ram ne apni aankh nikalni chahi. Kyun?"
    ({ t, at }) => (
      <>
        <Setting kind="yagya" time="night" />
        <Thaali x={770} y={1280} size={1.05} fill={t < at("kam") ? 1 : 0.92} />
        <Character {...RAM} x={330} y={1290} size={1.05} pose={t < at("aankh") ? "namaste" : "point"} mood={t < at("aankh") ? "calm" : "sad"} />
        <Label x={540} y={300} out={at("aankh")} at={at("kam")} tone="danger">Ek kamal kam!</Label>
        <Label x={540} y={300} size={90} at={at("kyun")}>Kyun?</Label>
      </>
    ),
    // L1 "Socho, samudra kinare ho tum, kal Ravan se yuddh hai."
    ({ t, at }) => (
      <>
        <Setting kind="river" time="dusk" />
        <Character {...RAM} x={320} y={1290} size={1} weapon="bow" pose={t < at("yuddh") ? "stand" : "aim"} mood={t < at("yuddh") ? "calm" : "angry"} />
        <Character {...RAVAN} x={820} y={1220} size={0.6} flip at={at("ravan")} mood="angry" weapon="sword" />
        <Label x={540} y={300} out={at("kal")}>Samudra kinare</Label>
        <Label x={540} y={300} tone="danger" at={at("kal")}>Kal yuddh!</Label>
      </>
    ),
    // L2 "Saamne [ek sau aath|108] neel kamal, Durga puja ki aakhri raat."
    ({ at }) => (
      <>
        <Setting kind="yagya" time="night" />
        <Burst x={540} y={1040} at={at("durga")} color="yellow" r={420} />
        <Float amp={10} speed={1.1}>
          <Move at={0} dur={2.4} scale={1.1}>
            <Thaali x={540} y={1240} size={2} />
          </Move>
        </Float>
        <Label x={540} y={320} size={80} at={at("108")} out={at("durga")}>108 neel kamal</Label>
        <Label x={540} y={320} tone="alt" at={at("aakhri")}>Aakhri raat</Label>
      </>
    ),
    // L3 "Krittivasi Ramayan ke mutabik, Ram ek-ek kamal chadhate gaye."
    ({ t, at }) => {
      const go = at("ek-ek"), dur = (at("gaye") + 0.4 - go) / 3;
      const k = t < go ? 0 : ((t - go) % dur) / dur;
      return (
        <>
          <Setting kind="yagya" time="night" />
          <Float amp={10} speed={1.2}>
            <Prop kind="scroll" x={540} y={760} size={1.4} out={at("ram")} />
          </Float>
          <Thaali x={770} y={1280} size={1.05} at={at("ram")} fill={1 - tween(t, go, 1.6, 0, 0.6)} />
          <Character {...RAM} x={330} y={1290} size={1.05} at={at("ram")} pose={t < go ? "namaste" : "hold"} mood="closed" />
          {t >= go && <Prop kind="lotus" color="blue" x={540 + 230 * k} y={760 - 120 * Math.sin(Math.PI * k)} size={0.8} at={go} />}
          <Label x={540} y={300} size={60} out={at("ram")}>Krittivasi Ramayan</Label>
          <Label x={540} y={300} tone="alt" at={at("ek-ek")}>Ek-ek kamal</Label>
        </>
      );
    },
    // L4 "[ek sau saat|107] ho gaye... aur thaali khaali!"
    ({ t, at }) => (
      <>
        <Setting kind="yagya" time="night" orb={false} />
        <Shake at={at("khaali")} amp={18}>
          <Thaali x={540} y={1240} size={2} fill={tween(t, at("aur"), 0.7, 0.3, 0)} />
        </Shake>
        <Label x={540} y={320} size={110} out={at("khaali")}>107</Label>
        <Label x={540} y={320} size={84} tone="danger" at={at("khaali")}>Thaali khaali!</Label>
        <Sfx name="error" at={at("khaali")} volume={0.5} />
      </>
    ),
    // L5 "Lok katha kehti hai, Devi ne ek kamal chhupa liya tha."
    ({ t, at }) => {
      const go = at("chhupa");
      return (
        <>
          <Setting kind="yagya" time="night" orb={false} />
          <Thaali x={330} y={1280} size={0.9} fill={t < go ? 0.08 : 0} />
          <Character {...DEVI} x={760} y={1290} size={0.95} flip at={at("devi")} pose="hold" mood={t < go ? "calm" : "happy"} />
          {t >= go && <Prop kind="lotus" color="blue" x={tween(t, go, 0.6, 300, 640)} y={tween(t, go, 0.6, 1100, 800)} size={0.6} at={go} out={at("tha")} />}
          <Label x={540} y={300} out={at("devi")}>Lok katha</Label>
          <Label x={540} y={300} tone="alt" at={go}>Kamal chhupa!</Label>
        </>
      );
    },
    // L6 "Ram bole, mujhe kamal-nayan kehte hain, meri aankh hi chadha dunga."
    ({ t, at }) => (
      <>
        <Setting kind="yagya" time="night" />
        <Move at={at("meri")} dur={0.6} scale={1.04} dy={30}>
          <Character {...RAM} x={480} y={1290} size={1.1}pose={t < at("meri") ? "namaste" : "point"} mood={t < at("meri") ? "calm" : "closed"} />
        </Move>
        <Label x={540} y={300} at={at("kamal-nayan")} out={at("meri")}>Kamal-nayan</Label>
        <Label x={540} y={300} tone="danger" at={at("aankh")}>Aankh chadha dunga</Label>
      </>
    ),
    // L7 "Whoosh! Baan aankh ke paas pahuncha."
    ({ at }) => (
      <>
        <Setting kind="yagya" time="night" orb={false} />
        <Aankh x={420} y={820} size={1.3} />
        <Fly from={[1000, 520]} to={[760, 760]} at={at("baan")} dur={1.0} size={1.1} />
        <Sfx name="whoosh" at={at("whoosh")} volume={0.6} />
        <Label x={540} y={300} tone="danger" at={at("paas")}>Aankh ke paas!</Label>
      </>
    ),
    // L8 "Tabhi Devi ne haath rok liya."
    ({ t, at }) => (
      <>
        <Setting kind="yagya" time="night" />
        <Burst x={780} y={760} at={at("devi")} color="yellow" r={360} />
        <Character {...RAM} x={300} y={1290} size={0.95} weapon="bow" pose="hold" mood={t < at("rok") ? "closed" : "shock"} />
        <Character {...DEVI} x={790} y={1290} size={0.95} flip at={at("devi")} pose={t < at("haath") ? "bless" : "raise"} mood="happy" />
        <Sfx name="success" at={at("rok")} volume={0.5} />
        <Label x={540} y={300} at={at("rok")}>Devi ne roka</Label>
      </>
    ),
    // L9 "Par yahan sab galat samajhte hain."
    ({ t, at }) => (
      <>
        <Setting kind="village" time="day" />
        {[220, 540, 860].map((x, i) => (
          <Character key={x} {...LOG} cloth={(["white", "green", "saffron"] as const)[i]} x={x} y={1290} size={0.75} flip={i === 2} at={0.05 + i * 0.15} pose={t < at("galat") ? "stand" : "point"} mood={t < at("galat") ? "happy" : "shock"} />
        ))}
        <Sfx name="buzz" at={at("galat")} volume={0.4} />
        <Label x={540} y={300} size={84} tone="danger" at={at("galat")}>Galat samajh!</Label>
      </>
    ),
    // L10 "Valmiki Ramayan mein ye Durga puja hai hi nahi; wahan Agastya Aditya Hridayam sikhate hain."
    ({ at }) => (
      <>
        <Setting kind="mountain" time="day" orb={false} />
        <Float amp={10} speed={1.2}>
          <Prop kind="scroll" x={540} y={820} size={1.6} out={at("wahan")} />
        </Float>
        <Label x={540} y={300} out={at("nahi")}>Valmiki Ramayan</Label>
        <Label x={540} y={300} tone="danger" at={at("nahi")} out={at("wahan")}>Durga puja nahi</Label>
        <Float amp={8} speed={0.8}>
          <Prop kind="sun" x={540} y={500} size={0.65} at={at("aditya")} />
        </Float>
        <Character {...AGASTYA} x={300} y={1290} size={0.9} at={at("agastya")} pose="bless" mood="calm" />
        <Character {...RAM} x={780} y={1290} size={0.9} flip at={at("agastya")} pose="namaste" mood="closed" />
        <Label x={540} y={300} tone="alt" at={at("aditya")}>Aditya Hridayam</Label>
      </>
    ),
    // L11 "[pandrahvi sadi|15th century] ki Krittivasi Ramayan se mashhoor; jagane ki katha kuch Puranon mein."
    ({ at }) => (
      <>
        <Setting kind="palace" time="day" orb={false} />
        <Float amp={10} speed={1.1}>
          <Prop kind="scroll" x={540} y={820} size={1.6} out={at("jagane")} />
        </Float>
        <Label x={540} y={300} size={80} out={at("krittivasi")}>15vi sadi</Label>
        <Label x={540} y={300} size={60} at={at("krittivasi")} out={at("jagane")}>Krittivasi Ramayan</Label>
        <Prop kind="scroll" x={300} y={1080} size={0.9} at={at("puranon")} />
        <Prop kind="scroll" x={780} y={1080} size={0.9} at={at("puranon") + 0.15} />
        <Prop kind="scroll" x={540} y={820} size={0.9} at={at("kuch")} />
        <Label x={540} y={300} tone="alt" at={at("jagane")}>Puranon mein</Label>
      </>
    ),
    // L12 "Navratri to pehle se Chaitra, vasant mein hoti thi."
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="day" />
        <Prop kind="tree" x={200} y={1290} size={0.8} at={at("vasant")} />
        <Prop kind="tree" x={880} y={1290} size={0.8} at={at("vasant") + 0.15} />
        <Character {...DEVI} x={540} y={1290} size={1} pose={t < at("chaitra") ? "stand" : "bless"} mood="happy" />
        <Label x={540} y={300} out={at("chaitra")}>Navratri</Label>
        <Label x={540} y={300} tone="alt" at={at("chaitra")}>Chaitra: vasant</Label>
      </>
    ),
    // L13 "Ram ne Devi ko autumn mein jagaya, yahi Akal Bodhan, yaani bewaqt jagana."
    ({ t, at }) => (
      <>
        <Setting kind="yagya" time="dusk" />
        <Burst x={790} y={760} at={at("jagaya")} color="yellow" r={340} />
        <Character {...RAM} x={300} y={1290} size={0.95} pose="namaste" mood="closed" />
        <Character {...DEVI} x={790} y={1290} size={0.95} flip pose={t < at("jagaya") ? "stand" : "bless"} mood={t < at("jagaya") ? "closed" : "happy"} />
        <Label x={540} y={300} out={at("akal")}>Autumn mein</Label>
        <Label x={540} y={300} size={84} at={at("akal")} out={at("bewaqt")}>Akal Bodhan</Label>
        <Label x={540} y={300} tone="alt" at={at("bewaqt")}>Bewaqt jagana</Label>
        <Sfx name="ding" at={at("akal")} volume={0.5} />
      </>
    ),
    // L14 "Bengal ki Sharadiya Durga Puja ki sabse mashhoor katha yahi hai, jab"
    ({ at }) => (
      <>
        <Setting kind="yagya" time="night" />
        <Thaali x={770} y={1280} size={1.05} />
        <Character {...RAM} x={330} y={1290} size={1.05} pose="namaste" mood="calm" />
        <Label x={540} y={300} out={at("sharadiya")}>Bengal</Label>
        <Label x={540} y={300} size={60} at={at("sharadiya")} out={at("sabse")}>Sharadiya Durga Puja</Label>
        <Label x={540} y={300} tone="alt" at={at("sabse")}>Sabse mashhoor</Label>
      </>
    ),
  ],
});
