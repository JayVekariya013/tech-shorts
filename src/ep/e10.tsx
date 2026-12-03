// e10 "Did Abhimanyu really learn the Chakravyuh in the womb?"
// Hero prop: the Chakravyuh, three rings of soldiers seen from above. The outer ring has one gate at the
// bottom, the inner rings turn. It can lose its outer ring (Dhad!), have its gate blocked, or close in.
// Friends: Abhimanyu (teal, crowned), Yudhishthir (yellow, crowned), Drona (saffron, white beard),
// Arjun (blue, with a bow), Jayadratha (red, crowned), the Pandav army, Subhadra and the baby in the pet,
// Abhimanyu's rath, the Mahabharat granth, a plan clipboard and the exit sign.
import React from "react";
import { Arrow, Box, Bubble, Burst, Counter, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e10.json";

const WOOD = "#8B5A2B";
const SAFFRON = "#E08A2E";
const WOMB = "#F6C6D6";
const RINGS = ["#B3392F", "#D9822B", "#8E5BB5"];
const ARMY = ["#3E7BFA", "#2BA84A", "#F2994A", "#14A3A3"];
type Mood = "happy" | "sad" | "shock" | "neutral";

// pop scale for raw SVG pieces
const popAt = (t: number, at: number) => tween(t, at, 0.3, 0, 1);

// The Chakravyuh. (x, y) is its centre, R the outer radius. The outer ring's gate faces down; the inner
// rings turn. From `breakAt` the outer ring flies apart, from `blockAt` a red wall shuts the gate,
// from `closeAt` the rings close in. `core` draws the yellow centre (leave it off when someone is inside).
const Chakra: React.FC<{ x: number; y: number; R?: number; at?: number; spin?: number; breakAt?: number; blockAt?: number; closeAt?: number; core?: boolean }> = ({
  x, y, R = 300, at = 0.05, spin = 24, breakAt, blockAt, closeAt, core = true,
}) => {
  const { t } = useScene(), th = useTheme(), sc = usePop(at);
  if (sc <= 0.001) return null;
  const S = R + 60, gap = 44;
  const close = closeAt !== undefined ? tween(t, closeAt, 0.8, 1, 0.82) : 1;
  const brk = breakAt !== undefined ? tween(t, breakAt, 0.5, 0, 1) : 0;
  const block = blockAt !== undefined ? popAt(t, blockAt) : 0;
  const ring = (k: number) => {
    const r = R * (1 - k * 0.3) * (k > 0 ? close : 1) * (k === 0 ? 1 + brk * 0.35 : 1);
    const w = R * 0.1 * (1 - k * 0.15);
    const rot = k === 0 ? 0 : t * spin * (k % 2 ? 1 : -1.4);
    const a0 = ((90 + gap / 2) * Math.PI) / 180, a1 = ((90 + 360 - gap / 2) * Math.PI) / 180;
    const d = `M${S + r * Math.cos(a0)} ${S + r * Math.sin(a0)} A${r} ${r} 0 1 1 ${S + r * Math.cos(a1)} ${S + r * Math.sin(a1)}`;
    const n = Math.round(14 - k * 3);
    return (
      <g key={k} transform={`rotate(${rot} ${S} ${S})`} opacity={k === 0 ? 1 - brk : 1} strokeDasharray={k === 0 && brk > 0 ? `${R * 0.3} ${R * 0.12}` : undefined}>
        <path d={d} fill="none" stroke={th.ink} strokeWidth={w + 12} strokeLinecap="round" />
        <path d={d} fill="none" stroke={RINGS[k]} strokeWidth={w} strokeLinecap="round" />
        {brk === 0 && Array.from({ length: n }, (_, j) => {
          const a = ((90 + gap / 2 + 14 + (j * (360 - gap - 28)) / (n - 1)) * Math.PI) / 180;
          return <circle key={j} cx={S + r * Math.cos(a)} cy={S + r * Math.sin(a)} r={w * 0.34} fill="#fff" stroke={th.ink} strokeWidth={4} />;
        })}
      </g>
    );
  };
  return (
    <svg width={S * 2} height={S * 2} style={{ position: "absolute", left: x - S, top: y - S, overflow: "visible", transform: `scale(${sc})` }}>
      {[0, 1, 2].map(ring)}
      {core && <circle cx={S} cy={S} r={R * 0.13} fill="#F4C430" stroke={th.ink} strokeWidth={8} />}
      {block > 0 && (
        <rect x={S - R * 0.32} y={S + R - R * 0.09} width={R * 0.64} height={R * 0.18} rx={10} fill="#B3392F" stroke={th.ink} strokeWidth={8}
          transform={`scale(${block})`} style={{ transformOrigin: `${S}px ${S + R}px` }} />
      )}
    </svg>
  );
};

// A small crown on a Person's head.
const Crown: React.FC<{ x: number; y: number; s: number; at?: number; out?: number }> = ({ x, y, s, at = 0.05, out }) => (
  <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color="yellow" depth={4} at={at} out={out} />
);

const Abhimanyu: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="teal" mood={mood} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

const Yudhishthir: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="yellow" mood={mood} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

const Jayadratha: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="red" mood="happy" at={at} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color="#3A2A1A" depth={4} at={at} />
  </>
);

