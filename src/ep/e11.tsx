// e11 "Was Ekalavya really a poor tribal boy in the original Mahabharat?"
// Hero prop: Ekalavya, a Nishada archer (green, with a red headband and a feather) holding his bow.
// He can turn sad, shocked, or get a crown (rajkumar).
// Friends: his angootha (thumbs-up hand that gets cut), Drona (saffron, white beard) and his clay murti,
// Hiranyadhanus (Nishada raja with a golden bow), Arjuna, Krishna (peacock feather), Jarasandha and his
// khema, the serial TV, the jungle jhopdi, the Adi Parva / Drona Parva granth and an empty potli.
import React from "react";
import { Arrow, Box, Bubble, Burst, defineEpisode, FadeIn, Float, Mark, Move, Person, Sfx, Shake, Text, useScene, usePop, useTheme } from "../lib/define";
import timing from "../timing/e11.json";

const WOOD = "#8B5A2B";
const LEAF = "#2E8B5E";
const SAFFRON = "#E08A2E";
const NISHAD = "#5B8C3A";
const GOLD = "#E8B33A";
const CLAY = "#B5713F";
const SKIN = "#E0A877";
type Mood = "happy" | "sad" | "shock" | "neutral";

// A small crown on a Person's head.
const Crown: React.FC<{ x: number; y: number; s: number; at?: number; color?: string }> = ({ x, y, s, at = 0.05, color = "yellow" }) => (
  <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color={color} depth={4} at={at} />
);

// A bow standing next to a Person.
const Bow: React.FC<{ x: number; y: number; h: number; at?: number; out?: number; color?: string }> = ({ x, y, h, at = 0.05, out, color = WOOD }) => {
  const th = useTheme(), sc = usePop(at, out), w = h * 0.3;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, overflow: "visible", transform: `scale(${sc})` }}>
      <line x1={8} y1={6} x2={8} y2={h - 6} stroke={th.ink} strokeWidth={4} />
      <path d={`M8 6 Q${w * 1.6} ${h / 2} 8 ${h - 6}`} fill="none" stroke={color} strokeWidth={h * 0.05} strokeLinecap="round" />
    </svg>
  );
};

// Ekalavya: green clothes, a red headband with a feather, and his bow. `crownAt` makes him a rajkumar.
const Ekalavya: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number; out?: number; crownAt?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05, out, crownAt }) => (
  <>
    <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} out={out} />
    <Box x={x + 62 * s} y={y - 205 * s} w={26 * s} h={90 * s} r={13 * s} color={LEAF} depth={3} rot={22} at={at} out={out} />
    <Person x={x} y={y} size={s} color={NISHAD} mood={mood} at={at} out={out} />
    <Box x={x} y={y - 168 * s} w={158 * s} h={24 * s} r={8 * s} color="red" depth={3} at={at} out={out} />
    {crownAt !== undefined && <Crown x={x} y={y - 14 * s} s={s} at={crownAt} />}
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

// Drona's clay murti on a stone pedestal. (x, y) is the centre of the figure.
const Murti: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color={CLAY} mood="neutral" at={at} />
    <Box x={x} y={y - 114 * s} w={160 * s} h={158 * s} r={40 * s} color={CLAY} depth={6} at={at} />
    <Box x={x} y={y - 40 * s} w={104 * s} h={72 * s} r={34 * s} color="#D9A066" depth={3} at={at} />
    <Box x={x} y={y - 205 * s} w={56 * s} h={44 * s} r={22 * s} color="#8A5530" depth={4} at={at} />
    <Box x={x} y={y + 230 * s} w={300 * s} h={90 * s} r={10 * s} color="gray" depth={8} at={at} />
  </>
);

const Hiranyadhanus: React.FC<{ x: number; y: number; s?: number; at?: number; crownAt?: number }> = ({ x, y, s = 1, at = 0.05, crownAt }) => (
  <>
    <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} color={GOLD} />
    <Person x={x} y={y} size={s} color="#2E6B3A" mood="happy" at={at} />
    <Box x={x} y={y - 168 * s} w={158 * s} h={24 * s} r={8 * s} color="red" depth={3} at={at} />
    <Crown x={x} y={y - 14 * s} s={s} at={crownAt ?? at} />
  </>
);

