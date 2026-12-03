// e08 "Were Shakuni's dice really cursed bones, or was it just skill?"
// Hero prop: Shakuni's paase, two long ivory four-sided dice that tumble and float.
// Friends: Shakuni (purple, dark cap), Duryodhana (red, crowned), Yudhishthira (yellow, crowned), the five
// Pandavas, Draupadi, rishi Vyas and rishi Brihadashva (orange, white beard), the Mahabharat granth,
// a chaupar board, an open hand, and the folk-tale bones (and bone dice).
import React from "react";
import { Arrow, Box, Bubble, Burst, Counter, defineEpisode, FadeIn, Float, Icon, Mark, Move, Person, Sfx, Shake, Text, tween, usePop, useScene, useTheme, wobble } from "../lib/define";
import { boxStyle } from "../lib/theme";
import timing from "../timing/e08.json";

const IVORY = "#F3E2B8";
const BONE = "#ECEBE4";
const CLOTH = "#B3392F";
const SKIN = "#E8B48A";
const CAP = "#3B2A55";
const LEAF = "#2E8B5E";
const WOOD = "#8B5A2B";
type Mood = "happy" | "sad" | "shock" | "neutral";

// Pip spots for one face of a paasa, as (col, row) on a 3x2 grid.
const PIPS: Record<number, [number, number][]> = {
  1: [[1, 0.5]],
  2: [[0, 0.5], [2, 0.5]],
  3: [[0, 0], [1, 0.5], [2, 1]],
  4: [[0, 0], [2, 0], [0, 1], [2, 1]],
  5: [[0, 0], [2, 0], [1, 0.5], [0, 1], [2, 1]],
  6: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
};

// One paasa: a long four-sided die lying on its side. (x, y) is its centre, w its length.
// bone = the folk-tale version: off-white with cracks. roll = it tumbles from `at` for `roll` seconds.
const Paasa: React.FC<{ x: number; y: number; w?: number; n?: number; rot?: number; bone?: boolean; roll?: number; at?: number; out?: number }> = ({
  x, y, w = 380, n = 6, rot = 0, bone, roll = 0, at = 0.05, out,
}) => {
  const th = useTheme(), { t } = useScene(), sc = usePop(at, out), h = w * 0.3;
  if (sc <= 0.001) return null;
  const spin = roll > 0 && t < at + roll ? (1 - (t - at) / roll) * 540 : 0;
  const face = roll > 0 && t < at + roll ? (Math.floor((t - at) * 12) % 6) + 1 : n;
  const pip = h * 0.2, px = w * 0.22, py = h * 0.36;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${sc}) rotate(${rot + spin}deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: h * 0.22, ...boxStyle(th, bone ? BONE : IVORY, 10) }}>
        {/* the long-edge line that shows it has four faces */}
        <div style={{ position: "absolute", left: w * 0.06, right: w * 0.06, top: h * 0.12, height: 4, background: th.ink, opacity: 0.25, borderRadius: 2 }} />
        {PIPS[face].map(([c, r], k) => (
          <div key={k} style={{ position: "absolute", left: w / 2 + (c - 1) * px - pip / 2, top: h / 2 + (r - 0.5) * py * 2 - pip / 2, width: pip, height: pip, borderRadius: pip, background: bone ? "#7A2E2E" : th.ink }} />
        ))}
        {bone && (
          <svg width={w} height={h} style={{ position: "absolute", left: -4, top: -4 }}>
            <path d={`M${w * 0.12} ${h * 0.2} L${w * 0.2} ${h * 0.5} L${w * 0.15} ${h * 0.8} M${w * 0.86} ${h * 0.15} L${w * 0.8} ${h * 0.45}`} fill="none" stroke="#9A8F7A" strokeWidth={4} strokeLinecap="round" />
          </svg>
        )}
      </div>
    </div>
  );
};

