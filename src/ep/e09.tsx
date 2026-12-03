// e09 "Lakshman Rekha Valmiki Ramayan mein hai ya nahi?"
// Hero prop: the kutiya in the jungle with the glowing Lakshman Rekha drawn in front of it (the myth).
// When the myth is busted the Rekha turns grey and dashed.
// Friends: Sita (pink, crowned), Lakshman (orange, crowned, with a bow), Ram (blue), a rakshas (horned),
// Maricha the golden deer, Ravan as a sanyasi, the Valmiki Ramayan granth, a storyteller, a creator's
// phone, a teer (arrow) and the heart of bharosa that breaks.
import React from "react";
import { Arrow, Bar, Box, Bubble, Burst, defineEpisode, FadeIn, Float, FONT, Icon, Mark, Move, Person, Phone, Sfx, Shake, Text, tween, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e09.json";

const WOOD = "#8B5A2B";
const LEAF = "#2E8B5E";
const GLOW = "#FF9A1F";
const GOLD = "#E8B33A";
const DEMON = "#4E7A3A";
const HEART = "#E0457B";
type Mood = "happy" | "sad" | "shock" | "neutral";

// A jungle tree. (x, y) is the centre of the leaves.
const Tree: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x} y={y + 150 * s} w={56 * s} h={220 * s} r={14 * s} color={WOOD} depth={6} at={at} />
    <Box x={x} y={y} w={200 * s} h={230 * s} r={96 * s} color={LEAF} depth={8} at={at} />
  </>
);

// A grass hut. (x, y) is the centre of its walls.
const Kutiya: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => {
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

// The Lakshman Rekha: a glowing arc on the ground. (x, y) is the middle of its ends, w its width.
// It draws itself in from `at`. From `fake` on it turns grey and dashed (the myth is busted).
const Rekha: React.FC<{ x: number; y: number; w?: number; at?: number; draw?: number; fake?: number }> = ({ x, y, w = 760, at = 0.05, draw = 0, fake }) => {
  const { t } = useScene();
  if (t < at) return null;
  const p = draw > 0 ? Math.min(1, (t - at) / draw) : 1, dip = w * 0.16;
  const gone = fake !== undefined && t >= fake ? Math.min(1, (t - fake) / 0.3) : 0;
  const pulse = 0.75 + 0.25 * Math.sin(t * 6);
  const d = `M${w * 0.02} 20 Q${w / 2} ${20 + dip * 2} ${w * 0.98} 20`;
  return (
    <svg width={w} height={dip + 60} style={{ position: "absolute", left: x - w / 2, top: y - 20, overflow: "visible" }}>
      <path d={d} fill="none" stroke={GLOW} strokeWidth={46} strokeLinecap="round" opacity={0.35 * pulse * (1 - gone)} pathLength={1} strokeDasharray={`${p} 1`} />
      <path d={d} fill="none" stroke={gone > 0 ? "#9AA0A6" : GLOW} strokeWidth={18} strokeLinecap="round" pathLength={1}
        strokeDasharray={gone > 0 ? "0.04 0.04" : `${p} 1`} opacity={1 - gone * 0.4} />
    </svg>
  );
};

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

const Lakshman: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out }) => (
  <>
    <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} out={out} />
    <Person x={x} y={y} size={s} color="orange" mood={mood} at={at} out={out} />
    <Crown x={x} y={y} s={s} at={at} out={out} />
  </>
);

const Ram: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out }) => (
  <>
    <Person x={x} y={y} size={s} color="blue" mood={mood} at={at} out={out} />
    <Crown x={x} y={y} s={s} at={at} out={out} />
  </>
);

const Sita: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="pink" mood={mood} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

// A rakshas: green, with two horns.
const Rakshas: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x - 55 * s} y={y - 200 * s} w={34 * s} h={80 * s} r={14 * s} color="white" depth={4} rot={-22} at={at} />
    <Box x={x + 55 * s} y={y - 200 * s} w={34 * s} h={80 * s} r={14 * s} color="white" depth={4} rot={22} at={at} />
    <Person x={x} y={y} size={s} color={DEMON} mood="happy" at={at} />
  </>
);