const Arjuna: React.FC<{ x: number; y: number; s?: number; at?: number; out?: number }> = ({ x, y, s = 1, at = 0.05, out }) => (
  <>
    <Bow x={x + 135 * s} y={y + 40 * s} h={260 * s} at={at} out={out} />
    <Person x={x} y={y} size={s} color="blue" mood="happy" at={at} out={out} />
    <Box x={x} y={y - 196 * s} w={96 * s} h={40 * s} r={8 * s} color="yellow" depth={4} at={at} out={out} />
  </>
);

// Krishna: yellow pitambar, a crown and a peacock feather.
const Krishna: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x + 40 * s} y={y - 250 * s} w={34 * s} h={80 * s} r={17 * s} color="teal" depth={3} rot={18} at={at} />
    <Person x={x} y={y} size={s} color="#3E6FD8" mood="neutral" at={at} />
    <Box x={x} y={y + 90 * s} w={200 * s} h={60 * s} r={12 * s} color="yellow" depth={3} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

const Jarasandha: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="red" mood="happy" at={at} />
    <Box x={x} y={y - 30 * s} w={100 * s} h={60 * s} r={30 * s} color="#3A2A1A" depth={3} at={at} />
    <Crown x={x} y={y} s={s} at={at} color="#3A2A1A" />
  </>
);

// The angootha: a thumbs-up hand. From `cutAt` the thumb is slashed and flies off.
const Thumb: React.FC<{ x: number; y: number; s?: number; at?: number; cutAt?: number }> = ({ x, y, s = 1, at = 0.05, cutAt }) => {
  const { t } = useScene();
  const cut = cutAt !== undefined && t >= cutAt;
  return (
    <>
      <Box x={x - 60 * s} y={y - 40 * s} w={76 * s} h={80 * s} r={0} color={SKIN} depth={0} at={at} />
      <Move at={cutAt ?? 999} dur={0.4} dx={-110 * s} dy={-140 * s}>
        <Box x={x - 60 * s} y={y - 140 * s} w={76 * s} h={150 * s} r={38 * s} color={SKIN} depth={5} at={at} out={cutAt !== undefined ? cutAt + 0.5 : undefined} />
      </Move>
      <Box x={x + 20 * s} y={y + 70 * s} w={240 * s} h={190 * s} r={44 * s} color={SKIN} depth={8} at={at}>
        {[48, 95, 142].map((ly) => <Box key={ly} x={150 * s} y={ly * s} w={130 * s} h={10 * s} r={5 * s} color="#B97A4E" depth={0} at={at} />)}
      </Box>
      {cut && <Arrow from={[x - 150 * s, y - 20 * s]} to={[x + 40 * s, y - 70 * s]} at={cutAt} dur={0.12} color="red" width={18 * s} head={false} />}
    </>
  );
};

// A jungle tree. (x, y) is the centre of the leaves.
const Tree: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x} y={y + 150 * s} w={56 * s} h={220 * s} r={14 * s} color={WOOD} depth={6} at={at} />
    <Box x={x} y={y} w={200 * s} h={230 * s} r={96 * s} color={LEAF} depth={8} at={at} />
  </>
);