// Drona: a saffron robe, a white beard and a grey top-knot.
const Drona: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color={SAFFRON} mood="neutral" at={at} />
    <Box x={x} y={y - 30 * s} w={100 * s} h={70 * s} r={34 * s} color="white" depth={3} at={at} />
    <Box x={x} y={y - 205 * s} w={56 * s} h={44 * s} r={22 * s} color="#9AA0A6" depth={4} at={at} />
  </>
);

// A bow standing next to a Person.
const Bow: React.FC<{ x: number; y: number; h: number; at?: number }> = ({ x, y, h, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at), w = h * 0.3;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <line x1={8} y1={6} x2={8} y2={h - 6} stroke={th.ink} strokeWidth={4} />
      <path d={`M8 6 Q${w * 1.6} ${h / 2} 8 ${h - 6}`} fill="none" stroke={WOOD} strokeWidth={h * 0.05} strokeLinecap="round" />
    </svg>
  );
};

const Arjun: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05 }) => (
  <>
    <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} />
    <Person x={x} y={y} size={s} color="blue" mood={mood} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

// The pet: a round womb with the baby curled up inside. (x, y) is its centre, d its diameter.
const Womb: React.FC<{ x: number; y: number; d?: number; at?: number }> = ({ x, y, d = 260, at = 0.05 }) => (
  <Box x={x} y={y} w={d} h={d} r={d / 2} color={WOMB} depth={6} at={at}>
    <Person x={d / 2} y={d / 2 + 6} size={d / 560} color="teal" mood="happy" at={at} />
  </Box>
);

// A chariot wheel with spokes; it rolls while `roll` is on.
const Wheel: React.FC<{ x: number; y: number; r: number; at?: number; roll?: boolean }> = ({ x, y, r, at = 0.05, roll }) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at);
  if (sc <= 0.001) return null;
  return (
    <svg width={r * 2} height={r * 2} style={{ position: "absolute", left: x - r, top: y - r, overflow: "visible", transform: `scale(${sc}) rotate(${roll ? t * 360 : 0}deg)` }}>
      <circle cx={r} cy={r} r={r - 6} fill="#E0B04A" stroke={th.ink} strokeWidth={10} />
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1={r - (r - 10) * Math.cos((a * Math.PI) / 180)} y1={r - (r - 10) * Math.sin((a * Math.PI) / 180)} x2={r + (r - 10) * Math.cos((a * Math.PI) / 180)} y2={r + (r - 10) * Math.sin((a * Math.PI) / 180)} stroke={th.ink} strokeWidth={7} />
      ))}
      <circle cx={r} cy={r} r={r * 0.2} fill={WOOD} stroke={th.ink} strokeWidth={6} />
    </svg>
  );
};

