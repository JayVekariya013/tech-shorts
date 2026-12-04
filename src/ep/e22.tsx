import React from "react";
import { Character, Animal, Prop, Chariot, Fly, Label, Setting, Burst, Move, Shake, Float, Sfx, Sprite, Paint, defineEpisode, tween, type Place } from "../story";
import timing from "../timing/e22.json";

const ARJUN = { kind: "warrior", cloth: "white", cloth2: "yellow", skin: "dusky" } as const;
const KARNA = { kind: "warrior", cloth: "red", cloth2: "yellow", skin: "fair" } as const;
const KRISHNA = { kind: "deity", cloth: "yellow", cloth2: "blue", skin: "blue", feather: true } as const;
const ASHWASENA = { kind: "snake", color: "green" } as const;
const G = 1280;

// Karna's quiver: a leather tube full of arrows. Origin = its foot.
const Quiver: React.FC<Place & { glow?: boolean }> = ({ glow, ...p }) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "wood2", d: "M-40,-380 L-60,-520 M0,-390 L0,-540 M40,-380 L64,-515", line: 12 },
      { role: "feather", d: "M-60,-520 L-80,-560 L-48,-548 Z M0,-540 L-16,-584 L16,-584 Z M64,-515 L52,-558 L86,-546 Z" },
      ...(glow ? [{ role: "leaf" as const, d: "M20,-390 L30,-560", line: 16 }, { role: "leaf" as const, d: "M30,-560 L8,-600 L52,-596 Z" }] : []),
      { role: "brick", d: "M-80,-400 L80,-400 L70,0 L-70,0 Z" },
      { role: "gold", d: "M-78,-350 L78,-350 M-74,-200 L74,-200 M-71,-50 L71,-50", line: 14 },
      { role: "wood", d: "M-86,-410 L86,-410 L86,-380 L-86,-380 Z" },
    ]} />
  </Sprite>
);

