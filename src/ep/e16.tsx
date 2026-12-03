// e16 "Who was the first Indian queen to fight the British?"
// Hero prop: Rani Velu Nachiyar (magenta saree, gold crown, talwar). Friends: the Rani of Jhansi, the dead
// king, the Sivaganga palace, British redcoats, the forest, Hyder Ali, the cannon, Kuyili, the armoury,
// the 1780 -> 1857 timeline, the folk-song notes and the fire.
import React from "react";
import { Arrow, Bubble, Burst, Counter, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, useColor, usePop, useScene, useTheme, Box } from "../lib/define";
import timing from "../timing/e16.json";

const WOOD = "#8B5A2B";
const GOLD = "#E8B33A";
const SAREE = "#A62A73";
const KUYILI = "#C0392B";
const JHANSI = "#E07A1F";
const REDCOAT = "#D23C32";
const MYSORE = "#2E8B57";
const STONE = "#F1DFB8";
const LEAF = "#3FA34D";
type Mood = "happy" | "sad" | "shock" | "neutral";

// A talwar, blade pointing up. (x, y) is its centre.
const Talwar: React.FC<{ x: number; y: number; len: number; rot?: number; at?: number; out?: number }> = ({ x, y, len, rot = 0, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), w = len * 0.22, m = w / 2;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={len} style={{ position: "absolute", left: x - m, top: y - len / 2, overflow: "visible", transform: `rotate(${rot}deg) scale(${sc})` }}>
      <path d={`M${m} 0 Q${m + w * 0.32} ${len * 0.35} ${m + w * 0.16} ${len * 0.72} L${m - w * 0.16} ${len * 0.72} Q${m - w * 0.12} ${len * 0.3} ${m} 0 Z`} fill="#D5DAE1" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <rect x={0} y={len * 0.72} width={w} height={len * 0.06} rx={4} fill={GOLD} stroke={th.ink} strokeWidth={5} />
      <rect x={m - w * 0.12} y={len * 0.78} width={w * 0.24} height={len * 0.18} rx={4} fill={WOOD} stroke={th.ink} strokeWidth={5} />
      <circle cx={m} cy={len * 0.97} r={w * 0.14} fill={GOLD} stroke={th.ink} strokeWidth={4} />
    </svg>
  );
};

// The hero: Rani Velu Nachiyar, magenta saree, gold crown, talwar in hand.
const Queen: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number; sword?: boolean }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out, sword = true }) => (
  <>
    {sword && <Talwar x={x + 125 * s} y={y - 30 * s} len={250 * s} rot={12} at={at} out={out} />}
    <Person x={x} y={y} size={s} color={SAREE} mood={mood} at={at} out={out} />
    <Box x={x} y={y + 60 * s} w={200 * s} h={26 * s} r={6 * s} color={GOLD} depth={0} rot={-28} at={at} out={out} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={GOLD} depth={4} at={at} out={out} />
  </>
);

// The Rani of Jhansi: saffron, with a white turban.
const Jhansi: React.FC<{ x: number; y: number; s?: number; at?: number; out?: number }> = ({ x, y, s = 1, at = 0.05, out }) => (
  <>
    <Person x={x} y={y} size={s} color={JHANSI} mood="neutral" at={at} out={out} />
    <Box x={x} y={y - 196 * s} w={150 * s} h={56 * s} r={26 * s} color="#F4F4F4" depth={4} at={at} out={out} />
  </>
);

// Kuyili, the commander: red, with a headband and her own talwar.
const Kuyili: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out }) => (
  <>
    <Talwar x={x + 125 * s} y={y - 30 * s} len={240 * s} rot={18} at={at} out={out} />
    <Person x={x} y={y} size={s} color={KUYILI} mood={mood} at={at} out={out} />
    <Box x={x} y={y - 160 * s} w={150 * s} h={22 * s} r={8 * s} color="ink" depth={0} at={at} out={out} />
  </>
);

// Hyder Ali: green coat, white turban, black beard.
const Hyder: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color={MYSORE} mood="happy" at={at} />
    <Box x={x} y={y - 200 * s} w={170 * s} h={70 * s} r={32 * s} color="#FAFAFA" depth={4} at={at} />
    <Box x={x + 30 * s} y={y - 236 * s} w={22 * s} h={40 * s} r={10 * s} color={GOLD} depth={2} at={at} />
    <Box x={x} y={y - 52 * s} w={100 * s} h={50 * s} r={24 * s} color="#2A2A2A" depth={2} at={at} />
  </>
);