// Abhimanyu's rath with him standing on it. (x, y) is the centre of the cart.
const Rath: React.FC<{ x: number; y: number; s?: number; at?: number; roll?: boolean }> = ({ x, y, s = 1, at = 0.05, roll }) => (
  <>
    <Box x={x + 120 * s} y={y - 150 * s} w={14 * s} h={200 * s} r={4} color={WOOD} depth={3} at={at} />
    <Box x={x + 160 * s} y={y - 225 * s} w={80 * s} h={50 * s} r={6} color="orange" depth={3} at={at} />
    <Abhimanyu x={x - 20 * s} y={y - 140 * s} s={0.72 * s} at={at} />
    <Box x={x} y={y} w={300 * s} h={120 * s} r={20 * s} color={WOOD} depth={8} at={at} />
    <Wheel x={x - 90 * s} y={y + 70 * s} r={70 * s} at={at} roll={roll} />
    <Wheel x={x + 90 * s} y={y + 70 * s} r={70 * s} at={at} roll={roll} />
  </>
);

// A granth (book) standing up, with a spine.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number }> = ({ x, y, w = 360, h = 480, color, label, size = 60, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={h} r={24} color={color} label={label} labelSize={size} labelColor="white" at={at}>
    <Box x={w * 0.08} y={h / 2} w={w * 0.08} h={h} r={0} color="black" depth={0} at={at} />
  </Box>
);

// A clipboard with the battle plan on it.
const Plan: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => (
  <>
    <Box x={x} y={y} w={280} h={330} r={20} color="card" label="PLAN" labelSize={64} depth={8} at={at}>
      {[60, 250, 280].map((ly, k) => <Box key={k} x={140} y={ly} w={180} h={14} r={7} color="gray" depth={0} at={at} />)}
    </Box>
    <Box x={x} y={y - 165} w={120} h={44} r={12} color={WOOD} depth={4} at={at} />
  </>
);

// The opening (and closing) picture: the Chakravyuh, big, turning in the middle.
const Opening: React.FC = () => (
  <Float amp={10}><Chakra x={540} y={620} R={300} /></Float>
);

