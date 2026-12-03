// e19 "Agni sab kuch kyon jala dete hain? Sach bolne par mila shaap"
// Hero prop: Agni himself, a living flame with a face, sitting in a brick havan kund. Friends: Bhrigu rishi (orange,
// white beard, jata), his pregnant wife Puloma (pink), the rakshas Puloma (green, horns) who becomes a varaah (boar),
// baby Chyavan in a golden glow, the devtas, Brahma (red, gold crown, lotus), the Mahabharat granth and a clay diya.
import React from "react";
import { Arrow, Box, Bubble, Burst, defineEpisode, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e19.json";

const BRICK = "#B5523B";
const BRICK_D = "#8E3B2A";
const GOLD = "#F2C230";
const DUSTY = "#C9A46A";
const WOOD = "#8B5A2B";
const THATCH = "#D8B25A";
const MUD = "#C99A5B";
const CLAY = "#B5703A";
const RAKSHAS = "#3F7D3A";
const BOAR = "#6B5A6E";
const ASH = "#8C8C8C";
const RIVER = "#4FA3E0";
const BELLY = "#E27AA5";
type Mood = "happy" | "sad" | "shock" | "neutral" | "angry";

// Agni: a living flame with a face. (x, y) is its centre; its bottom is at y + 0.6 * size.
const Agni: React.FC<{ x: number; y: number; size?: number; at?: number; out?: number; mood?: Mood }> = ({ x, y, size = 360, at = 0.05, out, mood = "happy" }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene();
  if (sc <= 0.001) return null;
  const fl = 1 + 0.06 * Math.sin(t * 18 + x * 0.01);
  const mouth = { happy: "M41 92 Q50 102 59 92", sad: "M41 99 Q50 90 59 99", neutral: "M42 95 L58 95", angry: "M42 97 L58 95", shock: "" }[mood];
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} style={{ position: "absolute", left: x - size / 2, top: y - size * 0.6, overflow: "visible", transform: `scale(${sc}) scaleY(${fl})`, transformOrigin: "50% 100%" }}>
      <path d="M50 2 C66 30 96 46 88 82 C84 106 66 118 50 118 C34 118 14 106 12 82 C6 54 30 46 34 20 C42 34 46 40 50 2 Z" fill="#F57C1F" stroke={th.ink} strokeWidth={4} strokeLinejoin="round" />
      <path d="M50 40 C62 58 78 70 74 92 C72 108 60 114 50 114 C40 114 28 108 26 92 C24 74 40 62 50 40 Z" fill="#FFD23F" />
      {[40, 60].map((ex) => (
        <g key={ex}>
          <circle cx={ex} cy={80} r={6} fill="#fff" stroke={th.ink} strokeWidth={2} />
          <circle cx={ex + (mood === "sad" ? 0 : 1)} cy={mood === "sad" ? 82 : 80} r={3} fill={th.ink} />
        </g>
      ))}
      {mood === "angry" && <path d="M33 70 L46 74 M67 70 L54 74" stroke={th.ink} strokeWidth={3} strokeLinecap="round" />}
      {mood === "sad" && <path d="M34 72 L45 69 M66 72 L55 69" stroke={th.ink} strokeWidth={3} strokeLinecap="round" />}
      {mood === "shock" ? <ellipse cx={50} cy={97} rx={5} ry={7} fill={th.ink} /> : <path d={mouth} fill="none" stroke={th.ink} strokeWidth={3.5} strokeLinecap="round" />}
    </svg>
  );
};

// The brick havan kund. (x, y) is the centre of its top rim.
const Kund: React.FC<{ x: number; y: number; s?: number; at?: number; out?: number }> = ({ x, y, s = 1, at = 0.05, out }) => (
  <>
    <Box x={x} y={y + 62 * s} w={300 * s} h={110 * s} r={12 * s} color={BRICK} depth={8} at={at} out={out}>
      {[0, 1].map((k) => <Box key={k} x={150 * s} y={(40 + k * 36) * s} w={260 * s} h={6 * s} r={3 * s} color={BRICK_D} depth={0} at={at} out={out} />)}
    </Box>
    <Box x={x} y={y + 6 * s} w={350 * s} h={30 * s} r={10 * s} color={BRICK_D} depth={4} at={at} out={out}>
      <Box x={175 * s} y={15 * s} w={320 * s} h={8 * s} r={4 * s} color={GOLD} depth={0} at={at} out={out} />
    </Box>
  </>
);

