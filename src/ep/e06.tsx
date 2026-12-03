// e06 "Khandav van ki aag mein Agni ne chaar nanhe pakshiyon ko kyun nahi jalaya?"
// Hero prop: a nest with four yellow chicks (the Sharngaka brothers), sitting on a tree with flames around it.
// Friends: Jarita (their teal mother bird), Agni (red, with a flame on his head), Rishi Mandapal (their father),
// Arjun (with a bow), Krishna (with a chakra), a rat hole, a rat, a hawk and the Adi Parva book.
import React from "react";
import { Arrow, Box, Bubble, Burst, Counter, defineEpisode, FadeIn, Float, Icon, Mark, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e06.json";

const WOOD = "#8B5A2B";
const SOIL = "#B07A45";
const BEAK = "#FF8A1F";
const HAWK = "#9A6B44";

// Rotates its children around (x, y).
const Tilt: React.FC<{ x: number; y: number; deg: number; children: React.ReactNode }> = ({ x, y, deg, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `rotate(${deg}deg)`, transformOrigin: `${x}px ${y}px` }}>{children}</div>
);

// Mirrors its children left-right around x.
const Flip: React.FC<{ x: number; on?: boolean; children: React.ReactNode }> = ({ x, on = true, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: on ? "scaleX(-1)" : undefined, transformOrigin: `${x}px 0px` }}>{children}</div>
);

// A flickering flame. (x, y) is the middle of its base.
const Flame: React.FC<{ x: number; y: number; s?: number; at?: number; out?: number; ph?: number }> = ({ x, y, s = 1, at = 0.05, out, ph = 0 }) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at, out);
  if (sc <= 0.001) return null;
  const w = 130 * s, h = 190 * s, f = Math.sin(t * 11 + ph) * 0.08;
  return (
    <svg viewBox="0 0 100 150" style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, overflow: "visible",
      transformOrigin: "50% 100%", transform: `scale(${sc * (1 - f * 0.5)}, ${sc * (1 + f)})` }}>
      <path d="M50 2 C68 40 98 58 92 102 C88 134 68 148 50 148 C32 148 12 134 8 102 C2 62 34 50 40 22 C46 36 50 40 50 2 Z" fill="#FF5A1F" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M50 60 C62 82 78 96 72 118 C68 134 58 140 50 140 C42 140 30 134 28 118 C24 98 42 86 50 60 Z" fill="#FFD43B" />
    </svg>
  );
};

// A row of flames along the bottom edge (around the tree).
const FireRow: React.FC<{ at?: number; s?: number; xs?: number[]; y?: number }> = ({ at = 0.05, s = 1, xs = [110, 250, 830, 970], y = 1360 }) => (
  <>{xs.map((x, k) => <Flame key={k} x={x} y={y} s={s * (k % 2 ? 0.85 : 1.1)} ph={k * 1.7} at={at + k * 0.06} />)}</>
);

// One chick. mood "shock" = wide eyes; sing = beak open.
const Chick: React.FC<{ x: number; y: number; s?: number; mood?: "calm" | "shock"; sing?: boolean; at?: number; out?: number }> = ({ x, y, s = 1, mood = "calm", sing, at = 0.05, out }) => {
  const th = useTheme();
  return (
    <>
      <Box x={x - 58 * s} y={y + 12 * s} w={34 * s} h={50 * s} r={17 * s} color="orange" depth={3} rot={20} at={at} out={out} />
      <Box x={x + 58 * s} y={y + 12 * s} w={34 * s} h={50 * s} r={17 * s} color="orange" depth={3} rot={-20} at={at} out={out} />
      <Box x={x} y={y} w={110 * s} h={120 * s} r={52 * s} color="yellow" depth={5} at={at} out={out}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {mood === "shock"
            ? <><circle cx={33} cy={38} r={12} fill="#fff" stroke={th.ink} strokeWidth={4} /><circle cx={67} cy={38} r={12} fill="#fff" stroke={th.ink} strokeWidth={4} />
              <circle cx={33} cy={38} r={5} fill={th.ink} /><circle cx={67} cy={38} r={5} fill={th.ink} /></>
            : <><circle cx={34} cy={38} r={7} fill={th.ink} /><circle cx={66} cy={38} r={7} fill={th.ink} /></>}
          {sing
            ? <><polygon points="38,52 62,52 50,62" fill={BEAK} stroke={th.ink} strokeWidth={3} /><polygon points="40,70 60,70 50,80" fill={BEAK} stroke={th.ink} strokeWidth={3} />
              <rect x={42} y={61} width={16} height={9} fill={th.ink} /></>
            : <polygon points="38,54 62,54 50,70" fill={BEAK} stroke={th.ink} strokeWidth={3} strokeLinejoin="round" />}
        </svg>
      </Box>
      <Box x={x} y={y - 66 * s} w={14 * s} h={30 * s} r={7 * s} color="orange" depth={2} at={at} out={out} />
    </>
  );
};

