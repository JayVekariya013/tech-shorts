// e17 "Who was hiding inside Karna's deadliest arrow against Arjun?"
// Hero props: Karna (rust red, gold crown, sun disc behind his head, bow) and his snake-mouthed arrow, with
// Arjun in his chariot on the other side. Friends: Ashwasen the young serpent (green, coiled), his mother,
// Krishna, Indra on his cloud, the burning Khandav forest, Arjun's teer and the flying crown.
import React from "react";
import { Arrow, Box, Bubble, Burst, Counter, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, progress, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e17.json";

const WOOD = "#8B5A2B";
const GOLD = "#E8B33A";
const KARNA = "#B8432F";
const SUN = "#F6B93B";
const PITAMBAR = "#F2B705";
const SHYAM = "#2D4FA0";
const DUSTY = "#C9A46A";
const LEAF = "#3FA34D";
const SNAKE = "#4CAF50";
const MOTHER = "#2E6B3F";
const INDRA = "#7E57C2";
type Mood = "happy" | "sad" | "shock" | "neutral";

// A bow standing next to a Person.
const Bow: React.FC<{ x: number; y: number; h: number; at?: number; out?: number }> = ({ x, y, h, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), w = h * 0.3;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <line x1={8} y1={6} x2={8} y2={h - 6} stroke={th.ink} strokeWidth={4} />
      <path d={`M8 6 Q${w * 1.6} ${h / 2} 8 ${h - 6}`} fill="none" stroke={WOOD} strokeWidth={h * 0.05} strokeLinecap="round" />
    </svg>
  );
};

