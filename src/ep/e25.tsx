import React from "react";
import { Character, Prop, Label, Setting, Burst, Move, Shake, Float, Sfx, Sprite, Paint, circle, defineEpisode, tween, type Place } from "../story";
import timing from "../timing/e25.json";

const G = 1262;

// the cast: same look in every scene
const SUNDA = { kind: "demon", skin: "dark", cloth: "red", cloth2: "black", weapon: "mace" } as const;
const UPASUNDA = { kind: "demon", skin: "dusky", cloth: "green", cloth2: "black", weapon: "mace" } as const;
const BRAHMA = { kind: "sage", skin: "wheat", cloth: "red", cloth2: "yellow", old: true, heads: 4 } as const;
const VISHWA = { kind: "man", skin: "wheat", cloth: "yellow", cloth2: "brown", old: true } as const;
const TILO = { kind: "woman", skin: "fair", cloth: "pink", cloth2: "yellow" } as const;
const INDRA = { kind: "king", skin: "fair", cloth: "yellow", cloth2: "blue" } as const;
const MAHADEV = { kind: "deity", skin: "ash", cloth: "white", cloth2: "brown", weapon: "trishul", heads: 4 } as const;
const DEVTA = { kind: "king", skin: "wheat", cloth: "blue", cloth2: "yellow" } as const;

// a cut gem (ratna); origin = its centre, about 90 px tall at size 1
const Gem: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "gold", d: "M-40,-14 L-22,-40 L22,-40 L40,-14 L0,46 Z" },
      { role: "water", d: "M-22,-14 L0,-40 L22,-14 L0,30 Z" },
    ]} />
  </Sprite>
);

// Indra's thousand eyes, scattered over his body; origin = his ground point (size matches the Character)
const EYES: [number, number][] = Array.from({ length: 22 }, (_, i) => [((i * 53) % 150) - 60, -120 - ((i * 97) % 420)]);
const Eyes: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={EYES.flatMap(([x, y]) => [
      { role: "eyeWhite" as const, d: `M${x - 22},${y} Q${x},${y - 18} ${x + 22},${y} Q${x},${y + 18} ${x - 22},${y} Z` },
      { role: "iris" as const, d: circle(x, y, 7) },
    ])} />
  </Sprite>
);

