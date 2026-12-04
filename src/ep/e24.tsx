import React from "react";
import { Prop, Label, Setting, Burst, Shake, Float, Sfx, Sprite, Paint, circle, defineEpisode, tween, useLook, useScene, type Place, type Part, type ClothName } from "../story";
import timing from "../timing/e24.json";

const G = 1262;
const P = (role: Part["role"], d: string, line?: number): Part => ({ role, d, line });
const ell = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${rx * 2},0 a${rx},${ry} 0 1,0 ${-rx * 2},0 Z`;

// ---------------------------------------------------------------- the vulture (Sampati, Jatayu)
// Origin = ground under the feet, faces right. About 450 px tall at size 1; spread wings reach ~420 px each side.
type VMood = "calm" | "angry" | "sad" | "roar" | "closed";
type VultureProps = Place & {
  body: ClothName; wing: ClothName; tail: ClothName;
  wings?: "folded" | "burnt" | "spread";
  /** spread wings: 0 = hanging, 1 = raised */
  lift?: number;
  /** spread wings: 0..1 how grown */
  grow?: number;
  flap?: boolean;
  fire?: boolean;
  mood?: VMood;
};
const WING = "M0,-34 C-120,-80 -270,-70 -380,-26 L-336,-4 L-392,20 L-334,30 L-376,58 L-302,58 L-322,90 L-230,74 C-150,62 -60,44 0,34 Z";
const flame = (x: number, y: number, k: number): Part[] => [
  P("fire", `M${x},${y} C${x - 34 * k},${y - 30 * k} ${x - 24 * k},${y - 80 * k} ${x},${y - 120 * k} C${x + 24 * k},${y - 80 * k} ${x + 34 * k},${y - 30 * k} ${x},${y} Z`),
  P("fire2", `M${x},${y - 6 * k} C${x - 16 * k},${y - 24 * k} ${x - 10 * k},${y - 52 * k} ${x},${y - 72 * k} C${x + 10 * k},${y - 52 * k} ${x + 16 * k},${y - 24 * k} ${x},${y - 6 * k} Z`),
];

const Vulture: React.FC<VultureProps> = ({ body, wing, tail, wings = "folded", lift = 1, grow = 1, flap, fire, mood = "calm", ...place }) => {
  const look = useLook(), { t } = useScene();
  const paints = { fur: look.cloth[body], cloth: look.cloth[wing], cloth2: look.cloth[tail] };
  const ang = -35 + lift * 55 + (flap ? Math.sin(t * 9) * 22 : 0);
  const fk = (i: number) => 1 + 0.18 * Math.sin(t * 19 + i * 2);
  const wingParts: Part[] = [
    P("cloth", WING),
    P("gold", "M-60,0 C-150,-10 -240,-12 -330,-2", 7),
    P("gold", "M-60,22 C-140,26 -220,38 -290,52", 6),
    ...(fire ? [...flame(-170, 10, 1.6 * fk(1)), ...flame(-290, 20, 1.3 * fk(2)), ...flame(-80, 10, 1.1 * fk(3))] : []),
  ];
  const open = mood === "roar";
  const head: Part[] = [
    P("skin", "M78,-312 C86,-352 98,-372 112,-394", 30),
    P("white", "M8,-298 C18,-352 122,-362 142,-304 C120,-282 38,-274 8,-298 Z"),
    P("skin", circle(120, -404, 42)),
    open ? P("gold", "M150,-428 C196,-444 230,-424 224,-384 C214,-398 192,-404 156,-396 Z") : P("gold", "M150,-424 C196,-430 226,-404 218,-364 C210,-378 190,-390 156,-388 Z"),
    ...(open ? [P("lip", "M156,-394 L214,-386 L200,-350 L152,-374 Z"), P("gold", "M152,-374 L204,-352 L150,-362 Z")] : [P("gold", "M154,-390 L204,-382 L156,-376 Z")]),
    ...(mood === "closed" ? [P("ink", "M110,-412 Q124,-404 138,-412", 6)] : [P("eyeWhite", circle(124, -414, 12)), P("iris", circle(129, -414, 6.5))]),
    ...(mood === "angry" || mood === "roar" ? [P("ink", "M104,-438 L146,-422", 8)] : mood === "sad" ? [P("ink", "M106,-424 L142,-438", 7)] : []),
  ];
  return (
    <Sprite {...place}>
      {wings === "spread" && (
        <>
          <g transform={`translate(30,-270) scale(-1,1) rotate(${ang}) scale(${grow})`}><Paint paints={paints} parts={wingParts} /></g>
          <g transform={`translate(-30,-270) rotate(${ang}) scale(${grow})`}><Paint paints={paints} parts={wingParts} /></g>
        </>
      )}
      <Paint paints={paints} parts={[
        P("wood2", "M-16,-96 L-24,0", 14), P("wood2", "M30,-96 L38,0", 14),
        P("ink", "M-24,0 L-48,6 M-24,0 L0,6 M38,0 L14,6 M38,0 L62,6", 6),
        P("cloth2", "M-90,-150 L-210,-96 L-190,-130 L-224,-150 L-196,-176 L-100,-206 Z"),
        P("fur", "M-110,-170 C-124,-280 -30,-330 50,-310 C130,-286 132,-150 76,-104 C20,-66 -100,-76 -110,-170 Z"),
        P("gold", "M-50,-220 q16,16 32,0 q16,16 32,0 M-34,-180 q16,16 32,0 q16,16 32,0", 5),
        ...(wings === "folded" ? [
          P("cloth", "M-70,-290 C10,-310 70,-270 60,-210 C44,-150 -40,-110 -180,-118 L-150,-140 L-190,-150 L-150,-170 L-180,-190 C-130,-220 -110,-270 -70,-290 Z"),
          P("gold", "M-130,-160 C-60,-176 0,-200 30,-240", 7),
        ] : []),
        ...(wings === "burnt" ? [
          P("stone2", "M-50,-284 C0,-296 34,-264 22,-232 L2,-240 L-8,-214 L-26,-236 L-48,-212 L-58,-244 L-80,-238 Z"),
          P("ink", "M-30,-262 L-6,-244 M-50,-258 L-34,-240", 5),
        ] : []),
        ...(fire && wings !== "spread" ? [...flame(-40, -230, fk(1)), ...flame(20, -250, 0.8 * fk(2))] : []),
        ...head,
      ]} />
    </Sprite>
  );
};
const SAMPATI = { body: "brown", wing: "red", tail: "black" } as const;
const JATAYU = { body: "black", wing: "saffron", tail: "brown" } as const;

// ---------------------------------------------------------------- the vanar
// Origin = ground under the feet, faces right. About 410 px tall at size 1.
type VanarProps = Place & { mood?: "calm" | "happy" | "sad" | "shock"; arms?: "down" | "up" | "head"; cloth?: ClothName; crown?: boolean };
const Vanar: React.FC<VanarProps> = ({ mood = "calm", arms = "down", cloth = "green", crown, ...place }) => {
  const look = useLook();
  const paints = { fur: look.paints.fur, fur2: look.paints.fur2, cloth: look.cloth[cloth] };
  const A = {
    down: ["M-46,-266 L-70,-190 L-64,-124", "M46,-266 L78,-190 L84,-128"],
    up: ["M-46,-266 L-92,-338 L-98,-410", "M46,-266 L98,-338 L112,-408"],
    head: ["M-46,-266 L-86,-330 L-24,-404", "M46,-266 L104,-318 L78,-400"],
  }[arms];
  const end = (d: string) => d.split(" ").pop()!.slice(1).split(",").map(Number) as [number, number];
  const hand = (d: string) => P("skin", circle(...end(d), 15));
  const mouth = mood === "happy" ? P("ink", "M50,-314 Q68,-296 86,-314", 6) : mood === "sad" ? P("ink", "M52,-302 Q68,-318 84,-302", 6) : mood === "shock" ? P("ink", circle(68, -308, 10)) : P("ink", "M54,-308 L82,-308", 6);
  const brows = mood === "sad" ? [P("ink", "M30,-372 L48,-380 M62,-380 L80,-372", 5)] : mood === "shock" ? [P("ink", "M30,-382 L48,-386 M62,-386 L80,-382", 5)] : [];
  const front = arms === "head" ? [] : [P("fur", A[1], 26), hand(A[1])];
  return (
    <Sprite {...place}>
      <Paint paints={paints} parts={[
        P("fur2", "M-50,-130 C-150,-120 -190,-240 -140,-300 C-110,-330 -76,-300 -96,-276", 16),
        P("fur2", A[0], 24), hand(A[0]),
        P("fur2", "M-24,-150 L-48,-76 L-30,0", 30), P("fur", "M24,-150 L46,-76 L38,0", 30),
        P("fur", ell(0, -210, 78, 96)), P("skin", ell(14, -204, 46, 64)),
        P("cloth", "M-74,-164 C-30,-144 30,-144 74,-164 L62,-110 C20,-96 -20,-96 -62,-110 Z"),
        ...front,
        P("skin", circle(-34, -360, 18)),
        P("fur", circle(20, -350, 62)),
        P("skin", "M10,-390 C60,-400 92,-370 90,-336 C88,-300 50,-290 20,-300 C0,-320 -4,-370 10,-390 Z"),
        P("skin", ell(68, -316, 30, 22)),
        P("eyeWhite", circle(40, -358, 10)), P("iris", circle(43, -358, 5.5)),
        P("eyeWhite", circle(70, -358, 10)), P("iris", circle(73, -358, 5.5)),
        ...brows, mouth,
        ...(crown ? [P("gold", "M-24,-400 L-14,-442 L6,-414 L22,-452 L38,-414 L58,-442 L66,-400 Z")] : []),
        ...(arms === "head" ? [P("fur", A[1], 26), hand(A[1]), hand(A[0])] : []),
      ]} />
    </Sprite>
  );
};

// ---------------------------------------------------------------- the cliff
const Cliff: React.FC<Place & { h?: number; w?: number }> = ({ h = 560, w = 250, ...place }) => (
  <Sprite {...place}>
    <Paint parts={[
      P("stone", `M${-w},0 L${-w + 30},${-h + 130} L${-w + 70},${-h + 24} L${-w + 140},${-h} L${w - 90},${-h + 8} L${w - 30},${-h + 60} L${w - 4},${-h + 210} L${w + 20},0 Z`),
      P("stone2", `M${-w + 100},${-h + 80} L${-w + 150},${-h / 2} L${-w + 110},-80`, 8),
      P("stone2", `M${w - 70},${-h + 70} L${w - 110},${-h / 2 + 40} L${w - 60},-60`, 8),
    ]} />
  </Sprite>
);

// L0 and L14 share this picture so the loop is seamless.
const OpeningCliff: React.FC<{ roarAt?: number }> = ({ roarAt }) => {
  const { t } = useScene();
  const roar = roarAt !== undefined && t >= roarAt && t < roarAt + 1.4;
  return (
    <>
      <Setting kind="mountain" time="night" />
      <Cliff x={300} y={G} h={560} />
      <Shake at={roarAt ?? 999} amp={12}>
        <Vulture {...SAMPATI} x={300} y={G - 560} size={0.9} wings="burnt" mood={roar ? "roar" : "angry"} />
      </Shake>
    </>
  );
};

export default defineEpisode({
  id: "e24", timing, look: "puppet",
  flags: { progress: true },
  scenes: [
    // L0 "Valmiki ke mutabik, jis gidh ne vanaron ko khane ki dhamki di, usi ne Sita ka pata diya. Kaise?"
    ({ t, at }) => (
      <>
        <OpeningCliff roarAt={at("dhamki")} />
        {[640, 790, 935].map((x, i) => (
          <Vanar key={x} x={x} y={G} size={0.55} flip cloth={(["green", "blue", "saffron"] as const)[i]} at={at("vanaron") + i * 0.12} mood={t < at("dhamki") ? "calm" : "shock"} />
        ))}
        <Label x={720} y={420} size={90} tone="alt" at={at("kaise")}>Kaise?</Label>
        <Sfx name="buzz" at={at("dhamki")} volume={0.4} />
      </>
    ),
    // L1 "Socho, tum ek unchi cliff par ho. Bhookhe ho, aur tumhare pankh hi nahi hain."
    ({ t, at }) => (
      <>
        <Setting kind="mountain" time="dusk" />
        <Cliff x={540} y={G} h={340} />
        <Vulture {...SAMPATI} x={500} y={G - 330} size={1.45} wings="burnt" mood={t < at("bhookhe") ? "calm" : t < at("pankh") ? "sad" : "angry"} />
        <Burst x={480} y={570} at={at("pankh")} color="red" r={140} />
        <Label x={300} y={380} tone="danger" at={at("pankh")}>Pankh nahi!</Label>
      </>
    ),
    // L2 "Neeche vanar dikhte hain. Tum garajte ho: "Aaj sabko kha jaunga!""
    ({ t, at }) => (
      <>
        <Setting kind="mountain" time="night" />
        <Cliff x={280} y={G} h={620} w={220} />
        <Shake at={at("garajte")} amp={14}>
          <Vulture {...SAMPATI} x={280} y={G - 620} size={0.75} wings="burnt" mood={t < at("garajte") ? "angry" : "roar"} />
        </Shake>
        {[640, 790, 930].map((x, i) => (
          <Vanar key={x} x={x} y={G} size={0.6} flip cloth={(["green", "blue", "saffron"] as const)[i]} at={0.05 + i * 0.15} mood={t < at("garajte") ? "calm" : "shock"} arms={t < at("aaj") ? "down" : "head"} />
        ))}
        <Label x={700} y={520} size={58} tone="danger" at={at("aaj")}>Sabko kha jaunga!</Label>
        <Sfx name="buzz" at={at("garajte")} volume={0.45} />
      </>
    ),
    // L3 "Ye Sampati hai. Jatayu ka bada bhai."
    ({ at }) => (
      <>
        <Setting kind="mountain" time="dusk" />
        <Vulture {...SAMPATI} x={330} y={G} size={1.0} wings="burnt" />
        <Label x={330} y={420} at={at("sampati")}>Sampati</Label>
        <Vulture {...JATAYU} x={800} y={G} size={0.82} flip at={at("jatayu")} />
        <Label x={790} y={560} tone="alt" at={at("jatayu")}>Jatayu</Label>
      </>
    ),
    // L4 "Bahut pehle dono suraj ki taraf ude. Tez garmi mein Jatayu jalne laga."
    ({ t, at }) => {
      const k = tween(t, 0.05, 2.6, 0, 1);
      return (
        <>
          <Setting kind="sky" time="day" />
          <Float amp={6}><Prop kind="sun" x={800} y={330} size={1.1} /></Float>
          <Burst x={800} y={330} at={at("tez")} color="orange" r={240} />
          <Vulture {...SAMPATI} x={240 + 60 * k} y={1180 - 120 * k} size={0.55} wings="spread" flap />
          <Shake at={at("jalne")} amp={10}>
            <Vulture {...JATAYU} x={520 + 80 * k} y={960 - 120 * k} size={0.5} wings="spread" flap fire={t >= at("jalne")} mood={t < at("jalne") ? "calm" : "sad"} />
          </Shake>
          <Label x={330} y={470} tone="danger" at={at("jalne")}>Jalne laga!</Label>
        </>
      );
    },
    // L5 "Sampati ne apne pankh phaila diye aur bhai ko dhak liya. Sshhh!"
    ({ t, at }) => {
      const covered = tween(t, at("dhak"), 0.5, 0, 1);
      return (
        <>
          <Setting kind="sky" time="day" />
          <Float amp={6}><Prop kind="sun" x={860} y={280} size={0.9} /></Float>
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            {[[700, 620], [820, 700], [600, 700]].map(([x, y], i) => (
              <line key={i} x1={860} y1={280} x2={x} y2={y} stroke="#ffd23f" strokeWidth={18} strokeLinecap="round" opacity={0.5 + 0.2 * Math.sin(t * 8 + i)} />
            ))}
            <defs>
              <radialGradient id="e24shade">
                <stop offset="0" stopColor="rgba(30,8,2,0.42)" />
                <stop offset="1" stopColor="rgba(30,8,2,0)" />
              </radialGradient>
            </defs>
            <ellipse cx={360} cy={1150} rx={300} ry={170} fill="url(#e24shade)" opacity={covered} />
          </svg>
          <Float amp={8} speed={0.7}>
            <Vulture {...JATAYU} x={340} y={1240} size={0.45} wings="spread" lift={0.3} fire={t < at("dhak")} mood={t < at("dhak") ? "sad" : "closed"} />
          </Float>
          <Vulture {...SAMPATI} x={500} y={1000} size={0.8} wings="spread" lift={tween(t, at("phaila"), 0.6, 0, 1)} mood="angry" />
          <Label x={300} y={420} tone="alt" at={at("sshhh")}>Sshhh!</Label>
          <Sfx name="whoosh" at={at("phaila")} volume={0.45} />
        </>
      );
    },
    // L6 "Jatayu bach gaya. Par Sampati ke pankh jal gaye, aur wo neeche gir gaya."
    ({ t, at }) => {
      const fall = tween(t, at("neeche"), 0.9, 0, 1);
      const landed = t >= at("neeche") + 0.9;
      return (
        <>
          <Setting kind="sky" time="day" />
          <Float amp={6}><Prop kind="sun" x={860} y={280} size={0.9} /></Float>
          <Float amp={14} speed={0.6}>
            <Vulture {...JATAYU} x={250} y={900 - tween(t, 0.05, 2, 0, 60)} size={0.35} wings="spread" flap mood="calm" />
          </Float>
          <Shake at={at("neeche") + 0.9} amp={16}>
            <Vulture {...SAMPATI} x={600} y={860 + (G - 860) * fall} rot={landed ? 0 : -25 * Math.sin(Math.PI * fall)} size={0.7}
              wings={t < at("neeche") ? "spread" : "burnt"} flap={t < at("jal")} fire={t >= at("jal") && t < at("neeche")} mood={t < at("jal") ? "calm" : "sad"} />
          </Shake>
          <Label x={620} y={360} tone="danger" at={at("jal")}>Pankh jal gaye</Label>
          <Sfx name="whoosh" at={at("neeche")} volume={0.45} />
          <Sfx name="clunk" at={at("neeche") + 0.9} volume={0.5} />
        </>
      );
    },
    // L7 "Ab wahi Sampati vanaron ke saamne hai, aur wo apne bhai ka haal poochta hai."
    ({ t, at }) => (
      <>
        <Setting kind="mountain" time="dusk" />
        <Prop kind="rock" x={300} y={G} size={1.1} />
        <Vulture {...SAMPATI} x={300} y={G - 180} size={0.8} wings="burnt" mood={t < at("apne") ? "calm" : "sad"} />
        <Vanar x={660} y={G} size={0.7} flip cloth="green" at={at("vanaron")} />
        <Vanar x={850} y={G} size={0.7} flip cloth="blue" at={at("vanaron") + 0.15} />
        <Label x={560} y={420} size={60} tone="alt" at={at("poochta")}>Mera bhai kahan?</Label>
      </>
    ),
    // L8 "Vanaron ka dil toot jaata hai. Jatayu Sita ke liye jaan de chuka tha."
    ({ t, at }) => (
      <>
        <Setting kind="forest" time="night" />
        <Vanar x={230} y={G} size={0.8} cloth="green" mood={t < at("toot") ? "shock" : "sad"} arms={t < at("toot") ? "down" : "head"} />
        <Vanar x={440} y={G} size={0.8} cloth="blue" mood={t < at("toot") ? "shock" : "sad"} arms={t < at("toot") ? "down" : "head"} />
        <Vulture {...JATAYU} x={600} y={G - 180} size={0.8} rot={90} mood="closed" at={at("jatayu")} />
        <Label x={740} y={560} tone="main" at={at("sita")}>Sita ke liye</Label>
      </>
    ),
    // L9 "Par yahan sab galat samajhte hain. Ye villain tha hi nahi."
    ({ t, at }) => (
      <>
        <Setting kind="mountain" time="night" />
        <Vulture {...SAMPATI} x={460} y={G} size={1.5} wings="burnt" mood={t < at("nahi") ? "angry" : "calm"} />
        <Label x={540} y={380} size={84} tone="danger" at={at("villain")} out={at("nahi")}>Villain?</Label>
        <Burst x={540} y={380} at={at("nahi")} r={180} />
        <Label x={540} y={380} size={90} tone="alt" at={at("nahi")}>Nahi!</Label>
        <Sfx name="ding" at={at("nahi")} volume={0.5} />
      </>
    ),
    // L10 "Sampati bola: "Sita Ravan ke paas Lanka mein hai, 100 yojan door.""
    ({ t, at }) => {
      const talking = t >= at("sita") && t < at("door") + 0.3 && Math.sin(t * 14) > 0;
      const draw = tween(t, at("lanka"), 0.9, 0, 1);
      return (
        <>
          <Setting kind="river" time="night" />
          <Cliff x={240} y={G} h={440} w={160} />
          <Vulture {...SAMPATI} x={240} y={G - 440} size={0.7} wings="burnt" mood={talking ? "roar" : "calm"} />
          <Prop kind="palace" x={800} y={1060} size={0.5} at={at("lanka")} />
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
            {Array.from({ length: 16 }, (_, i) => {
              const u = i / 15, x = (1 - u) ** 2 * 410 + 2 * u * (1 - u) * 640 + u * u * 790, y = (1 - u) ** 2 * 540 + 2 * u * (1 - u) * 420 + u * u * 800;
              return u <= draw ? <circle key={i} cx={x} cy={y} r={9} fill="#ffd36b" stroke="#260b06" strokeWidth={3} /> : null;
            })}
          </svg>
          <Label x={640} y={330} tone="alt" at={at("yojan")}>100 yojan</Label>
        </>
      );
    },
    // L11 "Valmiki ke mutabik, Lanka sabse pehle usi ki tez nazar ne dekhi, Hanuman ki nahi."
    ({ t, at }) => {
      const beam = tween(t, at("nazar"), 0.6, 0, 1);
      return (
        <>
          <Setting kind="river" time="night" />
          <Prop kind="palace" x={850} y={1050} size={0.4} />
          <Vulture {...SAMPATI} x={360} y={G} size={1.35} wings="burnt" mood="calm" />
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: beam }}>
            {[-24, 0, 24].map((d) => <line key={d} x1={560} y1={692 + d} x2={560 + 250 * beam} y2={692 + d + 150 * beam} stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" opacity={0.75} />)}
          </svg>
          <Burst x={528} y={704} at={at("tez")} r={110} />
          <Label x={620} y={400} tone="alt" at={at("sabse")}>Sabse pehle</Label>
          <Vanar x={900} y={G} size={0.42} flip cloth="saffron" crown mood="shock" at={at("hanuman")} />
        </>
      );
    },
    // L12 "Vanaron ko pehli baar raasta mila. Search ab andhera nahi tha."
    ({ t, at }) => {
      const lit = t >= at("andhera");
      return (
        <>
          <Setting kind="forest" time={lit ? "day" : "night"} />
          <Burst x={540} y={700} at={at("andhera")} r={260} />
          {[300, 540, 780].map((x, i) => (
            <Vanar key={x} x={x} y={G} size={0.75} cloth={(["green", "blue", "saffron"] as const)[i]} mood={t < at("raasta") ? "calm" : "happy"} arms={t < at("raasta") ? "down" : "up"} />
          ))}
          <Label x={540} y={420} tone="alt" at={at("raasta")}>Raasta mila!</Label>
          <Sfx name="success" at={at("raasta")} volume={0.45} />
        </>
      );
    },
    // L13 "Phir Dhadaam! Sampati ke naye pankh ug aaye."
    ({ t, at }) => {
      const grown = t >= at("naye");
      return (
        <>
          <Setting kind="mountain" time="day" />
          <Cliff x={520} y={G} h={360} />
          <Shake at={at("dhadaam")} amp={18}>
            <Vulture {...SAMPATI} x={520} y={G - 360} size={1.0} wings={grown ? "spread" : "burnt"} grow={tween(t, at("naye"), 0.7, 0.1, 1)} lift={1}
              mood={t < at("dhadaam") ? "calm" : t < at("naye") ? "roar" : "angry"} />
          </Shake>
          <Burst x={520} y={680} at={at("dhadaam")} r={260} />
          <Label x={540} y={300} tone="alt" at={at("ug")}>Naye pankh!</Label>
          <Sfx name="clunk" at={at("dhadaam")} volume={0.55} />
          <Sfx name="success" at={at("ug")} volume={0.45} />
        </>
      );
    },
    // L14 "Isliye yaad rakhna, Valmiki ke mutabik, jis gidh ne"
    ({ at }) => (
      <>
        <OpeningCliff />
        <Label x={720} y={420} tone="alt" at={at("yaad")} out={at("jis")}>Yaad rakhna</Label>
        <Burst x={400} y={360} at={at("gidh")} color="red" r={150} />
      </>
    ),
  ],
});