// Agni sitting in his kund. (x, y) = kund rim; s = kund scale; size = flame size.
const AgniKund: React.FC<{ x: number; y: number; s?: number; size?: number; at?: number; mood?: Mood }> = ({ x, y, s = 1, size = 400, at = 0.05, mood = "happy" }) => (
  <>
    <Agni x={x} y={y - 0.56 * size} size={size} at={at} mood={mood} />
    <Kund x={x} y={y} s={s} at={at} />
  </>
);

// A gold crown. (x, y) is its centre.
const Crown: React.FC<{ x: number; y: number; w?: number; at?: number; out?: number }> = ({ x, y, w = 110, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), h = w * 0.6;
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 100 60" width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <path d="M6 56 L6 14 L28 34 L50 4 L72 34 L94 14 L94 56 Z" fill={GOLD} stroke={th.ink} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={50} cy={40} r={7} fill="#E5484D" stroke={th.ink} strokeWidth={3} />
    </svg>
  );
};

// The aashram kutiya: mud walls, a door and a thatched roof. (x, y) is the bottom centre.
const Kutiya: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  return (
    <>
      <Box x={x} y={y - 110} w={280} h={220} r={10} color={MUD} depth={8} at={at}>
        <Box x={140} y={150} w={90} h={140} r={10} color={WOOD} depth={0} at={at} />
      </Box>
      {sc > 0.001 && (
        <svg viewBox="0 0 340 160" width={340} height={160} style={{ position: "absolute", left: x - 170, top: y - 360, overflow: "visible", transform: `scale(${sc})` }}>
          <path d="M8 150 L170 8 L332 150 Z" fill={THATCH} stroke={th.ink} strokeWidth={7} strokeLinejoin="round" />
          {[60, 110, 160, 210, 260].map((lx) => <path key={lx} d={`M${lx} 140 L${170 + (lx - 170) * 0.35} 60`} stroke="#B48C3A" strokeWidth={5} strokeLinecap="round" />)}
        </svg>
      )}
    </>
  );
};

// People. (x, y) is the Person centre; s = size.
const Bhrigu: React.FC<{ x: number; y: number; s?: number; at?: number; mood?: Exclude<Mood, "angry"> }> = ({ x, y, s = 1, at = 0.05, mood = "neutral" }) => (
  <>
    <Box x={x} y={y - 212 * s} w={70 * s} h={56 * s} r={26 * s} color="#5A4636" depth={3} at={at} />
    <Person x={x} y={y} size={s} color="orange" mood={mood} at={at} />
    <Box x={x} y={y - 22 * s} w={104 * s} h={84 * s} r={40 * s} color="white" depth={3} at={at} />
  </>
);
const Puloma: React.FC<{ x: number; y: number; s?: number; at?: number; mood?: Exclude<Mood, "angry"> }> = ({ x, y, s = 1, at = 0.05, mood = "neutral" }) => (
  <>
    <Box x={x} y={y - 196 * s} w={110 * s} h={60 * s} r={28 * s} color="#3A2E28" depth={3} at={at} />
    <Person x={x} y={y} size={s} color="pink" mood={mood} at={at} />
    <Box x={x + 30 * s} y={y + 92 * s} w={150 * s} h={130 * s} r={65 * s} color={BELLY} depth={4} at={at} />
  </>
);
const Rakshas: React.FC<{ x: number; y: number; s?: number; at?: number; mood?: Exclude<Mood, "angry"> }> = ({ x, y, s = 1, at = 0.05, mood = "neutral" }) => (
  <>
    {[-1, 1].map((d) => <Box key={d} x={x + d * 48 * s} y={y - 196 * s} w={28 * s} h={64 * s} r={12 * s} color="white" depth={3} rot={d * 22} at={at} />)}
    <Person x={x} y={y} size={s} color={RAKSHAS} mood={mood} at={at} />
    {[-1, 1].map((d) => <Box key={d} x={x + d * 14 * s} y={y - 86 * s} w={12 * s} h={20 * s} r={4 * s} color="white" depth={0} at={at} />)}
  </>
);
const Devta: React.FC<{ x: number; y: number; s?: number; color: string; at?: number; mood?: Exclude<Mood, "angry"> }> = ({ x, y, s = 1, color, at = 0.05, mood = "sad" }) => (
  <>
    <Person x={x} y={y} size={s} color={color} mood={mood} at={at} />
    <Crown x={x} y={y - 205 * s} w={110 * s} at={at} />
  </>
);
const Brahma: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    {[-1, 1].map((d) => <Box key={d} x={x + d * 90 * s} y={y + 190 * s} w={150 * s} h={60 * s} r={30 * s} color="pink" depth={4} rot={d * 18} at={at} />)}
    <Person x={x} y={y} size={s} color="red" mood="happy" at={at} />
    <Crown x={x} y={y - 210 * s} w={130 * s} at={at} />
    <Box x={x} y={y + 205 * s} w={200 * s} h={60 * s} r={30 * s} color="#F48FB1" depth={5} at={at} />
  </>
);

