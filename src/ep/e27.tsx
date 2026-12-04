import React from "react";
import { Character, Animal, Prop, Fly, Label, Setting, Burst, Move, Shake, Float, Sfx, Sprite, Paint, circle, defineEpisode, type Place } from "../story";
import timing from "../timing/e27.json";

const G = 1262;

// the cast: same look in every scene
const BARBARIK = { kind: "warrior", skin: "dusky", cloth: "saffron", cloth2: "red", weapon: "bow" } as const;
const KRISHNA = { kind: "king", skin: "blue", cloth: "yellow", cloth2: "green", feather: true } as const;
const VYAS = { kind: "sage", skin: "wheat", cloth: "white", cloth2: "saffron", old: true } as const;
const MAA = { kind: "woman", skin: "dusky", cloth: "green", cloth2: "yellow" } as const;
const SOLDIER = { kind: "warrior", skin: "wheat", cloth: "brown", cloth2: "black", weapon: "sword" } as const;

// Barbarik's sheesh (head) with a crown; origin = the bottom of the neck, about 300 px tall at size 1
const Sheesh: React.FC<Place> = (p) => (
  <Sprite {...p}>
    <Paint parts={[
      { role: "hair", d: "M-92,-120 C-110,-40 -80,-10 -60,0 L60,0 C80,-10 110,-40 92,-120 Z" },
      { role: "skin", d: "M-30,0 L-30,-40 L30,-40 L30,0 Z" },
      { role: "skin", d: circle(0, -130, 88) },
      { role: "gold", d: "M-92,-176 L-70,-290 L-36,-220 L0,-310 L36,-220 L70,-290 L92,-176 Z" },
      { role: "cloth2", d: circle(0, -250, 14) },
      { role: "eyeWhite", d: "M-56,-138 Q-36,-156 -16,-138 Q-36,-124 -56,-138 Z" },
      { role: "eyeWhite", d: "M16,-138 Q36,-156 56,-138 Q36,-124 16,-138 Z" },
      { role: "iris", d: circle(-36, -138, 8) },
      { role: "iris", d: circle(36, -138, 8) },
      { role: "cloth", d: "M-8,-176 L0,-200 L8,-176 L0,-160 Z" },
      { role: "lip", d: "M-26,-80 Q0,-64 26,-80 Q0,-90 -26,-80 Z" },
      { role: "ink", line: 5, d: "M-60,-160 Q-36,-174 -12,-162 M12,-162 Q36,-174 60,-160" },
    ]} />
  </Sprite>
);

