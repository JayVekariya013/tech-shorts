// e07 "Did Lakshman really never sleep for 14 years of exile because Urmila slept for him?"
// Hero prop: Lakshman (orange, crowned, with a bow) standing guard in the night jungle under a moon.
// Friends: Urmila (red) asleep in her bed in Ayodhya, the "neend" (a sleep cloud with Zzz) that moves
// from him to her, Nidra Devi (indigo, with a halo), Ram and Sita, a kutia, the Ayodhya palace, a throne
// and two granth books.
import React from "react";
import { Arrow, Bar, Box, Bubble, Burst, Counter, defineEpisode, FadeIn, Float, FONT, Icon, Mark, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme } from "../lib/define";
import { boxStyle } from "../lib/theme";
import timing from "../timing/e07.json";

const WOOD = "#8B5A2B";
const NIGHT = "#26305C";
const LEAF = "#2E8B5E";
const INDIGO = "#5B4BC4";
const SLEEP = "#DCE3FF";
type Mood = "happy" | "sad" | "shock" | "neutral";

// A dark night panel behind the jungle scenes (does not pop, so scene changes stay calm).
const NightSky: React.FC<{ x?: number; y?: number; w?: number; h?: number }> = ({ x = 540, y = 720, w = 1000, h = 1280 }) => {
  const th = useTheme();
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: 40, ...boxStyle(th, NIGHT, 10) }} />;
};

// A full moon with two craters.
const Moon: React.FC<{ x: number; y: number; size?: number; at?: number }> = ({ x, y, size = 150, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 100 100" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${sc})` }}>
      <circle cx={50} cy={50} r={44} fill="#FFE9A8" stroke={th.ink} strokeWidth={6} />
      <circle cx={36} cy={40} r={9} fill="#F2D27A" /><circle cx={62} cy={64} r={7} fill="#F2D27A" />
    </svg>
  );
};

// A twinkling star.
const Star: React.FC<{ x: number; y: number; size?: number; ph?: number; at?: number }> = ({ x, y, size = 36, ph = 0, at = 0.05 }) => {
  const { t } = useScene(), sc = usePop(at) * (0.8 + 0.2 * Math.sin(t * 4 + ph));
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 100 100" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${sc})` }}>
      <path d="M50 4 L60 40 L96 50 L60 60 L50 96 L40 60 L4 50 L40 40 Z" fill="#FFE27A" />
    </svg>
  );
};

const STARS: [number, number][] = [[120, 160], [260, 330], [640, 140], [720, 380], [980, 470], [480, 520]];
const Stars: React.FC<{ at?: number }> = ({ at = 0.05 }) => <>{STARS.map(([x, y], k) => <Star key={k} x={x} y={y} ph={k * 1.3} at={at + k * 0.04} />)}</>;

// A jungle tree. (x, y) is the centre of the leaves.
const Tree: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x} y={y + 150 * s} w={56 * s} h={220 * s} r={14 * s} color={WOOD} depth={6} at={at} />
    <Box x={x} y={y} w={200 * s} h={230 * s} r={96 * s} color={LEAF} depth={8} at={at} />
  </>
);

// Rising "Z Z Z" letters.
const Zzz: React.FC<{ x: number; y: number; s?: number; color?: string; at?: number; out?: number }> = ({ x, y, s = 1, color = "#FFFFFF", at = 0.05, out }) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at, out);
  if (sc <= 0.001) return null;
  return (
    <>
      {[0, 1, 2].map((k) => {
        const p = (t * 0.6 + k / 3) % 1, size = (44 + k * 10) * s;
        return (
          <div key={k} style={{ position: "absolute", left: x + p * 70 * s - size / 2, top: y - p * 150 * s - size / 2, fontFamily: FONT, fontWeight: 700, fontSize: size,
            color, opacity: Math.sin(p * Math.PI) * sc, WebkitTextStroke: `${3 * s}px ${th.ink}`, lineHeight: 1 }}>Z</div>
        );
      })}
    </>
  );
};

// The "neend": a soft sleep cloud with Zzz on it.
const Neend: React.FC<{ x: number; y: number; size?: number; at?: number; out?: number }> = ({ x, y, size = 220, at = 0.05, out }) => (
  <>
    <Icon name="cloud" x={x} y={y} size={size} color={SLEEP} at={at} out={out} />
    <Text x={x + size * 0.03} y={y + size * 0.06} size={Math.max(56, size * 0.26)} color={INDIGO} at={at} out={out}>Zzz</Text>
  </>
);