// Ravan in disguise: a sanyasi in an orange robe with a white beard, and a sly grin.
const Sanyasi: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="orange" mood="happy" at={at} />
    <Box x={x} y={y - 30 * s} w={100 * s} h={70 * s} r={34 * s} color="white" depth={3} at={at} />
    <Box x={x} y={y - 196 * s} w={150 * s} h={44 * s} r={22 * s} color="#B3392F" depth={4} at={at} />
  </>
);

// Maricha as the golden deer. (x, y) is the centre of its body.
const Deer: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  return (
    <>
      {[-85, -45, 45, 85].map((dx, k) => <Box key={k} x={x + dx * s} y={y + 100 * s} w={24 * s} h={120 * s} r={10 * s} color={GOLD} depth={4} at={at} />)}
      <Box x={x + 105 * s} y={y - 75 * s} w={48 * s} h={130 * s} r={20 * s} color={GOLD} depth={4} rot={18} at={at} />
      <Box x={x} y={y} w={280 * s} h={120 * s} r={54 * s} color={GOLD} depth={8} at={at}>
        {[[70, 40], [140, 70], [200, 38], [110, 92]].map(([px, py], k) => <Box key={k} x={px * s} y={py * s} w={26 * s} h={26 * s} r={13 * s} color="white" depth={0} at={at} />)}
      </Box>
      {sc > 0.001 && (
        <svg width={160 * s} height={120 * s} style={{ position: "absolute", left: x + 60 * s, top: y - 260 * s, overflow: "visible", transform: `scale(${sc})` }}>
          <path d={`M${50 * s} ${110 * s} L${40 * s} ${40 * s} L${10 * s} ${10 * s} M${40 * s} ${60 * s} L${70 * s} ${20 * s} M${90 * s} ${110 * s} L${110 * s} ${40 * s} L${140 * s} ${12 * s} M${108 * s} ${62 * s} L${80 * s} ${24 * s}`}
            fill="none" stroke={WOOD} strokeWidth={10 * s} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <Box x={x + 135 * s} y={y - 140 * s} w={110 * s} h={80 * s} r={34 * s} color={GOLD} depth={5} at={at}>
        <Box x={74 * s} y={30 * s} w={14 * s} h={14 * s} r={7 * s} color="ink" depth={0} at={at} />
      </Box>
    </>
  );
};

// A granth (book) standing up, with a spine.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number }> = ({ x, y, w = 360, h = 480, color, label, size = 60, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={h} r={24} color={color} label={label} labelSize={size} labelColor="white" at={at}>
    <Box x={w * 0.08} y={h / 2} w={w * 0.08} h={h} r={0} color="black" depth={0} at={at} />
  </Box>
);

// Sound waves ")))" travelling to the right of (x, y).
const Waves: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => {
  const { t } = useScene(), th = useTheme();
  if (t < at) return null;
  return (
    <svg width={200} height={200} style={{ position: "absolute", left: x - 100, top: y - 100, overflow: "visible" }}>
      {[0, 1, 2].map((k) => {
        const o = Math.min(1, Math.max(0, (t - at - k * 0.12) / 0.2)) * (0.6 + 0.4 * Math.sin(t * 8 - k));
        return <path key={k} d={`M${70 + k * 34} ${60 - k * 22} Q${100 + k * 40} 100 ${70 + k * 34} ${140 + k * 22}`} fill="none" stroke={th.ink} strokeWidth={14} strokeLinecap="round" opacity={o} />;
      })}
    </svg>
  );
};

const HEART_PATH = "M50 88 C20 66 4 48 8 28 C12 10 36 4 50 22 C64 4 88 10 92 28 C96 48 80 66 50 88 Z";
const LEFT_HALF = "polygon(0 0, 52% 0, 44% 30%, 56% 50%, 46% 70%, 50% 100%, 0 100%)";
const RIGHT_HALF = "polygon(52% 0, 100% 0, 100% 100%, 50% 100%, 46% 70%, 56% 50%, 44% 30%)";

