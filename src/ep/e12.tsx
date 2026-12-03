// e12 "Did Draupadi really say "andhe ka putra andha" in the Mahabharat?"
// Hero props: Duryodhan (red, gold crown, gada) and Draupadi (purple, long black hair, bindi), with the
// famous "ANDHE KA PUTRA ANDHA" speech bubble between them.
// Friends: the TV serial, the Sabha Parva / Critical Edition granth, the Mayasabha mahal, the kaanch
// and paani floor tiles, the Pandavas + a naukar, the jue ke paase and a tree whose jad is the jua.
import React from "react";
import { Arrow, Box, Bubble, Burst, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, usePop, useScene, useTheme } from "../lib/define";
import timing from "../timing/e12.json";

const WOOD = "#8B5A2B";
const LEAF = "#2E8B5E";
const GOLD = "#E8B33A";
const DURYO = "#C0392B";
const DRAU = "#8E3B8E";
const GLASS = "#D6F1FA";
const WATER = "#4FA3E0";
type Mood = "happy" | "sad" | "shock" | "neutral";

const Crown: React.FC<{ x: number; y: number; s: number; at?: number; out?: number; color?: string }> = ({ x, y, s, at = 0.05, out, color = GOLD }) => (
  <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={color} depth={4} at={at} out={out} />
);

// A gada (mace) standing next to a Person.
const Gada: React.FC<{ x: number; y: number; s: number; at?: number; out?: number; color?: string }> = ({ x, y, s, at = 0.05, out, color = GOLD }) => (
  <>
    <Box x={x} y={y + 50 * s} w={22 * s} h={230 * s} r={11 * s} color={WOOD} depth={3} at={at} out={out} />
    <Box x={x} y={y - 80 * s} w={90 * s} h={100 * s} r={40 * s} color={color} depth={5} at={at} out={out} />
  </>
);

// A red, embarrassed face drawn over a Person's head.
const RedFace: React.FC<{ x: number; y: number; s: number; at?: number }> = ({ x, y, s, at = 0.05 }) => (
  <Box x={x} y={y - 115 * s} w={150 * s} h={150 * s} r={38 * s} color="red" depth={0} at={at}>
    <Box x={52 * s} y={63 * s} w={16 * s} h={16 * s} r={8 * s} color="ink" depth={0} at={at} />
    <Box x={98 * s} y={63 * s} w={16 * s} h={16 * s} r={8 * s} color="ink" depth={0} at={at} />
    <Box x={75 * s} y={108 * s} w={50 * s} h={8 * s} r={4 * s} color="ink" depth={0} at={at} />
  </Box>
);

// Duryodhan: red clothes, a gold crown and his gada. `wetAt` adds water drops, `redAt` turns his face red.
const Duryodhan: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number; wetAt?: number; redAt?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out, wetAt, redAt }) => (
  <>
    <Gada x={x + 140 * s} y={y + 20 * s} s={s} at={at} out={out} />
    <Person x={x} y={y} size={s} color={DURYO} mood={mood} at={at} out={out} />
    <Crown x={x} y={y} s={s} at={at} out={out} />
    {redAt !== undefined && <RedFace x={x} y={y} s={s} at={redAt} />}
    {wetAt !== undefined && [[-110, -60], [100, -20], [-80, 90], [120, 120], [-30, 170], [40, -150]].map(([dx, dy], k) => (
      <Box key={k} x={x + dx * s} y={y + dy * s} w={22 * s} h={34 * s} r={11 * s} color={WATER} depth={2} at={wetAt + k * 0.05} />
    ))}
  </>
);

// Draupadi: purple saree, long black hair and a red bindi.
const Draupadi: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out }) => (
  <>
    <Box x={x} y={y - 60 * s} w={190 * s} h={260 * s} r={60 * s} color="#2A1F1A" depth={4} at={at} out={out} />
    <Person x={x} y={y} size={s} color={DRAU} mood={mood} at={at} out={out} />
    <Box x={x} y={y - 168 * s} w={14 * s} h={14 * s} r={7 * s} color="red" depth={0} at={at} out={out} />
    <Box x={x + 30 * s} y={y + 60 * s} w={50 * s} h={210 * s} r={14 * s} color="pink" depth={3} rot={-18} at={at} out={out} />
  </>
);