// The varaah (boar) the rakshas turns into, facing right (dir = 1) or left (dir = -1). (x, y) is its body centre.
const Varaah: React.FC<{ x: number; y: number; s?: number; dir?: number; at?: number; out?: number }> = ({ x, y, s = 1, dir = 1, at = 0.05, out }) => (
  <>
    {[-100, -50, 50, 100].map((lx) => <Box key={lx} x={x + lx * s} y={y + 100 * s} w={36 * s} h={80 * s} r={12 * s} color={BOAR} depth={4} at={at} out={out} />)}
    <Box x={x - 20 * dir * s} y={y - 82 * s} w={200 * s} h={40 * s} r={20 * s} color="#3A2E28" depth={0} at={at} out={out} />
    <Box x={x} y={y} w={300 * s} h={170 * s} r={80 * s} color={BOAR} depth={8} at={at} out={out} />
    <Box x={x + dir * 110 * s} y={y - 78 * s} w={40 * s} h={52 * s} r={10 * s} color={BOAR} depth={3} rot={dir * 20} at={at} out={out} />
    <Box x={x + dir * 150 * s} y={y - 10 * s} w={140 * s} h={120 * s} r={40 * s} color={BOAR} depth={6} at={at} out={out} />
    <Box x={x + dir * 228 * s} y={y + 8 * s} w={50 * s} h={62 * s} r={18 * s} color="#D99A8A" depth={4} at={at} out={out} />
    <Box x={x + dir * 190 * s} y={y + 52 * s} w={16 * s} h={50 * s} r={8 * s} color="white" depth={3} rot={-dir * 30} at={at} out={out} />
    <Box x={x + dir * 165 * s} y={y - 35 * s} w={20 * s} h={20 * s} r={10 * s} color="red" depth={0} at={at} out={out} />
  </>
);

// Baby Chyavan in a white swaddle. (x, y) is the centre.
const Baby: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  return (
    <>
      <Box x={x} y={y + 40 * s} w={150 * s} h={170 * s} r={70 * s} color="white" depth={6} at={at} />
      <Box x={x} y={y - 60 * s} w={120 * s} h={110 * s} r={50 * s} color="yellow" depth={5} at={at} />
      {sc > 0.001 && (
        <svg viewBox="0 0 100 100" width={120 * s} height={110 * s} style={{ position: "absolute", left: x - 60 * s, top: y - 115 * s, transform: `scale(${sc})` }}>
          <path d="M28 44 Q35 38 42 44 M58 44 Q65 38 72 44" fill="none" stroke={th.ink} strokeWidth={6} strokeLinecap="round" />
          <path d="M38 64 Q50 76 62 64" fill="none" stroke={th.ink} strokeWidth={6} strokeLinecap="round" />
        </svg>
      )}
    </>
  );
};

// The pile of ash (bhasm). (x, y) is the centre of the base.
const Ash: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => (
  <>
    <Box x={x} y={y} w={320} h={80} r={40} color={ASH} depth={6} at={at} />
    <Box x={x} y={y - 55} w={190} h={70} r={35} color="#A3A3A3" depth={5} at={at} />
    <Icon name="heat" x={x} y={y - 170} size={130} color="gray" at={at + 0.1} />
  </>
);

// A rolled scroll with a label.
const Scroll: React.FC<{ x: number; y: number; w?: number; h?: number; label: string; size?: number; at?: number; out?: number }> = ({ x, y, w = 400, h = 150, label, size = 60, at = 0.05, out }) => (
  <>
    <Box x={x} y={y} w={w} h={h} r={10} color="#F3E3B5" label={label} labelSize={size} depth={6} at={at} out={out} />
    {[-1, 1].map((d) => <Box key={d} x={x + (d * w) / 2} y={y} w={36} h={h + 30} r={18} color={WOOD} depth={4} at={at} out={out} />)}
  </>
);