export default defineEpisode({
  id: "e27", timing, look: "puppet",
  flags: { progress: true },
  scenes: [
    // L0 "Teen baanon se ek minute mein yuddh khatam, ye daava kiska tha?"
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Character {...BARBARIK} pose="aim" mood="angry" x={300} y={G + 20} size={1.05} />
        <Fly from={[720, 680]} to={[1100, 560]} at={at("teen")} dur={0.6} />
        <Fly from={[720, 680]} to={[1100, 700]} at={at("ek")} dur={0.6} />
        <Fly from={[720, 680]} to={[1100, 840]} at={at("yuddh")} dur={0.6} />
        <Sfx name="whoosh" at={at("teen")} volume={0.5} />
        <Label x={560} y={320} at={at("minute")} out={at("ye")}>1 minute mein!</Label>
        <Label x={560} y={320} at={at("kiska")} tone="danger" size={84}>Kiska daava?</Label>
      </>
    ),
    // L1 "Ye lok-parampara aur Skanda Purana ki katha hai, Vyas ki Mahabharat ki nahi."
    ({ t, at }) => (
      <>
        <Setting kind="yagya" time="night" />
        <Float amp={10}>
          <Prop kind="scroll" x={330} y={820} size={1.5} />
        </Float>
        <Character {...VYAS} pose={t < at("nahi") ? "stand" : "raise"} mood={t < at("vyas") ? "calm" : "closed"} x={760} y={G + 20} size={0.9} flip at={at("vyas")} />
        <Label x={540} y={320} at={at("lok-parampara")} out={at("skanda")}>Lok-parampara</Label>
        <Label x={540} y={320} at={at("skanda")} out={at("vyas")} tone="alt">Skanda Purana</Label>
        <Label x={540} y={320} at={at("mahabharat")} tone="danger" size={60}>Mahabharat nahi</Label>
      </>
    ),
    // L2 "Socho, Kurukshetra mein dono senayein khadi hain, aur ek ladka ghode par aata hai."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="day" />
        {[150, 260].map((x, i) => <Character key={`l${i}`} {...SOLDIER} cloth="white" x={x} y={G - 10 + i * 20} size={0.45} at={at("senayein")} />)}
        {[820, 930].map((x, i) => <Character key={`r${i}`} {...SOLDIER} x={x} y={G - 10 + i * 20} size={0.45} flip at={at("senayein")} />)}
        <Move at={at("ladka")} dur={1.6} dx={420}>
          <Animal kind="horse" x={120} y={G + 30} size={0.95} />
          <Character {...BARBARIK} weapon="none" pose="sit" mood="calm" x={110} y={G - 190} size={0.6} />
        </Move>
        <Label x={540} y={320} at={at("kurukshetra")}>Kurukshetra</Label>
      </>
    ),
    // L3 "Wo Barbarik, Ghatotkach ka beta. Maa ko vachan diya: kamzor ka saath dunga."
    ({ t, at }) => (
      <>
        <Setting kind="village" time="day" />
        <Character {...MAA} pose={t < at("vachan") ? "stand" : "bless"} mood="calm" x={280} y={G + 20} size={0.9} at={at("maa")} />
        <Character {...BARBARIK} pose={t < at("vachan") ? "stand" : "namaste"} mood={t < at("vachan") ? "happy" : "closed"} x={740} y={G + 20} size={1.0} flip />
        <Label x={540} y={300} at={at("ghatotkach")} out={at("kamzor")} size={60}>Ghatotkach ka beta</Label>
        <Label x={540} y={300} at={at("kamzor")} tone="alt">Kamzor ka saath</Label>
      </>
    ),
    // L4 "Lok-katha mein sirf [teen|3] baan the."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="dusk" orb={false} />
        <Float amp={8}>
          <Prop kind="arrow" x={540} y={680} size={2.2} tilt={0} at={0.05} />
          <Prop kind="arrow" x={540} y={830} size={2.2} at={at("sirf")} />
          <Prop kind="arrow" x={540} y={980} size={2.2} at={at("3")} />
        </Float>
        <Burst x={540} y={830} at={at("baan")} r={380} />
        <Label x={540} y={360} at={at("baan")} size={88}>Sirf 3 baan</Label>
        <Sfx name="ding" at={at("baan")} volume={0.5} />
      </>
    ),
    // L5 "Pehla nishaan, doosra bachane walon ko chunta, teesra baaki sab khatam."
    ({ at }) => (
      <>
        <Setting kind="forest" time="dusk" />
        <Character {...BARBARIK} pose="aim" mood="angry" x={230} y={G + 20} size={0.9} />
        <Prop kind="tree" x={810} y={G + 10} size={1.0} />
        <Fly from={[580, 720]} to={[800, 900]} at={at("pehla")} dur={0.5} stay />
        <Fly from={[580, 720]} to={[880, 980]} at={at("doosra")} dur={0.5} stay />
        <Fly from={[580, 720]} to={[760, 820]} at={at("teesra")} dur={0.5} stay />
        <Burst x={810} y={900} at={at("khatam")} r={260} color="red" />
        <Label x={540} y={320} at={at("pehla")} out={at("doosra")}>1: Nishaan</Label>
        <Label x={540} y={320} at={at("doosra")} out={at("teesra")} tone="alt">2: Bachao chuno</Label>
        <Label x={540} y={320} at={at("teesra")} tone="danger">3: Sab khatam</Label>
        <Sfx name="whoosh" at={at("teesra")} volume={0.5} />
      </>
    ),
    // L6 "Krishna bole: ye to haarne wale ka saath dega, yuddh kabhi khatam nahi hoga."
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Character {...KRISHNA} pose={t < at("ye") ? "stand" : "point"} mood="calm" x={170} y={G + 20} size={0.85} />
        <Character {...BARBARIK} pose="stand" mood="calm" x={900} y={G + 20} size={0.85} flip />
        <Prop kind="scales" x={540} y={G + 10} size={1.0} at={at("haarne")} tilt={t < at("haarne") ? 0 : Math.sin((t - at("haarne")) * 3)} />
        <Label x={540} y={300} at={at("haarne")} out={at("yuddh")} size={60}>Haarne ka saath</Label>
        <Label x={540} y={300} at={at("kabhi")} tone="danger" size={60}>Kabhi khatam nahi</Label>
      </>
    ),
    // L7 "Unhone raasta roka, aur daan mein maanga, "Tumhara sheesh.""
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Character {...KRISHNA} pose={t < at("roka") ? "stand" : t < at("maanga") ? "raise" : "point"} mood={t < at("tumhara") ? "calm" : "angry"} x={300} y={G + 20} size={0.95} />
        <Move at={0.05} dur={Math.max(0.3, at("roka"))} dx={-180}>
          <Character {...BARBARIK} pose="stand" mood={t < at("sheesh") ? "calm" : "shock"} x={960} y={G + 20} size={0.95} flip />
        </Move>
        <Label x={540} y={300} at={at("daan")} out={at("tumhara")} tone="alt">Daan?</Label>
        <Label x={540} y={300} at={at("tumhara")} tone="danger" size={84}>Tumhara sheesh</Label>
        <Sfx name="clunk" at={at("sheesh")} volume={0.5} />
      </>
    ),
    // L8 "Par yahan sab galat samajhte hain."
    ({ at }) => (
      <>
        <Setting kind="plain" time="night" />
        <Move at={0.05} dur={2} scale={1.06}>
          <Character {...BARBARIK} pose="stand" mood="calm" x={500} y={G + 520} size={1.6} />
        </Move>
        <Burst x={540} y={330} at={at("galat")} color="red" r={240} />
        <Label x={540} y={330} at={at("galat")} tone="danger" size={88}>Galat!</Label>
        <Sfx name="buzz" at={at("galat")} volume={0.4} />
      </>
    ),
    // L9 "Lok-katha ke anusaar Barbarik ne khushi se sheesh daan kar diya."
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Character {...KRISHNA} pose={t < at("daan") ? "stand" : "bless"} mood="calm" halo={t >= at("daan")} x={270} y={G + 20} size={0.95} />
        <Character {...BARBARIK} weapon="none" pose={t < at("khushi") ? "stand" : "namaste"} mood={t < at("khushi") ? "calm" : "happy"} x={800} y={G + 20} size={0.95} flip />
        <Burst x={780} y={700} at={at("daan")} r={300} />
        <Label x={540} y={300} at={at("khushi")}>Khushi se daan</Label>
        <Sfx name="success" at={at("daan")} volume={0.4} />
      </>
    ),
    // L10 "Bas ek iccha boli: "Mujhe poora yuddh dekhna hai.""
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Character {...BARBARIK} weapon="none" pose={t < at("mujhe") ? "namaste" : "point"} mood="happy" x={480} y={G + 560} size={1.7} />
        <Label x={540} y={300} at={at("iccha")} out={at("mujhe")} tone="alt">Ek iccha</Label>
        <Label x={540} y={300} at={at("mujhe")} size={62}>Poora yuddh dekhna</Label>
      </>
    ),
    // L11 "Sheesh pahadi par rakha gaya, aur usne poora yuddh dekha."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="day" />
        <Prop kind="mountain" x={300} y={G} size={0.9} at={at("pahadi")} />
        <Float amp={6}>
          <Sheesh x={380} y={G - 450} size={0.75} />
        </Float>
        <Character {...SOLDIER} cloth="white" x={640} y={G + 20} size={0.5} at={at("usne")} />
        <Character {...SOLDIER} x={900} y={G + 20} size={0.5} flip at={at("usne")} />
        <Fly from={[700, 1000]} to={[880, 960]} at={at("yuddh")} dur={0.5} />
        <Label x={600} y={300} at={at("pahadi")} out={at("usne")}>Pahadi par sheesh</Label>
        <Label x={600} y={300} at={at("dekha")} tone="alt">Poora yuddh</Label>
      </>
    ),
    // L12 "Lok katha kehti hai, usne bola: maidan mein bas Krishna ka chakra dikha."
    ({ at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Prop kind="mountain" x={200} y={G} size={0.7} />
        <Sheesh x={262} y={G - 350} size={0.6} />
        <Fly from={[140, 600]} to={[1100, 900]} at={at("maidan")} dur={1.0} kind="chakra" size={0.8} />
        <Float amp={10}>
          <Prop kind="chakra" x={700} y={800} size={1.9} at={at("chakra")} />
        </Float>
        <Burst x={700} y={800} at={at("chakra")} r={360} />
        <Label x={600} y={330} at={at("bola")} out={at("chakra")} tone="alt">Usne kaha...</Label>
        <Label x={600} y={330} at={at("chakra")}>Bas chakra</Label>
        <Sfx name="whoosh" at={at("maidan")} volume={0.5} />
      </>
    ),
    // L13 "Aaj Khatu Shyam ke roop mein poojit hain. Toh ab tum hi batao,"
    ({ t, at }) => (
      <>
        <Setting kind="battlefield" time="dusk" />
        <Character {...BARBARIK} pose={t < at("toh") ? "bless" : "aim"} mood={t < at("toh") ? "happy" : "angry"} halo={t < at("toh")} x={300} y={G + 20} size={1.05} />
        <Prop kind="fire" x={860} y={G + 10} size={0.8} out={at("toh")} />
        <Label x={560} y={320} at={at("khatu")} out={at("toh")}>Khatu Shyam</Label>
        <Label x={560} y={320} at={at("batao")} tone="danger" size={84}>Tum batao?</Label>
      </>
    ),
  ],
});