// A British redcoat with a musket.
const Redcoat: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x - 120 * s} y={y - 40 * s} w={18 * s} h={300 * s} r={6 * s} color={WOOD} depth={2} at={at} />
    <Person x={x} y={y} size={s} color={REDCOAT} mood="neutral" at={at} />
    <Box x={x} y={y - 205 * s} w={110 * s} h={70 * s} r={10 * s} color="ink" depth={2} at={at} />
  </>
);

// The Sivaganga palace: a stepped gopuram tower between two halls. (x, y) is the centre of its base.
const Palace: React.FC<{ x: number; y: number; s?: number; at?: number; flag?: string; flagAt?: number }> = ({ x, y, s = 1, at = 0.05, flag = "gray", flagAt }) => (
  <>
    <Box x={x - 6 * s} y={y - 640 * s} w={10 * s} h={120 * s} r={5 * s} color="ink" depth={0} at={at} />
    <Box x={x + 40 * s} y={y - 665 * s} w={80 * s} h={56 * s} r={6 * s} color={flag} depth={3} at={flagAt ?? at} />
    {[-1, 1].map((d) => (
      <React.Fragment key={d}>
        <Box x={x + d * 230 * s} y={y - 260 * s} w={130 * s} h={80 * s} r={50 * s} color={GOLD} depth={4} at={at} />
        <Box x={x + d * 230 * s} y={y - 150 * s} w={150 * s} h={160 * s} r={10 * s} color={STONE} depth={6} at={at} />
      </React.Fragment>
    ))}
    <Box x={x} y={y - 560 * s} w={120 * s} h={50 * s} r={24 * s} color={GOLD} depth={4} at={at} />
    <Box x={x} y={y - 490 * s} w={160 * s} h={90 * s} r={8 * s} color="#E9C98A" depth={5} at={at} />
    <Box x={x} y={y - 395 * s} w={210 * s} h={100 * s} r={8 * s} color={STONE} depth={5} at={at} />
    <Box x={x} y={y - 280 * s} w={260 * s} h={130 * s} r={8 * s} color="#E9C98A" depth={6} at={at} />
    <Box x={x} y={y - 40 * s} w={640 * s} h={180 * s} r={14 * s} color={STONE} depth={8} at={at}>
      <Box x={320 * s} y={120 * s} w={100 * s} h={130 * s} r={50 * s} color={WOOD} depth={0} at={at} />
      {[-1, 1].map((d) => <Box key={d} x={320 * s + d * 200 * s} y={80 * s} w={70 * s} h={70 * s} r={35 * s} color={WOOD} depth={0} at={at} />)}
    </Box>
  </>
);

// A tree: trunk plus a round canopy. (x, y) is the bottom of the trunk.
const Tree: React.FC<{ x: number; y: number; h?: number; r?: number; at?: number }> = ({ x, y, h = 360, r = 130, at = 0.05 }) => (
  <>
    <Box x={x} y={y - h / 2} w={50} h={h} r={10} color={WOOD} depth={3} at={at} />
    <Box x={x} y={y - h} w={r * 2} h={r * 2} r={r} color={LEAF} depth={6} at={at} />
  </>
);

// A cannon on a wooden wheel.
const Cannon: React.FC<{ x: number; y: number; size?: number; at?: number }> = ({ x, y, size = 360, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at), k = size / 360;
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 360 240" width={size} height={240 * k} style={{ position: "absolute", left: x - size / 2, top: y - 120 * k, overflow: "visible", transform: `scale(${sc})` }}>
      <g transform="rotate(-16 120 140)">
        <rect x={40} y={100} width={300} height={70} rx={30} fill="#3A3A44" stroke={th.ink} strokeWidth={8} />
        <rect x={316} y={92} width={30} height={86} rx={10} fill="#3A3A44" stroke={th.ink} strokeWidth={8} />
      </g>
      <circle cx={130} cy={175} r={62} fill={WOOD} stroke={th.ink} strokeWidth={8} />
      {[0, 60, 120].map((a) => <line key={a} x1={130} y1={120} x2={130} y2={230} stroke={th.ink} strokeWidth={6} transform={`rotate(${a} 130 175)`} />)}
      <circle cx={130} cy={175} r={14} fill={GOLD} stroke={th.ink} strokeWidth={5} />
    </svg>
  );
};