export default defineEpisode({
  id: "e25", timing, look: "puppet",
  flags: { progress: true },
  scenes: [
    // L0 "Adi Parva mein do asur bhai the, jinhe koi nahi maar sakta tha, par ek cheez ne unhe aapas mein lada diya. Kaunsi?"
    ({ t, at }) => {
      const fight = t >= at("lada");
      return (
        <>
          <Setting kind="battlefield" time="dusk" />
          <Shake at={at("lada")} amp={14}>
            <Character {...SUNDA} x={300} y={G + 10} size={0.95} pose="raise" mood={fight ? "angry" : "happy"} flip={!fight} />
            <Character {...UPASUNDA} x={790} y={G + 10} size={0.95} pose="raise" mood={fight ? "angry" : "happy"} flip={fight} />
          </Shake>
          <Label x={540} y={300} at={at("jinhe")} out={at("lada")}>Koi nahi maar sakta</Label>
          <Label x={540} y={300} at={at("kaunsi")} tone="danger" size={84}>Kaunsi?</Label>
        </>
      );
    },
    // L1 "Socho, Sunda aur Upasunda ke saamne devta bhaag rahe hain."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="day" />
        <Character {...SUNDA} x={170} y={G + 20} size={0.9} pose="raise" mood="angry" />
        <Character {...UPASUNDA} x={440} y={G + 30} size={0.9} pose="raise" mood="angry" />
        <Move at={at("bhaag")} dur={1.4} dx={90}>
          <Character {...DEVTA} x={660} y={G} size={0.62} mood="shock" />
          <Character {...DEVTA} cloth="purple" x={830} y={G + 10} size={0.62} mood="shock" />
        </Move>
        <Label x={540} y={300} at={at("sunda")} size={60}>Sunda aur Upasunda</Label>
      </>
    ),
    // L2 "Unka boon tha: unhe sirf ek doosra hi maar sakta hai."
    ({ at }) => (
      <>
        <Setting kind="plain" time="night" />
        <Character {...SUNDA} x={290} y={G + 10} size={0.95} pose="stand" />
        <Character {...UPASUNDA} x={790} y={G + 10} size={0.95} pose="stand" flip />
        <Burst x={540} y={760} at={at("doosra")} color="red" r={180} />
        <Label x={540} y={300} at={at("sirf")} tone="alt">Sirf ek doosra</Label>
      </>
    ),
    // L3 "Toh Brahma ne Vishwakarma ko bulaya."
    ({ t, at }) => (
      <>
        <Setting kind="sky" time="day" />
        <Float amp={8} speed={1}>
          <Character {...BRAHMA} x={330} y={G} size={0.95} pose={t < at("bulaya") ? "bless" : "point"} />
        </Float>
        <Move at={at("vishwakarma")} dur={0.9} dx={-220}>
          <Character {...VISHWA} x={1000} y={G + 10} size={0.85} pose="namaste" flip at={at("vishwakarma")} />
        </Move>
        <Label x={540} y={300} at={at("vishwakarma")} size={62}>Vishwakarma</Label>
      </>
    ),
    // L4 "Vishwakarma ne har ratna ka ek-ek tinka jodkar ek ladki banayi: Tilottama."
    ({ t, at }) => {
      const made = at("ladki");
      const k = tween(t, at("jodkar"), Math.max(0.4, made - at("jodkar")), 0, 1);
      const gems = [0, 1, 2, 3, 4, 5];
      return (
        <>
          <Setting kind="palace" time="day" />
          <Character {...VISHWA} x={230} y={G + 20} size={0.85} pose="hold" />
          {t < made && gems.map((i) => {
            const a = (i / gems.length) * Math.PI * 2;
            const r = 300 * (1 - k);
            return <Gem key={i} x={680 + Math.cos(a) * r} y={800 + Math.sin(a) * r * 0.9} size={1.1} at={at("ratna") + i * 0.12} />;
          })}
          {t >= made && <Burst x={680} y={760} at={made} color="yellow" r={260} />}
          <Character {...TILO} x={680} y={G} size={0.95} pose="namaste" mood="happy" flip at={made} />
          <Label x={540} y={300} at={made} size={70}>Tilottama</Label>
        </>
      );
    },
    // L5 "Woh jungle mein bhaiyon ke paas se guzri. Whoosh!"
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="day" />
        <Character {...SUNDA} x={720} y={G + 10} size={0.8} mood={t < at("whoosh") ? "calm" : "shock"} flip />
        <Character {...UPASUNDA} x={910} y={G + 20} size={0.8} mood={t < at("whoosh") ? "calm" : "shock"} flip />
        <Move at={0.05} dur={2.6} dx={200}>
          <Character {...TILO} x={160} y={G + 40} size={0.9} mood="happy" />
        </Move>
        <Sfx name="whoosh" at={at("whoosh")} volume={0.5} />
      </>
    ),
    // L6 "Dono ne ek saath haath pakda, aur dono chillaye: yeh meri hai!"
    ({ t, at }) => {
      const shout = t >= at("chillaye");
      return (
        <>
          <Setting kind="forest" time="day" />
          <Character {...SUNDA} x={250} y={G + 10} size={0.85} weapon="none" pose={t < at("haath") ? "stand" : "hold"} mood={shout ? "angry" : "happy"} />
          <Character {...UPASUNDA} x={830} y={G + 10} size={0.85} weapon="none" pose={t < at("haath") ? "stand" : "hold"} mood={shout ? "angry" : "happy"} flip />
          <Character {...TILO} x={540} y={G + 30} size={0.85} mood="shock" />
          <Shake at={at("yeh")} amp={10}>
            <Label x={540} y={300} at={at("yeh")} tone="danger" size={80}>Yeh meri hai!</Label>
          </Shake>
        </>
      );
    },
    // L7 "Gadaa uthi. Dhadaam! Dono zameen par gir pade."
    ({ t, at }) => {
      const fall = tween(t, at("gir"), 0.5, 0, 1);
      return (
        <>
          <Setting kind="battlefield" time="dusk" />
          <Shake at={at("dhadaam")} amp={20}>
            <Character {...SUNDA} x={260 - fall * 170} y={G + 10 - fall * 60} size={0.9 - fall * 0.2} pose={t < at("uthi") ? "stand" : "raise"} mood={fall > 0.5 ? "closed" : "angry"} rot={fall * 82} />
            <Character {...UPASUNDA} x={820 + fall * 170} y={G + 30 - fall * 80} size={0.9 - fall * 0.2} pose={t < at("uthi") ? "stand" : "raise"} mood={fall > 0.5 ? "closed" : "angry"} flip rot={-fall * 82} />
          </Shake>
          <Burst x={540} y={720} at={at("dhadaam")} color="red" r={220} />
          <Label x={540} y={300} at={at("dhadaam")} tone="danger" size={84}>Dhadaam!</Label>
          <Sfx name="clunk" at={at("dhadaam")} volume={0.6} />
        </>
      );
    },
    // L8 "Ek bhi devta ko ungli nahi uthani padi."
    ({ t, at }) => {
      const mood = t < at("nahi") ? "calm" : "happy";
      return (
        <>
          <Setting kind="sky" time="day" />
          <Float amp={6} speed={1.2}>
            <Character {...DEVTA} x={250} y={G} size={0.75} pose="namaste" mood={mood} />
            <Character {...INDRA} x={540} y={G + 10} size={0.8} pose="namaste" mood={mood} />
            <Character {...DEVTA} cloth="purple" x={830} y={G} size={0.75} pose="namaste" mood={mood} flip />
          </Float>
          <Label x={540} y={300} at={at("ungli")} size={64}>Ungli bhi nahi</Label>
        </>
      );
    },
    // L9 "Indra ki [ek hazaar|1000] aankhein aur Mahadev ke [chaar|4] chehre? Woh bas side effect hain, kyunki sab use dekhne ke liye mudte rahe."
    ({ t, at }) => {
      const turn = t >= at("mudte");
      return (
        <>
          <Setting kind="palace" time="day" />
          <Character {...INDRA} x={230} y={G + 10} size={0.8} mood={turn ? "happy" : "shock"} />
          <Eyes x={230} y={G + 10} size={0.8} at={at("aankhein")} />
          <Character {...MAHADEV} x={850} y={G + 10} size={0.8} flip at={at("mahadev")} mood={turn ? "happy" : "calm"} />
          <Move at={at("kyunki")} dur={1.6} dy={-30}>
            <Character {...TILO} x={540} y={G + 40} size={0.7} mood="happy" at={at("kyunki")} />
          </Move>
          <Label x={540} y={300} at={at("1000")} out={at("side")} size={62}>1000 aankhein</Label>
          <Label x={540} y={300} at={at("side")} tone="alt" size={70}>Side effect!</Label>
        </>
      );
    },
    // L10 "Jinhe koi taaqat nahi hara saki, unhe unke hi pyaar ne maar diya."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="night" />
        {/* lying head to head, not crossed; lifted so the body rests on the ground line */}
        <Character {...SUNDA} x={80} y={G - 40} size={0.55} mood="closed" rot={82} />
        <Character {...UPASUNDA} x={1000} y={G - 40} size={0.55} mood="closed" flip rot={-82} />
        <Float amp={12} speed={1}>
          <Prop kind="lotus" x={540} y={780} size={1.3} at={at("pyaar")} />
        </Float>
        <Label x={540} y={300} at={at("taaqat")} out={at("pyaar")} size={62}>Koi taaqat nahi</Label>
        <Label x={540} y={300} at={at("pyaar")} tone="danger">Pyaar ne maara</Label>
      </>
    ),
    // L11 "Aur yeh sab likha hai Mahabharat ke"  (loops into L0)
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Character {...SUNDA} x={300} y={G + 10} size={0.95} pose="raise" mood="happy" flip />
        <Character {...UPASUNDA} x={790} y={G + 10} size={0.95} pose="raise" mood="happy" />
        <Float amp={10} speed={1}>
          <Prop kind="scroll" x={540} y={560} size={1} at={at("likha")} />
        </Float>
        <Label x={540} y={300} at={at("mahabharat")} size={70}>Mahabharat</Label>
      </>
    ),
  ],
});