// The hero: a nest with n chicks. (x, y) is the centre of the nest bowl.
const Nest: React.FC<{ x: number; y: number; s?: number; n?: number; mood?: "calm" | "shock"; sing?: (k: number) => boolean; hop?: (k: number) => number; chickAt?: (k: number) => number; at?: number; out?: number }> = ({
  x, y, s = 1, n = 4, mood = "calm", sing, hop, chickAt, at = 0.05, out,
}) => (
  <>
    {Array.from({ length: n }, (_, k) => (
      <Chick key={k} x={x + (k - (n - 1) / 2) * 112 * s} y={y - 80 * s - (hop ? hop(k) : 0)} s={s} mood={mood} sing={sing?.(k)} at={chickAt ? chickAt(k) : at + k * 0.05} out={out} />
    ))}
    <Box x={x} y={y} w={500 * s} h={120 * s} r={60 * s} color={WOOD} depth={8} at={at} out={out}>
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <path d="M8 12 L30 18 M26 8 L52 16 M48 10 L74 18 M70 8 L92 16 M14 22 L40 26 M56 22 L84 26" stroke="#5E3A18" strokeWidth={2.5} strokeLinecap="round" />
      </svg>
    </Box>
  </>
);

// A tree trunk with a branch fork for the nest. Top of trunk at y.
const Trunk: React.FC<{ x: number; y: number; h: number; at?: number }> = ({ x, y, h, at = 0.05 }) => (
  <>
    <Box x={x} y={y + h / 2} w={110} h={h} r={20} color={WOOD} at={at} />
    <Box x={x - 150} y={y + 30} w={260} h={44} r={22} color={WOOD} rot={-20} depth={6} at={at} />
    <Box x={x + 150} y={y + 30} w={260} h={44} r={22} color={WOOD} rot={20} depth={6} at={at} />
  </>
);

// A green tree (forest), with optional flames on it.
const Tree: React.FC<{ x: number; y: number; s?: number; fireAt?: number; at?: number }> = ({ x, y, s = 1, fireAt, at = 0.05 }) => (
  <>
    <Box x={x} y={y + 150 * s} w={60 * s} h={220 * s} r={14 * s} color={WOOD} depth={6} at={at} />
    <Box x={x} y={y} w={210 * s} h={240 * s} r={100 * s} color="green" depth={8} at={at} />
    {fireAt !== undefined && <Flame x={x} y={y + 60 * s} s={1.2 * s} at={fireAt} ph={x} />}
  </>
);

