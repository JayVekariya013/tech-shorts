// e20 "Aag se bache Maya Danav ne Pandavon ko kya diya?"  (look: Leather Shadow Puppet)
// Cast: Arjun (white + yellow, bow), Maya Danav (demon, purple), Krishna (blue, peacock feather),
// Duryodhan (red + black king), Bhim (green warrior, mace), Draupadi (pink queen).
// Own shapes: a ratna (gem), the crystal floor, the water pool, the splash and a red cross.
import React from "react";
import { Animal, Burst, Character, Float, Label, Move, Paint, Prop, Setting, Sfx, Shake, Sprite, circle, defineEpisode, type Place } from "../story";
import timing from "../timing/e20.json";

const ARJUN = { kind: "warrior", cloth: "white", cloth2: "yellow", skin: "wheat", weapon: "bow" } as const;
const MAYA = { kind: "demon", cloth: "purple", cloth2: "black" } as const;
const KRISHNA = { kind: "king", skin: "blue", cloth: "yellow", cloth2: "saffron", feather: true } as const;
const DURYO = { kind: "king", cloth: "red", cloth2: "black", skin: "wheat" } as const;
const BHIM = { kind: "warrior", cloth: "green", cloth2: "saffron", skin: "dusky", weapon: "mace" } as const;
const DRAUPADI = { kind: "queen", cloth: "pink", cloth2: "red", skin: "dusky" } as const;

const GROUND = 1272;

// A cut gem; origin = its centre. About 160 px tall at size 1.
const Gem: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "water", d: "M-70,-30 L-40,-80 L40,-80 L70,-30 L0,80 Z" },
      { role: "white", d: "M-40,-80 L-20,-30 L20,-30 L40,-80 Z" },
      { role: "gold", d: "M-70,-30 L70,-30", line: 6 },
      { role: "white", d: "M-20,-30 L0,80 L20,-30 Z" },
    ]} />
  </Sprite>
);

// The shining crystal floor; origin = ground point in the middle. About 860 wide, sits y-10..y+60.
const Floor: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "stone2", d: "M-380,-10 L380,-10 L430,60 L-430,60 Z" },
      ...[-300, -150, 0, 150, 300].map((x) => ({ role: "white" as const, d: `M${x - 40},0 L${x + 20},50`, line: 7 })),
      { role: "white", d: "M-400,25 L400,25", line: 4 },
    ]} />
  </Sprite>
);

// A pool of real water; origin = ground point in the middle. About 700 wide.
const Pool: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "stone", d: "M-360,10 a360,52 0 1,0 720,0 a360,52 0 1,0 -720,0 Z" },
      { role: "water", d: "M-320,10 a320,38 0 1,0 640,0 a320,38 0 1,0 -640,0 Z" },
      { role: "white", d: "M-200,6 C-150,-6 -100,18 -50,6 M60,14 C110,2 160,24 210,10", line: 6 },
    ]} />
  </Sprite>
);

// Water thrown up by a fall; origin = ground point in the middle.
const Splash: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "water", d: "M-260,20 C-240,-120 -170,-200 -120,-330 C-110,-200 -60,-160 -20,-380 C10,-220 60,-200 110,-340 C140,-200 220,-150 260,20 Z" },
      ...[[-230, -300, 26], [-70, -440, 22], [80, -430, 24], [230, -320, 20], [0, -470, 16]].map(([x, y, r]) => ({ role: "water" as const, d: circle(x, y, r) })),
      { role: "white", d: "M-150,-100 C-100,-180 -60,-200 -40,-260 M60,-120 C100,-180 130,-220 140,-260", line: 9 },
    ]} />
  </Sprite>
);

// A big red cross; origin = centre. About 300 px at size 1.
const Cross: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[{ role: "fire", d: "M-140,-140 L140,140 M140,-140 L-140,140", line: 46 }]} />
  </Sprite>
);