// The hero: the pair of paase, gently tumbling. (x, y) is the centre of the pair.
const Dice: React.FC<{ x: number; y: number; s?: number; bone?: boolean; roll?: number; at?: number; out?: number }> = ({ x, y, s = 1, bone, roll = 0, at = 0.05, out }) => {
  const { t } = useScene();
  return (
    <>
      <Paasa x={x - 30 * s} y={y - 75 * s} w={380 * s} n={6} rot={-10 + wobble(t, 3, 0.4)} bone={bone} roll={roll} at={at} out={out} />
      <Paasa x={x + 30 * s} y={y + 75 * s} w={380 * s} n={5} rot={8 + wobble(t, 3, 0.4, 0.5)} bone={bone} roll={roll} at={at + 0.08} out={out} />
    </>
  );
};

// A bone: a bar with knobbly ends.
const Bone: React.FC<{ x: number; y: number; len?: number; rot?: number; at?: number; out?: number }> = ({ x, y, len = 300, rot = 0, at = 0.05, out }) => {
  const th = useTheme(), sc = usePop(at, out), r = len * 0.12;
  if (sc <= 0.001) return null;
  return (
    <svg width={len} height={r * 4} style={{ position: "absolute", left: x - len / 2, top: y - r * 2, overflow: "visible", transform: `scale(${sc}) rotate(${rot}deg)` }}>
      <g fill={BONE} stroke={th.ink} strokeWidth={7}>
        <circle cx={r} cy={r * 1.2} r={r} /><circle cx={r} cy={r * 2.8} r={r} />
        <circle cx={len - r} cy={r * 1.2} r={r} /><circle cx={len - r} cy={r * 2.8} r={r} />
      </g>
      <rect x={r} y={r * 1.35} width={len - r * 2} height={r * 1.3} fill={BONE} />
      <line x1={r * 1.6} y1={r * 1.35} x2={len - r * 1.6} y2={r * 1.35} stroke={th.ink} strokeWidth={7} />
      <line x1={r * 1.6} y1={r * 2.65} x2={len - r * 1.6} y2={r * 2.65} stroke={th.ink} strokeWidth={7} />
    </svg>
  );
};

// A small crown on a Person's head.
const Crown: React.FC<{ x: number; y: number; s: number; at?: number }> = ({ x, y, s, at = 0.05 }) => (
  <Box x={x} y={y - 205 * s} w={110 * s} h={50 * s} r={8 * s} color="orange" depth={4} at={at} />
);

// Shakuni: purple, with a dark cap.
const Shakuni: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "happy", at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="purple" mood={mood} at={at} />
    <Box x={x} y={y - 196 * s} w={150 * s} h={52 * s} r={26 * s} color={CAP} depth={4} at={at} />
  </>
);

const Duryodhana: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "neutral", at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="red" mood={mood} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