// A big bird facing right. flap = wing angle; tears = blue drops falling from the eye.
const Bird: React.FC<{ x: number; y: number; s?: number; color?: string; flap?: number; tears?: boolean; fierce?: boolean; at?: number; out?: number }> = ({
  x, y, s = 1, color = "teal", flap = 0, tears, fierce, at = 0.05, out,
}) => {
  const th = useTheme(), { t } = useScene(), hx = x + 130 * s, hy = y - 110 * s;
  return (
    <>
      <Box x={x - 160 * s} y={y - 10 * s} w={120 * s} h={60 * s} r={20 * s} color={color} rot={-25} depth={6} at={at} out={out} />
      <Box x={x} y={y} w={280 * s} h={200 * s} r={100 * s} color={color} at={at} out={out} />
      <Box x={hx} y={hy} w={150 * s} h={140 * s} r={64 * s} color={color} depth={8} at={at} out={out}>
        <svg viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {fierce && <path d="M40 22 L72 34" stroke={th.ink} strokeWidth={8} strokeLinecap="round" />}
          <circle cx={56} cy={42} r={9} fill={th.ink} />
        </svg>
      </Box>
      {usePop(at, out) > 0.001 && (
        <svg viewBox="0 0 100 60" style={{ position: "absolute", left: hx + 60 * s, top: hy - 18 * s, width: 90 * s, height: 54 * s, overflow: "visible" }}>
          <path d={fierce ? "M2 6 L90 18 Q96 40 76 52 L70 34 L2 40 Z" : "M2 6 L96 28 L2 50 Z"} fill={fierce ? "#FFD43B" : BEAK} stroke={th.ink} strokeWidth={6} strokeLinejoin="round" />
        </svg>
      )}
      {tears && [0, 1].map((k) => {
        const p = ((t * 1.2 + k * 0.5) % 1);
        return <div key={k} style={{ position: "absolute", left: hx + 10 * s - 12, top: hy + 20 * s + p * 140 * s, width: 24, height: 32, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#4DA3FF", opacity: 1 - p, border: `3px solid ${th.ink}` }} />;
      })}
      <Tilt x={x - 20 * s} y={y - 40 * s} deg={flap}>
        <Box x={x - 20 * s} y={y - 10 * s} w={230 * s} h={100 * s} r={50 * s} color={color} depth={6} at={at} out={out}>
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.12)" }} />
        </Box>
      </Tilt>
    </>
  );
};

// A rat facing right.
const Rat: React.FC<{ x: number; y: number; s?: number; at?: number; out?: number }> = ({ x, y, s = 1, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out);
  return (
    <>
      {sc > 0.001 && (
        <svg width={160 * s} height={80 * s} style={{ position: "absolute", left: x - 230 * s, top: y - 20 * s, overflow: "visible" }}>
          <path d={`M${150 * s} ${30 * s} Q${70 * s} ${80 * s} ${10 * s} ${20 * s}`} fill="none" stroke="#E58AA8" strokeWidth={12 * s} strokeLinecap="round" />
        </svg>
      )}
      <Box x={x} y={y} w={190 * s} h={110 * s} r={55 * s} color="gray" at={at} out={out} />
      <Box x={x + 70 * s} y={y - 70 * s} w={50 * s} h={50 * s} r={25 * s} color="pink" depth={4} at={at} out={out} />
      <Box x={x + 100 * s} y={y - 20 * s} w={100 * s} h={80 * s} r={36 * s} color="gray" depth={6} at={at} out={out}>
        <svg viewBox="0 0 100 80" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          <circle cx={50} cy={32} r={8} fill={th.ink} />
          <circle cx={92} cy={46} r={9} fill="#E58AA8" />
        </svg>
      </Box>
    </>
  );
};

// A rat hole: a soil mound with a dark opening. (x, y) is the middle of its base. eyes = glowing eye pairs inside.
const Hole: React.FC<{ x: number; y: number; s?: number; eyes?: number; eyesAt?: number; dirt?: number; at?: number }> = ({ x, y, s = 1, eyes = 0, eyesAt = 0, dirt = 0, at = 0.05 }) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at);
  if (sc <= 0.001) return null;
  const w = 420 * s, h = 220 * s, spots = [[-60, -10], [40, -40], [20, 20]];
  return (
    <svg viewBox="0 0 420 220" style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, overflow: "visible", transformOrigin: "50% 100%", transform: `scale(${sc})` }}>
      <path d="M6 216 Q30 30 210 20 Q390 30 414 216 Z" fill={SOIL} stroke={th.ink} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={210} cy={170} rx={110} ry={60} fill="#1B1B22" stroke={th.ink} strokeWidth={6} />
      {spots.slice(0, eyes).map(([dx, dy], k) => t >= eyesAt + k * 0.25 && (
        <g key={k}><circle cx={210 + dx - 12} cy={170 + dy} r={8} fill="#FFD43B" /><circle cx={210 + dx + 12} cy={170 + dy} r={8} fill="#FFD43B" /></g>
      ))}
      {dirt > 0 && <path d={`M90 ${216 - 120 * dirt} Q210 ${170 - 150 * dirt} 330 ${216 - 120 * dirt} L330 216 L90 216 Z`} fill="#7A4E26" stroke={th.ink} strokeWidth={6} />}
    </svg>
  );
};