export default defineEpisode({
  id: "e10",
  timing,
  accent: "red",
  scenes: [
    // 0: Abhimanyu ne pet mein Chakravyuh seekha, ye detail mool paath mein nahi. Asli kya hai?
    ({ at }) => (
      <>
        <Opening />
        <Text x={540} y={200} size={88} bg="red" color="white" at={at("chakravyuh")}>CHAKRAVYUH</Text>
        <Womb x={240} y={1130} d={260} at={at("pet")} />
        <Text x={240} y={1300} size={56} bg="pink" at={at("seekha")}>SEEKHA?</Text>
        <Book x={600} y={1130} w={260} h={300} color="purple" label={<>MOOL<br />PAATH</>} size={56} at={at("mool")} />
        <Mark kind="cross" x={720} y={1250} size={100} at={at("nahi")} />
        <Icon name="question" x={900} y={1080} size={160} at={at("asli")} />
        <Sfx name="error" at={at("nahi")} volume={0.35} />
      </>
    ),
    // 1: Yudh ka teharvan din. Drona ne Chakravyuh bichha diya.
    ({ at }) => (
      <>
        <Counter x={540} y={210} size={100} bg="yellow" from={1} to={13} dur={0.7} at={0.05} format={(n) => `DIN ${Math.round(n)}`} />
        <Drona x={220} y={1060} s={0.95} />
        <Text x={220} y={1300} size={60} bg="orange" at={at("drona")}>DRONA</Text>
        <Chakra x={660} y={700} R={270} at={at("chakravyuh")} />
        <Arrow from={[330, 860]} to={[420, 820]} at={at("bichha")} color="orange" width={12} />
        <Text x={660} y={1100} size={64} bg="red" color="white" at={at("bichha")}>BICHHA DIYA</Text>
        <Sfx name="whoosh" at={at("chakravyuh")} volume={0.3} />
      </>
    ),
    // 2: Ek ghoomta hua fauji jaal. Andar jao toh bahar ka raasta band.
    ({ at }) => (
      <>
        <Chakra x={540} y={640} R={330} spin={60} />
        <Text x={540} y={200} size={88} bg="red" color="white" at={at("fauji")}>FAUJI JAAL</Text>
        <Arrow from={[540, 1150]} to={[540, 760]} at={at("andar")} color="green" width={16} />
        <Text x={300} y={1150} size={64} bg="green" color="white" at={at("andar")}>ANDAR</Text>
        <Mark kind="check" x={300} y={1290} size={80} at={at("jao")} />
        <Text x={780} y={1150} size={64} bg="red" color="white" at={at("bahar")}>BAHAR</Text>
        <Mark kind="cross" x={780} y={1290} size={80} at={at("band")} />
        <Sfx name="clunk" at={at("band")} volume={0.4} />
      </>
    ),
    // 3: Arjun door doosre morche par lad raha hai.
    ({ at }) => (
      <>
        <Chakra x={270} y={470} R={190} />
        <Arjun x={680} y={980} s={0.9} mood="shock" at={at("arjun")} />
        <Text x={680} y={680} size={64} bg="blue" color="white" at={at("arjun")}>ARJUN</Text>
        <Arrow from={[330, 720]} to={[540, 900]} at={at("door")} color="gray" width={10} dashed />
        <Text x={260} y={860} size={72} bg="card" at={at("door")}>DOOR</Text>
        <Shake at={at("lad")} amp={12} dur={0.8}>
          <Person x={920} y={1020} size={0.6} color="gray" mood="shock" at={at("morche")} />
        </Shake>
        <Text x={680} y={1270} size={60} bg="yellow" at={at("morche")}>DOOSRA MORCHA</Text>
        <Sfx name="clunk" at={at("lad")} volume={0.35} />
      </>
    ),
    // 4: Yudhishthir kisko bulate hain? Solah saal ke Abhimanyu ko.
    ({ at }) => (
      <>
        <Yudhishthir x={260} y={1000} s={1.1} />
        <Text x={260} y={1290} size={56} bg="yellow">YUDHISHTHIR</Text>
        <Bubble x={330} y={450} w={420} h={150} size={72} tail="left" at={at("kisko")}>KISKO?</Bubble>
        <Arrow from={[430, 900]} to={[640, 900]} at={at("bulate")} color="orange" width={14} />
        <Counter x={800} y={520} size={90} bg="teal" color="white" from={0} to={16} dur={0.6} at={at("solah")} format={(n) => `${Math.round(n)} SAAL`} />
        <Abhimanyu x={820} y={1030} s={0.85} mood="happy" at={at("abhimanyu")} />
        <Text x={820} y={1290} size={56} bg="teal" color="white" at={at("abhimanyu")}>ABHIMANYU</Text>
        <Sfx name="pop" at={at("abhimanyu")} volume={0.35} />
      </>
    ),
    // 5: Drona Parva mein wo saaf kehta hai: main andar todna jaanta hoon.
    ({ at }) => (
      <>
        <Float amp={6}><Book x={280} y={450} w={340} h={380} color="purple" label={<>DRONA<br />PARVA</>} size={64} /></Float>
        <Abhimanyu x={280} y={1050} s={1.0} mood="happy" at={at("wo")} />
        <Bubble x={760} y={185} w={560} h={150} size={64} tail="left" at={at("andar")}>ANDAR TODNA</Bubble>
        <Chakra x={760} y={760} R={230} at={at("parva")} />
        <Arrow from={[440, 1000]} to={[700, 860]} at={at("todna")} color="green" width={14} />
        <Mark kind="check" x={760} y={1150} size={120} at={at("jaanta")} />
        <Sfx name="ding" at={at("jaanta")} volume={0.35} />
      </>
    ),
    // 6: Nikalna nahi. Yudhishthir se kehta hai.
    ({ at }) => (
      <>
        <Chakra x={460} y={680} R={270} core={false} />
        <Abhimanyu x={460} y={690} s={0.42} mood="shock" />
        <Arrow from={[540, 660]} to={[880, 400]} at={0.05} color="red" width={14} />
        <Text x={540} y={190} size={72} bg="card">NIKALNA?</Text>
        <Mark kind="cross" x={900} y={440} size={130} at={at("nahi")} />
        <Yudhishthir x={800} y={1100} s={0.75} at={at("yudhishthir")} />
        <Bubble x={360} y={1080} w={440} h={140} size={60} tail="right" at={at("kehta")}>NAHI AATA!</Bubble>
        <Sfx name="error" at={at("nahi")} volume={0.35} />
      </>
    ),
    // 7: Yudhishthir kehte hain: tum raasta kholo, hum peeche aate hain.
    ({ at }) => (
      <>
        <Yudhishthir x={200} y={1040} s={1.0} />
        <Chakra x={780} y={730} R={220} />
        <Bubble x={330} y={300} w={520} h={140} size={64} tail="down" at={at("tum")}>TUM KHOLO!</Bubble>
        <Arrow from={[540, 1000]} to={[760, 900]} at={at("raasta")} color="teal" width={14} />
        <Bubble x={330} y={520} w={520} h={140} size={60} tail="down" at={at("hum")}>HUM PEECHE!</Bubble>
        {[0, 1, 2].map((k) => (
          <Person key={k} x={420 + k * 150} y={1190} size={0.5} color={ARMY[k]} mood="happy" at={at("peeche") + k * 0.08} />
        ))}
      </>
    ),
    // 8: Rath aage badha. Dhad. Pehli line toot gayi.
    ({ at }) => (
      <Shake at={at("dhad")} amp={18}>
        <Chakra x={730} y={520} R={250} breakAt={at("dhad")} />
        <Move at={0.05} dur={0.9} dx={160} dy={-30}>
          <Rath x={280} y={1040} s={0.9} roll />
        </Move>
        <Burst x={730} y={520} at={at("dhad")} color="orange" r={300} />
        <Text x={300} y={190} size={110} bg="orange" at={at("dhad")}>DHAD!</Text>
        <Text x={720} y={1290} size={60} bg="red" color="white" at={at("toot")}>PEHLI LINE TOOTI</Text>
        <Sfx name="clunk" at={at("dhad")} volume={0.55} />
      </Shake>
    ),
    // 9: But here's the part everybody gets wrong: kamzori pet mein nahi thi, plan mein thi.
    ({ at }) => (
      <Shake at={at("wrong")} amp={16}>
        <Opening />
        <Icon name="warning" x={540} y={210} size={170} color="yellow" at={at("part")} out={at("kamzori") - 0.1} />
        <Text x={540} y={620} size={120} bg="red" color="white" at={at("wrong")} out={at("kamzori")}>WRONG!</Text>
        <Text x={540} y={210} size={96} bg="yellow" at={at("kamzori")}>KAMZORI</Text>
        <Womb x={260} y={1120} d={240} at={at("pet")} />
        <Mark kind="cross" x={380} y={1230} size={100} at={at("nahi")} />
        <Plan x={790} y={1150} at={at("plan")} />
        <Burst x={790} y={1150} at={at("plan")} color="red" r={240} />
        <Sfx name="error" at={at("wrong")} volume={0.4} />
      </Shake>
    ),
    // 10: Pandav peeche aaye, par Jayadratha ne darwaza rok liya. Nope. Koi andar nahi pahuncha.
    ({ at }) => (
      <>
        <Chakra x={540} y={580} R={280} core={false} blockAt={at("darwaza")} />
        <Abhimanyu x={540} y={590} s={0.42} />
        <Move at={at("peeche")} dur={0.6} dy={-40}>
          {[140, 300, 780, 940].map((px, k) => (
            <Person key={k} x={px} y={1190} size={0.55} color={ARMY[k]} mood="neutral" at={at("pandav") + k * 0.06} />
          ))}
        </Move>
        <Jayadratha x={540} y={1070} s={0.7} at={at("jayadratha")} />
        <Text x={540} y={1300} size={56} bg="red" color="white" at={at("jayadratha")}>JAYADRATHA</Text>
        <Shake at={at("nope")} amp={14}>
          <Text x={540} y={170} size={100} bg="red" color="white" at={at("nope")}>NOPE</Text>
        </Shake>
        <Mark kind="cross" x={220} y={920} size={110} at={at("nahi")} />
        <Mark kind="cross" x={860} y={920} size={110} at={at("nahi") + 0.1} />
        <Sfx name="error" at={at("nope")} volume={0.45} />
      </>
    ),
    // 11: Abhimanyu akela ghir gaya. Exit plan tha hi nahi.
    ({ at }) => (
      <>
        <Chakra x={540} y={650} R={320} core={false} spin={40} closeAt={at("ghir")} />
        <Abhimanyu x={540} y={660} s={0.45} mood="shock" />
        <Text x={540} y={170} size={96} bg="teal" color="white" at={at("akela")}>AKELA</Text>
        <Box x={480} y={1180} w={460} h={150} r={24} color="green" label="EXIT PLAN" labelSize={64} labelColor="white" at={at("exit")} />
        <Mark kind="cross" x={790} y={1180} size={130} at={at("nahi")} />
        <Sfx name="error" at={at("nahi")} volume={0.35} />
      </>
    ),
    // 12: Neend wali kahani? Lok-katha hai.
    ({ at }) => (
      <>
        <Person x={280} y={900} size={1.1} color="pink" mood="neutral" />
        <Box x={280} y={1010} w={150} h={150} r={75} color={WOMB} depth={5}>
          <Person x={75} y={78} size={0.27} color="teal" mood="happy" />
        </Box>
        <Float amp={14} speed={0.8}>
          <Text x={470} y={560} size={64} color="purple" at={0.05}>z</Text>
          <Text x={530} y={480} size={84} color="purple" at={0.4}>z</Text>
          <Text x={600} y={390} size={104} color="purple" at={0.75}>Z</Text>
        </Float>
        <Text x={280} y={1270} size={72} bg="purple" color="white" at={at("neend")}>NEEND?</Text>
        <Book x={790} y={880} w={300} h={360} color="orange" label={<>LOK-<br />KATHA</>} size={64} at={at("lok-katha")} />
        <Burst x={790} y={880} at={at("lok-katha")} color="orange" r={240} />
        <Sfx name="pop" at={at("lok-katha")} volume={0.4} />
      </>
    ),
    // 13: Asli dukh ye hai: ek bacche ne wahi risk liya, jo bado ne maanga tha.
    ({ at }) => (
      <>
        <Text x={540} y={190} size={88} bg="card">ASLI DUKH</Text>
        <Abhimanyu x={260} y={1080} s={0.75} mood="sad" />
        <Text x={260} y={1300} size={56} bg="teal" color="white" at={at("bacche")}>BACCHA</Text>
        <Shake at={at("risk") + 0.2} amp={10}>
          <Box x={260} y={700} w={300} h={170} r={24} color="red" label="RISK" labelSize={80} labelColor="white" at={at("risk")} />
        </Shake>
        <Yudhishthir x={700} y={1000} s={1.0} at={at("bado")} />
        <Person x={910} y={1060} size={0.8} color={ARMY[0]} mood="neutral" at={at("bado") + 0.1} />
        <Bubble x={760} y={520} w={380} h={140} size={68} tail="down" at={at("maanga")}>TUM JAO!</Bubble>
        <Arrow from={[580, 700]} to={[430, 700]} at={at("maanga")} color="red" width={12} />
        <Sfx name="clunk" at={at("risk") + 0.2} volume={0.35} />
      </>
    ),
    // 14: Isliye jab koi tumse kahe ki
    //     (loops into line 0: "Abhimanyu ne pet mein Chakravyuh seekha...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn at={at("koi")}>
          <Text x={540} y={200} size={80} bg="yellow">JAB KOI KAHE...</Text>
        </FadeIn>
      </>
    ),
  ],
});