// A heart. From `breakAt` on it cracks into two halves that fall apart.
const Heart: React.FC<{ x: number; y: number; size?: number; label?: string; at?: number; breakAt?: number }> = ({ x, y, size = 200, label, at = 0.05, breakAt }) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at);
  if (sc <= 0.001) return null;
  const k = breakAt !== undefined ? tween(t, breakAt, 0.5, 0, 1) : 0;
  const half = (clip: string, dir: number) => (
    <div style={{ position: "absolute", inset: 0, clipPath: k > 0 ? clip : undefined, transform: `translate(${dir * k * size * 0.18}px, ${k * size * 0.08}px) rotate(${dir * k * 14}deg)` }}>
      <svg viewBox="0 0 100 100" width={size} height={size} style={{ overflow: "visible" }}>
        <path d={HEART_PATH} fill={HEART} stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      </svg>
    </div>
  );
  return (
    <div style={{ position: "absolute", left: x - size / 2, top: y - size / 2, width: size, height: size, transform: `scale(${sc})` }}>
      {half(LEFT_HALF, -1)}
      {k > 0 && half(RIGHT_HALF, 1)}
      {label && k === 0 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: size * 0.3, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: size * 0.16, color: "#fff" }}>{label}</div>
      )}
    </div>
  );
};

// A teer (arrow) flying in from the right; its tip lands on (x, y) at `at` + 0.3 s.
const Teer: React.FC<{ x: number; y: number; at: number }> = ({ x, y, at }) => {
  const th = useTheme(), { t } = useScene();
  if (t < at) return null;
  const tip = tween(t, at, 0.3, 1200, x), len = 300;
  return (
    <svg width={len + 40} height={80} style={{ position: "absolute", left: tip - 10, top: y - 40, overflow: "visible", transform: "rotate(-8deg)", transformOrigin: "10px 40px" }}>
      <line x1={30} y1={40} x2={len} y2={40} stroke={WOOD} strokeWidth={14} strokeLinecap="round" />
      <polygon points="0,40 44,16 44,64" fill="#9AA0A6" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <polygon points={`${len - 60},40 ${len},10 ${len + 30},10 ${len - 20},40 ${len + 30},70 ${len},70`} fill="#E0457B" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
    </svg>
  );
};

// The opening (and closing) picture: the kutiya in the jungle with the glowing Rekha in front.
const Opening: React.FC<{ fake?: number }> = ({ fake }) => (
  <>
    <Box x={540} y={1300} w={1000} h={80} r={30} color={LEAF} depth={0} />
    <Tree x={150} y={560} s={0.9} />
    <Tree x={930} y={560} s={0.9} />
    <Float amp={8}><Kutiya x={540} y={720} s={1.3} /></Float>
    <Rekha x={540} y={960} w={820} fake={fake} />
  </>
);