// A small crown on a Person's head.
const Crown: React.FC<{ x: number; y: number; s: number; at?: number; out?: number }> = ({ x, y, s, at = 0.05, out }) => (
  <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color="yellow" depth={4} at={at} out={out} />
);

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

// The hero: Lakshman, orange, crowned, bow in hand.
const Lakshman: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out }) => (
  <>
    <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} out={out} />
    <Person x={x} y={y} size={s} color="orange" mood={mood} at={at} out={out} />
    <Crown x={x} y={y} s={s} at={at} out={out} />
  </>
);

const Ram: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="blue" mood={mood} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

const Sita: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="pink" mood="happy" at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

// Urmila standing: red, crowned.
const Urmila: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "happy", at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="red" mood={mood} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

// Nidra Devi: indigo, crowned, with a glowing halo behind her head.
const Devi: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at), r = 130 * s;
  return (
    <>
      {sc > 0.001 && (
        <svg width={r * 2} height={r * 2} style={{ position: "absolute", left: x - r, top: y - 115 * s - r, transform: `scale(${sc}) rotate(${t * 40}deg)` }}>
          <circle cx={r} cy={r} r={r - 12} fill="#FFE27A" stroke={th.ink} strokeWidth={6} strokeDasharray="22 12" />
        </svg>
      )}
      <Person x={x} y={y} size={s} color={INDIGO} mood="happy" at={at} />
      <Crown x={x} y={y} s={s} at={at} />
    </>
  );
};

// Urmila asleep in her bed. (x, y) is the middle of the mattress. awake = eyes open.
const Bed: React.FC<{ x: number; y: number; s?: number; awake?: boolean; zzz?: boolean; at?: number }> = ({ x, y, s = 1, awake, zzz = true, at = 0.05 }) => {
  const th = useTheme();
  return (
    <>
      <Box x={x - 170 * s} y={y + 75 * s} w={30 * s} h={60 * s} r={6 * s} color={WOOD} depth={4} at={at} />
      <Box x={x + 170 * s} y={y + 75 * s} w={30 * s} h={60 * s} r={6 * s} color={WOOD} depth={4} at={at} />
      <Box x={x} y={y + 40 * s} w={420 * s} h={50 * s} r={12 * s} color={WOOD} depth={6} at={at} />
      <Box x={x - 205 * s} y={y - 30 * s} w={40 * s} h={190 * s} r={14 * s} color={WOOD} depth={6} at={at} />
      <Box x={x} y={y} w={400 * s} h={60 * s} r={20 * s} color="white" depth={4} at={at} />
      <Box x={x - 125 * s} y={y - 45 * s} w={130 * s} h={50 * s} r={25 * s} color="white" depth={4} at={at} />
      <Box x={x - 125 * s} y={y - 150 * s} w={90 * s} h={36 * s} r={8 * s} color="yellow" depth={3} at={at} />
      <Box x={x - 125 * s} y={y - 95 * s} w={110 * s} h={100 * s} r={36 * s} color="yellow" depth={5} at={at}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {awake
            ? <><circle cx={34} cy={44} r={8} fill={th.ink} /><circle cx={66} cy={44} r={8} fill={th.ink} /><path d="M32 64 Q50 80 68 64" fill="none" stroke={th.ink} strokeWidth={7} strokeLinecap="round" /></>
            : <><path d="M24 44 Q34 54 44 44 M56 44 Q66 54 76 44" fill="none" stroke={th.ink} strokeWidth={7} strokeLinecap="round" /><path d="M40 68 L60 68" stroke={th.ink} strokeWidth={7} strokeLinecap="round" /></>}
        </svg>
      </Box>
      <Box x={x + 60 * s} y={y - 35 * s} w={300 * s} h={70 * s} r={30 * s} color="red" depth={5} at={at} />
      {zzz && !awake && <Zzz x={x - 60 * s} y={y - 170 * s} s={s} color={SLEEP} at={at + 0.2} />}
    </>
  );
};