// The Pandavas and the naukar.
const Pandava: React.FC<{ x: number; y: number; s?: number; color: string; at?: number; gada?: boolean; crown?: boolean; turban?: boolean }> = ({ x, y, s = 1, color, at = 0.05, gada, crown = true, turban }) => (
  <>
    {gada && <Gada x={x + 130 * s} y={y + 20 * s} s={s} at={at} color="gray" />}
    <Person x={x} y={y} size={s} color={color} mood="happy" at={at} />
    {crown && <Crown x={x} y={y} s={s} at={at} />}
    {turban && <Box x={x} y={y - 196 * s} w={130 * s} h={50 * s} r={22 * s} color="white" depth={4} at={at} />}
  </>
);

// A granth standing up, with a spine.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number; out?: number }> = ({ x, y, w = 360, h = 480, color, label, size = 60, at = 0.05, out }) => (
  <Box x={x} y={y} w={w} h={h} r={24} color={color} label={label} labelSize={size} labelColor="white" at={at} out={out}>
    <Box x={w * 0.08} y={h / 2} w={w * 0.08} h={h} r={0} color="black" depth={0} at={at} out={out} />
  </Box>
);

// An open granth: two pages with lines. `markAt` highlights one line in yellow.
const OpenBook: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number; markAt?: number }> = ({ x, y, w = 760, h = 460, at = 0.05, markAt }) => (
  <>
    <Box x={x} y={y + 16} w={w + 40} h={h + 30} r={24} color="purple" depth={10} at={at} />
    {[-1, 1].map((side) => (
      <Box key={side} x={x + (side * w) / 4} y={y} w={w / 2} h={h} r={14} color="card" depth={0} at={at}>
        {[0, 1, 2, 3, 4].map((k) => (
          <Box key={k} x={w / 4} y={70 + k * ((h - 120) / 4)} w={w / 2 - 80} h={16} r={8} color="gray" depth={0} at={at} />
        ))}
      </Box>
    ))}
    {markAt !== undefined && <Box x={x + w / 4} y={y - h / 2 + 70 + 2 * ((h - 120) / 4)} w={w / 2 - 50} h={44} r={12} color="yellow" depth={0} at={markAt} />}
  </>
);

// The serial: an old TV with antennae. Children are drawn on its screen (screen-relative px).
const TV: React.FC<{ x: number; y: number; w: number; h: number; at?: number; children?: React.ReactNode }> = ({ x, y, w, h, at = 0.05, children }) => (
  <>
    <Box x={x - w * 0.1} y={y - h / 2 - 60} w={14} h={150} r={7} color="ink" depth={0} rot={-28} at={at} />
    <Box x={x + w * 0.1} y={y - h / 2 - 60} w={14} h={150} r={7} color="ink" depth={0} rot={28} at={at} />
    <Box x={x} y={y} w={w} h={h} r={40} color="#4A4A4A" depth={12} at={at}>
      <Box x={w / 2} y={h / 2} w={w - 70} h={h - 70} r={26} color="#BFE3F5" depth={0} at={at}>{children}</Box>
    </Box>
  </>
);

