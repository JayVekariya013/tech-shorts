import React from "react";
import { Character, Prop, Label, Setting, Burst, Move, Shake, Float, Sfx, Sprite, Paint, circle, defineEpisode, tween, type Place } from "../story";
import timing from "../timing/e26.json";

// the cast: same look in every scene
const GAYASUR = { kind: "demon", skin: "green", cloth: "yellow", cloth2: "red" } as const;
const VISHNU = { kind: "deity", skin: "blue", cloth: "yellow", cloth2: "red", halo: true } as const;
const YAMA = { kind: "king", skin: "dark", cloth: "black", cloth2: "red" } as const;
const DEVA = { kind: "sage", skin: "fair", cloth: "white", cloth2: "saffron", old: true } as const;
const SITA = { kind: "queen", skin: "wheat", cloth: "red", cloth2: "yellow" } as const;
const DASHARATH = { kind: "king", skin: "wheat", cloth: "saffron", cloth2: "white", old: true } as const;
const YOU = { kind: "man", skin: "wheat", cloth: "white", cloth2: "saffron" } as const;

// Vishnupad: the holy footprint pressed into a stone slab (about 420 x 440 at size 1)
const Vishnupad: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint
      parts={[
        { role: "stone", d: "M-210,0 L-210,-380 C-210,-420 -170,-440 -130,-440 L130,-440 C170,-440 210,-420 210,-380 L210,0 Z" },
        { role: "stone2", d: "M-170,-30 L-170,-370 C-170,-395 -150,-405 -125,-405 L125,-405 C150,-405 170,-395 170,-370 L170,-30 Z" },
        { role: "gold", d: "M-20,-60 C-85,-60 -95,-130 -80,-190 C-70,-235 -85,-270 -55,-300 C-20,-330 50,-320 70,-280 C90,-240 70,-200 65,-150 C60,-95 45,-60 -20,-60 Z" },
        { role: "gold", d: circle(-58, -330, 20) },
        { role: "gold", d: circle(-16, -350, 17) },
        { role: "gold", d: circle(22, -352, 15) },
        { role: "gold", d: circle(54, -340, 13) },
        { role: "gold", d: circle(78, -318, 11) },
        { role: "ink", d: circle(0, -180, 26), line: 6 },
      ]}
    />
  </Sprite>
);

// pind: three rice balls on a leaf plate (about 300 x 110 at size 1)
const Pinds: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint
      parts={[
        { role: "leaf", d: "M-150,-10 C-110,-50 110,-50 150,-10 C110,10 -110,10 -150,-10 Z" },
        { role: "white", d: circle(-70, -60, 42) },
        { role: "white", d: circle(70, -60, 42) },
        { role: "white", d: circle(0, -95, 46) },
      ]}
    />
  </Sprite>
);

// Yamraj's bahi-khata: an open ledger (about 460 x 300 at size 1, y = its centre)
const BahiKhata: React.FC<Place & { empty?: boolean }> = ({ empty, ...p }) => (
  <Sprite {...p}>
    <Paint
      parts={[
        { role: "cloth", d: "M-240,-150 L240,-150 L240,150 L-240,150 Z" },
        { role: "white", d: "M-220,-130 L-6,-120 L-6,130 L-220,130 Z" },
        { role: "white", d: "M6,-120 L220,-130 L220,130 L6,130 Z" },
        ...(empty
          ? []
          : [
              { role: "ink" as const, d: "M-190,-80 L-40,-76 M-190,-30 L-40,-28 M-190,20 L-60,22 M-190,70 L-40,72", line: 8 },
              { role: "ink" as const, d: "M40,-76 L190,-80 M40,-28 L190,-30 M40,22 L170,20 M40,72 L190,70", line: 8 },
            ]),
      ]}
    />
  </Sprite>
);