export default defineEpisode({
  id: "e20",
  timing,
  look: "puppet",
  flags: { progress: true },
  scenes: [
    // L0 "Mahabharat kehti hai, ek Danav ne Arjun se jaan maangi. Kyun?"
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Prop kind="fire" x={200} y={1200} size={0.9} />
        <Prop kind="fire" x={540} y={1150} size={0.7} />
        <Character {...MAYA} x={330} y={GROUND} size={1.0} pose={t < at("jaan") ? "raise" : "namaste"} mood="shock" />
        <Character {...ARJUN} x={790} y={GROUND} size={1.0} flip at={at("arjun")} mood="calm" />
        <Label x={540} y={330} at={at("kyun")} tone="danger" size={90}>Kyun?</Label>
        <Sfx name="pop" at={at("kyun")} volume={0.4} />
      </>
    ),
    // L1 "Socho, Khandav van jal raha hai, aur tum lapton ke beech ho."
    ({ at }) => (
      <>
        <Setting kind="forest" time="night" orb={false} />
        <Prop kind="tree" x={300} y={1180} size={1.1} />
        <Prop kind="tree" x={780} y={1160} size={1.15} />
        <Prop kind="fire" x={300} y={1200} size={1.1} at={at("jal")} />
        <Prop kind="fire" x={780} y={1180} size={1.1} at={at("jal") + 0.2} />
        <Shake at={at("lapton")} amp={10}>
          <Prop kind="fire" x={220} y={1300} size={1.3} at={at("lapton")} />
          <Prop kind="fire" x={540} y={1300} size={1.0} at={at("lapton") + 0.15} />
          <Prop kind="fire" x={860} y={1300} size={1.3} at={at("lapton") + 0.3} />
        </Shake>
        <Label x={540} y={330} at={at("khandav")}>Khandav van</Label>
        <Sfx name="whoosh" at={at("jal")} volume={0.5} />
      </>
    ),
    // L2 "Dhuaan, garmi, aur peeche Agni! Maya Danav bhaag raha hai: "Arjun, bachao!""
    ({ at }) => (
      <>
        <Setting kind="forest" time="night" orb={false} />
        <Prop kind="fire" x={200} y={1220} size={1.2} />
        <Prop kind="fire" x={420} y={1200} size={0.9} at={at("garmi")} />
        <Burst x={250} y={900} at={at("agni")} color="red" r={340} />
        <Move at={at("bhaag")} dur={2.2} dx={180}>
          <Character {...MAYA} x={520} y={GROUND} size={1.05} pose={"raise"} mood="shock" />
        </Move>
        <Label x={540} y={330} at={at("bachao")} tone="danger" size={80}>Arjun, bachao!</Label>
        <Sfx name="whoosh" at={at("agni")} volume={0.5} />
      </>
    ),
    // L3 "Arjun bole, "Daro mat." Aur Maya ki jaan bach gayi."
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" orb={false} />
        <Prop kind="fire" x={160} y={1180} size={0.6} out={at("bach")} />
        <Character {...MAYA} x={300} y={GROUND} size={0.95} pose="namaste" mood={t < at("bach") ? "shock" : "happy"} />
        <Character {...ARJUN} x={760} y={GROUND} size={1.05} flip pose={t < at("daro") ? "stand" : "bless"} mood="calm" />
        <Label x={540} y={330} at={at("daro")}>Daro mat</Label>
        <Sfx name="success" at={at("bach")} volume={0.4} />
      </>
    ),
    // L4 "Yaad hain chaar pakshi? Unke alawa yeh Danav bhi bacha tha."
    ({ at }) => (
      <>
        <Setting kind="sky" time="dusk" />
        {[[180, 560], [390, 470], [700, 470], [900, 560]].map(([x, y], i) => (
          <Animal key={i} kind="bird" flying x={x} y={y} size={0.55} at={0.05 + i * 0.25} />
        ))}
        <Character {...MAYA} x={540} y={GROUND} size={0.75} at={at("danav")} pose="namaste" mood="happy" />
        <Label x={540} y={330} at={0.05}>Chaar pakshi</Label>
        <Sfx name="pop" at={at("danav")} volume={0.4} />
      </>
    ),
    // L5 "Maya ne kaha, "Badle mein main kuch karna chahta hoon.""
    ({ t, at }) => (
      <>
        <Setting kind="plain" time="dusk" />
        <Character {...MAYA} x={340} y={1340} size={1.3} pose={t < at("badle") ? "stand" : "namaste"} mood="happy" />
        <Label x={760} y={470} at={at("badle")}>Badle mein?</Label>
      </>
    ),
    // L6 "Krishna bole, "Yudhishthir ke liye ek anokhi Sabha banao.""
    ({ t, at }) => (
      <>
        <Setting kind="plain" time="dusk" />
        <Character {...KRISHNA} x={300} y={GROUND} size={0.95} pose={t < at("sabha") ? "stand" : "point"} mood="happy" />
        <Character {...MAYA} x={790} y={GROUND} size={0.9} flip pose="namaste" mood="calm" />
        <Label x={540} y={320} at={at("sabha")}>Anokhi Sabha</Label>
        <Sfx name="ding" at={at("sabha")} volume={0.4} />
      </>
    ),
    // L7 "[Chaudah|14] mahine mein khadi hui Maya Sabha. Chamak, ratna, sphatik!"
    ({ at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Move at={at("khadi")} dur={1} scale={1.15}>
          <Prop kind="palace" x={540} y={1270} size={1.3} />
        </Move>
        <Burst x={540} y={850} at={at("chamak")} color="yellow" r={420} />
        <Float amp={10} speed={2}>
          <Gem x={230} y={560} size={0.8} at={at("ratna")} />
          <Gem x={850} y={560} size={0.8} at={at("sphatik")} />
        </Float>
        <Label x={540} y={330} at={0.05} size={90}>14 mahine</Label>
        <Sfx name="ding" at={at("chamak")} volume={0.5} />
      </>
    ),
    // L8 "Phir ek din mehmaan bankar usme ghoomne aaya Duryodhan."
    ({ at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Move at={0} dur={2.5} dx={260}>
          <Character {...DURYO} x={300} y={GROUND} size={1.0} mood="happy" />
        </Move>
        <Label x={540} y={330} at={at("duryodhan")}>Duryodhan</Label>
      </>
    ),
    // L9 "Chamakta farsh dekha, paani samjha, aur apne kapde upar utha liye."
    ({ t, at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Floor x={540} y={1268} />
        <Burst x={300} y={1250} at={at("chamakta")} color="white" r={200} />
        <Character {...DURYO} x={540} y={GROUND} size={1.0} pose={t < at("kapde") ? "stand" : "raise"} mood={t < at("paani") ? "calm" : "shock"} />
        <Label x={540} y={330} at={at("paani")}>Paani?</Label>
      </>
    ),
    // L10 "Aage asli paani ko farsh samjha, aur... Chhapaak!"
    ({ t, at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Pool x={560} y={1262} />
        <Shake at={at("chhapaak")} amp={14}>
          <Character {...DURYO} x={t < at("chhapaak") ? 480 : 560} y={GROUND} size={1.0} rot={t < at("chhapaak") ? 0 : -14} mood={t < at("chhapaak") ? "happy" : "shock"} pose={t < at("chhapaak") ? "stand" : "raise"} />
        </Shake>
        <Splash x={560} y={1290} at={at("chhapaak")} />
        <Label x={540} y={330} at={at("chhapaak")} size={96}>Chhapaak!</Label>
        <Sfx name="clunk" at={at("chhapaak")} volume={0.6} />
      </>
    ),
    // L11 "Par yahan sab galat samajhte hain. "Andhe ka putra andha" Sanskrit Sabha Parva mein hai hi nahi."
    ({ at }) => (
      <>
        <Setting kind="palace" time="dusk" orb={false} />
        <Float amp={8} speed={1.5}>
          <Prop kind="scroll" x={540} y={900} size={2.1} />
        </Float>
        <Cross x={540} y={900} size={1.2} at={at("nahi")} />
        <Label x={540} y={330} at={at("galat")} out={at("sanskrit")} tone="danger">Galat!</Label>
        <Label x={540} y={330} at={at("sanskrit")} size={70}>Sabha Parva</Label>
        <Label x={540} y={1180} at={at("nahi")} tone="danger" size={80}>Likha hi nahi</Label>
        <Sfx name="error" at={at("nahi")} volume={0.5} />
      </>
    ),
    // L12 "Wahan Bhim aur baaki log hanste hain. Duryodhan baad mein kehta hai, Draupadi bhi hansi thi."
    ({ t, at }) => (
      <>
        <Setting kind="palace" time="day" />
        <Character {...BHIM} x={190} y={GROUND} size={0.78} mood="happy" pose={t < at("hanste") ? "stand" : "bless"} />
        <Character {...DURYO} x={610} y={GROUND} size={0.85} mood={t < at("duryodhan") ? "sad" : "angry"} flip />
        <Character {...DRAUPADI} x={860} y={GROUND} size={0.75} flip at={at("draupadi")} mood="happy" />
        <Label x={540} y={300} at={at("hanste")} out={at("draupadi")}>Ha ha ha!</Label>
        <Label x={540} y={300} at={at("draupadi")}>Draupadi bhi?</Label>
      </>
    ),
    // L13 "Woh apmaan uske dil mein chubh gaya, aur aage jue ki chaal bani."
    ({ at }) => (
      <>
        <Setting kind="palace" time="night" />
        <Burst x={420} y={760} at={at("chubh")} color="red" r={300} />
        <Character {...DURYO} x={360} y={1340} size={1.4} mood="angry" />
        <Float amp={12} speed={2}>
          <Prop kind="dice" x={800} y={1000} size={1.0} at={at("jue")} />
        </Float>
        <Label x={770} y={480} at={0.05} out={at("jue")} tone="danger">Apmaan</Label>
        <Label x={770} y={480} at={at("jue")}>Jue ki chaal</Label>
        <Sfx name="clunk" at={at("jue")} volume={0.5} />
      </>
    ),
    // L14 "Aur is Sabha ki kahani shuru hui tab, jab"  (loops into L0)
    ({ at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Prop kind="fire" x={200} y={1200} size={0.9} />
        <Prop kind="fire" x={540} y={1150} size={0.7} at={at("kahani")} />
        <Character {...MAYA} x={330} y={GROUND} size={1.0} pose="raise" mood="shock" />
      </>
    ),
  ],
});