// A plain teer (arrow) pointing right at rot=0. (x, y) is its centre.
const Teer: React.FC<{ x: number; y: number; len?: number; rot?: number; at?: number; out?: number }> = ({ x, y, len = 200, rot = 0, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), h = 44, m = h / 2;
  if (sc <= 0.001) return null;
  return (
    <svg width={len} height={h} style={{ position: "absolute", left: x - len / 2, top: y - m, overflow: "visible", transform: `rotate(${rot}deg) scale(${sc})` }}>
      <line x1={14} y1={m} x2={len - 30} y2={m} stroke={th.ink} strokeWidth={14} strokeLinecap="round" />
      <line x1={14} y1={m} x2={len - 30} y2={m} stroke={WOOD} strokeWidth={7} strokeLinecap="round" />
      <polygon points={`0,${m - 18} 36,${m} 0,${m + 18}`} fill="#E5484D" stroke={th.ink} strokeWidth={4} strokeLinejoin="round" />
      <polygon points={`${len},${m} ${len - 40},${m - 17} ${len - 40},${m + 17}`} fill="#C9CED6" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
};

// Karna's snake-mouthed arrow, pointing right at rot=0. `inside` = when the hidden serpent shows through the shaft.
const SnakeArrow: React.FC<{ x: number; y: number; len?: number; rot?: number; at?: number; out?: number; inside?: number }> = ({ x, y, len = 320, rot = 0, at = 0.05, out, inside }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene(), h = 110, m = h / 2;
  if (sc <= 0.001) return null;
  const io = inside === undefined ? 0 : progress(t, inside, 0.35);
  const s0 = 50, s1 = len - 96, n = 8;
  const wave = Array.from({ length: n + 1 }, (_, k) => `${k === 0 ? "M" : "L"}${s0 + ((s1 - s0) * k) / n} ${m + (k % 2 ? -8 : 8) * Math.sin(t * 6 + k)}`).join(" ");
  return (
    <svg width={len} height={h} style={{ position: "absolute", left: x - len / 2, top: y - m, overflow: "visible", transform: `rotate(${rot}deg) scale(${sc})` }}>
      {io > 0 && <rect x={22} y={m - 32} width={len - 90} height={64} rx={32} fill="#9BE36D" opacity={0.5 * io} />}
      <polygon points={`0,${m - 28} 50,${m} 0,${m + 28}`} fill="#E5484D" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <polygon points={`22,${m - 28} 72,${m} 22,${m + 28}`} fill="#E5484D" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <rect x={34} y={m - 17} width={len - 120} height={34} rx={17} fill="#E9D3A8" stroke={th.ink} strokeWidth={5} />
      {io > 0 && <path d={wave} fill="none" stroke={SNAKE} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={io} />}
      <path d={`M${len - 36} ${m} L${len + 22} ${m} M${len + 22} ${m} L${len + 32} ${m - 8} M${len + 22} ${m} L${len + 32} ${m + 8}`} stroke="#E5484D" strokeWidth={5} strokeLinecap="round" fill="none" />
      <path d={`M${len - 104} ${m - 6} Q${len - 72} ${m - 54} ${len - 4} ${m - 18} L${len - 30} ${m - 3} Z`} fill={SNAKE} stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${len - 104} ${m + 6} Q${len - 66} ${m + 46} ${len - 10} ${m + 22} L${len - 30} ${m + 5} Z`} fill={SNAKE} stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <polygon points={`${len - 26},${m - 12} ${len - 20},${m + 2} ${len - 13},${m - 14}`} fill="#fff" stroke={th.ink} strokeWidth={2} />
      <polygon points={`${len - 30},${m + 18} ${len - 24},${m + 5} ${len - 18},${m + 20}`} fill="#fff" stroke={th.ink} strokeWidth={2} />
      <circle cx={len - 62} cy={m - 24} r={8} fill="#FFE27A" stroke={th.ink} strokeWidth={3} />
      <circle cx={len - 60} cy={m - 24} r={3.5} fill={th.ink} />
    </svg>
  );
};

// A coiled serpent, head at the top right (flip = faces left). headOff = when its head is cut off and drops.
const Snake: React.FC<{ x: number; y: number; size?: number; color?: string; at?: number; out?: number; flip?: boolean; angry?: boolean; headOff?: number }> = ({ x, y, size = 300, color = SNAKE, at = 0.05, out, flip, angry, headOff }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene();
  if (sc <= 0.001) return null;
  const k = headOff === undefined ? 0 : tween(t, headOff, 0.5, 0, 1);
  const body = "M40 175 C100 195 170 185 165 145 C160 110 60 125 55 90 C50 60 90 50 120 52";
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} style={{ position: "absolute", left: x - size / 2, top: y - size / 2, overflow: "visible", transform: `scale(${flip ? -sc : sc}, ${sc})` }}>
      <path d={body} fill="none" stroke={th.ink} strokeWidth={40} strokeLinecap="round" />
      <path d={body} fill="none" stroke={color} strokeWidth={28} strokeLinecap="round" />
      <path d={body} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={10} strokeDasharray="4 16" strokeLinecap="round" />
      <g transform={`translate(${k * 16} ${k * 110}) rotate(${k * 80} 142 48)`}>
        <path d="M168 52 L186 56 M186 56 L194 49 M186 56 L194 63" stroke="#E5484D" strokeWidth={4} strokeLinecap="round" fill="none" />
        <ellipse cx={142} cy={48} rx={31} ry={21} fill={color} stroke={th.ink} strokeWidth={5} />
        <circle cx={153} cy={40} r={7} fill={angry ? "#FFD23F" : "#fff"} stroke={th.ink} strokeWidth={3} />
        <circle cx={154} cy={40} r={3.2} fill={th.ink} />
        {angry && <path d="M141 28 L163 35" stroke={th.ink} strokeWidth={5} strokeLinecap="round" />}
      </g>
      {k > 0 && <rect x={110} y={36} width={14} height={34} rx={5} fill="#E5484D" stroke={th.ink} strokeWidth={4} />}
    </svg>
  );
};

// A flickering flame. (x, y) is its centre.
const Fire: React.FC<{ x: number; y: number; size?: number; at?: number; out?: number }> = ({ x, y, size = 200, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene();
  if (sc <= 0.001) return null;
  const fl = 1 + 0.08 * Math.sin(t * 22 + x);
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} style={{ position: "absolute", left: x - size / 2, top: y - size * 0.6, overflow: "visible", transform: `scale(${sc}) scaleY(${fl})`, transformOrigin: "50% 100%" }}>
      <path d="M50 2 C66 30 96 46 88 82 C84 106 66 118 50 118 C34 118 14 106 12 82 C6 54 30 46 34 20 C42 34 46 40 50 2 Z" fill="#F57C1F" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M50 44 C60 62 74 72 70 92 C68 106 58 112 50 112 C42 112 32 106 30 92 C28 76 42 66 50 44 Z" fill="#FFD23F" />
    </svg>
  );
};

// A tree: trunk plus a round canopy. (x, y) is the bottom of the trunk.
const Tree: React.FC<{ x: number; y: number; h?: number; r?: number; at?: number }> = ({ x, y, h = 360, r = 130, at = 0.05 }) => (
  <>
    <Box x={x} y={y - h / 2} w={50} h={h} r={10} color={WOOD} depth={3} at={at} />
    <Box x={x} y={y - h} w={r * 2} h={r * 2} r={r} color={LEAF} depth={6} at={at} />
  </>
);

// The rewind sign: two triangles pointing left.
const Rewind: React.FC<{ x: number; y: number; size?: number; at?: number; out?: number }> = ({ x, y, size = 300, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out);
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 200 120" width={size} height={size * 0.6} style={{ position: "absolute", left: x - size / 2, top: y - size * 0.3, overflow: "visible", transform: `scale(${sc})` }}>
      <polygon points="96,8 96,112 8,60" fill="#5B8DEF" stroke={th.ink} strokeWidth={7} strokeLinejoin="round" />
      <polygon points="192,8 192,112 104,60" fill="#5B8DEF" stroke={th.ink} strokeWidth={7} strokeLinejoin="round" />
    </svg>
  );
};

// Spinning stars around a dazed head.
const Dizzy: React.FC<{ x: number; y: number; r?: number; at: number }> = ({ x, y, r = 90, at }) => {
  const { t } = useScene();
  if (t < at) return null;
  return (
    <>
      {[0, 1, 2].map((k) => {
        const a = t * 5 + (k * Math.PI * 2) / 3;
        return <Box key={k} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r * 0.35} w={34} h={34} r={8} color="yellow" depth={3} rot={45 + t * 200} at={at} />;
      })}
    </>
  );
};

// Karna: rust red clothes, a gold crown and the sun disc of Surya behind his head, with his bow.
const Karna: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number; bow?: boolean }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out, bow = true }) => (
  <>
    <Box x={x} y={y - 115 * s} w={230 * s} h={230 * s} r={115 * s} color={SUN} depth={0} at={at} out={out} />
    {bow && <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} out={out} />}
    <Person x={x} y={y} size={s} color={KARNA} mood={mood} at={at} out={out} />
    <Box x={x} y={y + 60 * s} w={200 * s} h={26 * s} r={6 * s} color={GOLD} depth={0} rot={-28} at={at} out={out} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} out={out} />
  </>
);

// Arjun: blue clothes, a gold crown and his bow.
const Arjun: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; bow?: boolean; crown?: boolean }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, bow = true, crown = true }) => (
  <>
    {bow && <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} />}
    <Person x={x} y={y} size={s} color="blue" mood={mood} at={at} />
    {crown && <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} />}
  </>
);

// Arjun standing in his chariot, with the monkey-flag pole behind him.
const Chariot: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; crown?: boolean }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, crown = true }) => (
  <>
    <Box x={x - 150 * s} y={y - 40 * s} w={14 * s} h={300 * s} r={7 * s} color="ink" depth={0} at={at} />
    <Box x={x - 105 * s} y={y - 160 * s} w={80 * s} h={56 * s} r={8 * s} color="orange" depth={4} at={at} />
    <Arjun x={x} y={y} s={s} mood={mood} at={at} crown={crown} />
    <Box x={x + 10 * s} y={y + 120 * s} w={300 * s} h={150 * s} r={22 * s} color="#C98B4E" depth={8} at={at}>
      <Box x={150 * s} y={40 * s} w={260 * s} h={20 * s} r={10 * s} color={GOLD} depth={0} at={at} />
    </Box>
    <Box x={x - 30 * s} y={y + 210 * s} w={150 * s} h={150 * s} r={75 * s} color={WOOD} depth={6} at={at}>
      <Box x={75 * s} y={75 * s} w={18 * s} h={130 * s} r={9 * s} color="#5C3A1C" depth={0} at={at} />
      <Box x={75 * s} y={75 * s} w={130 * s} h={18 * s} r={9 * s} color="#5C3A1C" depth={0} at={at} />
      <Box x={75 * s} y={75 * s} w={44 * s} h={44 * s} r={22 * s} color={GOLD} depth={0} at={at} />
    </Box>
  </>
);

// Krishna: yellow pitambar, a dark blue sash, a gold crown with a peacock feather.
const Krishna: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "happy", at = 0.05 }) => (
  <>
    <Box x={x + 40 * s} y={y - 240 * s} w={34 * s} h={100 * s} r={17 * s} color="teal" depth={3} rot={20} at={at}>
      <Box x={17 * s} y={26 * s} w={18 * s} h={18 * s} r={9 * s} color={SHYAM} depth={0} at={at} />
    </Box>
    <Person x={x} y={y} size={s} color={PITAMBAR} mood={mood} at={at} />
    <Box x={x} y={y + 70 * s} w={40 * s} h={230 * s} r={14 * s} color={SHYAM} depth={3} rot={-28} at={at} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} />
  </>
);

// Indra: purple, a tall gold crown, riding a cloud.
const Indra: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color={INDRA} mood="neutral" at={at} />
    <Box x={x} y={y - 210 * s} w={110 * s} h={70 * s} r={10 * s} color={GOLD} depth={4} at={at} />
    <Icon name="cloud" x={x} y={y + 150 * s} size={360 * s} color="white" at={at} />
  </>
);

// Arjun's crown, knocked off at `at`: it spins away up and to the right.
const FlyCrown: React.FC<{ x: number; y: number; at: number; dur?: number }> = ({ x, y, at, dur = 1.4 }) => {
  const { t } = useScene(), k = tween(t, at, dur, 0, 1);
  return <Box x={x + 300 * k} y={y - 380 * k} w={96} h={40} r={8} color={GOLD} depth={4} rot={k * 400} />;
};

const Ground: React.FC<{ y?: number }> = ({ y = 1180 }) => <Box x={540} y={y} w={1000} h={50} r={25} color={DUSTY} depth={6} />;

// The opening (and closing) picture: Karna on the left, the snake-mouthed arrow in the middle, Arjun's chariot right.
const Opening: React.FC<{ inside?: number }> = ({ inside }) => (
  <>
    <Ground />
    <Karna x={220} y={900} s={0.95} />
    <Chariot x={800} y={860} s={0.85} />
    <Float amp={10}>
      <SnakeArrow x={520} y={700} len={330} inside={inside} />
    </Float>
  </>
);

export default defineEpisode({
  id: "e17",
  timing,
  accent: "orange",
  flags: { progress: true, chapters: true },
  chapters: [{ line: 0, title: "The mystery" }, { line: 3, title: "Khandav fire" }, { line: 8, title: "The hidden snake" }, { line: 12, title: "Karna's answer" }],
  scenes: [
    // 0: One arrow carried two enemies of Arjun, but Karna knew only one. Who?
    ({ at }) => (
      <>
        <Opening inside={at("two")} />
        <Text x={540} y={210} size={90} bg="card" at={at("two")} out={at("karna")}>2 ENEMIES</Text>
        <Text x={540} y={210} size={90} bg={KARNA} color="white" at={at("karna") + 0.22} out={at("who")}>KARNA KNEW 1</Text>
        <Text x={540} y={210} size={120} bg="yellow" at={at("who") + 0.22}>WHO?</Text>
        <Float amp={10}>
          <Icon name="question" x={520} y={480} size={140} color="purple" at={at("who")} />
        </Float>
        <Sfx name="tick" at={at("who")} volume={0.4} />
      </>
    ),
    // 1: Kurukshetra. Karna's snake-mouthed arrow is flying straight at your head. You're Arjun.
    ({ at, t }) => (
      <>
        <Ground />
        <Chariot x={780} y={860} s={1.1} mood="shock" />
        <SnakeArrow x={tween(t, 0.05, at("head"), 220, 420)} y={730} len={340} />
        <Text x={540} y={210} size={96} bg="card" out={at("you're")}>KURUKSHETRA</Text>
        <Text x={540} y={210} size={96} bg="blue" color="white" at={at("you're") + 0.22}>YOU'RE ARJUN</Text>
        <Text x={540} y={1290} size={72} bg="green" color="white" at={at("snake-mouthed")}>SNAKE-MOUTHED</Text>
        <Icon name="warning" x={820} y={420} size={140} color="yellow" at={at("head")} />
        <Sfx name="whoosh" at={at("flying")} volume={0.4} />
      </>
    ),
    // 2: Krishna stamps the chariot one cubit into the earth. Clang! Your crown flies off.
    ({ at, t }) => (
      <Shake at={at("clang")} amp={18}>
        <Shake at={at("stamps")} amp={10}>
          <Krishna x={230} y={900} s={0.9} />
        </Shake>
        <Move at={at("stamps")} dur={0.6} dy={80}>
          <Chariot x={640} y={860} s={1.0} mood={t > at("clang") ? "shock" : "neutral"} crown={false} />
          <FlyCrown x={640} y={664} at={at("clang")} />
        </Move>
        <Box x={540} y={1260} w={1000} h={200} r={26} color={DUSTY} depth={6} />
        <Arrow from={[930, 880]} to={[930, 1110]} at={at("cubit")} color="red" />
        <SnakeArrow x={tween(t, at("clang") - 0.4, 0.8, 80, 1200)} y={650} len={320} at={at("clang") - 0.4} out={at("clang") + 0.3} />
        <Burst x={660} y={660} at={at("clang")} color="yellow" r={200} />
        <Text x={540} y={210} size={96} bg={PITAMBAR} out={at("cubit")}>KRISHNA</Text>
        <Text x={540} y={210} size={96} bg="card" at={at("cubit") + 0.22} out={at("clang")}>1 CUBIT DOWN</Text>
        <Text x={540} y={210} size={120} bg="red" color="white" at={at("clang") + 0.22} out={at("crown")}>CLANG!</Text>
        <Text x={540} y={210} size={96} bg="yellow" at={at("crown") + 0.22}>CROWN GONE</Text>
        <Sfx name="clunk" at={at("stamps")} volume={0.4} />
        <Sfx name="clunk" at={at("clang")} volume={0.6} />
      </Shake>
    ),
    // 3: Now rewind, years back. Khandav forest is burning, and Arjun's arrows block escape.
    ({ at }) => (
      <>
        <Rewind x={540} y={640} size={420} out={at("khandav")} />
        <Text x={540} y={210} size={110} bg="card" out={at("years")}>REWIND</Text>
        <Text x={540} y={210} size={96} bg="card" at={at("years") + 0.22} out={at("khandav")}>YEARS BACK</Text>
        <Text x={540} y={210} size={90} bg={LEAF} color="white" at={at("khandav") + 0.22}>KHANDAV FOREST</Text>
        <Ground />
        <Tree x={150} y={1160} h={400} r={120} at={at("khandav")} />
        <Tree x={380} y={1160} h={320} r={115} at={at("khandav") + 0.1} />
        <Tree x={610} y={1160} h={400} r={120} at={at("khandav") + 0.2} />
        {([[150, 760], [380, 850], [610, 760], [265, 1060], [500, 1060]] as const).map(([px, py], k) => (
          <Fire key={k} x={px} y={py} size={170} at={at("burning") + k * 0.08} />
        ))}
        <Arjun x={880} y={960} s={0.85} at={at("arjun's")} />
        {[110, 260, 410, 560, 710].map((px, k) => <Teer key={px} x={px} y={470} len={170} rot={90} at={at("arrows") + k * 0.07} />)}
        <Text x={540} y={1290} size={76} bg="red" color="white" at={at("block")}>NO ESCAPE</Text>
        <Sfx name="whoosh" at={at("rewind")} volume={0.4} />
      </>
    ),
    // 4: Trapped inside is a young serpent, Ashwasen, son of Takshak.
    ({ at }) => (
      <>
        <Ground />
        {([[150, 1040], [930, 1040], [170, 620], [910, 620]] as const).map(([px, py], k) => <Fire key={k} x={px} y={py} size={170} />)}
        <Float amp={10}>
          <Snake x={540} y={860} size={440} />
        </Float>
        <Burst x={540} y={860} at={at("ashwasen")} color="yellow" r={280} />
        <Text x={540} y={210} size={96} bg="red" color="white" out={at("serpent")}>TRAPPED</Text>
        <Text x={540} y={210} size={84} bg="card" at={at("serpent") + 0.22} out={at("ashwasen")}>YOUNG SERPENT</Text>
        <Text x={540} y={210} size={110} bg={SNAKE} color="white" at={at("ashwasen") + 0.22}>ASHWASEN</Text>
        <Text x={540} y={1290} size={72} bg="yellow" at={at("son")}>SON OF TAKSHAK</Text>
        <Sfx name="ding" at={at("ashwasen")} volume={0.4} />
      </>
    ),
    // 5: His mother swallows him to save him, and rises into the sky.
    ({ at, t }) => {
      const k = tween(t, at("swallows"), 0.5, 0, 1);
      return (
        <>
          <Ground />
          <Move at={at("rises")} dur={0.8} dy={-330}>
            <Snake x={480} y={880} size={520} color={MOTHER} />
          </Move>
          <Snake x={860 - 276 * k} y={1120 - 375 * k} size={200 - 160 * k} out={at("swallows") + 0.45} />
          <Icon name="cloud" x={200} y={370} size={200} color="white" at={at("sky")} />
          <Icon name="cloud" x={890} y={420} size={180} color="white" at={at("sky") + 0.1} />
          <Text x={540} y={210} size={96} bg="card" out={at("save")}>HIS MOTHER</Text>
          <Text x={540} y={210} size={96} bg="green" color="white" at={at("save") + 0.22} out={at("rises")}>TO SAVE HIM</Text>
          <Text x={540} y={1290} size={76} bg="yellow" at={at("rises") + 0.22}>INTO THE SKY</Text>
          <Sfx name="pop" at={at("swallows") + 0.4} volume={0.4} />
          <Sfx name="whoosh" at={at("rises")} volume={0.4} />
        </>
      );
    },
    // 6: Swish. Arjun's arrow cuts off her head.
    ({ at, t }) => {
      const k = tween(t, at("arrow"), Math.max(0.2, at("cuts") - at("arrow")), 0, 1);
      return (
        <>
          <Ground />
          <Icon name="cloud" x={700} y={760} size={300} color="white" />
          <Snake x={700} y={520} size={440} color={MOTHER} headOff={at("cuts")} />
          <Arjun x={230} y={1000} s={0.85} />
          <Teer x={320 + 400 * k} y={860 - 410 * k} len={190} rot={-44} at={at("arrow")} out={at("head") + 0.3} />
          <Burst x={760} y={440} at={at("cuts")} color="red" r={180} />
          <Text x={540} y={210} size={120} bg="yellow" out={at("cuts")}>SWISH!</Text>
          <Text x={540} y={210} size={96} bg="red" color="white" at={at("cuts") + 0.22}>CUT OFF</Text>
          <Sfx name="whoosh" at={at("swish")} volume={0.5} />
        </>
      );
    },
    // 7: Then Indra sends a fierce wind, Arjun is dazed, and Ashwasen slips away.
    ({ at }) => (
      <>
        <Ground />
        <Indra x={240} y={540} s={0.75} />
        <Icon name="bolt" x={390} y={400} size={110} color="yellow" at={at("indra")} />
        {[0, 1, 2].map((k) => (
          <Arrow key={k} from={[420, 520 + k * 110]} to={[730, 700 + k * 110]} at={at("wind") + k * 0.1} bend={-50} color="teal" dashed />
        ))}
        <Shake at={at("wind")} amp={14} dur={0.8}>
          <Arjun x={850} y={1000} s={0.85} mood={"shock"} />
          <Dizzy x={850} y={800} at={at("dazed")} />
        </Shake>
        <Move at={at("slips")} dur={0.7} dx={-260}>
          <Snake x={430} y={1120} size={200} at={at("ashwasen")} out={at("away") + 0.35} flip />
        </Move>
        <Text x={540} y={210} size={96} bg={INDRA} color="white" out={at("dazed")}>INDRA</Text>
        <Text x={540} y={210} size={96} bg="yellow" at={at("dazed") + 0.22}>ARJUN DAZED</Text>
        <Text x={300} y={1290} size={72} bg="green" color="white" at={at("away")}>ESCAPED!</Text>
        <Sfx name="whoosh" at={at("wind")} volume={0.45} />
      </>
    ),
    // 8: He doesn't forget. At Kurukshetra, he secretly enters Karna's arrow.
    ({ at, t }) => {
      const k = tween(t, at("enters"), 0.6, 0, 1);
      return (
        <>
          <Ground />
          <Karna x={200} y={1000} s={0.8} at={at("kurukshetra")} />
          <SnakeArrow x={560} y={1000} len={440} at={at("kurukshetra")} inside={at("enters") + 0.5} />
          <Float amp={8}>
            <Snake x={540 + 20 * k} y={560 + 440 * k} size={380 - 330 * k} angry out={at("enters") + 0.55} />
          </Float>
          <Text x={540} y={210} size={84} bg="card" out={at("kurukshetra")}>HE DOESN'T FORGET</Text>
          <Text x={540} y={210} size={96} bg="card" at={at("kurukshetra") + 0.22}>KURUKSHETRA</Text>
          <Text x={560} y={1290} size={72} bg="purple" color="white" at={at("secretly")}>SECRETLY INSIDE</Text>
          <Sfx name="pop" at={at("enters") + 0.5} volume={0.4} />
        </>
      );
    },
    // 9: But here's the part most people miss. Karna had no idea.
    ({ at }) => (
      <Shake at={at("miss")} amp={14}>
        <Float amp={8}>
          <Karna x={440} y={860} s={1.3} />
        </Float>
        <SnakeArrow x={540} y={1250} len={560} inside={0.05} />
        <Text x={540} y={210} size={110} bg="card" out={at("most")}>BUT...</Text>
        <Text x={540} y={210} size={88} bg="yellow" at={at("most") + 0.22} out={at("karna")}>MOST PEOPLE MISS</Text>
        <Text x={540} y={210} size={100} bg={KARNA} color="white" at={at("no")}>NO IDEA</Text>
        <Float amp={12}>
          <Icon name="question" x={860} y={520} size={150} color="purple" at={at("idea")} />
        </Float>
        <Sfx name="error" at={at("miss")} volume={0.35} />
      </Shake>
    ),
    // 10: The snake returns and says, "You shot without seeing me. Shoot again."
    ({ at, t }) => (
      <>
        <Ground />
        <Karna x={230} y={950} s={0.9} mood={t > at("shoot") ? "shock" : "neutral"} />
        <Snake x={tween(t, at("returns"), 0.5, 1250, 780)} y={980} size={380} flip angry />
        <Text x={540} y={210} size={80} bg="card" at={0.05}>THE SNAKE RETURNS</Text>
        <Bubble x={640} y={600} w={620} h={170} size={56} at={at("without")} out={at("shoot")}>WITHOUT SEEING ME</Bubble>
        <Bubble x={640} y={600} w={520} h={170} size={76} at={at("shoot")}>SHOOT AGAIN!</Bubble>
        <Sfx name="pop" at={at("shoot")} volume={0.4} />
      </>
    ),
    // 11: Karna asks who he is, and hears the whole revenge story.
    ({ at }) => (
      <>
        <Ground />
        <Karna x={250} y={1000} s={0.85} />
        <Snake x={800} y={1030} size={340} flip angry />
        <Bubble x={380} y={640} w={480} h={140} size={64} tail="left" at={at("asks")} out={at("hears")}>WHO ARE YOU?</Bubble>
        <Box x={540} y={510} w={860} h={340} r={30} color="card" depth={10} at={at("hears")}>
          <Fire x={160} y={170} size={160} at={at("hears") + 0.1} />
          <Snake x={430} y={170} size={230} color={MOTHER} headOff={-1} at={at("whole")} />
          <Teer x={690} y={170} len={220} rot={180} at={at("revenge")} />
        </Box>
        <Text x={540} y={210} size={90} bg="red" color="white" at={at("revenge")}>REVENGE STORY</Text>
        <Sfx name="pop" at={at("hears")} volume={0.35} />
      </>
    ),
    // 12: His answer? Nope. He won't win on someone else's strength, or shoot that arrow twice.
    ({ at }) => (
      <Shake at={at("nope")} amp={18}>
        <Karna x={380} y={880} s={1.2} />
        <Snake x={850} y={860} size={280} flip angry at={at("someone")} />
        <Mark kind="cross" x={850} y={860} size={150} at={at("strength")} />
        <SnakeArrow x={420} y={1240} len={480} at={at("arrow")} />
        <Text x={820} y={1240} size={90} bg="red" color="white" at={at("twice")}>x2</Text>
        <Mark kind="cross" x={950} y={1170} size={110} at={at("twice") + 0.1} />
        <Text x={540} y={210} size={96} bg="card" out={at("nope")}>HIS ANSWER?</Text>
        <Text x={540} y={210} size={130} bg="red" color="white" at={at("nope") + 0.22}>NOPE.</Text>
        <Sfx name="error" at={at("nope")} volume={0.5} />
      </Shake>
    ),
    // 13: So Ashwasen attacks alone. Six arrows from Arjun, and he falls.
    ({ at }) => (
      <>
        <Ground />
        <Chariot x={250} y={880} s={0.9} />
        <Move at={at("falls")} dur={0.45} dy={260}>
          <Move at={at("attacks")} dur={0.5} dx={-90}>
            <Snake x={790} y={800} size={360} flip angry out={at("falls") + 0.6} />
            {([[-120, -70], [-60, 40], [10, -110], [40, 70], [100, -20], [-10, 0]] as const).map(([ox, oy], k) => (
              <Teer key={k} x={700 + ox} y={800 + oy} len={160} at={at("six") + k * 0.15} out={at("falls") + 0.6} />
            ))}
          </Move>
        </Move>
        <Text x={540} y={210} size={110} bg="red" color="white" at={at("alone")} out={at("six")}>ALONE</Text>
        <Counter x={540} y={210} from={0} to={6} dur={0.9} size={96} bg="yellow" at={at("six") + 0.22} format={(n) => `${Math.round(n)} ARROWS`} />
        <Sfx name="tick" at={at("six")} volume={0.4} />
        <Sfx name="clunk" at={at("falls")} volume={0.5} />
      </>
    ),
    // 14: Karna refused his help, and that's how you learn that...
    //     (loops into line 0: "One arrow carried two enemies of Arjun...")
    ({ at }) => (
      <>
        <Opening />
        <Text x={540} y={210} size={90} bg={KARNA} color="white" at={at("refused")} out={at("that's")}>REFUSED HELP</Text>
        <Mark kind="cross" x={520} y={500} size={130} at={at("help")} out={at("that's")} />
      </>
    ),
  ],
});