export default defineEpisode({
  id: "e26",
  timing,
  look: "pattachitra",
  flags: { progress: true, chapters: true },
  accent: "orange",
  chapters: [
    { line: 0, title: "Gaya ka sawaal" },
    { line: 3, title: "Gayasur" },
    { line: 9, title: "Asli raaz" },
    { line: 12, title: "Lok katha" },
  ],
  scenes: [
    // L0 "Ek rakshas ka sharir Bharat ki sabse pavitra zameen kaise ban gaya?"
    ({ t, at }) => (
      <>
        <Setting kind="river" time="dusk" />
        <Vishnupad x={790} y={1290} size={0.7} at={at("pavitra")} />
        <Burst x={790} y={1140} at={at("zameen")} color="yellow" r={240} />
        <Character {...GAYASUR} x={330} y={1280} size={1} pose={t < at("pavitra") ? "stand" : "point"} mood={t < at("kaise") ? "calm" : "shock"} />
        <Label x={540} y={300} at={at("zameen")}>Pavitra zameen?</Label>
      </>
    ),
    // L1 "Socho, tum Falgu kinare baithe ho, haath mein chawal ke pind."
    ({ at }) => (
      <>
        <Setting kind="river" time="day" />
        <Character {...YOU} x={380} y={1280} size={1} pose="sit" mood="calm" />
        <Float amp={8} speed={1.2}>
          <Pinds x={760} y={1150} size={1} at={at("chawal")} />
        </Float>
        <Label x={540} y={300} at={at("falgu")}>Falgu kinare</Label>
      </>
    ),
    // L2 "Poori duniya chhodke pind daan yahin Gaya mein kyun?"
    ({ at }) => (
      <>
        <Setting kind="river" time="day" orb={false} />
        <Burst x={540} y={1000} at={at("gaya")} color="yellow" r={420} />
        <Float amp={12} speed={1.1}>
          <Move at={0} dur={2.6} scale={1.12}>
            <Pinds x={540} y={1120} size={2} />
          </Move>
        </Float>
        <Label x={540} y={300} out={at("yahin")}>Pind daan</Label>
        <Label x={540} y={300} size={80} tone="alt" at={at("yahin")}>Gaya hi kyun?</Label>
      </>
    ),
    // L3 "Vayu Purana ke Gaya Mahatmya ke mutabik, Gayasur Vishnu ka pakka bhakt tha."
    ({ t, at }) => (
      <>
        <Setting kind="mountain" time="dusk" />
        <Float amp={10} speed={1.2}>
          <Prop kind="scroll" x={540} y={760} size={1} out={at("gayasur")} />
        </Float>
        <Character {...GAYASUR} x={300} y={1280} size={0.9} at={at("gayasur")} pose={t < at("pakka") ? "stand" : "namaste"} mood="happy" />
        <Character {...VISHNU} x={790} y={1280} size={0.9} flip weapon="chakra" at={at("vishnu")} pose="bless" mood="calm" />
        <Label x={540} y={300} out={at("gayasur")}>Vayu Purana</Label>
        <Label x={540} y={300} tone="alt" at={at("pakka")}>Pakka bhakt</Label>
      </>
    ),
    // L4 "Uski tapasya itni tez thi ki dharti kaanp gayi."
    ({ t, at }) => (
      <>
        <Setting kind="mountain" time="day" />
        <Burst x={540} y={860} at={at("tez")} color="yellow" r={380} />
        <Shake at={at("kaanp")} amp={16}>
          <Prop kind="rock" x={170} y={1290} size={0.7} />
          <Prop kind="rock" x={910} y={1290} size={0.6} />
          <Character {...GAYASUR} x={540} y={1280} size={1.05} pose="sit" mood={t < at("tapasya") ? "calm" : "closed"} />
        </Shake>
        <Sfx name="clunk" at={at("kaanp")} volume={0.5} />
        <Label x={540} y={300} tone="danger" at={at("kaanp")}>Dharti kaanpi!</Label>
      </>
    ),
    // L5 "Jo use dekhta, uske saare paap khatam."
    ({ t, at }) => (
      <>
        <Setting kind="village" time="day" />
        <Burst x={540} y={760} at={at("khatam")} color="yellow" r={360} />
        <Character {...GAYASUR} x={540} y={1280} size={0.95} pose="bless" mood="happy" halo={t >= at("khatam")} />
        <Character kind="man" skin="dusky" cloth="brown" cloth2="white" x={170} y={1290} size={0.55} at={at("dekhta")} pose={t < at("khatam") ? "stand" : "namaste"} mood={t < at("khatam") ? "sad" : "happy"} />
        <Character kind="woman" skin="wheat" cloth="green" cloth2="pink" x={910} y={1290} size={0.55} flip at={at("uske")} pose={t < at("khatam") ? "stand" : "namaste"} mood={t < at("khatam") ? "sad" : "happy"} />
        <Sfx name="ding" at={at("khatam")} volume={0.5} />
        <Label x={540} y={300} at={at("paap")}>Paap khatam!</Label>
      </>
    ),
    // L6 "Yamraj ka bahi-khata khaali! Narak mein koi aa hi nahi raha tha."
    ({ t, at }) => (
      <>
        <Setting kind="cave" time="night" />
        <Character {...YAMA} x={260} y={1280} size={0.95} weapon="mace" pose="hold" mood={t < at("khaali") ? "calm" : "shock"} />
        <Float amp={8} speed={1.3}>
          <BahiKhata x={740} y={880} size={0.75} at={at("bahi-khata")} empty={t >= at("khaali")} />
        </Float>
        <Sfx name="error" at={at("khaali")} volume={0.4} />
        <Label x={540} y={300} tone="danger" at={at("khaali")}>Khaali!</Label>
      </>
    ),
    // L7 "Toh devtaon ne yagya ke liye uska sharir maanga."
    ({ t, at }) => (
      <>
        <Setting kind="yagya" time="day" />
        <Prop kind="altar" x={540} y={1290} size={0.6} at={at("yagya")} />
        <Character {...DEVA} x={220} y={1280} size={0.85} pose={t < at("maanga") ? "namaste" : "point"} mood="calm" />
        <Character {...GAYASUR} x={860} y={1280} size={0.85} flip pose={t < at("maanga") ? "stand" : "namaste"} mood={t < at("sharir") ? "calm" : "happy"} />
        <Label x={540} y={300} at={at("maanga")}>Sharir do</Label>
      </>
    ),
    // L8 "Gayasur lait gaya, aur Vishnupad ne use dabaya. Dhadaam!"
    ({ t, at }) => {
      const lie = tween(t, at("lait"), 0.5, 0, 1);
      const drop = tween(t, at("vishnupad"), 0.7, 0, 1);
      return (
        <>
          <Setting kind="yagya" time="dusk" />
          <Burst x={420} y={1120} at={at("dhadaam")} color="red" r={420} />
          <Shake at={at("dhadaam")} amp={18}>
            <Character {...GAYASUR} x={200} y={1270 - lie * 150} size={0.85} rot={lie * 90} pose="stand" mood={t < at("dabaya") ? "closed" : "calm"} />
            {/* slab lands on his chest, clear of the head at the right */}
            <Vishnupad x={400} y={560 + drop * 560} size={0.6} at={at("vishnupad")} />
          </Shake>
          <Sfx name="clunk" at={at("dhadaam")} volume={0.6} />
          <Label x={540} y={300} tone="danger" size={80} at={at("dhadaam")}>Dhadaam!</Label>
        </>
      );
    },
    // L9 "Par yahan sab galat samajhte hain."
    ({ t, at }) => (
      <>
        <Setting kind="village" time="dusk" />
        <Vishnupad x={720} y={1290} size={0.8} />
        <Character kind="man" skin="dusky" cloth="brown" cloth2="white" x={180} y={1290} size={0.6} pose={t < at("galat") ? "stand" : "point"} mood="angry" />
        <Character kind="man" skin="wheat" cloth="blue" cloth2="yellow" x={380} y={1290} size={0.6} at={at("sab")} pose={t < at("galat") ? "stand" : "point"} mood="angry" />
        <Shake at={at("galat")} amp={8}>
          <Label x={540} y={300} tone="danger" at={at("galat")}>Galat!</Label>
        </Shake>
      </>
    ),
    // L10 "Gaya kisi haar se nahi, Gayasur ke vardaan se pavitra hai."
    ({ t, at }) => (
      <>
        <Setting kind="mountain" time="dusk" />
        <Burst x={330} y={760} at={at("vardaan")} color="yellow" r={360} />
        <Character {...GAYASUR} x={300} y={1280} size={0.95} pose={t < at("vardaan") ? "stand" : "namaste"} mood={t < at("vardaan") ? "sad" : "happy"} />
        <Character {...VISHNU} x={800} y={1280} size={0.9} flip weapon="chakra" at={at("gayasur")} pose={t < at("vardaan") ? "stand" : "bless"} mood="happy" />
        <Label x={540} y={300} tone="danger" at={at("haar")} out={at("gayasur")}>Haar nahi</Label>
        <Label x={540} y={300} tone="alt" at={at("vardaan")}>Vardaan!</Label>
      </>
    ),
    // L11 "Usne maanga: yeh jagah pitron ke liye hamesha pavitra rahe."
    ({ t, at }) => (
      <>
        <Setting kind="river" time="dusk" />
        <Burst x={700} y={1100} at={at("pavitra")} color="yellow" r={320} />
        <Vishnupad x={700} y={1290} size={0.8} at={at("jagah")} />
        <Pinds x={700} y={1050} size={0.7} at={at("pitron")} />
        <Character {...GAYASUR} x={260} y={1280} size={0.9} pose={t < at("maanga") ? "stand" : "namaste"} mood={t < at("pavitra") ? "calm" : "happy"} />
        <Label x={540} y={300} at={at("pitron")}>Pitron ke liye</Label>
      </>
    ),
    // L12 "Lok katha kehti hai, Sita ne yahin Dasharath ka pind daan kiya."
    ({ t, at }) => (
      <>
        <Setting kind="river" time="day" />
        <Prop kind="scroll" x={540} y={620} size={0.8} out={at("sita")} />
        <Character {...SITA} x={300} y={1280} size={0.9} at={at("sita")} pose={t < at("pind") ? "namaste" : "hold"} mood="calm" />
        <Pinds x={560} y={1290} size={0.6} at={at("pind")} />
        <Float amp={14} speed={1}>
          <Character {...DASHARATH} x={830} y={1230} size={0.75} flip halo at={at("dasharath")} pose={t < at("kiya") ? "stand" : "bless"} mood="happy" />
        </Float>
        <Label x={540} y={300} out={at("sita")}>Lok katha</Label>
        <Label x={540} y={300} tone="alt" at={at("dasharath")}>Dasharath</Label>
      </>
    ),
    // L13 "Falgu ke shraap ki baat bhi lok katha mein hai, aur kathayein alag-alag hain."
    ({ t, at }) => (
      <>
        <Setting kind="river" time="dusk" />
        <Float amp={10} speed={1.2}>
          <Prop kind="scroll" x={300} y={620} size={0.7} at={at("kathayein")} />
          <Prop kind="scroll" x={780} y={620} size={0.7} at={at("alag-alag")} />
        </Float>
        <Character {...SITA} x={480} y={1280} size={0.95} pose={t < at("shraap") ? "stand" : "point"} mood={t < at("shraap") ? "calm" : "angry"} />
        <Sfx name="buzz" at={at("shraap")} volume={0.35} />
        <Label x={540} y={300} tone="danger" at={at("shraap")} out={at("kathayein")}>Falgu ka shraap</Label>
        <Label x={540} y={300} at={at("kathayein")}>Alag kathayein</Label>
      </>
    ),
    // L14 "Tum jis mitti par khade ho, woh asal mein hai..." (loops into L0)
    ({ t, at }) => (
      <>
        <Setting kind="river" time="dusk" />
        <Vishnupad x={790} y={1290} size={0.7} at={at("mitti")} />
        <Character {...YOU} x={330} y={1280} size={1} pose="stand" mood={t < at("asal") ? "calm" : "shock"} out={at("asal")} />
        <Character {...GAYASUR} x={330} y={1280} size={1} at={at("asal")} pose="stand" mood="calm" />
        <Label x={540} y={300} tone="alt" at={at("asal")}>Asal mein...</Label>
      </>
    ),
  ],
});