// Agni: red, with a flame on his head.
const Agni: React.FC<{ x: number; y: number; s?: number; mood?: "happy" | "sad" | "shock" | "neutral"; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out }) => (
  <>
    <Flame x={x} y={y - 150 * s} s={1.3 * s} at={at} out={out} />
    <Person x={x} y={y} size={s} color="red" mood={mood} at={at} out={out} />
  </>
);

// A rishi: orange robe, white beard, hair bun.
const Rishi: React.FC<{ x: number; y: number; s?: number; mood?: "happy" | "sad" | "shock" | "neutral"; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out }) => (
  <>
    <Box x={x} y={y - 200 * s} w={70 * s} h={50 * s} r={22 * s} color="gray" depth={4} at={at} out={out} />
    <Person x={x} y={y} size={s} color="orange" mood={mood} at={at} out={out} />
    <Box x={x} y={y - 62 * s} w={110 * s} h={80 * s} r={36 * s} color="white" depth={4} at={at} out={out} />
  </>
);

// A crown on a Person's head.
const Crown: React.FC<{ x: number; y: number; s: number; at?: number; out?: number }> = ({ x, y, s, at = 0.05, out }) => (
  <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color="yellow" depth={4} at={at} out={out} />
);

// A bow standing next to Arjun.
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

// A spinning chakra.
const Chakra: React.FC<{ x: number; y: number; size: number; at?: number }> = ({ x, y, size, at = 0.05 }) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at);
  if (sc <= 0.001) return null;
  return (
    <svg viewBox="0 0 100 100" style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${sc}) rotate(${t * 360}deg)` }}>
      <circle cx={50} cy={50} r={44} fill="#FFD43B" stroke={th.ink} strokeWidth={6} />
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k / 8) * Math.PI * 2;
        return <line key={k} x1={50} y1={50} x2={50 + Math.cos(a) * 40} y2={50 + Math.sin(a) * 40} stroke={th.ink} strokeWidth={5} />;
      })}
      <circle cx={50} cy={50} r={12} fill="#FF5A1F" stroke={th.ink} strokeWidth={5} />
    </svg>
  );
};

const Arjun: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} />
    <Person x={x} y={y} size={s} color="green" mood="neutral" at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

const Krishna: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="blue" mood="neutral" at={at} />
    <Crown x={x} y={y} s={s} at={at} />
    <Box x={x + 30 * s} y={y - 240 * s} w={26 * s} h={70 * s} r={13 * s} color="green" depth={3} rot={20} at={at} />
    <Chakra x={x - 150 * s} y={y - 60 * s} size={130 * s} at={at + 0.15} />
  </>
);

// A granth (book) standing up, with a spine.
const Book: React.FC<{ x: number; y: number; color: string; label: React.ReactNode; at?: number; out?: number }> = ({ x, y, color, label, at = 0.05, out }) => (
  <Box x={x} y={y} w={360} h={480} r={24} color={color} label={label} labelSize={64} at={at} out={out}>
    <Box x={30} y={240} w={30} h={480} r={0} color="black" depth={0} at={at} out={out} />
  </Box>
);

// The opening (and closing) picture: the nest on a tree, fire all around.
const Opening: React.FC = () => (
  <>
    <Trunk x={540} y={870} h={480} />
    <Float amp={8}><Nest x={540} y={830} s={1.15} /></Float>
    <FireRow />
  </>
);

export default defineEpisode({
  id: "e06",
  timing,
  accent: "orange",
  scenes: [
    // 0: Agni sab kuch kyun kha jaata hai? Shuruaat ek rishi ke shaap se... par chaar bachche bach gaye?
    ({ at }) => (
      <>
        <Opening />
        <Agni x={880} y={420} s={0.6} />
        <Text x={400} y={200} size={84} bg="red" color="white">AGNI</Text>
        <Text x={400} y={330} size={60} bg="card" at={at("sab")}>sab kuch khaaye?</Text>
        <Rishi x={150} y={770} s={0.6} at={at("rishi")} />
        <Text x={340} y={560} size={60} bg="purple" color="white" at={at("shaap")}>RISHI KA SHAAP</Text>
        <Burst x={540} y={720} at={at("chaar")} color="yellow" r={320} />
        <Text x={880} y={1100} size={88} bg="yellow" at={at("chaar")}>4</Text>
        <Mark kind="check" x={880} y={940} size={100} at={at("bach")} />
        <Sfx name="pop" at={at("chaar")} volume={0.4} />
      </>
    ),
    // 1: Socho, poora Khandav van jal raha hai. Dhoo dhoo! Tum ghonsle mein ho, aur pankh abhi nikle nahi.
    ({ at }) => {
      const xs = [140, 340, 540, 740, 940];
      return (
        <Shake at={at("dhoo")} amp={12} dur={0.8}>
          {xs.map((x, k) => <Tree key={k} x={x} y={430 + (k % 2) * 70} s={0.85} fireAt={at("jal") + k * 0.12} />)}
          <Text x={540} y={170} size={72} bg="green" color="white" at={at("khandav")}>KHANDAV VAN</Text>
          <Text x={540} y={770} size={96} bg="orange" at={at("dhoo")}>DHOO DHOO!</Text>
          <Nest x={540} y={1110} s={1} at={at("ghonsle")} mood="shock" />
          <Text x={370} y={1280} size={60} bg="card" at={at("pankh")}>PANKH?</Text>
          <Mark kind="cross" x={600} y={1280} size={96} at={at("nahi")} />
          <Sfx name="whoosh" at={at("dhoo")} volume={0.5} />
        </Shake>
      );
    },
    // 2: Bhaagoge? Nope. Jo bhaagta hai, use Arjun ke baan aur Krishna rok dete hain.
    ({ at, t }) => (
      <Shake at={at("nope")} amp={14}>
        <Chick x={360 + tween(t, 0.05, Math.max(0.3, at("nope")), -60, 60)} y={600} s={2.1} mood="shock" />
        <Text x={540} y={250} size={80} bg="card">BHAAGOGE?</Text>
        <Mark kind="cross" x={820} y={470} size={120} at={at("nope")} />
        <Text x={820} y={630} size={88} bg="red" color="white" at={at("nope")}>NOPE</Text>
        <Arjun x={190} y={1110} s={0.8} at={at("arjun")} />
        <Arrow from={[330, 1010]} to={[400, 790]} at={at("baan")} dur={0.35} color="green" width={14} />
        <Krishna x={880} y={1110} s={0.8} at={at("krishna")} />
        <Arrow from={[760, 1010]} to={[540, 790]} at={at("rok")} dur={0.35} color="blue" width={14} />
        <Sfx name="error" at={at("nope")} volume={0.5} />
      </Shake>
    ),
    // 3: Maa Jarita ke saamne chaar bachche hain, aur woh unhe utha kar ud nahi sakti.
    ({ at, t }) => {
      const lift = t > at("utha") && t < at("nahi") ? -Math.abs(Math.sin((t - at("utha")) * 9)) * 40 : 0;
      return (
        <>
          <Bird x={480} y={560 + lift} s={1.15} color="teal" flap={t > at("utha") && t < at("nahi") ? Math.sin(t * 20) * 25 : 0} />
          <Text x={540} y={180} size={80} bg="teal" color="white" at={at("jarita")}>MAA JARITA</Text>
          <Nest x={540} y={1150} s={1.05} chickAt={(k) => at("chaar") + k * 0.15} />
          <Text x={170} y={900} size={96} bg="yellow" at={at("chaar")}>4</Text>
          <Mark kind="cross" x={880} y={900} size={120} at={at("nahi")} />
          <Sfx name="error" at={at("nahi")} volume={0.35} />
        </>
      );
    },
    // 4: Woh kehti hai, "Is choohe ke bil mein chhup jao, main upar mitti daal dungi."
    ({ at, t }) => {
      const d = at("mitti");
      return (
        <>
          <Bird x={270} y={470} s={0.85} color="teal" />
          <Bubble x={760} y={300} w={460} h={170} size={64} tail="left" at={at("bil")}>BIL MEIN!</Bubble>
          <Nest x={290} y={1200} s={0.8} />
          <Hole x={790} y={1320} s={1} at={at("choohe")} dirt={tween(t, at("daal"), 0.8, 0, 1)} />
          <Arrow from={[420, 1020]} to={[700, 1110]} at={at("chhup")} bend={60} color="ink" width={12} />
          {[0, 1, 2, 3, 4].map((k) => {
            const y = tween(t, d + k * 0.12, 0.5, 620, 1150);
            return <Box key={k} x={700 + k * 45} y={y} w={44} h={44} r={12} color="#7A4E26" depth={4} at={d + k * 0.12} out={d + k * 0.12 + 0.5} />;
          })}
          <Text x={790} y={560} size={72} bg="orange" at={at("mitti")}>MITTI</Text>
          <Sfx name="pop" at={at("bil")} volume={0.35} />
        </>
      );
    },
    // 5: Bachche kehte hain, "Nahi. Andar chooha kha gaya toh?"
    ({ at, t }) => {
      const shakeHead = (k: number) => (t > at("nahi") && t < at("nahi") + 0.8 ? Math.sin(t * 30 + k) * 6 : 0);
      return (
        <>
          <Nest x={540} y={620} s={1.15} mood="shock" hop={shakeHead} />
          <Bubble x={540} y={250} w={420} h={160} size={80} at={at("nahi")}>NAHI!</Bubble>
          <Hole x={540} y={1330} s={1.1} />
          <Rat x={520} y={1050 + tween(t, at("chooha"), 0.3, 120, 0)} s={1} at={at("chooha")} />
          <Text x={200} y={900} size={80} bg="red" color="white" at={at("kha")}>KHA?</Text>
          <Icon name="question" x={880} y={900} size={150} at={at("toh")} />
          <Sfx name="buzz" at={at("nahi")} volume={0.35} />
        </>
      );
    },
    // 6: Maa kehti hai, choohe ko baaz le gaya. Bachche phir bhi nahi maante. Andar aur bhi ho sakte hain.
    ({ at, t }) => {
      const go = at("gaya"), fx = tween(t, go, 0.9, 0, 420), fy = tween(t, go, 0.9, 0, -60);
      return (
        <>
          <Bird x={230 + fx} y={420 + fy} s={0.85} color={HAWK} fierce flap={Math.sin(t * 9) * 22} />
          <Rat x={240 + fx} y={600 + fy} s={0.6} at={at("choohe")} />
          <Text x={640} y={780} size={72} bg="card" at={at("baaz")}>BAAZ</Text>
          <Hole x={290} y={1330} s={0.95} eyes={3} eyesAt={at("andar")} />
          <Text x={290} y={960} size={64} bg="yellow" at={at("aur")}>AUR BHI?</Text>
          <Nest x={790} y={1220} s={0.75} mood="shock" at={at("bachche")} />
          <Mark kind="cross" x={790} y={960} size={110} at={at("nahi")} />
          <Sfx name="whoosh" at={go} volume={0.4} />
        </>
      );
    },
    // 7: Aakhir bachchon ke kehne par, roti hui maa ud jaati hai.
    ({ at, t }) => {
      const up = tween(t, at("ud"), 1, 0, -380);
      return (
        <>
          <Bird x={500} y={620 + up} s={1.1} color="teal" tears={t > at("roti") - 0.1} flap={t > at("ud") ? Math.sin(t * 18) * 30 : 0} />
          <Nest x={540} y={1200} s={1.05} mood="shock" />
          <Text x={540} y={940} size={64} bg="card" at={at("bachchon")}>"JAO MAA"</Text>
          <Text x={230} y={180} size={72} bg="teal" color="white" at={at("ud")}>UD GAYI</Text>
          <Sfx name="whoosh" at={at("ud")} volume={0.35} />
        </>
      );
    },
    // 8: Ab lapten saamne hain. Aur chaaron bhai, ek ek karke, Agni ki stuti karne lagte hain.
    ({ at, t }) => {
      const e = at("ek"), step = Math.max(0.25, (at("agni") - e) / 3);
      const singAt = (k: number) => e + k * step;
      return (
        <>
          <Agni x={540} y={420} s={0.75} at={at("agni")} />
          <Text x={850} y={300} size={72} bg="yellow" at={at("stuti")}>STUTI</Text>
          <Nest x={540} y={1060} s={1.15} sing={(k) => t > singAt(k)} hop={(k) => (t > singAt(k) ? Math.abs(Math.sin((t - singAt(k)) * 8)) * 16 : 0)} />
          {[0, 1, 2, 3].map((k) => <Burst key={k} x={540 + (k - 1.5) * 129} y={890} at={singAt(k)} color="yellow" r={70} />)}
          <Flame x={120} y={1360} s={1.6} at={at("lapten")} />
          <Flame x={960} y={1360} s={1.6} at={at("lapten") + 0.1} ph={2} />
          <Flame x={250} y={1360} s={1.1} at={at("saamne")} ph={4} />
          <Flame x={830} y={1360} s={1.1} at={at("saamne") + 0.1} ph={5} />
          <Text x={210} y={560} size={64} bg="orange" at={at("lapten")}>LAPTEN!</Text>
          <Sfx name="ding" at={at("stuti")} volume={0.35} />
        </>
      );
    },
    // 9: Par yahin log galti karte hain. Yeh sirf achanak hua chamatkar nahi tha.
    ({ at, t }) => (
      <Shake at={at("galti")} amp={14}>
        <Float amp={8}><Nest x={540} y={760} s={1.2} /></Float>
        <Person x={150} y={1150} size={0.7} color="green" mood={t > at("galti") ? "shock" : "neutral"} />
        <Person x={930} y={1150} size={0.7} color="purple" mood={t > at("galti") ? "shock" : "neutral"} />
        <Text x={540} y={250} size={110} bg="red" color="white" at={at("galti")}>GALTI</Text>
        <Text x={540} y={1080} size={64} bg="card" at={at("chamatkar")}>sirf chamatkar?</Text>
        <Mark kind="cross" x={540} y={1250} size={110} at={at("nahi")} />
        <Sfx name="error" at={at("galti")} volume={0.4} />
      </Shake>
    ),
    // 10: Unke pita, Rishi Mandapal, pehle hi Agni ki stuti karke bachchon ki raksha maang chuke the.
    ({ at }) => (
      <>
        <Rishi x={250} y={1060} s={0.95} />
        <Text x={250} y={720} size={60} bg="orange" at={at("mandapal")}>MANDAPAL</Text>
        <Text x={540} y={180} size={72} bg="card" at={at("pehle")}>PEHLE HI</Text>
        <Agni x={830} y={1060} s={0.95} at={at("agni")} />
        <Arrow from={[400, 960]} to={[680, 960]} at={at("stuti")} bend={-60} color="orange" width={14} />
        <Nest x={540} y={500} s={0.6} at={at("bachchon")} />
        <Text x={540} y={330} size={64} bg="green" color="white" at={at("raksha")}>RAKSHA</Text>
        <Mark kind="check" x={760} y={330} size={90} at={at("maang")} />
        <Sfx name="ding" at={at("raksha")} volume={0.35} />
      </>
    ),
    // 11: Agni ne haan kaha tha. Aur ab bachchon ki stuti se bhi woh prasann hue.
    ({ at, t }) => (
      <>
        <Float amp={8}><Agni x={540} y={760} s={1.1} mood={t > at("prasann") ? "happy" : "neutral"} /></Float>
        <Text x={240} y={300} size={88} bg="green" color="white" at={at("haan")}>HAAN</Text>
        <Mark kind="check" x={240} y={460} size={110} at={at("haan")} />
        <Nest x={540} y={1250} s={0.75} at={at("bachchon")} sing={() => t > at("stuti")} />
        <Text x={850} y={300} size={72} bg="yellow" at={at("prasann")}>PRASANN</Text>
        <Burst x={540} y={600} at={at("prasann")} color="yellow" r={320} />
        <Sfx name="success" at={at("prasann")} volume={0.4} />
      </>
    ),
    // 12: Agni ne unhe chhod diya. Mahabharat ke Adi Parva mein Khandav se sirf chhe bachne wale gine gaye hain.
    ({ at, t }) => {
      const m = at("mahabharat"), part = tween(t, at("chhod"), 0.6, 0, 1);
      const slots = [[650, 0], [790, 0], [930, 0], [650, 1], [790, 1], [930, 1]] as const;
      return (
        <>
          <FadeIn out={m - 0.1}>
            <Nest x={540} y={760} s={1.15} />
            <Flame x={540 - 120 - part * 300} y={1300} s={1.5} />
            <Flame x={540 + 120 + part * 300} y={1300} s={1.5} ph={2} />
            <Mark kind="check" x={540} y={400} size={130} at={at("chhod")} />
            <Text x={540} y={220} size={80} bg="green" color="white" at={at("chhod")}>CHHOD DIYA</Text>
          </FadeIn>
          <Book x={270} y={720} color="orange" label={<>Adi<br />Parva</>} at={m} />
          <Text x={270} y={370} size={60} bg="card" at={m}>MAHABHARAT</Text>
          <Text x={790} y={1220} size={60} bg="card" at={at("khandav")}>KHANDAV SE</Text>
          <Counter x={790} y={430} size={130} bg="yellow" from={0} to={6} dur={0.6} at={at("chhe")} />
          {slots.map(([x, r], k) => (k < 4
            ? <Chick key={k} x={x} y={700 + r * 220} s={0.95} at={at("gine") + k * 0.12} />
            : <Person key={k} x={x} y={700 + r * 220} size={0.45} color={k === 4 ? "purple" : "green"} mood="neutral" at={at("gine") + k * 0.12} />))}
          <Sfx name="ding" at={at("chhe")} volume={0.4} />
        </>
      );
    },
    // 13: Unmein se chaar yahi nanhe pakshi the. Toh jab agli baar koi tumse pooche ki...
    //     (loops into line 0: "Agni sab kuch kyun kha jaata hai?")
    ({ at }) => (
      <>
        <Opening />
        <Burst x={540} y={720} at={at("chaar")} color="yellow" r={340} />
        <FadeIn out={at("ki")}>
          <Text x={540} y={300} size={96} bg="yellow" at={at("chaar")}>YAHI 4</Text>
          <Text x={540} y={450} size={64} bg="card" at={at("nanhe")}>NANHE PAKSHI</Text>
          <Person x={160} y={640} size={0.6} color="green" mood="neutral" at={at("koi")} />
          <Icon name="question" x={920} y={640} size={130} at={at("pooche")} />
        </FadeIn>
      </>
    ),
  ],
});