// The Mayasabha mahal at Indraprastha. (x, y) is the centre of its base.
const Mahal: React.FC<{ x: number; y: number; w?: number; at?: number }> = ({ x, y, w = 580, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at), h = w * 0.9, sw = 8;
  if (sc <= 0.001) return null;
  const wallTop = h * 0.42, cols = [0.16, 0.34, 0.66, 0.84];
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h, overflow: "visible", transform: `scale(${sc})`, transformOrigin: "50% 100%" }}>
      <line x1={w / 2} y1={6} x2={w / 2} y2={h * 0.14} stroke={th.ink} strokeWidth={6} />
      <polygon points={`${w / 2},8 ${w / 2 + 60},24 ${w / 2},40`} fill="#E5484D" stroke={th.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${w * 0.3} ${wallTop} A${w * 0.2} ${w * 0.24} 0 0 1 ${w * 0.7} ${wallTop} Z`} fill={GOLD} stroke={th.ink} strokeWidth={sw} />
      {[0.12, 0.88].map((k) => (
        <path key={k} d={`M${w * k - w * 0.08} ${wallTop} A${w * 0.08} ${w * 0.1} 0 0 1 ${w * k + w * 0.08} ${wallTop} Z`} fill={GOLD} stroke={th.ink} strokeWidth={sw} />
      ))}
      <rect x={w * 0.02} y={wallTop} width={w * 0.96} height={h * 0.08} rx={8} fill="#E9D3A8" stroke={th.ink} strokeWidth={sw} />
      <rect x={w * 0.06} y={wallTop + h * 0.08} width={w * 0.88} height={h * 0.38} fill="#F6EAD2" stroke={th.ink} strokeWidth={sw} />
      {cols.map((k) => <rect key={k} x={w * k - 18} y={wallTop + h * 0.08} width={36} height={h * 0.38} fill="white" stroke={th.ink} strokeWidth={6} />)}
      <path d={`M${w * 0.42} ${wallTop + h * 0.46} L${w * 0.42} ${wallTop + h * 0.26} A${w * 0.08} ${w * 0.08} 0 0 1 ${w * 0.58} ${wallTop + h * 0.26} L${w * 0.58} ${wallTop + h * 0.46} Z`} fill="#3A2A1A" stroke={th.ink} strokeWidth={6} />
      <rect x={0} y={wallTop + h * 0.46} width={w} height={h * 0.1} rx={8} fill="#D9C39A" stroke={th.ink} strokeWidth={sw} />
    </svg>
  );
};

// Floor tiles: shiny kaanch and wavy paani.
const Glass: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number }> = ({ x, y, w = 420, h = 200, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={h} r={18} color={GLASS} depth={8} at={at}>
    {[0.3, 0.55].map((k) => <Box key={k} x={w * k} y={h / 2} w={20} h={h * 0.8} r={10} color="white" depth={0} rot={30} at={at} />)}
  </Box>
);
const Water: React.FC<{ x: number; y: number; w?: number; h?: number; at?: number }> = ({ x, y, w = 420, h = 200, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={h} r={18} color={WATER} depth={8} at={at}>
    {[0.3, 0.6].map((k, i) => <Box key={k} x={w * (i ? 0.62 : 0.38)} y={h * k + 10} w={w * 0.4} h={12} r={6} color="white" depth={0} at={at} />)}
  </Box>
);

// A jue ka paasa (die) showing five.
const Die: React.FC<{ x: number; y: number; s?: number; rot?: number; at?: number }> = ({ x, y, s = 160, rot = 0, at = 0.05 }) => (
  <Box x={x} y={y} w={s} h={s} r={s * 0.18} color="white" depth={8} rot={rot} at={at}>
    {[[0.27, 0.27], [0.73, 0.27], [0.5, 0.5], [0.27, 0.73], [0.73, 0.73]].map(([px, py], k) => (
      <Box key={k} x={s * px} y={s * py} w={s * 0.16} h={s * 0.16} r={s * 0.08} color={k === 2 ? "red" : "ink"} depth={0} at={at} />
    ))}
  </Box>
);

// Three tree roots growing down from (x, y).
const ROOTS = ["M150 0 Q120 90 60 180", "M150 0 L150 190", "M150 0 Q180 90 240 180"];
const Roots: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  if (sc <= 0.001) return null;
  return (
    <svg width={300} height={200} style={{ position: "absolute", left: x - 150, top: y, overflow: "visible", transform: `scaleY(${sc})`, transformOrigin: "50% 0%" }}>
      {ROOTS.map((d) => <path key={d + "o"} d={d} fill="none" stroke={th.ink} strokeWidth={28} strokeLinecap="round" />)}
      {ROOTS.map((d) => <path key={d} d={d} fill="none" stroke={WOOD} strokeWidth={18} strokeLinecap="round" />)}
    </svg>
  );
};

// The famous line, in a bubble.
const Line: React.FC<{ x: number; y: number; at?: number; out?: number; w?: number; size?: number }> = ({ x, y, at = 0.05, out, w = 860, size = 64 }) => (
  <Bubble x={x} y={y} w={w} h={170} size={size} tail="left" at={at} out={out}>ANDHE KA PUTRA ANDHA</Bubble>
);

// The opening (and closing) picture: Draupadi and Duryodhan face to face.
const Opening: React.FC = () => (
  <Float amp={8}>
    <Draupadi x={290} y={930} s={1.3} />
    <Duryodhan x={760} y={930} s={1.3} mood="sad" />
  </Float>
);

export default defineEpisode({
  id: "e12",
  timing,
  accent: "red",
  scenes: [
    // 0: Mahabharat ki sabse badi line, jo Vyas ji ne likhi hi nahi. Tumne kabhi check kiya?
    ({ at }) => (
      <>
        <Opening />
        <Text x={540} y={190} size={80} bg="yellow" at={at("sabse")}>SABSE BADI LINE</Text>
        <Line x={540} y={430} at={at("line")} />
        <Mark kind="cross" x={525} y={760} size={140} at={at("nahi")} />
        <Text x={540} y={1290} size={72} bg="card" at={at("check")}>CHECK KIYA?</Text>
        <Sfx name="error" at={at("nahi")} volume={0.4} />
      </>
    ),
    // 1: "Andhe ka putra andha." TV pe suni hai na?
    ({ at }) => (
      <>
        <TV x={540} y={680} w={900} h={760}>
          <Draupadi x={210} y={470} s={0.75} mood="happy" />
          <Duryodhan x={600} y={470} s={0.75} mood="shock" at={at("putra")} />
          <Bubble x={415} y={115} w={760} h={140} size={56} tail="left" at={at("andhe")}>ANDHE KA PUTRA ANDHA</Bubble>
        </TV>
        <Text x={540} y={1150} size={84} bg="yellow" at={at("tv")}>TV PE</Text>
        <Text x={540} y={1290} size={68} bg="card" at={at("suni")}>SUNI HAI NA?</Text>
        <Sfx name="pop" at={at("andhe")} volume={0.35} />
      </>
    ),
    // 2: Popular kahani: Draupadi hansi, Duryodhan jala, war ki neev padi.
    ({ at }) => (
      <>
        <Text x={540} y={190} size={80} bg="card">POPULAR KAHANI</Text>
        <Draupadi x={190} y={620} s={0.8} mood="happy" />
        <Text x={190} y={360} size={56} bg="pink" at={at("hansi")}>HA HA!</Text>
        <Text x={190} y={900} size={56} bg="card" at={at("hansi")}>HANSI</Text>
        <Arrow from={[300, 620]} to={[410, 620]} at={at("duryodhan")} color="ink" width={12} dur={0.25} />
        <Shake at={at("jala")} amp={10} dur={0.6}>
          <Duryodhan x={520} y={620} s={0.8} mood="sad" at={at("duryodhan")} />
          <Icon name="heat" x={520} y={340} size={130} color="red" at={at("jala")} />
        </Shake>
        <Text x={540} y={900} size={56} bg="red" color="white" at={at("jala")}>JALA</Text>
        <Arrow from={[680, 620]} to={[780, 620]} at={at("war")} color="ink" width={12} dur={0.25} />
        <Box x={880} y={620} w={190} h={190} r={24} color="orange" label="WAR" labelSize={60} at={at("war")} />
        {[0, 1, 2, 3].map((k) => (
          <Box key={k} x={225 + k * 210} y={1110} w={190} h={90} r={12} color="#B08A6A" depth={6} at={at("neev") + k * 0.08} />
        ))}
        <Text x={540} y={1260} size={72} bg="yellow" at={at("padi")}>NEEV PADI</Text>
        <Sfx name="clunk" at={at("padi")} volume={0.4} />
      </>
    ),
    // 3: Ab Sabha Parva kholo. Mayasabha ka scene, Critical Edition.
    ({ at }) => (
      <>
        <Book x={540} y={680} w={420} h={520} color="purple" label={<>SABHA<br />PARVA</>} size={84} out={at("kholo")} />
        <OpenBook x={540} y={640} w={820} h={480} at={at("kholo") + 0.1} markAt={at("mayasabha")} />
        <Burst x={540} y={640} at={at("kholo") + 0.1} color="yellow" r={360} />
        <Text x={540} y={200} size={80} bg="purple" color="white">SABHA PARVA</Text>
        <Text x={540} y={1050} size={76} bg="teal" color="white" at={at("mayasabha")}>MAYASABHA</Text>
        <Text x={540} y={1230} size={68} bg="yellow" at={at("critical")}>CRITICAL EDITION</Text>
        <Sfx name="whoosh" at={at("kholo")} volume={0.3} />
      </>
    ),
    // 4: Duryodhan Indraprastha ka mahal dekhne aata hai.
    ({ at }) => (
      <>
        <Mahal x={660} y={880} w={600} />
        <Text x={540} y={190} size={80} bg="card" at={at("indraprastha")}>INDRAPRASTHA</Text>
        <Move at={at("aata")} dur={0.6} dx={90}>
          <Duryodhan x={200} y={1060} s={0.9} mood="happy" />
          <Icon name="eye" x={200} y={790} size={110} at={at("dekhne")} />
        </Move>
        <Text x={660} y={1000} size={64} bg="yellow" at={at("mahal")}>MAHAL</Text>
      </>
    ),
    // 5: Kaanch ko paani samajhta hai. Paani ko kaanch. Splash!
    ({ at }) => (
      <Shake at={at("splash")} amp={14}>
        <Text x={290} y={1300} size={60} bg="card">KAANCH</Text>
        <Text x={800} y={1300} size={60} bg="blue" color="white" at={at("paani", 1)}>PAANI</Text>
        <Glass x={290} y={1120} />
        <Move at={at("paani", 1)} dur={0.5} dx={510}>
          <Move at={at("splash")} dur={0.25} dy={170}>
            <Duryodhan x={290} y={810} s={0.85} mood="neutral" />
          </Move>
        </Move>
        <Water x={800} y={1120} at={at("paani", 1)} />
        <Bubble x={330} y={420} w={340} h={130} size={60} tail="down" at={at("samajhta")} out={at("paani", 1)}>PAANI?</Bubble>
        <Bubble x={760} y={420} w={360} h={130} size={60} tail="down" at={at("kaanch", 1)} out={at("splash")}>KAANCH?</Bubble>
        <Burst x={800} y={1000} at={at("splash")} color="blue" r={300} />
        <Text x={540} y={250} size={120} bg="blue" color="white" at={at("splash")}>SPLASH!</Text>
        <Sfx name="whoosh" at={at("splash")} volume={0.5} />
      </Shake>
    ),
    // 6: Kapde geele. Chehra laal. Sab dekh rahe hain.
    ({ at }) => (
      <>
        <Duryodhan x={540} y={760} s={1.2} mood="sad" wetAt={at("geele")} redAt={at("laal")} />
        <Text x={540} y={200} size={76} bg="blue" color="white" at={at("kapde")}>KAPDE GEELE</Text>
        <Text x={540} y={330} size={76} bg="red" color="white" at={at("laal")} out={at("sab")}>CHEHRA LAAL</Text>
        {[140, 290, 790, 940].map((px, k) => (
          <Person key={px} x={px} y={1150} size={0.5} color={["blue", "green", "teal", "orange"][k]} mood="happy" at={at("sab") + k * 0.07} />
        ))}
        {[140, 290, 790, 940].map((px, k) => (
          <Icon key={px} name="eye" x={px} y={980} size={70} at={at("dekh") + k * 0.07} />
        ))}
        <Text x={540} y={330} size={76} bg="yellow" at={at("sab")}>SAB DEKH RAHE</Text>
      </>
    ),
    // 7: Toh hanse kaun?
    ({ at }) => (
      <Shake at={at("kaun")} amp={14}>
        <Float amp={10}><Icon name="question" x={540} y={600} size={380} color="purple" /></Float>
        <Text x={540} y={200} size={110} bg="yellow" at={at("hanse")}>HANSE KAUN?</Text>
        {[160, 350, 540, 730, 920].map((px, k) => (
          <Person key={px} x={px} y={1100} size={0.6} color="gray" mood="happy" at={at("kaun") + k * 0.05} />
        ))}
        <Sfx name="tick" at={at("kaun")} volume={0.4} />
      </Shake>
    ),
    // 8: Par yahan sab galat samajhte hain.
    ({ at }) => (
      <Shake at={at("galat")} amp={16}>
        <TV x={540} y={660} w={820} h={680}>
          <Draupadi x={375} y={360} s={0.85} mood="happy" />
          <Text x={375} y={90} size={60} bg="pink">HA HA!</Text>
        </TV>
        <Mark kind="cross" x={540} y={660} size={260} at={at("galat")} />
        <Text x={540} y={1250} size={96} bg="red" color="white" at={at("galat")}>SAB GALAT</Text>
        <Sfx name="error" at={at("galat")} volume={0.45} />
      </Shake>
    ),
    // 9: Critical Edition mein hanste hain Bhim, Arjun, Nakul, Sahdev, naukar.
    ({ at }) => (
      <>
        <Text x={540} y={180} size={76} bg="yellow">CRITICAL EDITION</Text>
        {/* grey stand-ins from the start, coloured as each name is said */}
        {([[200, 520], [540, 520], [880, 520], [330, 960], [750, 960]] as const).map(([px, py], k) => (
          <Person key={k} x={px} y={py} size={0.75} color="gray" mood="neutral" />
        ))}
        <Pandava x={200} y={520} s={0.75} color="green" gada at={at("bhim")} />
        <Text x={200} y={730} size={56} bg="card" at={at("bhim")}>BHIM</Text>
        <Pandava x={540} y={520} s={0.75} color="blue" at={at("arjun")} />
        <Text x={540} y={730} size={56} bg="card" at={at("arjun")}>ARJUN</Text>
        <Pandava x={880} y={520} s={0.75} color="teal" at={at("nakul")} />
        <Text x={880} y={730} size={56} bg="card" at={at("nakul")}>NAKUL</Text>
        <Pandava x={330} y={960} s={0.75} color="orange" at={at("sahdev")} />
        <Text x={330} y={1170} size={56} bg="card" at={at("sahdev")}>SAHDEV</Text>
        <Pandava x={750} y={960} s={0.75} color="#9AA0A6" crown={false} turban at={at("naukar")} />
        <Text x={750} y={1170} size={56} bg="card" at={at("naukar")}>NAUKAR</Text>
        <Text x={540} y={1290} size={72} bg="pink" at={at("hanste")}>HA HA HA!</Text>
        <Sfx name="pop" at={at("naukar")} volume={0.35} />
      </>
    ),
    // 10: Critical Edition mein Draupadi ka hansna nahi hai. Purane paathon mein hai, par "andha" wala taunt
    //     kisi mool paath mein nahi.
    ({ at }) => (
      <>
        <Draupadi x={250} y={960} s={1.0} />
        <Text x={250} y={1290} size={60} bg="purple" color="white">DRAUPADI</Text>
        {/* Critical Edition: no laugh */}
        <Book x={760} y={720} w={400} h={460} color="teal" label={<>CRITICAL<br />EDITION</>} size={56} out={at("purane")} />
        <Bubble x={300} y={560} w={340} h={130} size={60} tail="left" at={at("hansna")} out={at("purane")}>HA HA?</Bubble>
        <Mark kind="cross" x={470} y={480} size={120} at={at("nahi")} out={at("purane")} />
        {/* older recensions: yes */}
        <Book x={760} y={720} w={400} h={460} color={WOOD} label={<>PURANE<br />PAATH</>} size={60} at={at("purane")} out={at("mool")} />
        <Bubble x={300} y={560} w={340} h={130} size={60} tail="left" at={at("paathon")} out={at("par")}>HA HA!</Bubble>
        <Mark kind="check" x={920} y={520} size={120} at={at("hai", 1)} out={at("mool")} />
        {/* the taunt: nowhere */}
        <Line x={490} y={260} w={780} size={56} at={at("andha")} />
        <Text x={760} y={420} size={64} bg="red" color="white" at={at("taunt")}>TAUNT</Text>
        <Book x={760} y={880} w={360} h={400} color="gray" label={<>MOOL<br />PAATH</>} size={60} at={at("mool")} />
        <Mark kind="cross" x={960} y={200} size={140} at={at("nahi", 1)} />
        <Sfx name="error" at={at("nahi", 1)} volume={0.45} />
      </>
    ),
    // 11: Woh line baad ke popular retellings aur TV ne mashhoor ki.
    ({ at }) => (
      <>
        <Line x={540} y={250} />
        <Text x={320} y={430} size={64} bg="card" at={at("baad")}>BAAD MEIN</Text>
        {["orange", "teal", "purple"].map((c, k) => (
          <Box key={c} x={270} y={820 - k * 110} w={340 - k * 30} h={100} r={14} color={c} depth={6} at={at("retellings") + k * 0.08} />
        ))}
        <Text x={270} y={970} size={56} bg="yellow" at={at("retellings")}>RETELLINGS</Text>
        <TV x={790} y={740} w={380} h={320} at={at("tv")}>
          <Text x={155} y={125} size={56} w={300} bg="pink">ANDHA!</Text>
        </TV>
        <Text x={790} y={970} size={56} bg="yellow" at={at("tv")}>TV</Text>
        <Arrow from={[270, 560]} to={[380, 360]} at={at("mashhoor")} color="red" width={12} dur={0.3} />
        <Arrow from={[790, 540]} to={[700, 360]} at={at("mashhoor")} color="red" width={12} dur={0.3} />
        <Burst x={540} y={250} at={at("mashhoor")} color="yellow" r={420} />
        <Text x={540} y={1200} size={100} bg="red" color="white" at={at("mashhoor")}>MASHHOOR!</Text>
        <Sfx name="ding" at={at("mashhoor")} volume={0.4} />
      </>
    ),
    // 12: Badi wajahon mein jue ka khel aur Draupadi ka apmaan hain.
    ({ at }) => (
      <>
        <Text x={540} y={190} size={84} bg="yellow">BADI WAJAHEN</Text>
        <Shake at={at("jue")} amp={18} dur={0.5}>
          <Box x={290} y={650} w={420} h={420} r={30} color="#C98B4E" depth={10} />
          <Die x={220} y={600} s={150} rot={-12} />
          <Die x={370} y={720} s={150} rot={14} />
        </Shake>
        <Text x={290} y={940} size={64} bg="card" at={at("khel")}>JUE KA KHEL</Text>
        <Text x={540} y={650} size={96} at={at("aur")}>+</Text>
        <Draupadi x={800} y={680} s={0.95} mood="sad" at={at("draupadi")} />
        <Text x={800} y={940} size={64} bg="red" color="white" at={at("apmaan")}>APMAAN</Text>
        <Burst x={800} y={620} at={at("apmaan")} color="red" r={240} />
        <Sfx name="click" at={at("jue")} volume={0.45} />
        <Sfx name="clunk" at={at("apmaan")} volume={0.4} />
      </>
    ),
    // 13: Mayasabha ki beizzati ek wajah ho sakti hai, par asli jad jue mein hai.
    ({ at }) => (
        <>
          <Duryodhan x={260} y={600} s={0.75} mood="sad" redAt={at("beizzati")} />
          <Water x={260} y={760} w={380} h={150} />
          <Text x={260} y={220} size={64} bg="teal" color="white">MAYASABHA</Text>
          <Text x={260} y={930} size={64} bg="card" at={at("ek")}>EK WAJAH</Text>
          {/* the tree of dushmani, rooted in the jua */}
          <Box x={790} y={700} w={70} h={240} r={14} color={WOOD} depth={6} at={at("par")} />
          <Box x={790} y={480} w={360} h={300} r={120} color={LEAF} label="WAR" labelSize={72} labelColor="white" depth={8} at={at("par")} />
          <Roots x={790} y={810} at={at("jad")} />
          <Die x={720} y={1110} s={140} rot={-10} at={at("jue")} />
          <Die x={870} y={1120} s={140} rot={12} at={at("jue") + 0.08} />
          <Text x={790} y={1290} size={72} bg="red" color="white" at={at("asli")}>ASLI JAD: JUA</Text>
          <Sfx name="ding" at={at("jue")} volume={0.4} />
        </>
    ),
    // 14: Isliye aaj bhi log yahi maante hain, ki
    //     (loops into line 0: "Mahabharat ki sabse badi line...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn at={at("aaj")} out={at("ki")}>
          <Text x={540} y={200} size={88} bg="yellow">AAJ BHI</Text>
        </FadeIn>
        <FadeIn at={at("log")} out={at("ki") + 0.15}>
          <Text x={540} y={1290} size={64} bg="card">LOG YAHI MAANTE HAIN...</Text>
        </FadeIn>
      </>
    ),
  ],
});