export default defineEpisode({
  id: "e22", timing, look: "puppet",
  flags: { progress: true },
  scenes: [
    // L0 "Ek saanp Arjun ka sar kaatne wala tha. Kaun tha wo?"
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Character {...ARJUN} x={260} y={G} size={1.0} weapon="bow" mood={t < at("kaatne") ? "calm" : "shock"} />
        <Animal {...ASHWASENA} x={830} y={G} size={1.1} flip />
        <Burst x={830} y={G - 440} at={at("kaatne")} color="red" r={180} />
        <Label x={540} y={300} at={at("kaun")} tone="danger">Kaun tha wo?</Label>
      </>
    ),
    // L1 "Socho, tum Arjun ke rath par ho, saamne Karna dhanush kheench raha hai."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Chariot x={330} y={G} size={0.62} rider={{ ...ARJUN, weapon: "bow", mood: t < at("karna") ? "calm" : "shock" }} />
        <Character {...KARNA} x={850} y={G} size={0.72} flip at={at("saamne")} weapon="bow" pose={t < at("kheench") ? "stand" : "aim"} mood="angry" />
        <Label x={540} y={300} at={at("karna")} tone="alt">Karna</Label>
      </>
    ),
    // L2 "Uske tarkash ke ek teer mein zehar zinda hai."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="night" />
        <Float amp={8}><Quiver x={540} y={1250} size={1.3} glow={t >= at("teer")} /></Float>
        <Burst x={575} y={500} at={at("zehar")} color="green" r={160} />
        <Label x={540} y={300} at={at("zehar")} tone="danger">Zehar!</Label>
      </>
    ),
    // L3 "Wo Ashwasena hai, Takshak ka beta."
    ({ at }) => (
      <>
        <Setting kind="cave" time="night" />
        <Animal kind="snake" color="black" x={330} y={G} size={1.5} at={at("takshak")} />
        <Animal {...ASHWASENA} x={760} y={G} size={1.05} flip />
        <Label x={540} y={300} out={at("takshak")}>Ashwasena</Label>
        <Label x={540} y={300} at={at("takshak")} tone="alt">Takshak ka beta</Label>
      </>
    ),
    // L4 "Khandava van ki aag yaad hai? Arjun ne lagayi thi."
    ({ at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Prop kind="tree" x={660} y={G} size={0.9} />
        <Prop kind="tree" x={900} y={G} size={0.75} />
        <Prop kind="fire" x={640} y={G} size={1.4} at={at("aag")} />
        <Prop kind="fire" x={880} y={G} size={1.1} at={at("aag") + 0.2} />
        <Character {...ARJUN} x={250} y={G} size={0.85} weapon="bow" pose="aim" at={at("arjun")} />
        <Label x={540} y={300} at={at("khandava")} tone="alt">Khandava van</Label>
      </>
    ),
    // L5 "Us aag mein Arjun ke baan se uski maa mari gayi, par wo bach nikla."
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Prop kind="fire" x={250} y={G} size={1.2} />
        <Prop kind="fire" x={880} y={G} size={1.0} />
        <Animal kind="snake" color="brown" x={540} y={G} size={1.25} out={at("bach")} />
        <Fly from={[60, 500]} to={[560, 760]} at={at("baan")} dur={0.4} stay={t < at("bach")} />
        <Burst x={560} y={760} at={at("baan") + 0.4} color="red" r={150} />
        <Animal {...ASHWASENA} x={tween(t, at("bach"), 0.9, 560, 760)} y={G} size={0.75} at={at("bach")} />
        <Label x={540} y={300} at={at("maa")} out={at("bach")} tone="danger">Maa mari</Label>
        <Label x={540} y={300} at={at("bach")}>Bach nikla</Label>
      </>
    ),
    // L6 "Mahabharat ke mutabik, wo saalon badle ka intezaar karta raha."
    ({ t, at }) => (
      <>
        <Setting kind="cave" time="night" orb={false} />
        <Prop kind="moon" x={tween(t, at("saalon"), 2.5, 200, 880)} y={560 - Math.sin(Math.PI * Math.min(1, Math.max(0, (t - at("saalon")) / 2.5))) * 140} size={0.7} />
        <Float amp={10}><Animal {...ASHWASENA} x={540} y={G} size={1.55} /></Float>
        <Label x={540} y={300} at={at("badle")} tone="danger">Badla</Label>
      </>
    ),
    // L7 "Phir wo chupke se Karna ke tarkash mein ghus gaya."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="night" />
        <Quiver x={380} y={1250} size={1.15} glow={t >= at("gaya")} />
        <Animal {...ASHWASENA} x={tween(t, at("chupke"), 1.6, 820, 470)} y={G} size={0.7} flip out={at("ghus")} />
        <Label x={540} y={300} at={at("karna")} tone="alt">Karna ka tarkash</Label>
      </>
    ),
    // L8 "Karna ne sar ka nishana liya. Whoosh!"
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Character {...KARNA} x={770} y={G} size={1.1} flip weapon="bow" pose="aim" mood="angry" />
        <Fly kind="snake-arrow" from={[340, 640]} to={[-300, 600]} at={at("whoosh")} dur={0.5} stay={false} />
        <Sfx name="whoosh" at={at("whoosh")} volume={0.5} />
        <Label x={540} y={300} at={at("nishana")} tone="danger">Sar ka nishana</Label>
      </>
    ),
    // L9 "Krishna ne rath dabaya. Dhadaam! Ghode ghutno par aa gaye."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Shake at={at("dhadaam")} amp={18}>
          <Move at={at("dabaya")} dur={0.3} dy={40}>
            <Chariot x={330} y={G - 40} size={0.68} rider={{ ...KRISHNA, pose: t < at("dabaya") ? "stand" : "bless" }} />
            <Animal kind="horse" x={800} y={G - 40} size={0.8} rot={t < at("ghode") ? 0 : tween(t, at("ghode"), 0.5, 0, 14)} />
          </Move>
        </Shake>
        <Sfx name="clunk" at={at("dhadaam")} volume={0.6} />
        <Label x={540} y={300} at={at("dhadaam")} tone="danger">Dhadaam!</Label>
      </>
    ),
    // L10 "Teer sirf Arjun ka mukut le gaya."
    ({ t, at }) => {
      const hit = at("mukut");
      const k = t < hit ? 0 : Math.min(1, (t - hit) / 0.9);
      return (
        <>
          <Setting kind="battlefield" time="dusk" />
          <Fly kind="snake-arrow" from={[1180, 700]} to={[640, 700]} at={hit - 0.35} dur={0.35} stay={t < hit} />
          <Prop kind="crown" x={540 - k * 330} y={720 - k * 200} size={1.6} rot={-k * 40} />
          <Burst x={540} y={720} at={hit} color="yellow" r={220} />
          <Label x={540} y={300} at={at("sirf")} tone="alt">Sirf mukut</Label>
        </>
      );
    },
    // L11 "Par yahan sab galat samajhte hain: Karna ko bas cheater bolte hain."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="day" />
        <Character {...KARNA} x={540} y={G} size={0.95} weapon="bow" mood={t < at("cheater") ? "calm" : "sad"} />
        <Character kind="man" cloth="blue" x={170} y={G} size={0.5} pose="point" at={at("sab")} />
        <Character kind="man" cloth="green" x={910} y={G} size={0.5} pose="point" flip at={at("sab") + 0.15} />
        <Label x={540} y={300} at={at("cheater")} tone="danger">Cheater?</Label>
      </>
    ),
    // L12 "Ashwasena ne kaha, mujhe ek baar aur chalao. Karna ne mana kar diya."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Animal {...ASHWASENA} x={280} y={G} size={1.0} />
        <Character {...KARNA} x={760} y={G} size={0.9} flip weapon="bow" pose={t < at("mana") ? "stand" : "raise"} mood={t < at("mana") ? "calm" : "angry"} />
        <Label x={540} y={300} at={at("mujhe")} out={at("mana")} tone="danger">Ek baar aur!</Label>
        <Label x={540} y={300} at={at("mana")}>Nahi!</Label>
      </>
    ),
    // L13 "Wo bola, main dohrake shot se jeetna nahi chahta."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Character {...KARNA} x={500} y={1320} size={1.2}pose={t < at("bola") ? "stand" : "namaste"} mood={t < at("jeetna") ? "closed" : "calm"} />
        <Label x={540} y={300} at={at("nahi")}>Dohra shot? Nahi</Label>
      </>
    ),
    // L14 "Arjun ki aag laut aayi thi, aur wo teer tha bas ek..."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Prop kind="fire" x={620} y={G} size={0.9} at={at("aag")} />
        <Character {...ARJUN} x={260} y={G} size={1.0} weapon="bow" />
        <Animal {...ASHWASENA} x={830} y={G} size={1.1} flip />
      </>
    ),
  ],
});