// A grass hut. (x, y) is the centre of its walls.
const Kutia: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  return (
    <>
      <Box x={x} y={y} w={300 * s} h={200 * s} r={14 * s} color="#C98B4E" depth={8} at={at}>
        <Box x={150 * s} y={130 * s} w={80 * s} h={130 * s} r={10 * s} color="#3A2A1A" depth={0} at={at} />
      </Box>
      {sc > 0.001 && (
        <svg width={400 * s} height={190 * s} style={{ position: "absolute", left: x - 200 * s, top: y - 270 * s, overflow: "visible", transform: `scale(${sc})`, transformOrigin: "50% 100%" }}>
          <polygon points={`${6 * s},${180 * s} ${200 * s},${6 * s} ${394 * s},${180 * s}`} fill="#E0B04A" stroke={th.ink} strokeWidth={8} strokeLinejoin="round" />
        </svg>
      )}
    </>
  );
};

// The Ayodhya palace: a wide hall with three domes and flags. (x, y) is the centre of the hall.
const Palace: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => (
  <>
    {[-240, 240].map((dx, k) => <Box key={k} x={x + dx} y={y - 190} w={130} h={130} r={65} color="orange" depth={6} at={at + 0.1} />)}
    <Box x={x} y={y - 230} w={220} h={220} r={110} color="orange" depth={8} at={at + 0.05} />
    <Box x={x} y={y - 380} w={14} h={90} r={4} color="ink" depth={0} at={at + 0.15} />
    <Box x={x + 40} y={y - 405} w={70} h={44} r={6} color="red" depth={4} at={at + 0.15} />
    <Box x={x} y={y} w={680} h={300} r={20} color="#F2D7A0" depth={12} at={at}>
      {[90, 230, 450, 590].map((px, k) => <Box key={k} x={px} y={170} w={40} h={200} r={8} color="white" depth={0} at={at} />)}
      <Box x={340} y={200} w={120} h={180} r={60} color="#7A4E26" depth={0} at={at} />
    </Box>
  </>
);

// A granth (book) standing up, with a spine.
const Book: React.FC<{ x: number; y: number; color: string; label: React.ReactNode; size?: number; at?: number }> = ({ x, y, color, label, size = 60, at = 0.05 }) => (
  <Box x={x} y={y} w={360} h={480} r={24} color={color} label={label} labelSize={size} labelColor="white" at={at}>
    <Box x={30} y={240} w={30} h={480} r={0} color="black" depth={0} at={at} />
  </Box>
);

// A wall clock whose hands race.
const Clock: React.FC<{ x: number; y: number; size?: number; at?: number }> = ({ x, y, size = 220, at = 0.05 }) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at), a = Math.max(0, t - at) * 720;
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 100 100" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${sc})` }}>
      <circle cx={50} cy={50} r={44} fill="#fff" stroke={th.ink} strokeWidth={6} />
      <line x1={50} y1={50} x2={50} y2={18} stroke={th.ink} strokeWidth={6} strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
      <line x1={50} y1={50} x2={50} y2={30} stroke="#FF5A5F" strokeWidth={7} strokeLinecap="round" transform={`rotate(${a / 12} 50 50)`} />
      <circle cx={50} cy={50} r={5} fill={th.ink} />
    </svg>
  );
};

// Sound waves ")))" travelling to the right of (x, y).
const Waves: React.FC<{ x: number; y: number; at?: number; flip?: boolean }> = ({ x, y, at = 0.05, flip }) => {
  const { t } = useScene(), th = useTheme();
  if (t < at) return null;
  return (
    <svg width={200} height={200} style={{ position: "absolute", left: x - 100, top: y - 100, overflow: "visible", transform: flip ? "scaleX(-1)" : undefined }}>
      {[0, 1, 2].map((k) => {
        const o = Math.min(1, Math.max(0, (t - at - k * 0.12) / 0.2));
        return <path key={k} d={`M${70 + k * 34} ${60 - k * 22} Q${100 + k * 40} 100 ${70 + k * 34} ${140 + k * 22}`} fill="none" stroke={th.ink} strokeWidth={14} strokeLinecap="round" opacity={o} />;
      })}
    </svg>
  );
};

// The opening (and closing) picture: Lakshman on guard in the night jungle.
const Opening: React.FC = () => (
  <>
    <NightSky />
    <Stars />
    <Moon x={880} y={250} />
    <Box x={540} y={1300} w={1000} h={100} r={30} color={LEAF} depth={0} />
    <Float amp={8}><Lakshman x={300} y={1000} s={1.3} /></Float>
  </>
);