// A granth standing up, with a spine.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number }> = ({ x, y, w = 380, h = 470, color, label, size = 60, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={h} r={24} color={color} label={label} labelSize={size} labelColor="white" at={at}>
    <Box x={w * 0.06} y={h / 2} w={w * 0.06} h={h} r={0} color="black" depth={0} at={at} />
  </Box>
);

// A clay kalash. gold = when it turns gold (shuddh).
const Kalash: React.FC<{ x: number; y: number; at?: number; gold?: number }> = ({ x, y, at = 0.05, gold }) => {
  const { t } = useScene();
  const c = gold !== undefined && t > gold ? GOLD : ASH;
  return (
    <>
      <Box x={x} y={y - 100} w={110} h={50} r={14} color={c} depth={4} at={at} />
      <Box x={x} y={y} w={230} h={180} r={90} color={c} depth={8} at={at} />
    </>
  );
};

// A clay diya. lit = when its little flame appears. (x, y) is the centre of the bowl.
const Diya: React.FC<{ x: number; y: number; at?: number; lit?: number }> = ({ x, y, at = 0.05, lit }) => {
  const th = useTheme(), sc = usePop(at), { t } = useScene();
  if (sc <= 0.001) return null;
  const fl = 1 + 0.08 * Math.sin(t * 20);
  return (
    <>
      {lit !== undefined && t > lit && (
        <svg viewBox="0 0 100 120" width={80} height={96} style={{ position: "absolute", left: x + 40, top: y - 120, overflow: "visible", transform: `scale(${Math.min(1, (t - lit) * 4)}) scaleY(${fl})`, transformOrigin: "50% 100%" }}>
          <path d="M50 2 C66 30 96 46 88 82 C84 106 66 118 50 118 C34 118 14 106 12 82 C6 54 30 46 34 20 C42 34 46 40 50 2 Z" fill="#F57C1F" stroke={th.ink} strokeWidth={6} strokeLinejoin="round" />
          <path d="M50 44 C60 62 74 72 70 92 C68 106 58 112 50 112 C42 112 32 106 30 92 C28 76 42 66 50 44 Z" fill="#FFD23F" />
        </svg>
      )}
      <svg viewBox="0 0 240 100" width={240} height={100} style={{ position: "absolute", left: x - 120, top: y - 50, overflow: "visible", transform: `scale(${sc})` }}>
        <path d="M10 30 H170 L232 22 L200 46 Q180 96 100 96 Q20 96 10 30 Z" fill={CLAY} stroke={th.ink} strokeWidth={7} strokeLinejoin="round" />
        <path d="M30 50 H160" stroke="#fff" strokeOpacity={0.35} strokeWidth={7} strokeLinecap="round" />
      </svg>
    </>
  );
};

const Ground: React.FC<{ y?: number }> = ({ y = 1180 }) => <Box x={540} y={y} w={1000} h={50} r={25} color={DUSTY} depth={6} />;

// The opening (and closing) picture: Agni, big, in his kund in the middle.
const Opening: React.FC<{ mood?: Mood }> = ({ mood = "happy" }) => (
  <>
    <Ground />
    <Float amp={8}>
      <AgniKund x={540} y={1060} size={420} mood={mood} />
    </Float>
  </>
);