// A grass hut. (x, y) is the centre of its walls.
const Jhopdi: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => {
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

// Jarasandha's khema: a big tent with a flag. (x, y) is the centre of its base.
const Khema: React.FC<{ x: number; y: number; w?: number; at?: number }> = ({ x, y, w = 460, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at), h = w * 0.75;
  if (sc <= 0.001) return null;
  return (
    <svg width={w} height={h + 110} style={{ position: "absolute", left: x - w / 2, top: y - h - 110, overflow: "visible", transform: `scale(${sc})`, transformOrigin: "50% 100%" }}>
      <line x1={w / 2} y1={110} x2={w / 2} y2={10} stroke={th.ink} strokeWidth={8} />
      <polygon points={`${w / 2},14 ${w / 2 + 90},40 ${w / 2},66`} fill="#B3392F" stroke={th.ink} strokeWidth={6} strokeLinejoin="round" />
      <polygon points={`6,${h + 104} ${w / 2},110 ${w - 6},${h + 104}`} fill="#8E5BB5" stroke={th.ink} strokeWidth={10} strokeLinejoin="round" />
      <polygon points={`${w / 2 - w * 0.14},${h + 104} ${w / 2},${110 + h * 0.4} ${w / 2 + w * 0.14},${h + 104}`} fill="#3A2A1A" stroke={th.ink} strokeWidth={8} strokeLinejoin="round" />
    </svg>
  );
};

// A practice target: three rings.
const Target: React.FC<{ x: number; y: number; r?: number; at?: number }> = ({ x, y, r = 110, at = 0.05 }) => {
  const th = useTheme(), sc = usePop(at);
  if (sc <= 0.001) return null;
  return (
    <svg width={r * 2} height={r * 2} style={{ position: "absolute", left: x - r, top: y - r, overflow: "visible", transform: `scale(${sc})` }}>
      {[1, 0.66, 0.33].map((k, i) => <circle key={k} cx={r} cy={r} r={(r - 6) * k} fill={["#fff", "#E5484D", "#F4C430"][i]} stroke={th.ink} strokeWidth={8} />)}
    </svg>
  );
};

// A granth (book) standing up, with a spine.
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
    <Box x={x - 90} y={y - h / 2 - 70} w={14} h={170} r={7} color="ink" depth={0} rot={-28} at={at} />
    <Box x={x + 90} y={y - h / 2 - 70} w={14} h={170} r={7} color="ink" depth={0} rot={28} at={at} />
    <Box x={x} y={y} w={w} h={h} r={40} color="#4A4A4A" depth={12} at={at}>
      <Box x={w / 2} y={h / 2} w={w - 70} h={h - 70} r={26} color="#BFE3F5" depth={0} at={at}>{children}</Box>
    </Box>
  </>
);

// The empty potli of gareebi: a cloth bag tied at the top.
const Potli: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Box x={x} y={y + 40 * s} w={240 * s} h={200 * s} r={90 * s} color="#C9A27A" depth={8} at={at} />
    <Box x={x} y={y - 90 * s} w={120 * s} h={80 * s} r={24 * s} color="#C9A27A" depth={6} at={at} />
    <Box x={x} y={y - 50 * s} w={150 * s} h={22 * s} r={11 * s} color={WOOD} depth={3} at={at} />
    <Box x={x + 40 * s} y={y + 60 * s} w={60 * s} h={50 * s} r={8 * s} color="#8F7A5E" depth={2} rot={12} at={at} />
  </>
);

// The opening (and closing) picture: Ekalavya with his bow.
const Opening: React.FC = () => (
  <Float amp={8}><Ekalavya x={380} y={880} s={1.2} /></Float>
);