export default defineEpisode({
  id: "e07",
  timing,
  accent: "orange",
  scenes: [
    // 0: Vanvaas ke 14 saal Lakshman ek raat bhi nahi soya... kyunki uski biwi ne uski neend le li. Kaise?
    ({ at, t }) => {
      const n = at("neend");
      return (
        <>
          <Opening />
          <Text x={380} y={210} size={96} bg="yellow" at={at("14")}>14 SAAL</Text>
          <Text x={300} y={420} size={64} bg="card" at={at("nahi")}>NAHI SOYA</Text>
          <Mark kind="cross" x={560} y={420} size={90} at={at("soya")} />
          <Bed x={780} y={1130} s={0.85} at={at("biwi")} zzz={false} />
          <Neend x={tween(t, n, 0.6, 300, 760)} y={tween(t, n, 0.6, 620, 900)} size={200} at={n} />
          <Icon name="question" x={860} y={560} size={140} at={at("kaise")} />
          <Sfx name="whoosh" at={n} volume={0.35} />
        </>
      );
    },
    // 1: Pehle bata dun: ye lok-kathā hai, Valmiki mein nahi.
    ({ at }) => (
      <>
        <Text x={540} y={220} size={72} bg="card">PEHLE BATA DUN</Text>
        <Float amp={6}><Book x={290} y={720} color="orange" label={<>LOK<br />KATHA</>} size={72} /></Float>
        <Burst x={290} y={720} at={at("lok")} color="yellow" r={260} />
        <Mark kind="check" x={290} y={1100} size={120} at={at("lok")} />
        <Book x={790} y={720} color="purple" label={<>VALMIKI<br />RAMAYAN</>} size={56} at={at("valmiki")} />
        <Mark kind="cross" x={790} y={1100} size={120} at={at("nahi")} />
        <Text x={790} y={1250} size={60} bg="red" color="white" at={at("nahi")}>NAHI</Text>
        <Sfx name="error" at={at("nahi")} volume={0.35} />
      </>
    ),
    // 2: Socho, jungle ki andheri raat, aur tumhe pehra dena hai.
    ({ at }) => (
      <>
        <NightSky />
        <Stars at={at("andheri")} />
        <Moon x={880} y={250} at={at("raat")} />
        <Box x={540} y={1300} w={1000} h={100} r={30} color={LEAF} depth={0} />
        <Tree x={150} y={520} s={0.9} at={at("jungle")} />
        <Tree x={940} y={560} s={0.8} at={at("jungle") + 0.12} />
        <Text x={420} y={220} size={72} bg="card" at={at("andheri")}>ANDHERI RAAT</Text>
        <Kutia x={790} y={1150} s={0.9} at={at("pehra")} />
        <Float amp={8}><Lakshman x={360} y={1010} s={1.2} /></Float>
        <Text x={360} y={630} size={80} bg="orange" at={at("pehra")}>PEHRA</Text>
      </>
    ),
    // 3: Tabhi Lakshman ke saamne Nidra Devi aati hain.
    ({ at, t }) => {
      const d = at("nidra");
      return (
        <>
          <NightSky />
          <Stars />
          <Box x={540} y={1300} w={1000} h={100} r={30} color={LEAF} depth={0} />
          <Lakshman x={270} y={1010} s={1.15} mood={t > at("tabhi") + 0.2 ? "shock" : "neutral"} />
          <Float amp={14}>
            <Devi x={780} y={950 + tween(t, d, 0.6, -200, 0)} s={1.1} at={d} />
          </Float>
          <Zzz x={900} y={560} s={1.2} color={SLEEP} at={at("devi")} />
          <Text x={540} y={220} size={80} bg={INDIGO} color="white" at={at("devi")}>NIDRA DEVI</Text>
          <Sfx name="ding" at={d} volume={0.35} />
        </>
      );
    },
    // 4: Wo kehta hai, mujhe jagna hai, Ram aur Sita ki raksha karni hai.
    ({ at }) => (
      <>
        <NightSky />
        <Stars />
        <Box x={540} y={1300} w={1000} h={100} r={30} color={LEAF} depth={0} />
        <Lakshman x={270} y={1010} s={1.15} />
        <Bubble x={430} y={330} w={620} h={170} size={64} tail="left" at={at("kehta")}>MUJHE JAGNA HAI!</Bubble>
        <Ram x={690} y={1060} s={0.8} at={at("ram")} />
        <Sita x={900} y={1060} s={0.8} at={at("sita")} />
        <Text x={795} y={680} size={72} bg="green" color="white" at={at("raksha")}>RAKSHA</Text>
        <Arrow from={[420, 820]} to={[620, 760]} at={at("raksha")} bend={-40} color="yellow" width={12} />
      </>
    ),
    // 5: Devi bolti hain, "Theek hai. Par tumhari neend koi aur soyega."
    ({ at, t }) => {
      const n = at("neend");
      return (
        <>
          <NightSky />
          <Stars />
          <Box x={540} y={1300} w={1000} h={100} r={30} color={LEAF} depth={0} />
          <Float amp={10}><Devi x={770} y={980} s={1.1} /></Float>
          <Bubble x={720} y={300} w={460} h={160} size={64} tail="down" at={at("theek")}>THEEK HAI.</Bubble>
          <Lakshman x={250} y={1060} s={0.95} />
          <Neend x={tween(t, n, 0.6, 250, 320)} y={tween(t, n, 0.6, 840, 640)} size={200} at={n} />
          <Text x={300} y={450} size={64} bg="yellow" at={at("koi")}>KOI AUR?</Text>
          <Sfx name="pop" at={n} volume={0.35} />
        </>
      );
    },
    // 6: Ayodhya mein Urmila ye sunti hai.
    ({ at }) => (
      <>
        <Text x={540} y={200} size={80} bg="orange">AYODHYA</Text>
        <Palace x={540} y={760} />
        <Urmila x={540} y={1140} s={1.0} at={at("urmila")} />
        <Waves x={340} y={1000} at={at("sunti")} flip />
        <Text x={830} y={1040} size={60} bg="red" color="white" at={at("urmila")}>URMILA</Text>
      </>
    ),
    // 7: Wo kehti hai, "Uski neend mujhe de do."
    ({ at, t }) => {
      const m = at("mujhe");
      return (
        <>
          <NightSky x={830} y={960} w={360} h={680} />
          <Moon x={930} y={700} size={90} />
          <Lakshman x={810} y={1100} s={0.7} />
          <Urmila x={330} y={1060} s={1.15} />
          <Bubble x={430} y={360} w={600} h={230} size={64} tail="left" at={at("uski")}>NEEND<br />MUJHE DE DO</Bubble>
          <Neend x={tween(t, m, 0.6, 810, 420)} y={tween(t, m, 0.6, 870, 690)} size={190} at={at("neend")} />
          <Sfx name="whoosh" at={m} volume={0.35} />
        </>
      );
    },
    // 8: Aur Urmila so jaati hai. Poore 14 saal.
    ({ at }) => (
      <>
        <Counter x={540} y={300} size={120} bg="yellow" from={0} to={14} dur={0.6} at={at("14")} format={(n) => `${Math.round(n)} SAAL`} />
        <Float amp={6}><Bed x={560} y={900} s={1.5} /></Float>
        <Text x={540} y={1230} size={72} bg="card" at={at("so")}>SO GAYI</Text>
        <Sfx name="ding" at={at("14")} volume={0.3} />
      </>
    ),
    // 9: Par yahan sab log galat sochte hain.
    ({ at, t }) => (
      <Shake at={at("galat")} amp={14}>
        <Bed x={560} y={720} s={1.05} />
        {[["green", 200], ["purple", 540], ["teal", 880]].map(([c, x], k) => (
          <Person key={k} x={x as number} y={1130} size={0.75} color={c as string} mood={t > at("galat") ? "shock" : "neutral"} at={at("log") + k * 0.08} />
        ))}
        <Text x={540} y={230} size={110} bg="red" color="white" at={at("galat")}>GALAT</Text>
        <Sfx name="error" at={at("galat")} volume={0.4} />
      </Shake>
    ),
    // 10: Urmila ko bas udaas, intezaar karti biwi samajhte hain.
    ({ at, t }) => (
      <>
        <Urmila x={300} y={1060} s={1.2} mood={t > at("udaas") ? "sad" : "neutral"} />
        <Text x={300} y={640} size={64} bg="gray" at={at("udaas")}>UDAAS</Text>
        <Clock x={780} y={720} size={240} at={at("intezaar")} />
        <Text x={780} y={960} size={64} bg="card" at={at("intezaar")}>INTEZAAR</Text>
        <Text x={540} y={230} size={88} bg="yellow" at={at("biwi")}>BAS BIWI?</Text>
        <Icon name="question" x={820} y={1180} size={130} at={at("samajhte")} />
        <Sfx name="tick" at={at("intezaar")} volume={0.35} />
      </>
    ),
    // 11: Is kahani mein wo neend uthati hai, taaki Lakshman pehra de sake.
    ({ at, t }) => (
      <>
        <Text x={540} y={200} size={64} bg="card" at={at("kahani")}>IS KAHANI MEIN</Text>
        <Bed x={290} y={1020} s={0.85} zzz={false} />
        <Neend x={270} y={tween(t, at("uthati"), 0.6, 820, 680)} size={240} at={at("neend")} />
        <Text x={270} y={500} size={60} bg="yellow" at={at("uthati")}>UTHATI</Text>
        <NightSky x={790} y={880} w={460} h={880} />
        <Moon x={920} y={540} size={100} />
        <Lakshman x={770} y={1060} s={0.95} at={at("lakshman")} />
        <Text x={770} y={700} size={64} bg="orange" at={at("pehra")}>PEHRA</Text>
        <Arrow from={[420, 700]} to={[580, 860]} at={at("taaki")} bend={-50} color="ink" width={12} dashed />
        <Mark kind="check" x={920} y={1240} size={100} at={at("sake")} />
      </>
    ),
    // 12: Ram ka rajyabhishek hua, tabhi wo neend tooti.
    ({ at, t }) => {
      const b = at("tooti");
      return (
        <>
          <Text x={540} y={200} size={76} bg="yellow" at={at("rajyabhishek")}>RAJYABHISHEK</Text>
          <Box x={540} y={560} w={300} h={380} r={60} color="orange" depth={10} />
          <Box x={540} y={790} w={380} h={70} r={20} color="yellow" depth={8} />
          <Ram x={540} y={680} s={0.95} mood={t > at("rajyabhishek") ? "happy" : "neutral"} />
          <Burst x={540} y={560} at={at("rajyabhishek")} color="yellow" r={300} />
          <Bed x={560} y={1200} s={0.75} awake={t > b} />
          <Neend x={680} y={1010} size={170} at={at("tabhi")} out={b} />
          <Burst x={680} y={1010} at={b} color="teal" r={150} />
          <Text x={250} y={1010} size={64} bg="red" color="white" at={b}>TOOTI!</Text>
          <Sfx name="pop" at={b} volume={0.45} />
        </>
      );
    },
    // 13: Valmiki Ramayan mein Urmila ka zikr bahut kam hai.
    ({ at }) => (
      <>
        <Float amp={6}><Book x={290} y={700} color="purple" label={<>VALMIKI<br />RAMAYAN</>} size={56} /></Float>
        <Urmila x={790} y={640} s={0.8} at={at("urmila")} />
        <Bar x={790} y={950} w={420} h={90} value={0.18} dur={0.5} color="red" at={at("zikr")} />
        <Text x={790} y={1070} size={60} bg="card" at={at("zikr")}>ZIKR</Text>
        <Text x={540} y={1240} size={88} bg="red" color="white" at={at("bahut")}>BAHUT KAM</Text>
      </>
    ),
    // 14: Ye regional lok-parampara hai, scripture nahi. Aur ye kahani kehti hai ki...
    //     (loops into line 0: "Vanvaas ke 14 saal Lakshman ek raat bhi nahi soya...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn out={at("kahani")}>
          <Text x={460} y={230} size={64} bg="green" color="white" at={at("lok")}>LOK-PARAMPARA</Text>
          <Text x={460} y={400} size={64} bg="card" at={at("scripture")}>SCRIPTURE</Text>
          <Mark kind="cross" x={720} y={400} size={100} at={at("nahi")} />
        </FadeIn>
        <Text x={460} y={230} size={64} bg="card" at={at("regional")} out={at("lok")}>REGIONAL</Text>
      </>
    ),
  ],
});