export default defineEpisode({
  id: "e19",
  timing,
  accent: "orange",
  flags: { progress: true, chapters: true },
  chapters: [{ line: 0, title: "Shaapit gawah" }, { line: 3, title: "Kiski patni?" }, { line: 9, title: "Bhrigu ka shaap" }, { line: 12, title: "Brahma ka var" }],
  scenes: [
    // 0: Jis Agni ko tum pavitra maante ho, woh ek shaapit gawah hai. Kaise?
    ({ at, t }) => (
      <>
        <Ground />
        <Shake at={at("shaapit")} amp={14}>
          <Float amp={8}>
            <AgniKund x={540} y={1060} size={420} mood={t > at("shaapit") ? "sad" : "happy"} />
          </Float>
        </Shake>
        <Burst x={540} y={780} at={at("pavitra")} color="yellow" r={280} />
        <Burst x={540} y={780} at={at("shaapit")} color="purple" r={320} />
        <Text x={540} y={210} size={100} bg="yellow" out={at("shaapit")}>PAVITRA AGNI</Text>
        <Text x={540} y={210} size={96} bg="purple" color="white" at={at("shaapit") + 0.22} out={at("kaise")}>SHAAPIT GAWAH</Text>
        <Text x={540} y={210} size={130} bg="yellow" at={at("kaise") + 0.22}>KAISE?</Text>
        <Float amp={10}>
          <Icon name="question" x={880} y={520} size={150} color="purple" at={at("kaise")} />
        </Float>
        <Sfx name="tick" at={at("kaise")} volume={0.4} />
      </>
    ),
    // 1: Socho, tum Agni ho, aashram mein dhadak rahe ho. Bhrigu rishi snaan karne gaye hain.
    ({ at, t }) => (
      <>
        <Ground />
        <Box x={860} y={1182} w={340} h={54} r={27} color={RIVER} depth={4} at={at("snaan")} />
        <Kutiya x={210} y={1155} at={at("aashram")} />
        <Shake at={at("dhadak")} amp={10} dur={0.6}>
          <AgniKund x={520} y={1080} s={0.75} size={280} />
        </Shake>
        <Burst x={520} y={920} at={at("dhadak")} color="orange" r={200} />
        <Bhrigu x={tween(t, at("snaan"), 0.9, 800, 880)} y={950} s={0.85} at={at("bhrigu")} />
        <Text x={540} y={210} size={100} bg="orange" color="white" out={at("aashram")}>TUM = AGNI</Text>
        <Text x={540} y={210} size={100} bg="card" at={at("aashram") + 0.22} out={at("bhrigu")}>AASHRAM</Text>
        <Text x={540} y={210} size={100} bg="orange" color="white" at={at("bhrigu") + 0.22} out={at("snaan")}>BHRIGU RISHI</Text>
        <Text x={540} y={210} size={100} bg={RIVER} color="white" at={at("snaan") + 0.22}>SNAAN KO GAYE</Text>
      </>
    ),
    // 2: Ghar mein unki garbhvati patni Puloma hai, aur saamne ek rakshas, uska naam bhi Puloma.
    ({ at }) => (
      <>
        <Ground />
        <AgniKund x={540} y={1110} s={0.55} size={190} mood={"neutral"} />
        <Puloma x={250} y={940} s={0.95} />
        <Shake at={at("rakshas")} amp={12}>
          <Rakshas x={820} y={940} s={1} at={at("rakshas")} />
        </Shake>
        <Text x={250} y={1290} size={64} bg="pink" at={at("puloma")}>PULOMA</Text>
        <Text x={820} y={1290} size={64} bg={RAKSHAS} color="white" at={at("puloma", 1)}>PULOMA</Text>
        <Text x={540} y={210} size={90} bg="pink" out={at("saamne")}>GARBHVATI PATNI</Text>
        <Text x={540} y={210} size={110} bg={RAKSHAS} color="white" at={at("rakshas") + 0.22} out={at("puloma", 1)}>RAKSHAS!</Text>
        <Text x={540} y={210} size={90} bg="yellow" at={at("puloma", 1) + 0.22}>NAAM BHI PULOMA!</Text>
        <Sfx name="buzz" at={at("rakshas")} volume={0.4} />
      </>
    ),
    // 3: Rakshas poochta hai, "Agni, batao, yeh kiski patni hai?"
    ({ at, t }) => (
      <>
        <Ground />
        <Rakshas x={220} y={960} s={1} />
        <AgniKund x={770} y={1080} s={0.85} size={320} mood={t > at("agni") ? "shock" : "neutral"} />
        <Bubble x={500} y={500} w={680} h={200} size={72} tail="left" at={at("agni")} out={at("yeh")}>AGNI, BATAO...</Bubble>
        <Bubble x={500} y={500} w={760} h={220} size={72} tail="left" at={at("yeh") + 0.22}>YEH KISKI PATNI?</Bubble>
        <Float amp={10}>
          <Icon name="question" x={940} y={700} size={120} color="purple" at={at("kiski")} />
        </Float>
        <Text x={540} y={210} size={84} bg={RAKSHAS} color="white">RAKSHAS POOCHTA HAI</Text>
        <Sfx name="tick" at={at("kiski")} volume={0.4} />
      </>
    ),
    // 4: Pech yeh tha ki rakshas ne use pehle chuna tha.
    ({ at }) => (
      <>
        <Ground />
        <Rakshas x={210} y={960} s={0.95} />
        <Puloma x={860} y={960} s={0.95} mood="shock" />
        <AgniKund x={540} y={1120} s={0.5} size={170} mood="neutral" />
        <Arrow from={[360, 720]} to={[720, 720]} at={at("chuna")} color={RAKSHAS} width={14} bend={-60} />
        <Box x={540} y={520} w={190} h={190} r={95} color={GOLD} label="1" labelSize={130} depth={8} at={at("pehle")} />
        <Text x={540} y={210} size={130} bg="yellow" out={at("rakshas")}>PECH!</Text>
        <Text x={540} y={210} size={96} bg={RAKSHAS} color="white" at={at("rakshas") + 0.22} out={at("pehle")}>RAKSHAS NE</Text>
        <Text x={540} y={210} size={96} bg="card" at={at("pehle") + 0.22}>PEHLE CHUNA</Text>
        <Sfx name="tick" at={at("pech")} volume={0.4} />
        <Sfx name="pop" at={at("pehle")} volume={0.4} />
      </>
    ),
    // 5: Par Bhrigu ne usse Ved mantron ke saath, vidhi se vivah kiya tha.
    ({ at }) => (
      <>
        <Ground />
        <Box x={540} y={1010} w={560} h={14} r={7} color={GOLD} depth={0} at={at("vivah")} />
        <Bhrigu x={200} y={930} s={0.85} mood="happy" />
        <Puloma x={880} y={930} s={0.85} mood="happy" at={at("usse")} />
        <AgniKund x={540} y={1100} s={0.7} size={250} />
        <Scroll x={540} y={500} w={420} label="VED MANTRA" size={62} at={at("ved")} />
        <Mark kind="check" x={540} y={700} size={120} at={at("vivah")} />
        <Text x={540} y={210} size={100} bg="orange" color="white" out={at("vidhi")}>PAR BHRIGU</Text>
        <Text x={540} y={210} size={90} bg="yellow" at={at("vidhi") + 0.22}>{"VIDHI SE VIVAH"}</Text>
        <Sfx name="ding" at={at("vivah")} volume={0.4} />
      </>
    ),
    // 6: Agni jhooth se darte the, aur shaap se bhi. Phir bhi unhone sach bataya.
    ({ at, t }) => (
      <>
        <Ground />
        <Shake at={at("darte")} amp={12} dur={0.6}>
          <AgniKund x={540} y={1070} size={380} mood={t > at("sach") ? "happy" : "shock"} />
        </Shake>
        <Text x={230} y={540} size={72} bg="gray" color="white" w={400} at={at("jhooth")} out={at("phir")}>JHOOTH</Text>
        <Text x={850} y={540} size={72} bg="purple" color="white" w={400} at={at("shaap")} out={at("phir")}>SHAAP</Text>
        <Mark kind="check" x={860} y={620} size={140} at={at("sach")} />
        <Burst x={540} y={850} at={at("sach")} color="yellow" r={280} />
        <Text x={540} y={210} size={100} bg="card" out={at("sach")}>AGNI DARTE THE</Text>
        <Text x={540} y={210} size={110} bg="green" color="white" at={at("sach") + 0.22}>SACH BATAYA</Text>
        <Sfx name="ding" at={at("sach")} volume={0.45} />
      </>
    ),
    // 7: Whoosh! Rakshas varaah, yaani suar bankar, use utha le gaya.
    ({ at }) => (
      <>
        <Ground />
        <AgniKund x={130} y={1110} s={0.45} size={160} mood="shock" />
        {[0, 1, 2].map((k) => <Box key={k} x={330 - k * 20} y={900 + k * 70} w={150} h={14} r={7} color="gray" depth={0} at={at("utha") + 0.1} />)}
        <Move at={at("utha")} dur={0.9} dx={900}>
          <Puloma x={430} y={780} s={0.6} mood="shock" at={at("use")} />
          <Shake at={0.05} amp={10} dur={0.4}>
            <Varaah x={460} y={1010} s={1.1} />
          </Shake>
        </Move>
        <Text x={540} y={210} size={130} bg="card" out={at("varaah")}>WHOOSH!</Text>
        <Text x={540} y={210} size={96} bg={BOAR} color="white" at={at("varaah") + 0.22} out={at("utha")}>VARAAH = SUAR</Text>
        <Text x={540} y={210} size={100} bg="red" color="white" at={at("utha") + 0.22}>UTHA LE GAYA!</Text>
        <Sfx name="whoosh" at={0.05} volume={0.5} />
        <Sfx name="whoosh" at={at("utha")} volume={0.4} />
      </>
    ),
    // 8: Tabhi bachcha garbh se gira, Chyavan. Uske tej se rakshas bhasm!
    ({ at, t }) => {
      const by = tween(t, at("gira"), 0.5, 560, 1020);
      return (
        <>
          <Ground />
          <Box x={280} y={by} w={300} h={300} r={150} color={GOLD} depth={0} at={at("chyavan")} />
          <Baby x={280} y={by} at={at("bachcha")} />
          <Shake at={at("tej")} amp={12}>
            <Varaah x={720} y={1010} s={0.95} dir={-1} out={at("bhasm")} />
          </Shake>
          {[-60, 0, 60].map((dy, k) => <Arrow key={k} from={[430, 1000 + dy]} to={[620, 990 + dy * 1.4]} at={at("tej") + k * 0.05} color="yellow" width={14} />)}
          {t > at("bhasm") && <Ash x={740} y={1120} at={at("bhasm")} />}
          <Burst x={740} y={1000} at={at("bhasm")} color="orange" r={260} />
          <Text x={540} y={210} size={100} bg="card" out={at("chyavan")}>BACHCHA GIRA</Text>
          <Text x={540} y={210} size={110} bg={GOLD} at={at("chyavan") + 0.22} out={at("tej")}>CHYAVAN</Text>
          <Text x={540} y={210} size={120} bg="yellow" at={at("tej") + 0.22} out={at("bhasm")}>TEJ!</Text>
          <Text x={540} y={210} size={130} bg="red" color="white" at={at("bhasm") + 0.22}>BHASM!</Text>
          <Sfx name="pop" at={at("gira")} volume={0.4} />
          <Sfx name="buzz" at={at("bhasm")} volume={0.45} />
        </>
      );
    },
    // 9: Par yahan sab galat samajhte hain. Shaap sirf rakshas ki kahani pe khatam nahi hua.
    ({ at }) => (
      <>
        <Ground />
        <Ash x={260} y={1120} />
        <AgniKund x={790} y={1080} s={0.8} size={300} mood="sad" />
        <Icon name="warning" x={540} y={560} size={170} color="yellow" at={at("galat")} out={at("shaap")} />
        <Text x={260} y={760} size={72} bg="card" w={420} at={at("khatam")}>KHATAM?</Text>
        <Mark kind="cross" x={260} y={760} size={150} at={at("nahi")} />
        <Arrow from={[340, 880]} to={[660, 820]} at={at("nahi") + 0.15} color="purple" width={14} bend={-80} dashed />
        <Text x={540} y={210} size={84} bg="card" out={at("shaap")}>SAB GALAT SAMAJHTE</Text>
        <Text x={540} y={210} size={96} bg="purple" color="white" at={at("shaap") + 0.22} out={at("nahi")}>SIRF RAKSHAS?</Text>
        <Text x={540} y={210} size={130} bg="red" color="white" at={at("nahi") + 0.22}>NAHI!</Text>
        <Sfx name="error" at={at("nahi")} volume={0.45} />
      </>
    ),
    // 10: Bhrigu ne sach bolne wale Agni ko zimmedaar maana: "Ab tum sab kuch khaoge!"
    ({ at, t }) => (
      <Shake at={at("khaoge")} amp={16}>
        <Ground />
        <Bhrigu x={220} y={940} s={1} mood={t > at("ab") ? "shock" : "neutral"} />
        <AgniKund x={790} y={1080} s={0.85} size={320} mood={t > at("khaoge") ? "shock" : "neutral"} />
        <Arrow from={[380, 820]} to={[640, 840]} at={at("zimmedaar")} color="red" width={14} />
        <Bubble x={540} y={520} w={860} h={230} size={66} tail="left" at={at("ab") + 0.1}>AB TUM SAB KUCH<br />KHAOGE!</Bubble>
        <Burst x={790} y={870} at={at("khaoge")} color="red" r={260} />
        <Text x={540} y={210} size={84} bg="orange" color="white" out={at("zimmedaar")}>BHRIGU KA GUSSA</Text>
        <Text x={540} y={210} size={110} bg="red" color="white" at={at("zimmedaar") + 0.22}>ZIMMEDAAR!</Text>
        <Sfx name="error" at={at("khaoge")} volume={0.5} />
      </Shake>
    ),
    // 11: Agni bole, "Gawah jaankar bhi jhooth bole, toh paap lagta hai." Aur woh yagyon se hat gaye.
    ({ at, t }) => {
      const ax = tween(t, at("hat"), 0.7, 620, 220);
      return (
        <>
          <Ground />
          <Kund x={620} y={1080} s={0.85} />
          <Agni x={ax} y={1080 - 0.56 * 300} size={300} mood={t > at("paap") ? "sad" : "neutral"} />
          <Bubble x={540} y={520} w={900} h={240} size={66} at={at("gawah")} out={at("aur")}>GAWAH JHOOTH BOLE<br />= PAAP</Bubble>
          <Icon name="heat" x={620} y={900} size={150} color="gray" at={at("hat") + 0.4} />
          <Mark kind="cross" x={780} y={880} size={130} at={at("gaye")} />
          <Text x={540} y={210} size={100} bg="orange" color="white" out={at("paap")}>AGNI BOLE</Text>
          <Text x={540} y={210} size={130} bg="red" color="white" at={at("paap") + 0.22} out={at("yagyon")}>PAAP!</Text>
          <Text x={540} y={210} size={84} bg="card" at={at("yagyon") + 0.22}>YAGYA SE HAT GAYE</Text>
          <Sfx name="whoosh" at={at("hat")} volume={0.4} />
        </>
      );
    },
    // 12: Devta pareshaan! Tab Brahma ne kaha, "Sab kuch bhasm karke bhi tum pavitra rahoge."
    ({ at }) => (
      <>
        <Ground />
        <Shake at={at("pareshaan")} amp={12}>
          {[[110, "blue"], [250, "teal"], [390, "purple"]].map(([px, c], k) => (
            <Devta key={k} x={px as number} y={1050} s={0.6} color={c as string} />
          ))}
        </Shake>
        <Kund x={570} y={1125} s={0.45} at={at("pavitra")} />
        <Agni x={570} y={1125 - 0.56 * 170} size={170} at={at("pavitra")} />
        <Burst x={570} y={1030} at={at("pavitra")} color="yellow" r={200} />
        <Brahma x={830} y={880} s={0.95} at={at("brahma")} />
        <Bubble x={540} y={500} w={900} h={230} size={64} tail="right" at={at("sab")}>BHASM KARKE BHI<br />TUM PAVITRA!</Bubble>
        <Text x={540} y={210} size={96} bg="blue" color="white" out={at("brahma")}>DEVTA PARESHAAN!</Text>
        <Text x={540} y={210} size={110} bg="red" color="white" at={at("brahma") + 0.22} out={at("pavitra")}>BRAHMA</Text>
        <Text x={540} y={210} size={96} bg="yellow" at={at("pavitra") + 0.22}>PAVITRA RAHOGE</Text>
        <Sfx name="success" at={at("pavitra")} volume={0.45} />
      </>
    ),
    // 13: Mahabharat ke Adi Parva ke mutabik, tumhari lapten jise chhuengi, woh shuddh hoga.
    ({ at, t }) => (
      <>
        <Ground />
        <Book x={250} y={850} color="#7A3E9D" label={<>MAHA-<br />BHARAT<br /><br />ADI PARVA</>} size={60} />
        <Agni x={800} y={tween(t, at("chhuengi"), 0.5, 700, 820)} size={250} at={at("tumhari")} mood="happy" />
        <Kalash x={800} y={1080} gold={at("shuddh")} />
        <Burst x={800} y={1080} at={at("shuddh")} color="yellow" r={240} />
        <Text x={540} y={210} size={100} bg="card" out={at("tumhari")}>ADI PARVA</Text>
        <Text x={540} y={210} size={84} bg="orange" color="white" at={at("tumhari") + 0.22} out={at("shuddh")}>LAPTEN CHHUENGI</Text>
        <Text x={540} y={210} size={130} bg={GOLD} at={at("shuddh") + 0.22}>SHUDDH!</Text>
        <Sfx name="ding" at={at("shuddh")} volume={0.5} />
      </>
    ),
    // 14: Toh agli baar diya jalao, toh yaad rakhna ki
    //     (loops into line 0: "Jis Agni ko tum pavitra maante ho...")
    ({ at }) => (
      <>
        <Opening />
        <Diya x={880} y={1110} at={at("diya")} lit={at("jalao")} />
        <Text x={540} y={210} size={100} bg="card" out={at("diya")}>AGLI BAAR...</Text>
        <Text x={540} y={210} size={100} bg="orange" color="white" at={at("diya") + 0.22} out={at("yaad")}>DIYA JALAO</Text>
        <Text x={540} y={210} size={100} bg="yellow" at={at("yaad") + 0.22}>YAAD RAKHNA...</Text>
        <Sfx name="click" at={at("jalao")} volume={0.35} />
      </>
    ),
  ],
});