export default defineEpisode({
  id: "e11",
  timing,
  accent: "orange",
  scenes: [
    // 0: Ekalavya ka angootha kata, lekin kahani yahan khatam nahi hoti. Kya tum poori kahani jaante ho?
    ({ at }) => (
      <>
        <Opening />
        <Thumb x={820} y={620} s={1.05} at={at("angootha")} cutAt={at("kata")} />
        <Text x={540} y={1290} size={72} bg="red" color="white" at={at("khatam")}>KHATAM NAHI</Text>
        <Text x={540} y={200} size={88} bg="yellow" at={at("poori")}>POORI KAHANI?</Text>
        <Sfx name="click" at={at("kata")} volume={0.45} />
      </>
    ),
    // 1: Serial mein tumne dekha: jungle, jhopdi, ek gareeb ladka.
    ({ at }) => (
      <>
        <TV x={540} y={660} w={900} h={780}>
          <Tree x={120} y={250} s={0.85} at={at("jungle")} />
          <Tree x={720} y={230} s={0.7} at={at("jungle") + 0.12} />
          <Jhopdi x={250} y={480} s={0.75} at={at("jhopdi")} />
          <Ekalavya x={540} y={500} s={0.72} mood="sad" at={at("ladka")} />
        </TV>
        <Text x={540} y={1150} size={80} bg="yellow">SERIAL</Text>
        <Text x={540} y={1290} size={68} bg="card" at={at("gareeb")}>GAREEB LADKA</Text>
      </>
    ),
    // 2: Mitti ki murti ke saamne, akela teer chalata hua.
    ({ at }) => (
      <>
        <Murti x={260} y={820} s={1.05} />
        <Text x={260} y={1300} size={60} bg="orange" at={at("murti")}>MITTI KI MURTI</Text>
        <Ekalavya x={700} y={900} s={1.0} />
        <Target x={830} y={320} r={120} at={at("akela")} />
        <Arrow from={[780, 700]} to={[825, 360]} at={at("teer")} color="ink" width={12} dur={0.25} />
        <Text x={700} y={1180} size={64} bg="teal" color="white" at={at("akela")}>AKELA</Text>
        <Sfx name="whoosh" at={at("teer")} volume={0.35} />
      </>
    ),
    // 3: Phir Drona bole, "Angootha do." Snip.
    ({ at }) => (
      <Shake at={at("snip")} amp={14}>
        <Drona x={250} y={980} s={1.1} />
        <Text x={250} y={1300} size={60} bg="orange">DRONA</Text>
        <Bubble x={360} y={520} w={540} h={150} size={68} tail="left" at={at("angootha")}>ANGOOTHA DO</Bubble>
        <Thumb x={800} y={880} s={1.1} at={at("bole")} cutAt={at("snip")} />
        <Burst x={720} y={820} at={at("snip")} color="red" r={200} />
        <Text x={780} y={1290} size={96} bg="red" color="white" at={at("snip")}>SNIP!</Text>
        <Sfx name="click" at={at("snip")} volume={0.55} />
      </Shake>
    ),
    // 4: Bas. Kahani khatam. Hai na? Nope.
    ({ at }) => (
      <Shake at={at("nope")} amp={16}>
        <Float amp={6}><Book x={540} y={700} w={420} h={520} color="purple" label="KAHANI" size={80} /></Float>
        <Text x={420} y={1170} size={80} bg="card" at={at("khatam")}>KHATAM?</Text>
        <Mark kind="cross" x={760} y={1170} size={140} at={at("nope")} />
        <Text x={540} y={220} size={120} bg="red" color="white" at={at("nope")}>NOPE</Text>
        <Sfx name="error" at={at("nope")} volume={0.45} />
      </Shake>
    ),
    // 5: Adi Parva kholo.
    ({ at }) => (
      <>
        <Book x={540} y={720} w={420} h={520} color="purple" label={<>ADI<br />PARVA</>} size={84} out={at("kholo")} />
        <OpenBook x={540} y={720} w={820} h={500} at={at("kholo") + 0.1} />
        <Burst x={540} y={720} at={at("kholo") + 0.1} color="yellow" r={360} />
        <Text x={540} y={1200} size={88} bg="yellow" at={at("kholo")}>KHOLO!</Text>
        <Text x={540} y={250} size={80} bg="purple" color="white" at={at("kholo") + 0.1}>ADI PARVA</Text>
        <Sfx name="whoosh" at={at("kholo")} volume={0.3} />
      </>
    ),
    // 6: Wahan likha hai, woh Hiranyadhanus ka beta tha.
    ({ at }) => (
      <>
        <OpenBook x={540} y={340} w={720} h={400} markAt={at("likha")} />
        <Hiranyadhanus x={300} y={1010} s={0.95} at={at("hiranyadhanus")} />
        <Text x={320} y={1300} size={56} bg="card" at={at("hiranyadhanus")}>HIRANYADHANUS</Text>
        <Arrow from={[470, 1000]} to={[640, 1030]} at={at("beta")} color="orange" width={14} />
        <Ekalavya x={790} y={1060} s={0.75} mood="happy" at={at("beta")} />
        <Text x={800} y={1300} size={64} bg="yellow" at={at("beta")}>BETA</Text>
        <Sfx name="pop" at={at("beta")} volume={0.35} />
      </>
    ),
    // 7: Hiranyadhanus, Nishadon ka raja.
    ({ at }) => (
      <>
        <Hiranyadhanus x={520} y={860} s={1.3} crownAt={at("raja")} />
        <Burst x={520} y={600} at={at("raja")} color="yellow" r={200} />
        <Text x={540} y={190} size={76} bg="card">HIRANYADHANUS</Text>
        <Text x={540} y={1300} size={72} bg="green" color="white" at={at("nishadon")}>NISHADON KA RAJA</Text>
        {[130, 270, 830, 960].map((px, k) => (
          <Person key={px} x={px} y={1090} size={0.45} color={NISHAD} mood="happy" at={at("nishadon") + k * 0.06} />
        ))}
        <Sfx name="ding" at={at("raja")} volume={0.35} />
      </>
    ),
    // 8: Matlab Ekalavya gareeb nahi, ek rajkumar tha.
    ({ at }) => (
      <>
        <Ekalavya x={480} y={880} s={1.2} mood="happy" crownAt={at("rajkumar")} />
        <Burst x={480} y={620} at={at("rajkumar")} color="yellow" r={220} />
        <Text x={460} y={210} size={88} bg="card" at={at("gareeb")}>GAREEB</Text>
        <Mark kind="cross" x={760} y={210} size={120} at={at("nahi")} />
        <Text x={540} y={1280} size={96} bg="yellow" at={at("rajkumar")}>RAJKUMAR</Text>
        <Sfx name="ding" at={at("rajkumar")} volume={0.4} />
      </>
    ),
    // 9: Lekin asli jhatka yeh hai.
    ({ at }) => (
      <Shake at={at("jhatka")} amp={18}>
        <Ekalavya x={540} y={830} s={1.25} mood="shock" />
        <Burst x={540} y={720} at={at("jhatka")} color="red" r={340} />
        <Text x={540} y={230} size={110} bg="red" color="white" at={at("jhatka")}>ASLI JHATKA</Text>
        <Sfx name="buzz" at={at("jhatka")} volume={0.4} />
      </Shake>
    ),
    // 10: Drona ne use shishya nahi banaya, kyunki woh Kuru rajkumaron ke guru the aur Arjuna ko sabse bada
    //     dhanurdhar banane ka vachan de chuke the. Kai vyakhyaon mein Nishada hona bhi kaaran maana jaata hai.
    ({ at }) => (
      <>
        <Drona x={250} y={1000} s={1.0} />
        <Text x={250} y={1300} size={60} bg="orange">DRONA</Text>
        {/* shishya nahi */}
        <Ekalavya x={760} y={1000} s={0.95} mood="sad" at={at("use")} out={at("kyunki")} />
        <Text x={540} y={220} size={88} bg="card" at={at("shishya")} out={at("kyunki")}>SHISHYA?</Text>
        <Mark kind="cross" x={760} y={620} size={140} at={at("nahi")} out={at("kyunki")} />
        <Sfx name="error" at={at("nahi")} volume={0.35} />
        {/* Kuru guru */}
        <Text x={540} y={220} size={80} bg="yellow" at={at("kuru")} out={at("arjuna")}>KURU KE GURU</Text>
        {[620, 780, 940].map((px, k) => (
          <React.Fragment key={px}>
            <Person x={px} y={1100} size={0.55} color={["blue", "purple", "teal"][k]} mood="happy" at={at("rajkumaron") + k * 0.08} out={at("arjuna")} />
            <Box x={px} y={1100 - 196 * 0.55} w={96 * 0.55} h={40 * 0.55} r={5} color="yellow" depth={3} at={at("rajkumaron") + k * 0.08} out={at("arjuna")} />
          </React.Fragment>
        ))}
        {/* Arjuna ko sabse bada dhanurdhar: the vachan */}
        <Arjuna x={720} y={1000} s={1.0} at={at("arjuna")} out={at("kai")} />
        <Text x={540} y={190} size={80} bg="blue" color="white" at={at("sabse")} out={at("kai")}>SABSE BADA</Text>
        <Text x={700} y={330} size={72} bg="card" at={at("dhanurdhar")} out={at("kai")}>DHANURDHAR</Text>
        <Bubble x={300} y={580} w={420} h={140} size={68} tail="left" at={at("vachan")} out={at("kai")}>VACHAN!</Bubble>
        <Sfx name="ding" at={at("vachan")} volume={0.35} />
        {/* kai vyakhyaon mein: Nishada hona bhi kaaran */}
        <Book x={740} y={660} w={340} h={380} color="teal" label="VYAKHYA" size={60} at={at("vyakhyaon")} />
        <Text x={740} y={1060} size={68} bg="green" color="white" at={at("nishada")}>NISHADA</Text>
        <Text x={540} y={220} size={88} bg="red" color="white" at={at("kaaran")}>BHI KAARAN</Text>
      </>
    ),
    // 11: Gareebi wajah nahi thi. Woh emotional angle baad ki kahaniyon ne jodi.
    ({ at }) => (
      <>
        <Potli x={280} y={470} s={1.1} />
        <Text x={280} y={200} size={72} bg="card">GAREEBI</Text>
        <Mark kind="cross" x={420} y={600} size={130} at={at("nahi")} />
        <Ekalavya x={780} y={500} s={0.85} mood="sad" at={at("emotional")} />
        <Box x={540} y={860} w={720} h={150} r={30} color="pink" label="EMOTIONAL ANGLE" labelSize={68} at={at("emotional")} />
        <Box x={540} y={1070} w={560} h={80} r={14} color="orange" depth={6} at={at("kahaniyon")} />
        <Box x={540} y={1160} w={700} h={90} r={14} color="purple" label="BAAD KI KAHANIYAN" labelSize={56} labelColor="white" depth={6} at={at("kahaniyon") + 0.08} />
        <Box x={540} y={1260} w={620} h={80} r={14} color="teal" depth={6} at={at("kahaniyon") + 0.16} />
        <Arrow from={[860, 1100]} to={[860, 950]} at={at("jodi")} color="red" width={14} />
        <Sfx name="pop" at={at("jodi")} volume={0.35} />
      </>
    ),
    // 12: Aur Drona Parva mein Krishna khud kehte hain, unhone Ekalavya ko maara.
    ({ at }) => (
      <>
        <Float amp={6}><Book x={250} y={420} w={300} h={380} color="purple" label={<>DRONA<br />PARVA</>} size={60} /></Float>
        <Krishna x={280} y={1030} s={1.0} at={at("krishna")} />
        <Text x={280} y={1300} size={60} bg="blue" color="white" at={at("krishna")}>KRISHNA</Text>
        <Bubble x={720} y={420} w={500} h={150} size={64} tail="left" at={at("kehte")}>MAINE MAARA</Bubble>
        <Shake at={at("maara")} amp={14}>
          <Ekalavya x={760} y={1020} s={0.9} mood="shock" at={at("ekalavya")} />
          <Mark kind="cross" x={760} y={700} size={130} at={at("maara")} />
        </Shake>
        <Sfx name="clunk" at={at("maara")} volume={0.45} />
      </>
    ),
    // 13: Kai kathaon mein woh Jarasandha ke khemey se ladta dikhta hai.
    ({ at }) => (
      <Shake at={at("ladta")} amp={14} dur={0.6}>
        <Text x={540} y={180} size={76} bg="card" out={at("jarasandha")}>KAI KATHAYEN</Text>
        <Text x={540} y={180} size={76} bg="red" color="white" at={at("jarasandha")}>JARASANDHA</Text>
        <Khema x={700} y={780} w={460} at={at("khemey")} />
        <Text x={700} y={830} size={60} bg="purple" color="white" at={at("khemey")}>KHEMA</Text>
        <Jarasandha x={820} y={1080} s={0.85} at={at("jarasandha")} />
        <Ekalavya x={300} y={1000} s={1.0} />
        <Arrow from={[440, 900]} to={[700, 1000]} at={at("khemey")} color="orange" width={12} dashed />
        <Text x={300} y={1300} size={72} bg="red" color="white" at={at("ladta")}>LADTA!</Text>
        <Sfx name="clunk" at={at("ladta")} volume={0.4} />
      </Shake>
    ),
    // 14: Isliye yaad rakhna, kahani khatam nahi hui jab
    //     (loops into line 0: "Ekalavya ka angootha kata...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn at={at("yaad")} out={at("jab")}>
          <Text x={540} y={200} size={88} bg="yellow">YAAD RAKHNA</Text>
        </FadeIn>
        <FadeIn at={at("khatam")} out={at("jab") + 0.15}>
          <Text x={540} y={1290} size={64} bg="card">KHATAM NAHI HUI...</Text>
        </FadeIn>
      </>
    ),
  ],
});