const Yudhishthira: React.FC<{ x: number; y: number; s?: number; mood?: Mood; at?: number }> = ({ x, y, s = 1, mood = "happy", at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="yellow" mood={mood} at={at} />
    <Crown x={x} y={y} s={s} at={at} />
  </>
);

// A rishi: orange robe, white beard.
const Rishi: React.FC<{ x: number; y: number; s?: number; at?: number }> = ({ x, y, s = 1, at = 0.05 }) => (
  <>
    <Person x={x} y={y} size={s} color="orange" mood="happy" at={at} />
    <Box x={x} y={y - 30 * s} w={100 * s} h={70 * s} r={34 * s} color="white" depth={3} at={at} />
    <Box x={x} y={y - 196 * s} w={70 * s} h={50 * s} r={25 * s} color="white" depth={3} at={at} />
  </>
);

// A granth (book) standing up, with a spine.
const Book: React.FC<{ x: number; y: number; w?: number; h?: number; color: string; label: React.ReactNode; size?: number; at?: number }> = ({ x, y, w = 360, h = 480, color, label, size = 60, at = 0.05 }) => (
  <Box x={x} y={y} w={w} h={h} r={24} color={color} label={label} labelSize={size} labelColor="white" at={at}>
    <Box x={w * 0.08} y={h / 2} w={w * 0.08} h={h} r={0} color="black" depth={0} at={at} />
  </Box>
);

// An open hand, palm up. (x, y) is the centre of the palm.
const Hand: React.FC<{ x: number; y: number; at?: number }> = ({ x, y, at = 0.05 }) => (
  <>
    <Box x={x - 230} y={y - 60} w={70} h={150} r={35} color={SKIN} depth={6} at={at} />
    {[0, 1, 2, 3].map((k) => <Box key={k} x={x + 230} y={y - 75 + k * 50} w={130} h={44} r={22} color={SKIN} depth={4} at={at + 0.04} />)}
    <Box x={x} y={y} w={460} h={200} r={80} color={SKIN} depth={10} at={at} />
  </>
);

// A chaupar board: a cross of cloth with squares.
const Chaupar: React.FC<{ x: number; y: number; size?: number; at?: number }> = ({ x, y, size = 760, at = 0.05 }) => {
  const arm = size * 0.3;
  return (
    <>
      <Box x={x} y={y} w={size} h={arm} r={16} color={CLOTH} depth={10} at={at}>
        {[0, 1, 2, 7, 8, 9].map((k) => <Box key={k} x={size * (0.05 + k * 0.1)} y={arm / 2} w={size * 0.08} h={arm * 0.7} r={6} color="#D9604F" depth={0} at={at} />)}
      </Box>
      <Box x={x} y={y} w={arm} h={size} r={16} color={CLOTH} depth={10} at={at}>
        {[0, 1, 2, 7, 8, 9].map((k) => <Box key={k} x={arm / 2} y={size * (0.05 + k * 0.1)} w={arm * 0.7} h={size * 0.08} r={6} color="#D9604F" depth={0} at={at} />)}
      </Box>
      <Box x={x} y={y} w={arm} h={arm} r={arm / 2} color="yellow" depth={0} at={at} />
    </>
  );
};

// The opening (and closing) picture: the two paase floating big in the middle.
const Opening: React.FC = () => (
  <Float amp={12}><Dice x={540} y={660} s={1.25} /></Float>
);

export default defineEpisode({
  id: "e08",
  timing,
  accent: "purple",
  scenes: [
    // 0: Shakuni ke paase jaadui paase nahi the... original Mahabharat mein ye likha hi nahi hai. Toh woh jeeta kaise?
    ({ at }) => (
      <>
        <Opening />
        <Text x={460} y={220} size={88} bg="purple" color="white" at={at("jaadui")}>JAADUI?</Text>
        <Mark kind="cross" x={720} y={220} size={110} at={at("nahi")} />
        <Burst x={540} y={660} at={at("jaadui")} color="purple" r={320} />
        <Book x={260} y={1110} w={300} h={300} color="purple" label={<>MAHA-<br />BHARAT</>} size={52} at={at("mahabharat")} />
        <Mark kind="cross" x={400} y={1220} size={100} at={at("likha")} />
        <Icon name="question" x={800} y={1080} size={170} at={at("kaise")} />
        <Text x={800} y={1250} size={64} bg="yellow" at={at("jeeta")}>KAISE?</Text>
        <Sfx name="error" at={at("nahi")} volume={0.35} />
      </>
    ),
    // 1: Do chhote paase. Bas ek mutthi bhar.
    ({ at }) => (
      <>
        <Move at={at("bas")} dur={0.4} dy={170} scale={0.8}>
          <Dice x={540} y={640} s={1.1} roll={0.5} />
        </Move>
        <Counter x={540} y={230} size={110} bg="yellow" from={0} to={2} dur={0.3} at={at("do")} format={(n) => `${Math.round(n)} PAASE`} />
        <Hand x={540} y={1100} at={at("bas")} />
        <Text x={540} y={1290} size={64} bg="card" at={at("bhar")}>MUTTHI BHAR</Text>
        <Sfx name="clunk" at={0.5} volume={0.35} />
      </>
    ),
    // 2: Par inhi se paanch Pandavon ka raaj, aur Draupadi tak, daav par lag gaye.
    ({ at, t }) => (
      <Shake at={at("daav")} amp={14}>
        <Float amp={6}><Dice x={540} y={290} s={0.8} /></Float>
        {["#3E7BFA", "#2BA84A", "#F2994A", "#14A3A3", "#E0457B"].map((c, k) => (
          <Person key={k} x={140 + k * 200} y={660} size={0.6} color={c} mood={t > at("daav") ? "shock" : "neutral"} at={at("paanch") + k * 0.07} />
        ))}
        <Text x={540} y={890} size={72} bg="yellow" at={at("raaj")}>RAAJ</Text>
        <Person x={300} y={1150} size={0.7} color="pink" mood="neutral" at={at("draupadi")} />
        <Text x={640} y={1120} size={64} bg="pink" at={at("draupadi")}>DRAUPADI</Text>
        <Text x={680} y={1260} size={80} bg="red" color="white" at={at("daav")}>DAAV PAR!</Text>
        <Sfx name="clunk" at={at("daav")} volume={0.45} />
      </Shake>
    ),
    // 3: Pehle dekho Vyas ji ka text. Sabha Parva, Dyuta Parva.
    ({ at }) => (
      <>
        <Float amp={6}><Book x={720} y={600} color="purple" label={<>MAHA-<br />BHARAT</>} size={64} /></Float>
        <Rishi x={260} y={880} s={1.05} at={at("vyas")} />
        <Text x={260} y={530} size={64} bg="orange" at={at("vyas")}>VYAS JI</Text>
        <Text x={540} y={200} size={72} bg="card" at={at("text")}>ASLI TEXT</Text>
        <Text x={720} y={1000} size={64} bg="yellow" at={at("sabha")}>SABHA PARVA</Text>
        <Text x={720} y={1150} size={64} bg="green" color="white" at={at("dyuta")}>DYUTA PARVA</Text>
      </>
    ),
    // 4: Duryodhana jalta hai. Plan banata hai.
    ({ at, t }) => (
      <>
        <Duryodhana x={320} y={980} s={1.3} mood={t > at("jalta") ? "sad" : "neutral"} />
        <Icon name="heat" x={320} y={520} size={200} color="orange" at={at("jalta")} />
        <Text x={540} y={210} size={88} bg="red" color="white" at={at("jalta")}>JALTA HAI</Text>
        <Box x={780} y={860} w={380} h={480} r={20} color="card" at={at("plan")}>
          <Box x={190} y={70} w={240} h={80} r={16} color="yellow" label="PLAN" labelSize={56} depth={4} at={at("plan")} />
          {[0, 1].map((k) => <Box key={k} x={190} y={170 + k * 60} w={280} h={20} r={10} color="gray" depth={0} at={at("plan") + 0.1 + k * 0.08} />)}
        </Box>
        <Paasa x={780} y={970} w={260} n={6} rot={-6} at={at("banata")} />
        <Sfx name="pop" at={at("plan")} volume={0.35} />
      </>
    ),
    // 5: Shakuni kehta hai: main khelunga tumhari jagah.
    ({ at }) => (
      <>
        <Shakuni x={300} y={1000} s={1.25} />
        <Paasa x={500} y={1080} w={200} n={6} rot={-20} />
        <Text x={300} y={590} size={64} bg="purple" color="white">SHAKUNI</Text>
        <Bubble x={500} y={330} w={680} h={170} size={64} tail="left" at={at("main")}>MAIN KHELUNGA!</Bubble>
        <Duryodhana x={830} y={1060} s={0.85} at={at("tumhari")} />
        <Arrow from={[460, 860]} to={[730, 860]} at={at("jagah")} bend={-40} color="yellow" width={12} />
      </>
    ),
    // 6: Yudhishthira maan jaate hain. Ek stand-in opponent.
    ({ at, t }) => (
      <>
        <Yudhishthira x={780} y={980} s={1.15} mood={t > at("maan") ? "happy" : "neutral"} />
        <Text x={780} y={560} size={60} bg="yellow" at={0.05}>YUDHISHTHIRA</Text>
        <Mark kind="check" x={950} y={720} size={110} at={at("maan")} />
        <Shakuni x={290} y={980} s={1.15} at={at("ek")} />
        <Text x={290} y={560} size={64} bg="purple" color="white" at={at("stand-in")}>STAND-IN</Text>
        <Text x={540} y={880} size={96} bg="red" color="white" at={at("opponent")}>VS</Text>
        <Sfx name="ding" at={at("maan")} volume={0.3} />
      </>
    ),
    // 7: Shakuni paaso ka vigyaan jaanta hai, [aksha hridaya|akshahridaya].
    ({ at }) => (
      <>
        <Shakuni x={260} y={1020} s={1.15} />
        <Float amp={8}><Dice x={720} y={600} s={0.85} roll={0.6} at={at("paaso")} /></Float>
        <Text x={540} y={210} size={88} bg="yellow" at={at("vigyaan")}>VIGYAAN</Text>
        <Arrow from={[400, 760]} to={[560, 690]} at={at("jaanta")} bend={-30} color="ink" width={10} dashed />
        <Text x={720} y={960} size={60} bg="purple" color="white" at={at("akshahridaya")}>AKSHAHRIDAYA</Text>
        <Burst x={720} y={600} at={at("akshahridaya")} color="yellow" r={280} />
      </>
    ),
    // 8: Chaal par chaal. Clunk. Clunk. Haar.
    ({ at, t }) => {
      const c1 = at("clunk"), c2 = at("clunk", 1), h = at("haar");
      return (
        <Shake at={h} amp={12}>
          <Chaupar x={540} y={700} />
          <Paasa x={400} y={tween(t, c1 - 0.25, 0.25, 280, 700)} w={260} n={6} rot={-15} at={0.05} />
          <Paasa x={680} y={tween(t, c2 - 0.2, 0.2, 280, 720)} w={260} n={5} rot={12} at={0.05} />
          <Text x={540} y={1250} size={110} bg="red" color="white" at={h}>HAAR</Text>
          <Sfx name="clunk" at={c1} volume={0.55} />
          <Sfx name="clunk" at={c2} volume={0.55} />
        </Shake>
      );
    },
    // 9: Par yahan sabse badi galti hoti hai.
    ({ at }) => (
      <Shake at={at("galti")} amp={14}>
        <Float amp={8}><Dice x={540} y={720} s={1.0} /></Float>
        <Icon name="warning" x={540} y={1130} size={200} color="yellow" at={at("sabse")} />
        <Text x={540} y={240} size={100} bg="red" color="white" at={at("galti")}>SABSE BADI GALTI</Text>
        <Sfx name="error" at={at("galti")} volume={0.4} />
      </Shake>
    ),
    // 10: Pita ki haddiyon se bane paase, jo hukm maante the? Ye baad ki lok katha hai.
    ({ at }) => (
      <>
        <Float amp={8}><Dice x={740} y={620} s={0.75} bone /></Float>
        <Text x={540} y={210} size={72} bg="card" at={at("haddiyon")}>PITA KI HADDIYAN</Text>
        <Bone x={250} y={520} len={300} rot={-20} at={at("haddiyon")} />
        <Bone x={250} y={720} len={300} rot={15} at={at("haddiyon") + 0.1} />
        <Arrow from={[400, 620]} to={[520, 620]} at={at("bane")} color="ink" width={12} />
        <Bubble x={740} y={920} w={420} h={140} size={60} tail="down" at={at("hukm")}>HUKM, SIR!</Bubble>
        <Box x={540} y={1200} w={620} h={150} r={24} color="red" label="LOK KATHA" labelSize={80} labelColor="white" rot={-4} at={at("lok")} />
        <Sfx name="pop" at={at("lok")} volume={0.4} />
      </>
    ),
    // 11: Aur Vana Parva mein rishi Brihadashva wahi paaso ka vigyaan Yudhishthira ko sikhate hain.
    ({ at, t }) => {
      const v = at("vigyaan");
      return (
        <>
          <Box x={540} y={1320} w={1000} h={80} r={30} color={LEAF} depth={0} />
          <Box x={540} y={520} w={60} h={200} r={14} color={WOOD} depth={6} />
          <Box x={540} y={380} w={240} h={220} r={100} color={LEAF} depth={8} />
          <Text x={540} y={170} size={72} bg="green" color="white" at={at("vana")}>VANA PARVA</Text>
          <Rishi x={250} y={1020} s={1.15} />
          <Text x={250} y={620} size={56} bg="orange" at={at("brihadashva")}>BRIHADASHVA</Text>
          <Paasa x={tween(t, v, 0.7, 400, 640)} y={tween(t, v, 0.7, 1060, 820)} w={220} n={6} rot={tween(t, v, 0.7, -10, 360)} at={at("paaso")} />
          <Yudhishthira x={820} y={1030} s={1.05} at={at("yudhishthira")} />
          <Text x={800} y={620} size={56} bg="yellow" at={at("sikhate")}>SEEKHA!</Text>
          <Sfx name="whoosh" at={v} volume={0.35} />
        </>
      );
    },
    // 12: Matlab haar jaadu ki nahi thi.
    ({ at }) => (
      <>
        <Float amp={10}><Dice x={540} y={700} s={1.15} /></Float>
        <Text x={480} y={230} size={100} bg="purple" color="white" at={at("jaadu")}>JAADU</Text>
        <Mark kind="cross" x={780} y={230} size={130} at={at("nahi")} />
        <Text x={540} y={1180} size={88} bg="green" color="white" at={at("thi")}>SKILL!</Text>
        <Sfx name="error" at={at("nahi")} volume={0.35} />
      </>
    ),
    // 13: Text mein: kaushal aur Duryodhana ki chaal. Lok katha mein: haddi ke paase.
    ({ at }) => (
      <>
        <Box x={540} y={720} w={10} h={1100} r={5} color="ink" depth={0} />
        <Text x={280} y={200} size={72} bg="green" color="white">TEXT</Text>
        <Paasa x={280} y={420} w={300} n={6} rot={-8} />
        <Text x={280} y={600} size={64} bg="yellow" at={at("kaushal")}>KAUSHAL</Text>
        <Duryodhana x={280} y={920} s={0.75} at={at("duryodhana")} />
        <Text x={280} y={1210} size={64} bg="red" color="white" at={at("chaal")}>CHAAL</Text>
        <Mark kind="check" x={420} y={1080} size={90} at={at("chaal")} />
        <Text x={800} y={200} size={64} bg="orange" at={at("lok")}>LOK KATHA</Text>
        <Bone x={800} y={480} len={300} rot={-10} at={at("haddi")} />
        <Dice x={800} y={830} s={0.6} bone at={at("paase")} />
        <Text x={800} y={1080} size={64} bg="card" at={at("haddi")}>HADDI</Text>
        <Icon name="question" x={800} y={1240} size={120} at={at("paase")} />
      </>
    ),
    // 14: Source hai Sabha Parva, Dyuta Parva.
    ({ at }) => (
      <>
        <Float amp={6}><Book x={540} y={600} w={400} h={520} color="purple" label={<>MAHA-<br />BHARAT</>} size={72} /></Float>
        <Text x={540} y={200} size={80} bg="card" at={at("source")}>SOURCE</Text>
        <Text x={540} y={1020} size={72} bg="yellow" at={at("sabha")}>SABHA PARVA</Text>
        <Text x={540} y={1180} size={72} bg="green" color="white" at={at("dyuta")}>DYUTA PARVA</Text>
        <Mark kind="check" x={880} y={1180} size={100} at={at("dyuta") + 0.2} />
        <Sfx name="ding" at={at("dyuta")} volume={0.3} />
      </>
    ),
    // 15: Toh yaad rakhna, Shakuni ke paase...
    //     (loops into line 0: "Shakuni ke paase jaadui paase nahi the...")
    ({ at }) => (
      <>
        <Opening />
        <FadeIn out={at("shakuni")}>
          <Text x={540} y={220} size={88} bg="yellow" at={at("yaad")}>YAAD RAKHNA</Text>
        </FadeIn>
      </>
    ),
  ],
});