export default defineEpisode({
  id: "e09",
  timing,
  flags: { progress: true, chapters: true },
  accent: "orange",
  chapters: [{ line: 0, title: "Rekha ka sach?" }, { line: 1, title: "Aranya Kand" }, { line: 9, title: "Asli text" }, { line: 13, title: "Seekh" }],
  scenes: [
    // 0: Lakshman Rekha, jise sab jaante hain, Valmiki Ramayan mein hai hi nahi. Toh phir asli kahani kya hai?
    ({ at }) => (
      <>
        <Opening />
        <Text x={540} y={200} size={88} bg="orange" at={at("lakshman")}>LAKSHMAN REKHA</Text>
        <Burst x={540} y={1000} at={at("rekha")} color="orange" r={300} />
        <Book x={260} y={1120} w={360} h={260} color="purple" label={<>VALMIKI<br />RAMAYAN</>} size={58} at={at("valmiki")} />
        <Mark kind="cross" x={440} y={1220} size={110} at={at("nahi")} />
        <Icon name="question" x={800} y={1150} size={190} at={at("asli")} />
        <Sfx name="error" at={at("nahi")} volume={0.35} />
      </>
    ),
    // 1: Aranya Kand. Jungle ki kutiya. Sita akeli baithi hain.
    ({ at }) => (
      <>
        <Box x={540} y={1300} w={1000} h={80} r={30} color={LEAF} depth={0} />
        <Text x={540} y={200} size={88} bg="green" color="white">ARANYA KAND</Text>
        <Tree x={150} y={520} s={0.9} at={at("jungle")} />
        <Tree x={930} y={520} s={0.9} at={at("jungle") + 0.1} />
        <Float amp={6}><Kutiya x={560} y={700} s={1.2} at={at("kutiya")} /></Float>
        <Sita x={300} y={1080} s={0.9} at={at("sita")} />
        <Text x={720} y={1100} size={72} bg="pink" at={at("akeli")}>AKELI</Text>
      </>
    ),
    // 2: Tabhi door se aawaz aati hai. Ram ki aawaz mein, madad ki pukaar.
    ({ at, t }) => (
      <>
        <Box x={540} y={1300} w={1000} h={80} r={30} color={LEAF} depth={0} />
        <Float amp={5}><Kutiya x={800} y={780} s={0.85} /></Float>
        <Sita x={800} y={1130} s={0.7} mood={t > at("pukaar") ? "shock" : "neutral"} />
        <Text x={540} y={200} size={80} bg="card" at={at("door")}>DOOR SE AAWAZ</Text>
        <Waves x={420} y={820} at={at("aawaz")} />
        <Ram x={220} y={860} s={0.8} mood="shock" at={at("ram")} />
        <Bubble x={300} y={500} w={420} h={150} size={80} tail="left" at={at("madad")}>MADAD!</Bubble>
        <Sfx name="whoosh" at={at("aawaz")} volume={0.3} />
      </>
    ),
    // 3: Sita ghabra jaati hain. Lakshman se kehti hain, jao, unhe bachao.
    ({ at }) => (
      <>
        <Shake at={at("ghabra")} amp={12}>
          <Sita x={290} y={1020} s={1.1} mood="shock" />
        </Shake>
        <Text x={290} y={660} size={64} bg="pink" at={at("ghabra")}>GHABRAHAT</Text>
        <Lakshman x={770} y={1020} s={1.1} at={at("lakshman")} />
        <Bubble x={540} y={330} w={760} h={170} size={72} tail="left" at={at("jao")}>JAO, UNHE BACHAO!</Bubble>
        <Arrow from={[640, 1260]} to={[1000, 1260]} at={at("bachao")} color="orange" width={14} />
      </>
    ),
    // 4: Lakshman rukte hain. Kehte hain, yeh Ram nahi hain. Yeh rakshas ki chaal hai.
    ({ at }) => (
      <>
        <Lakshman x={280} y={1000} s={1.2} />
        <Text x={280} y={620} size={64} bg="orange" at={at("rukte")}>RUKTE HAIN</Text>
        <Bubble x={560} y={260} w={760} h={160} size={68} tail="left" at={at("yeh")}>YEH RAM NAHI!</Bubble>
        <Ram x={800} y={880} s={0.85} at={at("ram")} out={at("rakshas") - 0.1} />
        <Mark kind="cross" x={940} y={700} size={100} at={at("nahi")} />
        <Rakshas x={800} y={880} s={0.85} at={at("rakshas")} />
        <Text x={800} y={1200} size={88} bg="red" color="white" at={at("chaal")}>CHAAL!</Text>
        <Sfx name="pop" at={at("rakshas")} volume={0.4} />
      </>
    ),
    // 5: Sita nahi maanti. Bahas badhti hai. Awaaz ooonchi hoti hai.
    ({ at }) => (
      <Shake at={at("ooonchi")} amp={14} dur={0.6}>
        <Bar x={540} y={220} w={760} h={96} value={1} from={0.15} dur={1.0} color="red" label="AWAAZ" at={at("awaaz")} />
        <Text x={540} y={440} size={96} bg="orange" at={at("bahas")}>BAHAS</Text>
        <Sita x={270} y={1030} s={1.1} mood="shock" />
        <Lakshman x={790} y={1030} s={1.1} mood="sad" />
        <Bubble x={270} y={660} w={320} h={130} size={68} tail="down" at={at("nahi")}>NAHI!</Bubble>
        <Bubble x={790} y={660} w={320} h={130} size={68} tail="down" at={at("badhti")}>SUNIYE!</Bubble>
        <Sfx name="buzz" at={at("ooonchi")} volume={0.3} />
      </Shake>
    ),
    // 6: Phir woh Lakshman par kadve, ilzaam bhare shabd bolti hain.
    ({ at, t }) => (
      <>
        <Sita x={250} y={1030} s={1.1} mood="sad" />
        <Lakshman x={810} y={1030} s={1.1} mood={t > at("kadve") ? "sad" : "neutral"} at={at("lakshman")} />
        <Text x={540} y={210} size={88} bg="red" color="white" at={at("kadve")}>KADVE</Text>
        <Text x={540} y={380} size={88} bg="purple" color="white" at={at("ilzaam")}>ILZAAM</Text>
        <Text x={540} y={550} size={80} bg="card" at={at("shabd")}>SHABD</Text>
        <Arrow from={[380, 780]} to={[660, 780]} at={at("bolti")} bend={-40} color="red" width={14} />
      </>
    ),
    // 7: Aise shabd, jo bhai ke dil par teer ki tarah lagte hain.
    ({ at, t }) => (
      <Shake at={at("teer") + 0.3} amp={14}>
        <Lakshman x={380} y={980} s={1.3} mood={t > at("teer") + 0.3 ? "sad" : "neutral"} />
        <Text x={540} y={220} size={88} bg="card" at={at("shabd")}>SHABD = TEER</Text>
        <Text x={380} y={560} size={72} bg="orange" at={at("bhai")}>BHAI</Text>
        <Heart x={380} y={1080} size={130} at={at("dil")} />
        <Teer x={420} y={1080} at={at("teer")} />
        <Burst x={420} y={1080} at={at("teer") + 0.3} color="red" r={180} />
        <Sfx name="whoosh" at={at("teer")} volume={0.4} />
      </Shake>
    ),
    // 8: Lakshman dard ke saath nikal jaate hain. Kutiya khaali.
    ({ at }) => (
      <>
        <Box x={540} y={1300} w={1000} h={80} r={30} color={LEAF} depth={0} />
        <Float amp={6}><Kutiya x={420} y={650} s={1.2} /></Float>
        <Move at={at("nikal")} dur={1.0} dx={640}>
          <Lakshman x={760} y={1060} s={0.9} mood="sad" />
          <Text x={760} y={760} size={64} bg="red" color="white" at={at("dard")}>DARD</Text>
        </Move>
        <Text x={420} y={1120} size={96} bg="card" at={at("khaali")}>KHAALI</Text>
        <Sfx name="whoosh" at={at("nikal")} volume={0.3} />
      </>
    ),
    // 9: But here's the part everybody gets wrong.
    ({ at }) => (
      <Shake at={at("wrong")} amp={16}>
        <Opening />
        <Icon name="warning" x={540} y={220} size={180} color="yellow" at={at("part")} />
        <Text x={540} y={1170} size={110} bg="red" color="white" at={at("wrong")}>WRONG!</Text>
        <Sfx name="error" at={at("wrong")} volume={0.4} />
      </Shake>
    ),
    // 10: Koi jaadui line nahi. Koi seema paar nahi hui.
    ({ at }) => (
      <>
        <Opening fake={at("nahi")} />
        <Text x={540} y={200} size={88} bg="orange" at={at("jaadui")}>JAADUI LINE?</Text>
        <Mark kind="cross" x={540} y={1060} size={130} at={at("nahi")} />
        <Text x={460} y={1210} size={72} bg="card" at={at("seema")}>SEEMA PAAR?</Text>
        <Mark kind="cross" x={780} y={1210} size={100} at={at("nahi", 1)} />
        <Sfx name="error" at={at("nahi")} volume={0.35} />
      </>
    ),
    // 11: Maricha ki chaal se Ram aur Lakshman door the. Tabhi Ravan sanyasi banke aaya.
    ({ at }) => (
      <>
        <Box x={540} y={1300} w={1000} h={80} r={30} color={LEAF} depth={0} />
        <Float amp={10}><Deer x={240} y={540} s={0.95} /></Float>
        <Text x={330} y={230} size={64} bg="yellow" at={at("maricha")}>MARICHA</Text>
        <Move at={at("door")} dur={0.6} dx={-60} dy={40} scale={0.92}>
          <Ram x={160} y={920} s={0.7} at={at("ram")} />
          <Lakshman x={340} y={920} s={0.7} at={at("lakshman")} />
        </Move>
        <Text x={260} y={1200} size={64} bg="card" at={at("door")}>DOOR</Text>
        <Kutiya x={800} y={620} s={0.9} />
        <Sanyasi x={800} y={1000} s={0.85} at={at("ravan")} />
        <Text x={800} y={1240} size={64} bg="red" color="white" at={at("sanyasi")}>RAVAN!</Text>
        <Sfx name="pop" at={at("ravan")} volume={0.4} />
      </>
    ),
    // 12: Rekha baad ki kathaon aur lok parampara se aayi hai. Mool text mein koi line nahi.
    ({ at }) => (
      <>
        <Text x={540} y={170} size={72} bg="orange">REKHA</Text>
        <Rekha x={540} y={270} w={640} />
        <Person x={780} y={830} size={0.85} color="teal" mood="happy" at={at("kathaon")} />
        <Arrow from={[700, 420]} to={[770, 610]} at={at("kathaon")} color="orange" width={12} />
        <Text x={780} y={1100} size={64} bg="yellow" at={at("lok")}>LOK KATHA</Text>
        <Mark kind="check" x={780} y={1250} size={90} at={at("aayi")} />
        <Book x={290} y={760} w={380} h={420} color="purple" label={<>VALMIKI<br />RAMAYAN</>} size={60} at={at("mool")} />
        <Text x={290} y={1100} size={64} bg="card" at={at("text")}>MOOL TEXT</Text>
        <Mark kind="cross" x={290} y={1250} size={90} at={at("nahi")} />
        <Sfx name="error" at={at("nahi")} volume={0.3} />
      </>
    ),
    // 13: Agar koi creator kahe ki kisi khaas purane granth mein Rekha hai, pehle check karo, phir dohrao.
    ({ at }) => (
      <>
        <Float amp={6}>
          <Phone x={290} y={760} w={360} h={680}>
            <Person x={158} y={250} size={0.7} color="blue" mood="happy" at={at("creator")} />
            <Box x={158} y={500} w={280} h={150} r={20} color={GLOW} label={<>REKHA<br />HAI!</>} labelSize={56} depth={4} at={at("rekha")} />
          </Phone>
        </Float>
        <Text x={290} y={220} size={72} bg="card" at={at("creator")}>CREATOR</Text>
        <Book x={780} y={460} w={360} h={300} color="purple" label={<>&nbsp;GRANTH</>} size={60} at={at("granth")} />
        <Text x={780} y={800} size={72} bg="green" color="white" at={at("check")}>1. CHECK</Text>
        <Mark kind="check" x={780} y={950} size={110} at={at("check") + 0.15} />
        <Text x={780} y={1130} size={72} bg="yellow" at={at("dohrao")}>2. DOHRAO</Text>
        <Sfx name="ding" at={at("check")} volume={0.3} />
      </>
    ),
    // 14: Asli seekh: seema nahi, shabd bharosa tod sakte hain.
    ({ at }) => (
      <>
        <Text x={540} y={190} size={88} bg="yellow">ASLI SEEKH</Text>
        <Rekha x={540} y={330} w={520} fake={at("nahi")} />
        <Text x={540} y={340} size={60} bg="card" at={at("seema")}>SEEMA</Text>
        <Mark kind="cross" x={780} y={340} size={90} at={at("nahi")} />
        <Bubble x={250} y={640} w={320} h={130} size={68} tail="right" at={at("shabd")}>SHABD</Bubble>
        <Heart x={560} y={960} size={420} label="BHAROSA" at={0.05} breakAt={at("tod")} />
        <Arrow from={[330, 740]} to={[440, 840]} at={at("bharosa")} color="red" width={12} />
        <Sfx name="clunk" at={at("tod")} volume={0.45} />
      </>
    ),
    // 15: Aur isiliye sach yeh hai ki
    //     (loops into line 0: "Lakshman Rekha, jise sab jaante hain...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn at={at("sach")} out={at("ki")}>
          <Text x={540} y={200} size={88} bg="yellow">SACH YEH HAI...</Text>
        </FadeIn>
      </>
    ),
  ],
});