// A flickering flame. (x, y) is its centre.
const Fire: React.FC<{ x: number; y: number; size?: number; at?: number; out?: number }> = ({ x, y, size = 200, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), { t } = useScene();
  if (sc <= 0.001) return null;
  const fl = 1 + 0.08 * Math.sin(t * 22);
  return (
    <svg viewBox="0 0 100 120" width={size} height={size * 1.2} style={{ position: "absolute", left: x - size / 2, top: y - size * 0.6, overflow: "visible", transform: `scale(${sc}) scaleY(${fl})`, transformOrigin: "50% 100%" }}>
      <path d="M50 2 C66 30 96 46 88 82 C84 106 66 118 50 118 C34 118 14 106 12 82 C6 54 30 46 34 20 C42 34 46 40 50 2 Z" fill="#F57C1F" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M50 44 C60 62 74 72 70 92 C68 106 58 112 50 112 C42 112 32 106 30 92 C28 76 42 66 50 44 Z" fill="#FFD23F" />
    </svg>
  );
};

// A music note (eighth note), for the folk ballads.
const Note: React.FC<{ x: number; y: number; size?: number; at?: number; color?: string }> = ({ x, y, size = 100, at = 0.05, color = "purple" }) => {
  const th = useTheme(), col = useColor(), sc = usePop(at), { t } = useScene();
  if (sc <= 0.001) return null;
  const dy = Math.sin(t * 3 + x) * 10;
  return (
    <svg viewBox="0 0 60 100" width={size * 0.6} height={size} style={{ position: "absolute", left: x - size * 0.3, top: y - size / 2 + dy, overflow: "visible", transform: `scale(${sc})` }}>
      <path d="M40 8 L40 76" stroke={th.ink} strokeWidth={7} />
      <path d="M40 8 Q58 20 56 42 Q50 28 40 26 Z" fill={col(color)} stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={26} cy={80} rx={18} ry={13} fill={col(color)} stroke={th.ink} strokeWidth={6} transform="rotate(-20 26 80)" />
    </svg>
  );
};

// The armoury: a stone store with gunpowder barrels.
const Armoury: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number; out?: number }> = ({ x, y, w = 380, h = 320, at = 0.05, out }) => (
  <Box x={x} y={y} w={w} h={h} r={18} color="#B8A27A" depth={10} at={at} out={out}>
    <Box x={w / 2} y={h * 0.22} w={w * 0.86} h={h * 0.26} r={10} color="card" label="ARMOURY" labelSize={Math.round(w * 0.14)} depth={0} at={at} out={out} />
    {[-1, 0, 1].map((d) => <Box key={d} x={w / 2 + d * w * 0.28} y={h * 0.7} w={w * 0.22} h={h * 0.4} r={20} color={WOOD} depth={0} at={at} out={out} />)}
  </Box>
);

// A record book.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number }> = ({ x, y, w = 280, h = 340, color, label, size = 50, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={h} r={20} color={color} label={<div style={{ paddingLeft: w * 0.12 }}>{label}</div>} labelSize={size} labelColor="white" at={at}>
    <Box x={w * 0.08} y={h / 2} w={w * 0.08} h={h} r={0} color="black" depth={0} at={at} />
  </Box>
);

const Ground: React.FC<{ y?: number }> = ({ y = 1150 }) => <Box x={540} y={y} w={1000} h={44} r={22} color="#C9A46A" depth={6} />;

// The opening (and closing) picture: the Rani of Jhansi on the left, the hero queen big on the right.
const Opening: React.FC = () => (
  <>
    <Ground />
    <Jhansi x={250} y={950} s={0.9} />
    <Float amp={8}>
      <Queen x={680} y={870} s={1.3} />
    </Float>
    <Text x={250} y={1260} size={58} bg={JHANSI}>JHANSI</Text>
  </>
);

export default defineEpisode({
  id: "e16",
  timing,
  accent: "red",
  scenes: [
    // 0: Jhansi ki Rani wasn't the first queen to fight the British. One number shows it: 77. Who was?
    ({ at }) => (
      <>
        <Opening />
        <Text x={540} y={200} size={84} bg="card" at={at("first")} out={at("77")}>FIRST QUEEN?</Text>
        <Mark kind="cross" x={250} y={720} size={130} at={at("wasn't")} />
        <Text x={540} y={220} size={180} bg="yellow" at={at("77")} out={at("who")}>77</Text>
        <Text x={540} y={200} size={110} bg="red" color="white" at={at("who")}>WHO WAS?</Text>
        <Float amp={10}>
          <Icon name="question" x={900} y={480} size={130} color="purple" at={at("who")} />
        </Float>
        <Sfx name="error" at={at("wasn't")} volume={0.35} />
        <Sfx name="tick" at={at("77")} volume={0.45} />
      </>
    ),
    // 1: Picture 1772. Your husband, the king, lies dead.
    ({ at }) => (
      <>
        <Ground />
        <Person x={420} y={1000} size={1.1} color="blue" mood="sad" rot={-90} />
        <Box x={150} y={860} w={110} h={46} r={8} color={GOLD} depth={4} rot={-30} at={at("king")} />
        <Queen x={830} y={880} s={1.0} mood="sad" sword={false} at={at("your")} />
        <Text x={540} y={210} size={120} bg="yellow">1772</Text>
        <Text x={420} y={760} size={64} bg="blue" color="white" at={at("king")}>THE KING</Text>
        <Mark kind="cross" x={420} y={600} size={120} at={at("dead")} />
        <Sfx name="tick" at={at("dead")} volume={0.35} />
      </>
    ),
    // 2: Soldiers surround your palace in Sivaganga. You grab your daughter and run.
    ({ at }) => (
      <>
        <FadeIn out={at("you")}>
          <Palace x={540} y={1060} s={0.85} />
          {([[120, 1170], [960, 1170], [290, 1230], [790, 1230]] as const).map(([px, py], k) => (
            <Redcoat key={k} x={px} y={py} s={0.45} at={at("surround") + k * 0.1} />
          ))}
          <Text x={540} y={190} size={84} bg="green" color="white" at={at("sivaganga")}>SIVAGANGA</Text>
        </FadeIn>
        <FadeIn at={at("you")}>
          <Ground />
          <Move at={at("run")} dur={0.6} dx={-260}>
            <Queen x={640} y={880} s={1.1} mood="shock" />
            <Person x={840} y={1010} size={0.55} color="pink" mood="shock" at={at("daughter")} />
          </Move>
          <Text x={540} y={210} size={120} bg="red" color="white" at={at("run")}>RUN!</Text>
        </FadeIn>
        <Sfx name="whoosh" at={at("run")} volume={0.4} />
      </>
    ),
    // 3: Nope. No army. No throne.
    ({ at }) => (
      <Shake at={0.05} amp={14}>
        <Queen x={540} y={760} s={1.0} mood="sad" />
        <Text x={540} y={210} size={110} bg="red" color="white">NOPE.</Text>
        {[150, 280].map((px) => <Person key={px} x={px} y={1110} size={0.45} color="gray" mood="neutral" at={at("army")} />)}
        <Mark kind="cross" x={215} y={1100} size={130} at={at("army") + 0.1} />
        <Text x={215} y={1290} size={56} bg="card" at={at("army")}>NO ARMY</Text>
        <Box x={865} y={1100} w={170} h={200} r={50} color="red" depth={6} at={at("throne")}>
          <Box x={85} y={30} w={170} h={24} r={0} color={GOLD} depth={0} at={at("throne")} />
        </Box>
        <Mark kind="cross" x={865} y={1100} size={130} at={at("throne") + 0.1} />
        <Text x={865} y={1290} size={56} bg="card" at={at("throne")}>NO THRONE</Text>
        <Sfx name="error" at={at("throne")} volume={0.35} />
      </Shake>
    ),
    // 4: Her name: Rani Velu Nachiyar.
    ({ at }) => (
      <>
        <Ground y={1250} />
        <Float amp={8}>
          <Queen x={540} y={900} s={1.5} />
        </Float>
        <Icon name="question" x={860} y={500} size={120} color="purple" out={at("rani")} />
        <Burst x={540} y={880} at={at("velu")} color="yellow" r={260} />
        <Text x={540} y={140} size={64} bg="card" at={at("rani")}>RANI</Text>
        <Text x={540} y={260} size={96} bg="yellow" at={at("velu")}>VELU NACHIYAR</Text>
        <Sfx name="ding" at={at("velu")} volume={0.4} />
      </>
    ),
    // 5: She hides for 8 years in the forests near Dindigul.
    ({ at }) => (
      <>
        <Ground />
        <Tree x={150} y={1150} h={420} r={130} />
        <Tree x={400} y={1150} h={330} r={120} />
        <Tree x={680} y={1150} h={330} r={120} />
        <Tree x={930} y={1150} h={420} r={130} />
        <Move at={at("hides")} dur={0.5} dy={40} scale={1}>
          <Queen x={540} y={960} s={0.85} at={at("hides")} />
        </Move>
        <Box x={540} y={1125} w={560} h={60} r={30} color={LEAF} depth={6} at={at("forests")} />
        <Counter x={540} y={220} from={0} to={8} dur={0.6} size={100} bg="yellow" at={at("8")} format={(n) => `${Math.round(n)} YEARS`} />
        <Text x={540} y={1270} size={64} bg="card" at={at("dindigul")}>NEAR DINDIGUL</Text>
        <Sfx name="tick" at={at("8")} volume={0.35} />
      </>
    ),
    // 6: Then she asks Hyder Ali of Mysore for help.
    ({ at }) => (
      <>
        <Ground />
        <Queen x={260} y={900} s={1.0} />
        <Hyder x={810} y={900} s={1.1} at={at("hyder")} />
        <Arrow from={[380, 640]} to={[690, 640]} at={at("asks")} color="ink" bend={-60} />
        <Text x={540} y={200} size={90} bg={MYSORE} color="white" at={at("hyder")}>HYDER ALI</Text>
        <Text x={810} y={1260} size={64} bg="card" at={at("mysore")}>MYSORE</Text>
        <Bubble x={300} y={480} w={300} h={130} size={64} tail="left" at={at("help")}>HELP!</Bubble>
        <Sfx name="pop" at={at("help")} volume={0.35} />
      </>
    ),
    // 7: He sends troops and guns. Clunk. Her army is real.
    ({ at }) => (
      <Shake at={at("clunk")} amp={16}>
        <Ground />
        <Queen x={190} y={880} s={0.95} />
        <Move at={at("troops")} dur={0.5} dx={-120}>
          {[560, 740, 920].map((px, k) => <Person key={px} x={px + 120} y={800} size={0.55} color={MYSORE} mood="happy" at={at("troops") + k * 0.08} />)}
        </Move>
        <Cannon x={700} y={1050} size={380} at={at("guns")} />
        <Burst x={700} y={1030} at={at("clunk")} color="orange" r={220} />
        <Text x={540} y={210} size={120} bg="red" color="white" at={at("clunk")} out={at("real")}>CLUNK!</Text>
        <Text x={540} y={210} size={96} bg="green" color="white" at={at("real") + 0.2}>ARMY: REAL</Text>
        <Sfx name="clunk" at={at("clunk")} volume={0.55} />
      </Shake>
    ),
    // 8: Her women's commander: Kuyili.
    ({ at }) => (
      <>
        <Ground />
        <Float amp={8}>
          <Kuyili x={540} y={850} s={1.35} />
        </Float>
        {[140, 940].map((px, k) => <Person key={px} x={px} y={1050} size={0.5} color="pink" mood="happy" at={at("women's") + k * 0.08} />)}
        <Text x={540} y={200} size={90} bg="card" at={at("commander")} out={at("kuyili")}>COMMANDER</Text>
        <Text x={540} y={200} size={120} bg={KUYILI} color="white" at={at("kuyili")}>KUYILI</Text>
        <Burst x={540} y={850} at={at("kuyili")} color="yellow" r={240} />
        <Sfx name="ding" at={at("kuyili")} volume={0.4} />
      </>
    ),
    // 9: But here's the part everybody gets wrong.
    ({ at }) => (
      <Shake at={at("wrong")} amp={16}>
        <Kuyili x={540} y={780} s={1.2} />
        {[130, 300, 780, 950].map((px, k) => (
          <Person key={px} x={px} y={1170} size={0.45} color={["blue", "green", "teal", "purple"][k]} mood="happy" at={at("everybody") + k * 0.07} />
        ))}
        <Text x={540} y={210} size={90} bg="card" out={at("wrong")}>BUT...</Text>
        <Mark kind="cross" x={540} y={760} size={240} at={at("wrong")} />
        <Text x={540} y={210} size={110} bg="red" color="white" at={at("wrong")}>WRONG!</Text>
        <Sfx name="error" at={at("wrong")} volume={0.45} />
      </Shake>
    ),
    // 10: In 1780, she retook Sivaganga. That's 77 years before 1857.
    ({ at }) => (
      <>
        <FadeIn out={at("that's")}>
          <Palace x={540} y={1080} s={0.85} flag={SAREE} flagAt={at("retook")} />
          <Queen x={880} y={1060} s={0.6} at={at("retook")} />
          <Burst x={540} y={600} at={at("retook")} color="yellow" r={260} />
          <Text x={540} y={190} size={120} bg="yellow" at={0.05}>1780</Text>
          <Text x={540} y={1290} size={64} bg="green" color="white" at={at("sivaganga")}>SIVAGANGA BACK</Text>
        </FadeIn>
        <FadeIn at={at("that's")}>
          <Box x={540} y={960} w={880} h={24} r={12} color="ink" depth={0} />
          <Box x={200} y={960} w={60} h={60} r={30} color={SAREE} depth={4} />
          <Box x={880} y={960} w={60} h={60} r={30} color={JHANSI} depth={4} at={at("1857")} />
          <Queen x={200} y={740} s={0.6} />
          <Jhansi x={880} y={740} s={0.6} at={at("1857")} />
          <Text x={200} y={1080} size={64} bg="card">1780</Text>
          <Text x={880} y={1080} size={64} bg="card" at={at("1857")}>1857</Text>
          <Arrow from={[250, 900]} to={[830, 900]} at={at("years")} dur={0.8} color="red" bend={-80} />
          <Counter x={540} y={560} from={0} to={77} dur={0.8} size={130} bg="yellow" at={at("77")} />
          <Text x={540} y={1240} size={72} bg="red" color="white" at={at("years")}>YEARS EARLIER</Text>
        </FadeIn>
        <Sfx name="success" at={at("retook")} volume={0.4} />
        <Sfx name="tick" at={at("77")} volume={0.4} />
      </>
    ),
    // 11: The Kuyili armoury attack comes from Tamil folk ballads and oral tradition, not a British record.
    ({ at }) => (
      <>
        <Kuyili x={270} y={520} s={0.7} />
        <Armoury x={760} y={530} w={340} h={280} at={at("armoury")} />
        <Arrow from={[390, 560]} to={[570, 560]} at={at("attack")} color="red" />
        <Text x={540} y={200} size={80} bg="card" out={at("tamil")}>THE ATTACK</Text>
        <Text x={540} y={200} size={80} bg="yellow" at={at("tamil")}>TAMIL FOLK SONGS</Text>
        <Person x={230} y={1020} size={0.65} color="teal" mood="happy" at={at("folk")} />
        <Note x={400} y={860} size={150} at={at("ballads")} color="purple" />
        <Note x={500} y={1040} size={120} at={at("ballads") + 0.15} color="orange" />
        <Text x={250} y={1250} size={56} bg="card" at={at("oral")}>ORAL TRADITION</Text>
        <Book x={790} y={1030} w={260} h={300} color="gray" label={<>BRITISH<br />RECORD</>} size={46} at={at("british")} />
        <Mark kind="cross" x={790} y={1030} size={170} at={at("record")} />
        <Sfx name="error" at={at("record")} volume={0.35} />
      </>
    ),
    // 12: Those songs say she set herself on fire and crawled in. Boom.
    ({ at }) => (
      <Shake at={at("boom")} amp={20} dur={0.5}>
        <Ground />
        <Note x={170} y={460} size={150} color="purple" />
        <Note x={920} y={460} size={150} color="orange" />
        <Text x={540} y={200} size={84} bg="yellow" out={at("boom")}>THE SONGS SAY</Text>
        <Armoury x={790} y={960} w={360} h={330} out={at("boom") + 0.1} />
        <Move at={at("crawled")} dur={0.5} dx={300} dy={40}>
          <Kuyili x={300} y={940} s={1.0} mood="shock" out={at("boom")} />
          <Fire x={300} y={1010} size={210} at={at("fire")} out={at("boom")} />
        </Move>
        <Burst x={790} y={950} at={at("boom")} color="orange" r={330} />
        <Fire x={790} y={1000} size={340} at={at("boom")} />
        <Text x={540} y={210} size={130} bg="red" color="white" at={at("boom")}>BOOM!</Text>
        <Sfx name="whoosh" at={at("fire")} volume={0.35} />
        <Sfx name="clunk" at={at("boom")} volume={0.6} />
      </Shake>
    ),
    // 13: So when someone asks who the first queen was,
    //     (loops into line 0: "Jhansi ki Rani wasn't the first queen...")
    ({ at }) => (
      <>
        <Opening />
        <Float amp={10}>
          <Icon name="question" x={900} y={480} size={130} color="purple" at={at("asks")} />
        </Float>
        <Text x={540} y={200} size={84} bg="card" at={at("first")}>FIRST QUEEN?</Text>
      </>
    ),
  ],
});
